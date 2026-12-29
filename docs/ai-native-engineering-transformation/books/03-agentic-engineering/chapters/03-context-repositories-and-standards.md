# Chapter 3: Context, Repositories and Coding Standards for Agents

> **Evidence classes:** context engineering and repository instruction files are **E2, emerging** practice ([R14](../../../resources/RESEARCH_LIBRARY.md#r14-agentsmd), [R15](../../../resources/RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025)). The checklists and standards in this chapter are **E3, recommended**. They come from the author's practice and are not validated benchmarks.
>
> Covers planned topics 9 (context engineering), 24 (repository architecture for agents) and 26 (AI coding standards).

## Executive summary

An agent can only be as good as what it can see. Anthropic describes context as a finite "attention budget": recall degrades as the context window fills, so the job is to give the agent the *smallest* set of high-signal information that lets it do the task ([R15](../../../resources/RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025)). In practice, most of that information lives in the repository: how to build and test, conventions, boundaries, architecture notes, and the specification for the task.

This chapter treats repository context as **maintained infrastructure** (framework principle P8). It defines what an *agent-ready repository* contains, how to keep its context current, and the coding standards that apply to every AI-assisted change. It is the practical basis for Book 02 sub-capability D4.2.

## 1. Objectives

After this chapter, a tech lead can:

1. make a repository agent-ready in under a day, using the [checklist](#4-agent-ready-repository-checklist);
2. write an agent instruction file that is short, specific and safe;
3. apply a common set of AI coding standards across teams;
4. avoid the context anti-patterns that make agents worse, or unsafe.

## 2. What "context" means for a coding agent

| Layer | What it is | Who maintains it | Typical location |
| --- | --- | --- | --- |
| **Standing instructions** | Build and test commands, conventions, boundaries, definition of done | Tech lead (owner), whole team | Agent instruction file at the repo root, e.g. `AGENTS.md` ([R14](../../../resources/RESEARCH_LIBRARY.md#r14-agentsmd)) or a tool-specific equivalent |
| **Architecture knowledge** | Module boundaries, data flows, key decisions and why | Architect / tech lead | `docs/architecture/`, decision records |
| **Task context** | What to build and how it will be verified | Product owner + engineer | Specification and [agent task brief](../../../templates/AGENT_TASK_BRIEF.md) |
| **Live context** | Code search, tickets, CI results, logs, via tools | Platform team | Tool integrations, e.g. MCP servers, governed per [chapter 6](06-security-tools-and-approval-gates.md#2-tool-and-mcp-access-governance) |
| **Session history** | What the agent has done so far in this task | The agent tool | Managed by the tool (compaction, notes) |

The first three layers are written by people and versioned in the repository. That makes them reviewable, like code.

## 3. The agent instruction file

A short Markdown file at the repository root that every agent reads before working. Template: [AGENT_INSTRUCTIONS_TEMPLATE.md](../../../templates/AGENT_INSTRUCTIONS_TEMPLATE.md).

### 3.1 What goes in it

| Section | Purpose | Example |
| --- | --- | --- |
| Project in one paragraph | Orientation | "Invoice reminder service; Python 3.12; PostgreSQL; deployed as a container" |
| Build, test and lint commands | So the agent can verify its own work headlessly | `make test`, `make lint`; how to run one test file |
| Conventions | Consistency with existing code | Error handling, logging, naming, where tests live |
| **Boundaries** | What the agent must not do | "Do not edit `migrations/` or `.github/workflows/`; do not add dependencies without asking" |
| **Sensitive paths** | Changes here are High risk ([chapter 6, section 3](06-security-tools-and-approval-gates.md#3-human-approval-gates)) | `src/auth/`, `src/payments/`, `infra/` |
| Definition of done | The agent's own checklist | Tests added or updated and passing; lint clean; PR description filled in |
| Where to find more | Pointers, not copies | Architecture notes, ADR folder, glossary |

### 3.2 Rules for writing it

1. **Short beats complete.** Aim for one to two screens. Link to detail instead of pasting it in. A long file spends the agent's attention budget on text it rarely needs.
2. **Commands must work.** Every command in the file is run in CI or by the tech lead at least monthly. A wrong command teaches the agent to guess.
3. **State boundaries as rules, not hopes.** "Never" and "ask first" are clearer than "try to avoid". Back the important ones with technical controls (branch protection, CODEOWNERS), because an instruction file is guidance, not enforcement.
4. **No secrets, no personal data, no client-confidential text.** The file is read by tools and often by third-party services.
5. **Version it and review it like code.** Changes go through pull requests, and the tech lead owns it.

## 4. Agent-ready repository checklist

Use this checklist per repository. It is the evidence behind Book 02 sub-capability D4.2 (record it in the evidence log as an artefact review).

| ✓ | Item | Why |
| --- | --- | --- |
| ☐ | An agent instruction file exists at the root, is under ~2 screens and was reviewed in the last 3 months | Orientation and boundaries |
| ☐ | Build, test and lint commands are documented and run headlessly (no manual setup steps) | The agent can verify its own work |
| ☐ | Tests run in under ~10 minutes, or there is a documented fast subset | Short feedback loops for agents and people |
| ☐ | Sensitive paths are listed **and** protected by CODEOWNERS or branch rules | Risk-based approval actually enforced |
| ☐ | Architecture notes describe module boundaries and key decisions | Fewer wrong-layer changes |
| ☐ | A PR template asks for AI-assistance disclosure and verification evidence ([AI-assisted PR checklist](../../../templates/AI_PR_CHECKLIST.md)) | Review knows what to check |
| ☐ | Secrets are not in the repository; secret scanning runs on every PR | Agents read everything they can reach |
| ☐ | Dependency policy is written down (who may add dependencies; approved registries) | Prevents unvetted or non-existent packages being added |
| ☐ | Generated or vendored code is clearly marked and excluded from agent edits where needed | Prevents edits that will be overwritten |

The time thresholds are planning assumptions, not benchmarks.

## 5. Keeping context current

Stale context is worse than none, because the agent follows it confidently.

| Practice | How |
| --- | --- |
| **An owner per file** | The tech lead owns the instruction file; architects own architecture notes |
| **Change with the code** | If a PR changes a build command, a boundary or a module structure, it updates the context in the same PR. Add this to the definition of done. |
| **Monthly check** | Run every documented command; delete anything no longer true |
| **Learn from agent failures** | When an agent repeats the same mistake, fix the context (or the control), not just the PR. Record it in an [agent incident review](../../../templates/AGENT_INCIDENT_REVIEW.md) when the impact warrants it. |

## 6. AI coding standards

These standards apply to **every** change produced with AI assistance, whatever the tool. They belong in the team's engineering standards, not only in the instruction file.

| # | Standard | What it means in practice |
| --- | --- | --- |
| S1 | **A named human owns every change** | The person who opens or approves the PR is accountable for it, whoever typed it |
| S2 | **Small, reviewable diffs** | One concern per PR. Split large agent output before review. Very large AI-generated PRs are rejected, not skimmed. |
| S3 | **Tests change with behaviour** | New or changed behaviour comes with tests that would fail without the change |
| S4 | **Verify, don't trust** | The author runs the code and tests and reads the diff before requesting review. "The agent said it works" is not evidence. |
| S5 | **Disclose AI assistance** | The PR states which parts were AI-generated and how they were verified ([PR checklist](../../../templates/AI_PR_CHECKLIST.md)) |
| S6 | **No new dependencies without review** | Every added package is checked to exist, to come from the approved registry, and to be maintained and licensed acceptably |
| S7 | **No secrets or sensitive data in prompts, code or logs** | Follow the data classification rules (Book 02 D2.2) |
| S8 | **Respect boundaries and sensitive paths** | Changes in sensitive paths follow the High-risk approval route, even when small |
| S9 | **Licence and provenance** | Follow the organisation's policy on AI-generated code and third-party code. Flag large verbatim-looking blocks for review. |
| S10 | **Match existing conventions** | Generated code follows the repository's patterns; reviewers may reject "foreign" styles |

## 7. Anti-patterns

| Anti-pattern | Why it hurts | Instead |
| --- | --- | --- |
| A huge instruction file copied from the wiki | Wastes the attention budget; buries the rules that matter | Short file, with links |
| Instructions that contradict CI | The agent learns that instructions are unreliable | Commands tested monthly |
| Boundaries only in text | An instruction is not a control | Back them with CODEOWNERS and branch protection |
| Pasting tickets, logs or emails into context unfiltered | Untrusted text can carry injected instructions ([chapter 6, section 1](06-security-tools-and-approval-gates.md#1-security-threat-model-for-coding-agents)) | Treat external content as data; summarise it; restrict the tools available |
| One giant "do everything" task | Context overflows; the result is hard to review | Break work into tasks that each fit one reviewable PR |

## 8. Who does what

| Role | Responsibility |
| --- | --- |
| Tech lead | Owns the instruction file and the agent-ready checklist; keeps commands working |
| Architect | Maintains architecture notes and decision records |
| Engineers | Apply the coding standards; update context in the same PR as the code change |
| Platform team | Makes tests runnable headlessly and fast; provides governed tool access |
| Security | Reviews boundaries, sensitive paths and the dependency policy |

## 9. KPIs

- Share of active repositories passing the agent-ready checklist (Book 02 D4.2 evidence)
- Context freshness: instruction files reviewed in the last 3 months
- Rework on AI-assisted PRs: changes requested for convention or boundary violations (falling over time)

## 10. References

- [R14](../../../resources/RESEARCH_LIBRARY.md#r14-agentsmd) AGENTS.md convention
- [R15](../../../resources/RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025) Effective context engineering for AI agents
- [R17](../../../resources/RESEARCH_LIBRARY.md#r17-github-spec-kit-spec-driven-development) Spec-driven development (task context; covered in [chapter 4](04-spec-driven-planning-requirements-and-design.md))
