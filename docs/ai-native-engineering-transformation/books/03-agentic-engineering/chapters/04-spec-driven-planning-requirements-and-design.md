# Chapter 4: Spec-Driven Planning, Requirements and Design

> **Evidence classes:** spec-driven development is **E2, emerging** practice. GitHub's open-source Spec Kit is the concrete, tool-neutral reference used here ([R17](../../../resources/RESEARCH_LIBRARY.md#r17-github-spec-kit-spec-driven-development)). The flow, the spec quality checklist, the slicing rules and the role split in this chapter are **E3, recommended**: the author's design, not validated benchmarks. The worked example is illustrative and uses a fictional service.
>
> Covers planned topics 10 (specification-driven development), 11 (AI-assisted planning), 12 (requirements analysis) and 13 (architecture design). Implementing the slices is in [chapter 5](05-build-test-and-review.md).

## Executive summary

When producing a change is cheap, a wrong specification becomes the most expensive mistake: an agent will build exactly what was asked, quickly, and the cost appears in review, rework or production. **Spec-driven development** makes the specification the central artefact from which agents plan and implement ([R17](../../../resources/RESEARCH_LIBRARY.md#r17-github-spec-kit-spec-driven-development)).

Agents are useful *before* code too. They can interrogate a draft spec for ambiguity, propose testable acceptance criteria, map the impact on the codebase, and draft design options. The decisions stay with people: **product decides what and why, architecture decides how, engineering decides the slices.** Each decision is written down, so the agent that implements the work and the human who reviews it read the same thing.

This chapter gives one flow from idea to agent-ready task briefs, using the existing [feature spec](../../../templates/FEATURE_SPEC.md) and [task brief](../../../templates/AGENT_TASK_BRIEF.md) templates.

## 1. Objectives

After this chapter, a product owner and a tech lead can:

1. take a feature from idea to agreed spec, design note and task briefs, with agents doing the drafting and humans making the decisions;
2. use agents to find ambiguity and gaps in requirements before code is written;
3. record design decisions so agents and reviewers work from the same rationale;
4. slice work into tasks that each fit one reviewable PR with a risk class.

## 2. The spec-driven flow

```mermaid
flowchart TD
    P[Standing principles<br/>instruction file, standards] --> S
    S[Specify: problem, outcome, behaviour<br/>product owner, agent drafts] --> C{Clarify<br/>agent finds gaps;<br/>humans answer}
    C -->|open questions| S
    C -->|agreed| D[Design note<br/>agent maps impact and options;<br/>architect decides]
    D --> T[Slice into tasks<br/>one PR each, with risk class]
    T --> X{Consistency check<br/>spec, design and tasks agree?}
    X -->|no| S
    X -->|yes| I[Implement each slice<br/>chapter 5]
    I --> V[Verify against the spec<br/>acceptance criteria met?]
    V -->|gaps| T
```

*How to read it:* every arrow back is cheaper than finding the same problem in review. The two human decision points that matter most are **"agreed"** (the spec is right) and the **design decision** (the approach is right). The consistency check and the final verification can be partly automated, but a person signs them off.

### 2.1 Mapping to Spec Kit and to this playbook's templates

Spec Kit names its phases as commands. As of 28 December 2026 its quick-start guide lists: constitution (project principles), specify, clarify, plan, checklist, tasks, analyze (a read-only consistency check), implement, and converge (check the code against spec, plan and tasks) ([R17](../../../resources/RESEARCH_LIBRARY.md#r17-github-spec-kit-spec-driven-development)). Command names may change between releases; the phases are what matter. The playbook works the same way with or without that tool.

| Phase | Spec Kit phase | Playbook artefact | Human decision |
| --- | --- | --- | --- |
| Standing principles | constitution | [Agent instruction file](03-context-repositories-and-standards.md#3-the-agent-instruction-file) and [coding standards](03-context-repositories-and-standards.md) | Tech lead approves changes |
| Specify | specify | [Feature spec](../../../templates/FEATURE_SPEC.md) §1–5 | Product owner owns the content |
| Clarify | clarify, checklist | Feature spec §9 (open questions), answered | Product owner marks the spec *Agreed* |
| Design | plan | Design note (section 5.2) | Architect or tech lead chooses the option |
| Slice | tasks | Feature spec §8 and one [task brief](../../../templates/AGENT_TASK_BRIEF.md) per slice | Tech lead approves slices and risk classes |
| Consistency check | analyze | Review of spec, design note and slices together | Tech lead signs off |
| Implement | implement | [Chapter 5](05-build-test-and-review.md) workflows | Approval per risk class |
| Verify | converge | Acceptance criteria checked off in the spec | Product owner accepts the outcome |

## 3. AI-assisted planning

### 3.1 What agents do well, and what humans keep

| Agents can draft | Humans decide |
| --- | --- |
| A first breakdown of an epic into features and slices | Priority, sequencing and what is out of scope |
| A summary of related tickets, incidents and code areas | Which problem is worth solving now |
| A list of affected modules and likely risks (by reading the code) | The risk class of each slice ([chapter 6, §3.1](06-security-tools-and-approval-gates.md#31-classify-the-change)) |
| Questions the spec does not answer | The answers |
| Draft release notes and stakeholder updates | What is communicated, and when |

### 3.2 Planning rules

1. **The spec owner is a person.** An agent may write most of the words; a named product owner owns them.
2. **Plan from the code, not from memory.** Ask the agent to map the impact by reading the repository, and to cite the files it relied on. Check a sample of those citations.
3. **Do not plan with agent speed-ups you have not measured.** Perceived and measured speed can diverge ([C-04](../../../resources/CLAIM_REGISTER.md)). Use the team's own baseline ([Book 06](../../06-quality-productivity-and-roi/README.md)); until one exists, plan as before and measure.
4. **Plan review capacity with the work.** Every slice becomes a PR that a human approves ([chapter 5, §5](05-build-test-and-review.md#5-code-review-at-agent-speed)).

## 4. Requirements analysis with agents

### 4.1 The clarify loop

Give the agent the draft spec, the instruction file and read access to the relevant code. Ask it to report, **without proposing a solution yet**:

| Ask the agent to find | Example finding |
| --- | --- |
| Ambiguous words | "Soon", "large", "users": which users? |
| Missing behaviour | What happens when the input is empty, duplicated or late? |
| Untestable criteria | "Should be fast": what threshold, measured how? |
| Conflicts with the code or other specs | The spec says "per customer", the data model is per account |
| Missing non-functional requirements | Security, privacy, accessibility, observability, data retention |
| Hidden scope | A change that also needs a migration, a new permission or a client approval |

The product owner answers each question in the spec, not in a chat. **Answers that live only in a conversation are invisible to the next agent and the reviewer.**

### 4.2 Acceptance criteria that agents and reviewers can both use

| Rule | Weak | Strong |
| --- | --- | --- |
| Observable | "Reminders work" | "Given an invoice 7 days overdue, when the daily job runs, then one reminder email is queued" |
| One behaviour per criterion | "Send reminders and log them and update the dashboard" | Three separate criteria |
| Includes the unhappy path | Only the success case | "Given the customer has opted out, no reminder is queued" |
| Testable without the author | "Handles errors gracefully" | "Given the email service returns an error, the job retries up to the configured limit and then records a failure" |
| Traceable | Unnumbered bullets | AC1, AC2… referenced by tests, task briefs and the PR |

The Given / When / Then form in the [feature spec](../../../templates/FEATURE_SPEC.md) §3 is the recommended format because it turns directly into tests ([chapter 5, §4.1](05-build-test-and-review.md#41-what-good-looks-like)).

## 5. Architecture design with agents

### 5.1 How to use an agent in design

| Step | Agent | Human (architect or tech lead) |
| --- | --- | --- |
| 1. Map the current state | Reads the code and architecture notes; summarises the modules, data flows and interfaces involved, with file references | Checks the summary against their knowledge |
| 2. Generate options | Drafts two or three options with trade-offs (complexity, risk, reversibility, cost, fit with existing patterns) | Adds options the agent missed; challenges the trade-offs |
| 3. Decide | — | Chooses, and records why |
| 4. Record | Drafts the design note from the decision | Reviews and approves it; it is versioned with the code |

An agent can make a weak option sound convincing. **Ask for the strongest argument against each option, including the one it recommends.**

### 5.2 Design note (lightweight decision record)

Keep it short, in the repository (for example `docs/architecture/decisions/`), and link it from the spec and the task briefs. A minimal structure:

```markdown
# <Decision title>  ·  Status: proposed | accepted | superseded by <link>
Date: <YYYY-MM-DD> · Decider: <name, role> · Spec: <link>

## Context
<The problem and the constraints, in a few sentences. Link the spec.>

## Options considered
1. <Option A>: <trade-offs>
2. <Option B>: <trade-offs>

## Decision
<The chosen option and why. What would make us revisit it.>

## Consequences
<What changes for the code, operations, security and the team.
Interfaces that must now stay stable. Risk-class implications.>
```

Changes to interfaces that other slices depend on are decided here, **before** slicing, so that parallel tasks do not make conflicting decisions ([chapter 2, §5.1](02-agent-architectures-and-orchestration.md#51-orchestration-controls)).

## 6. Slicing into agent-sized tasks

| Rule | Why |
| --- | --- |
| **One slice, one PR, one concern** | Reviewable; revertible ([chapter 5, §3](05-build-test-and-review.md#3-code-generation-working-rules)) |
| **Each slice covers named acceptance criteria** | The reviewer knows what "done" means |
| **Each slice has its own risk class** | Approval follows risk, not the feature ([chapter 6, §3.1](06-security-tools-and-approval-gates.md#31-classify-the-change)) |
| **Separate risky parts into their own slices** | A migration, an auth change or a workflow change is High; isolating it keeps the rest of the feature Medium or Low, and keeps High-risk work human-authored |
| **Interfaces first** | Slices that depend on a shared interface come after the slice that defines it |
| **Within the team's PR size limit** | Review quality falls with size; the limit is the team's own, set in its standards |
| **Only Low and Medium slices are delegated to agents** | High is human-authored; Restricted is not delegated ([task brief](../../../templates/AGENT_TASK_BRIEF.md)) |

## 7. Worked example (fictional)

> Illustrative only. "Invoice reminder service" is the fictional example used in [chapter 3](03-context-repositories-and-standards.md#31-what-goes-in-it). No real organisation or engagement is described.

**Feature:** send a reminder email when an invoice is overdue, and let customers opt out.

**Clarify loop (agent findings, product owner answers):**

| Agent question | Answer recorded in the spec |
| --- | --- |
| "Overdue" from the due date or the invoice date? | Due date, in the customer's time zone |
| How many reminders per invoice? | At most one per 7 days, maximum 3 |
| Is opt-out per customer or per invoice? | Per customer |
| The data model has no opt-out field. Is a migration in scope? | Yes, as a separate slice |
| Does the email contain personal data? | Yes (name, amount): data class *confidential* |

**Acceptance criteria (excerpt, after clarification):**

| ID | Criterion |
| --- | --- |
| AC1 | Given an invoice whose due date has passed in the customer's time zone, when the daily job runs, then it is selected as overdue |
| AC2 | Given a reminder was queued for an invoice in the last 7 days, no new reminder is queued for it |
| AC3 | Given 3 reminders have been queued for an invoice, no further reminder is queued |
| AC4 | The reminder email shows the invoice number, amount, due date and an opt-out link |
| AC5 | The opt-out choice is stored per customer |
| AC6 | Given a signed-in customer, when they turn reminders off in the portal, then AC5's setting is updated and no further reminders are queued |
| AC7 | The selection and queuing run once a day on the existing scheduler |
| AC8 | Given the email service returns an error, the job retries up to the configured limit and then records a failure |

**Design decision (architect):** a daily scheduled job, rather than an event per invoice, because the existing platform already runs scheduled jobs and reminders do not need to be real-time. Recorded in a design note.

**Slices and risk classes** (classified with the [chapter 6 rules](06-security-tools-and-approval-gates.md#31-classify-the-change); each row was checked with `classify()` in [`tools/approval_check.py`](../../../tools/approval_check.py) and its default policy):

| Slice | ACs | Key factors | Class (first rule matched) | Who authors |
| --- | --- | --- | --- | --- |
| 1. Add opt-out field (migration) | AC5 | Touches `migrations/`; medium impact; hard to reverse | **High** (sensitive path) | Human, with agent analysis |
| 2. Opt-out setting in the customer portal | AC5, AC6 | Confidential data; external exposure | **High** (confidential data) | Human, with agent analysis |
| 3. Overdue selection query and tests | AC1–AC3 | Reads confidential data; no exposure | **High** (confidential data) | Human, with agent analysis |
| 4. Reminder email copy (static template text only) | AC4 | Internal data; low impact; easy to reverse; external exposure | **Medium** (external exposure) | Agent, independent reviewer |
| 5. Job scheduling and retry logic, using the existing scheduler (no customer data read) | AC7, AC8 | Internal data; medium impact; no exposure | **Medium** (medium impact) | Agent, independent reviewer |

The example shows a deliberate consequence of the conservative rules in chapter 6: **any slice that touches confidential data is High**, so in this feature most of the work is human-authored and agents help with analysis, tests and the lower-risk slices. A team that wants more delegation should first reduce the data each slice touches (for example, slice 5 schedules the job but never reads customer data), not relax the classification.

## 8. Who does what

| Role | Responsibility |
| --- | --- |
| Product owner | Owns the spec; answers clarify questions in the spec; marks it Agreed; accepts the outcome |
| Architect / tech lead | Owns design notes and decisions; fixes shared interfaces; approves slices and risk classes |
| Developer | Runs the clarify loop and impact mapping with the agent; writes task briefs |
| AI agent | Drafts specs, questions, impact maps, options and briefs; decides nothing |
| Test engineer | Checks that acceptance criteria are testable and cover unhappy paths |
| Security | Confirms data classification and risk classes for slices touching sensitive data or paths |

## 9. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Specs become long documents nobody reads | Keep to the template; link rather than paste; the spec is done when it is testable, not when it is long |
| Agent-drafted specs carry confident but wrong assumptions | Clarify loop; impact mapping from the code, with file citations checked |
| Decisions made in chat are lost | Answers and decisions go into the spec and the design note |
| Spec and code drift apart after delivery | Verify against the spec at the end; update the spec in the same PR when behaviour changes |
| Planning on unmeasured speed-ups | Plan from the team's own baseline ([C-04](../../../resources/CLAIM_REGISTER.md), [Book 06](../../06-quality-productivity-and-roi/README.md)) |

## 10. KPIs

- Share of agent tasks that start from an agreed spec with numbered acceptance criteria
- Clarify questions found before implementation versus defects or rework traced to unclear requirements after it
- Share of AI-assisted PRs needing major rework because the spec was wrong (falling over time)
- Spec-to-code drift found at verification

## 11. Checklist

- [ ] The spec has an owner, a problem statement, behaviour in Given / When / Then form and numbered, testable acceptance criteria
- [ ] The clarify loop ran, and every answer is recorded in the spec
- [ ] Data classification and client involvement are recorded
- [ ] A design note exists for any non-trivial design choice or shared interface
- [ ] Each slice fits one PR, covers named criteria and has a risk class
- [ ] Only Low and Medium slices are delegated to agents
- [ ] Spec, design note and slices were checked for consistency before implementation
- [ ] At the end, every acceptance criterion is checked off against the delivered change

## 12. References

- [R17](../../../resources/RESEARCH_LIBRARY.md#r17-github-spec-kit-spec-driven-development) GitHub Spec Kit: spec-driven development
- [R15](../../../resources/RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025) Effective context engineering (task context as part of the attention budget)
- [Feature spec template](../../../templates/FEATURE_SPEC.md) and [agent task brief template](../../../templates/AGENT_TASK_BRIEF.md)
- [Chapter 6, §3](06-security-tools-and-approval-gates.md#3-human-approval-gates) Risk classes and approval gates
