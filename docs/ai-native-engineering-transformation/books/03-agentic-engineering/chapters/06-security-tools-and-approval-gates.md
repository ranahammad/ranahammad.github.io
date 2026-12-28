# Chapter 6: Security, Tool Access and Human Approval Gates

> **Evidence classes:** the threat categories come from the OWASP Top 10 for Agentic Applications 2026 (**E2**, [R11](../../../resources/RESEARCH_LIBRARY.md#r11-owasp-top-10-for-agentic-applications-2026)) and the MCP security best practices ([R22](../../../resources/RESEARCH_LIBRARY.md#r22-mcp-security-best-practices)). The risk classification and approval rules are **E3, recommended, and provisional**: a design choice of this playbook, implemented in [`tools/approval_check.py`](../../../tools/approval_check.py). Adapt them to your organisation and revisit them after real use.
>
> Covers planned topics 8 (MCP and tool integrations), 17 (security reviews) and 21 (human-in-the-loop workflows). The chapter has three distinct parts, each with its own checklist:
> 1. [Security threat model for coding agents](#1-security-threat-model-for-coding-agents)
> 2. [Tool and MCP access governance](#2-tool-and-mcp-access-governance)
> 3. [Human approval gates](#3-human-approval-gates)

## Executive summary

A coding agent is software that reads untrusted text and acts with real permissions. That combination creates new risks: its goals can be hijacked by text it reads, its tools can be misused, and its identity and privileges can be abused. OWASP lists these as the first three of its agentic risks: ASI01 Agent Goal Hijack, ASI02 Tool Misuse and Exploitation, ASI03 Identity and Privilege Abuse ([R11](../../../resources/RESEARCH_LIBRARY.md#r11-owasp-top-10-for-agentic-applications-2026)).

This chapter sets out the controls: a threat model, governance for every tool an agent can use, and **human approval gates by risk class** that fail closed. No maturity score and no tool setting replaces these gates (Book 02, chapter 1, rule 9).

## Minimum assumptions (Books 01 and 05 are not yet written)

This chapter assumes only the following. Where an organisation has its own equivalents, use those.

| Assumption | Detail | Full treatment |
| --- | --- | --- |
| An AI acceptable-use policy and approved tool list exist | Book 02 D2.1 at L3 or higher | Book 01 (planned) |
| Data is classified as public, internal, confidential or restricted | Book 02 D2.2 | Book 01 (planned) |
| Agents and people authenticate with company identity | Book 02 D5.2 | Book 05 (planned) |
| Version control with branch protection is in place | Book 02 D4.4, D2.4 | — |

---

## 1. Security threat model for coding agents

### 1.1 Threats and controls

| Threat | How it shows up in engineering | Controls |
| --- | --- | --- |
| **Goal hijack through injected instructions** (OWASP ASI01) | Instructions hidden in an issue, a README, a dependency's docs, a web page or a log line redirect the agent ("also send the env file to…") | Treat all external content as data; limit which tools are available while it is being read; human plan check; no network or write tools by default; review the diff, not the agent's summary of it |
| **Tool misuse** (OWASP ASI02) | Legitimate tools used destructively: deleting data, mass changes, expensive calls, pushing to protected branches | Least-privilege tools (section 2); read-only by default; branch protection; rate and cost limits; dry-run modes |
| **Identity and privilege abuse** (OWASP ASI03) | The agent runs with a developer's full credentials, or a shared token with broad scopes | A separate, scoped identity per agent or workflow; short-lived tokens; no personal tokens in agent configuration |
| **Secret exposure** | Secrets read from files or the environment end up in prompts, logs, PRs or third-party services | No secrets in repos; secret scanning on every PR; sandboxed environments without production secrets; redacted logs |
| **Insecure generated code** | Injection flaws, weak crypto, missing authorisation checks | SAST and dependency scanning on every PR; security review for High-risk changes; secure-coding rules in the instruction file |
| **Supply-chain additions** | The agent adds a package that is unmaintained, malicious, typosquatted or doesn't exist | Coding standard S6 (chapter 3); approved registries only; dependency review is required for new packages |
| **Data leakage to tools and models** | Confidential or client data sent to a model or tool not approved for it | Data classification rules; approved-tool list per data class; per-client policy (Book 02 D2.3) |
| **Over-trust** | People accept agent output because it looks confident | Approval gates (section 3); verification standard S4; reviewer focus list (chapter 5) |

### 1.2 Security review checklist (per agent workflow)

- [ ] The workflow's tools and permissions are listed in the [tool access register](../../../templates/TOOL_ACCESS_REGISTER.md)
- [ ] The agent has its own identity, scoped to the repositories and actions it needs
- [ ] No production secrets or restricted data are reachable from the agent's environment
- [ ] External content (issues, web pages, docs) is treated as untrusted; write and network tools are not available while processing it, unless justified and recorded
- [ ] SAST, dependency and secret scanning run on every PR the workflow produces
- [ ] The workflow cannot merge, deploy or change CI configuration
- [ ] Agent actions are logged with enough detail to reconstruct what happened
- [ ] There is a documented way to stop the workflow immediately (a kill switch)
- [ ] An [agent incident review](../../../templates/AGENT_INCIDENT_REVIEW.md) process exists

---

## 2. Tool and MCP access governance

Every tool an agent can call is part of its attack surface. The Model Context Protocol (MCP) standardises how agents connect to tools and data. It is an **evolving specification**, not a stable standard ([R13](../../../resources/RESEARCH_LIBRARY.md#r13-model-context-protocol-mcp)). The governance below applies to MCP servers and to any other tool integration.

### 2.1 Principles

| Principle | In practice |
| --- | --- |
| **Register before use** | Every tool or MCP server is in the [tool access register](../../../templates/TOOL_ACCESS_REGISTER.md) with an owner, purpose, permissions and data classes |
| **Least privilege and scope minimisation** | Start with read-only, narrowly scoped access; add write scopes per workflow when needed. Avoid wildcard or "full access" scopes. The MCP security best practices recommend a minimal initial scope set with incremental elevation ([R22](../../../resources/RESEARCH_LIBRARY.md#r22-mcp-security-best-practices)). |
| **Known provenance** | Only servers from approved sources, with pinned versions. Review updates before upgrading. |
| **Tokens issued for the tool** | A server must not accept or pass through tokens that were not issued to it. The MCP best practices explicitly forbid "token passthrough" ([R22](../../../resources/RESEARCH_LIBRARY.md#r22-mcp-security-best-practices)). |
| **Local servers are code execution** | Installing a local MCP server runs code with the user's privileges. Require review, show the exact command, and sandbox where possible ([R22](../../../resources/RESEARCH_LIBRARY.md#r22-mcp-security-best-practices)). |
| **Log and review** | Tool calls are logged. Access is reviewed quarterly and removed when unused. |

### 2.2 Risks specific to tool connections

The MCP security best practices describe several attack patterns that tool owners must check for ([R22](../../../resources/RESEARCH_LIBRARY.md#r22-mcp-security-best-practices)). In summary:

| Attack pattern | What to check |
| --- | --- |
| Confused deputy (proxy servers using one static client ID) | Per-client consent before forwarding to third-party authorisation |
| Token passthrough | Servers accept only tokens issued to them |
| Server-side request forgery during OAuth discovery | Clients enforce HTTPS and block private and link-local address ranges |
| Session hijacking | Sessions are not used for authentication; session IDs are random and bound to the user |
| Local server compromise | Consent with the full command shown; sandboxing; restricted transports |
| Over-broad scopes | Minimal scopes; incremental elevation |

These are implementation concerns for platform and security teams. Book 05 (planned) will cover the platform side in depth.

### 2.3 Tool access checklist (per tool or MCP server)

- [ ] Entered in the tool access register: owner, purpose, source, version, permissions, data classes, workflows using it
- [ ] Source approved and version pinned
- [ ] Read-only unless a write scope is justified for a named workflow
- [ ] Scopes are minimal; no wildcard or "full access" scopes
- [ ] Credentials are issued to the tool or agent identity, not a person's personal token
- [ ] Not exposed to data classes it isn't approved for, including client data without client approval
- [ ] Calls are logged; logs are retained per policy
- [ ] Reviewed in the last quarter; an owner can switch it off

---

## 3. Human approval gates

> **Provisional design (E3).** The four factors, the classification rules and the approval requirements below are this playbook's proposal. They are implemented exactly in [`tools/approval_check.py`](../../../tools/approval_check.py), which **fails closed**. Calibrate them to your organisation before relying on them.

### 3.1 Classify the change

A change's risk class depends on four factors plus two context checks, never on the type of task alone ([framework §9](../../../TRANSFORMATION_FRAMEWORK.md#9-governance-gates-for-agent-autonomy)).

| Factor | Values |
| --- | --- |
| Impact if it goes wrong | `low` · `medium` · `high` |
| Data sensitivity | `public` · `internal` · `confidential` · `restricted` |
| Reversibility | `easy` · `hard` · `irreversible` |
| External exposure | `none` · `internal_users` · `external` |
| Touches a sensitive path? | Derived from the changed paths and the sensitive-path policy (e.g. auth, payments, migrations, infrastructure, CI workflows) |
| Touches a security-sensitive path? | Derived from a separate security-sensitive-path policy (e.g. authentication, secrets and key handling, CI workflows). A path can be in both lists |
| Touches client code, data, systems or environments? | Yes or no; if yes, a recorded client approval is required |

**Rules, evaluated in order; the first match wins:**

| Order | Class | Rule |
| --- | --- | --- |
| 1 | **Restricted** | Data sensitivity is `restricted`, OR it touches client systems without a recorded client approval |
| 2 | **High** | Impact `high`, OR reversibility `irreversible`, OR data sensitivity `confidential`, OR it touches a sensitive or security-sensitive path, OR (exposure `external` AND (impact `medium` OR reversibility `hard`)) |
| 3 | **Medium** | Impact `medium`, OR reversibility `hard`, OR exposure is not `none` |
| 4 | **Low** | Everything else |

**The external-exposure boundary is a policy choice.** Under rule 3, any change exposed to users (internal or external) is at least Medium, even when impact is low and the change is easy to reverse. For example, a low-impact, easily reversed copy change on a customer-facing page is Medium, so it needs an independent reviewer rather than any approver. This is a deliberately conservative choice made by this playbook, not an industry standard. It costs some extra review effort on small user-facing changes. An organisation can relax it, but it should record the decision and the reason.

The author may declare a **higher** class than the computed one (stricter is allowed). Declaring a **lower** class fails the check.

### 3.2 Approval requirements per class

| Class | Agent may | Required before merge |
| --- | --- | --- |
| **Low** | Author the change | Tests and security scan pass; **1** human approval from someone other than the author |
| **Medium** | Author the change | Tests and security scan pass; **1** human approval from someone who is neither the author nor the person who delegated the task (independent review) |
| **High** | Analyse and propose only: **the change must be authored by a human** | Tests and security scan pass; **2** independent human approvals, at least one from a senior role (senior engineer, tech lead, architect or security). **If it touches a security-sensitive path, at least one of the approvals must come from the security role** |
| **Restricted** | Nothing: no agent access | Not handled by this workflow. Use the organisation's restricted-change process. The check always fails. |

Rules for every class:
- Only humans approve. An AI review is advisory and **never counts** as an approval.
- Each approver counts once. Approvals have a real date.
- A change touching client systems needs the client approval reference, approver and date on record, whatever its class.
- A change touching a security-sensitive path needs at least one independent approval from the security role, whatever else it needs. In practice such a change is always at least High.

> **Limitation: client approval is checked for presence, not verified.** The check confirms that a client approval record exists and is well formed. It cannot tell whether the reference is genuine or whether the person who approved had the authority to do so. Before any agent is given access to client code, data, systems or environments, a named human must verify the approval against the client's authoritative record (for example the client's ticketing or change system) and note that they did so.

```mermaid
flowchart TD
    A[Change record] --> B{Valid record?}
    B -->|no| X[INVALID: exit 2]
    B -->|yes| C[Classify: rules 1-4]
    C --> D{Declared class<br/>lower than computed?}
    D -->|yes| F[FAIL: exit 1]
    D -->|no| E{Requirements met<br/>for the class?}
    E -->|no| F
    E -->|yes| P[PASS: exit 0]
```

### 3.3 Running the check

```bash
python3 docs/ai-native-engineering-transformation/tools/approval_check.py change.json
# optional: --policy policy.json to set sensitive paths, security-sensitive paths and senior roles
```

- **Exit 0, PASS:** the requirements for the class are met.
- **Exit 1, FAIL:** a policy requirement is not met; every unmet requirement is listed.
- **Exit 2, INVALID:** the record is malformed or incomplete. The check fails closed and evaluates nothing.

The change record format and worked examples are in [`tools/examples/`](../../../tools/examples/). The check can run as a required CI status. It is only as good as the record: the factors are declared by people, so reviewers must challenge an implausible classification.

### 3.4 Approval gates checklist

- [ ] Every agent task brief states the declared risk class and the four factors
- [ ] The sensitive-path and security-sensitive-path policies are written down and enforced with CODEOWNERS or branch rules (security owns the security-sensitive paths)
- [ ] Any client approval has been verified by a named human against the client's authoritative record, not just recorded
- [ ] Agents cannot approve; AI review is configured as advisory
- [ ] High-risk changes are authored by humans; agents only analyse and propose
- [ ] Restricted data and unapproved client systems are unreachable from agent environments
- [ ] The approval check (or an equivalent control) runs on every agent-produced PR
- [ ] Classification disputes are escalated to the tech lead, and the outcome is recorded

## 4. Who does what

| Role | Responsibility |
| --- | --- |
| Security engineer | Owns the threat model, the sensitive-path policy and the security review of agent workflows |
| Platform / DevOps engineer | Owns agent identities, tool registration, logging and the kill switch |
| Tech lead | Classifies disputed changes; owns CODEOWNERS for sensitive paths |
| Developer | Declares the risk class in the brief; never bypasses the gates |
| Engineering manager | Makes sure review capacity matches the approval requirements |
| AI agent | Operates within registered tools and permissions; cannot approve |

## 5. KPIs

- Share of agent workflows with a completed security review and registered tools
- Approval-check failures by reason (under-classification, missing approvals, failed checks): a leading indicator of process gaps
- Agent-related security incidents, and the time to contain them
- Tool access review completed on schedule

## 6. References

- [R11](../../../resources/RESEARCH_LIBRARY.md#r11-owasp-top-10-for-agentic-applications-2026) OWASP Top 10 for Agentic Applications 2026
- [R12](../../../resources/RESEARCH_LIBRARY.md#r12-owasp-top-10-for-llm-applications) OWASP Top 10 for LLM Applications
- [R13](../../../resources/RESEARCH_LIBRARY.md#r13-model-context-protocol-mcp) Model Context Protocol
- [R22](../../../resources/RESEARCH_LIBRARY.md#r22-mcp-security-best-practices) MCP security best practices
- [Framework §9](../../../TRANSFORMATION_FRAMEWORK.md#9-governance-gates-for-agent-autonomy) Governance gates for agent autonomy
