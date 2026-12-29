# Chapter 1: From Traditional to Agentic SDLC

> **Evidence classes:** the definitions of traditional, AI-assisted and agentic engineering are the playbook's own working definitions ([framework §1](../../../TRANSFORMATION_FRAMEWORK.md#1-core-definitions)). The finding that AI amplifies existing strengths and weaknesses, and is associated with higher throughput and higher instability, comes from DORA 2025 survey research (**E2**, correlational; [C-02, C-03](../../../resources/CLAIM_REGISTER.md)). The stage-by-stage comparison and the readiness conditions are **E3, recommended**. The autonomy ladder in section 5 is **E5, author-proposed**: a framework created for this playbook, not an industry standard.
>
> Covers planned topics 1 (evolution of software development), 2 (traditional SDLC), 3 (AI-assisted SDLC) and 4 (agentic engineering).

## Executive summary

Software development has always moved its constraint. Compilers, version control, automated tests and continuous delivery each removed one bottleneck and exposed the next. AI agents are the latest step: they make *producing* a change cheap, so the constraint moves to *deciding what to build* and *verifying that what was built is right*.

That shift does not improve delivery on its own. DORA's 2025 research describes AI as an amplifier of an organisation's existing strengths and weaknesses, and associates higher AI adoption with higher throughput **and** higher delivery instability ([C-02, C-03](../../../resources/CLAIM_REGISTER.md)). A team with weak tests, slow reviews and unclear requirements will produce more weakly tested, slowly reviewed, unclear work.

This chapter defines the three modes of working, shows how each SDLC stage changes between them, and sets out what must be true before a team moves a workflow from AI-assisted to agentic. The rest of Book 03 supplies the practices for each stage.

## 1. Objectives

After this chapter, an engineering leader can:

1. explain the difference between AI-assisted and agentic engineering in terms of process, roles and controls, not tools;
2. identify, for each SDLC stage, which decisions stay with humans;
3. judge whether a team is ready to make a given workflow agentic, using evidence from the Book 02 assessment;
4. place each workflow on an autonomy ladder and move it up one rung at a time.

## 2. Three modes of working

| | Traditional | AI-assisted | Agentic |
| --- | --- | --- | --- |
| **Who does the work** | Humans do every SDLC activity; tooling automates builds and deployments | Individuals use AI tools (chat, autocomplete, in-editor agents) to speed up their own tasks | Agents carry out multi-step work, from ticket to tested pull request, inside defined guardrails |
| **What humans do** | Everything | The same things, faster | Specify, review, approve, and own the outcome |
| **Process and roles** | Defined for humans | **Unchanged** | Redesigned around human checkpoints and agent work |
| **Controls** | Code review, CI, change management | The same controls, applied to more output | Risk-based approval gates, tool governance, agent identities, audit trails ([chapter 6](06-security-tools-and-approval-gates.md)) |
| **Unit of delegation** | — | A prompt or a snippet | A task brief that fits one reviewable PR ([chapter 5](05-build-test-and-review.md#3-code-generation-working-rules)) |
| **Typical failure** | Slow delivery | Faster output that overloads review; local speed-ups that do not reach customers | Plausible but wrong changes at volume; agents acting beyond their remit |

Definitions follow [framework §1](../../../TRANSFORMATION_FRAMEWORK.md#1-core-definitions). An **AI-native organisation** goes one step further: its whole operating model, not just its SDLC, is designed around human-agent collaboration. That is the subject of Books 04, 07 and 08, not this book.

**The mode is a property of a workflow, not of a company.** One team can run bug fixing agentically, feature work AI-assisted, and database migrations traditionally. That is not a maturity failure. It is the right answer when the controls differ by workflow (framework §9: autonomy follows the controls actually in place).

## 3. How each SDLC stage changes

The table shows, for each stage, what changes and which decision stays with a named human in every mode. Chapter references point to the practices.

| Stage | Traditional | AI-assisted | Agentic | Decision that stays human | Practices |
| --- | --- | --- | --- | --- | --- |
| **Plan** | Backlog grooming by people | AI drafts stories, summaries and breakdowns for a person to edit | Agents analyse a spec, propose slices and flag gaps and conflicts | What to build, in what order, and why | [Chapter 4](04-spec-driven-planning-requirements-and-design.md) |
| **Requirements** | Written by product and engineering | AI helps word them | Agents interrogate the spec for ambiguity and propose testable acceptance criteria | Which criteria are accepted | [Chapter 4](04-spec-driven-planning-requirements-and-design.md#4-requirements-analysis-with-agents) |
| **Design** | Architect and team | AI explains code and suggests options | Agents map the impact on the codebase and draft options with trade-offs | Which design is chosen; recorded in a decision record | [Chapter 4](04-spec-driven-planning-requirements-and-design.md#5-architecture-design-with-agents) |
| **Build** | Engineers write code | Engineers write code with completions and chat | Agents implement a briefed slice with tests, in a small diff | Whether the plan is right, before code is written | [Chapter 5](05-build-test-and-review.md#2-the-lifecycle-of-an-agent-produced-change) |
| **Test** | Engineers and testers | AI suggests tests | Agents generate and run tests in their loop | Whether the tests express the intended behaviour | [Chapter 5](05-build-test-and-review.md#4-testing-and-validation) |
| **Review** | Peer review | Peer review of more code | AI first-pass review on every PR, then risk-based human review | Whether the change ships; **an agent never approves** | [Chapter 5](05-build-test-and-review.md#5-code-review-at-agent-speed), [chapter 6](06-security-tools-and-approval-gates.md#3-human-approval-gates) |
| **Integrate and deploy** | CI/CD pipeline | Unchanged | Same pipeline, with gates tuned for higher change volume | Release decisions for High-risk changes | [Chapter 7](07-cicd-deployment-monitoring-and-failure-handling.md#3-deployment) |
| **Operate** | On-call engineers | AI helps read logs | Agents triage alerts, correlate signals and propose a diagnosis | Remediation in production | [Chapter 7](07-cicd-deployment-monitoring-and-failure-handling.md#6-incident-investigation-workflow) |

Two patterns stand out:

1. **The decision column barely changes across modes.** What changes is how much preparation reaches the human before the decision. That is why accountability can stay with people (framework principle P3) even as agents do more of the work.
2. **Every stage moves effort from doing to checking.** Planning becomes checking a proposed breakdown; building becomes checking a plan and a diff; operating becomes checking a diagnosis. Teams that do not plan review and verification capacity simply move their bottleneck (Book 02 D4.5).

## 4. What actually shifts: the constraint

```mermaid
flowchart LR
    subgraph T[Traditional]
        direction TB
        T1[Specify] --> T2[Write code<br/>main constraint] --> T3[Verify]
    end
    subgraph A[Agentic]
        direction TB
        A1[Specify<br/>constraint] --> A2[Agent writes code<br/>cheap] --> A3[Verify<br/>constraint]
    end
    T -->|agents make producing a change cheap| A
```

*How to read it:* in traditional delivery, writing code is the expensive step. With agents, producing a candidate change becomes cheap, and the expensive steps are the ones on either side: a specification clear enough to implement, and verification strong enough to trust the result.

Practical consequences, each developed later in this book:

| Consequence | Why | Where |
| --- | --- | --- |
| Specifications become engineering artefacts | A vague task produces a plausible but wrong change, faster | [Chapter 4](04-spec-driven-planning-requirements-and-design.md) |
| Repository context becomes infrastructure | An agent can only use what it can see | [Chapter 3](03-context-repositories-and-standards.md) |
| Tests become the contract | They are how people trust output they did not write | [Chapter 5, §4](05-build-test-and-review.md#4-testing-and-validation) |
| Review capacity becomes a planned resource | More changes reach the same reviewers | [Chapter 5, §5](05-build-test-and-review.md#5-code-review-at-agent-speed) |
| Approval depends on risk, not on task type | Review effort goes where the risk is | [Chapter 6, §3](06-security-tools-and-approval-gates.md#3-human-approval-gates) |
| Measurement must be objective | Developers' own sense of being faster can be wrong: in METR's 2025 study of 16 experienced open-source developers, they took 19% longer with early-2025 tools while believing they were about 20% faster ([C-04](../../../resources/CLAIM_REGISTER.md); small sample, specific setting, not to be generalised) | [Book 06](../../06-quality-productivity-and-roi/README.md) |

## 5. The autonomy ladder (per workflow)

> **E5, author-proposed.** A way to describe and plan how much a single workflow is delegated. It is not a maturity level and not an industry standard. It complements the risk classes in [chapter 6](06-security-tools-and-approval-gates.md#3-human-approval-gates): the rung says *how a workflow runs*; the risk class of each change says *who must approve it*.

| Rung | Name | What the agent does | What the human does | Example |
| --- | --- | --- | --- | --- |
| **A0** | None | Nothing | Everything | Database migrations in a team without rollback tooling |
| **A1** | Suggest | Answers questions and suggests code in the editor | Writes, commits and owns every line | Exploring an unfamiliar module |
| **A2** | Draft | Produces a change in the engineer's local workspace | Reviews the diff, commits it and opens the PR | A refactor the engineer supervises step by step |
| **A3** | Propose | Works from a task brief, opens a PR with tests and disclosure | Checks the plan; approves per risk class | Feature slices in well-tested modules ([chapter 5, §6.1](05-build-test-and-review.md#61-feature-development)) |
| **A4** | Triggered | Starts work on an event or schedule (an alert, a failing build, a dependency update) and opens a PR or a diagnosis | Approves per risk class; owns the trigger and its scope | Dependency patches; flaky-test triage; alert diagnosis |

There is **no rung where an agent merges or deploys a change by itself.** In every rung, a human approves according to the change's risk class, and High-risk changes are human-authored ([chapter 6, §3.2](06-security-tools-and-approval-gates.md#32-approval-requirements-per-class)). This is the playbook's position for v1 (fully autonomous ticket-to-merge for non-trivial changes is listed as **E4, experimental** in the [research library](../../../resources/RESEARCH_LIBRARY.md#evidence-classes)).

**Move one rung at a time, and only with evidence.** A workflow moves up when the readiness conditions in section 6 are met for that workflow and a measured pilot shows that quality and stability have not degraded (framework principles P4, P5 and P6). It moves down when they degrade.

## 6. Readiness: before a workflow becomes agentic (A3 or A4)

These conditions are the minimum for moving a workflow to A3 or A4. Each maps to a Book 02 sub-capability, so the assessment produces the evidence. **Control conditions** (marked ●) must be met before the move; the others can be improved during a pilot, but must be measured.

| # | Condition | Evidence | Book 02 | Control? |
| --- | --- | --- | --- | --- |
| 1 | An AI acceptable-use policy and an approved tool list exist | Policy document; tool list | D2.1 | ● |
| 2 | Data classification and privacy rules apply to the repositories and systems involved | Classification register | D2.2 | ● (pilot gate) |
| 3 | Client and contractual AI constraints are recorded, if any client code, data or systems are involved | Constraint register; client approval references | D2.3 | ● (pilot gate) |
| 4 | Accountability and autonomy-by-risk rules are defined and enforced for the workflow | Approval policy; [approval check](../../../tools/approval_check.py) in CI | D2.4, D4.3 | ● (pilot gate) |
| 5 | An agent threat model exists for the workflow, and its tools are registered with least privilege | Threat model ([chapter 6, §1](06-security-tools-and-approval-gates.md#1-security-threat-model-for-coding-agents)); [tool access register](../../../templates/TOOL_ACCESS_REGISTER.md) | D6.3, D5.3 | ● (pilot gate) |
| 6 | Agents use company identities, with logged access to models and tools | Identity and gateway configuration | D5.2 | ● |
| 7 | The repositories are agent-ready (instruction file, headless build and tests, sensitive paths declared) | [Agent-ready checklist](03-context-repositories-and-standards.md#4-agent-ready-repository-checklist) | D4.2 | |
| 8 | Work is done in small batches under branch protection | Repository settings; PR size distribution | D4.4 | |
| 9 | Review capacity is planned and review wait time is measured | Review metrics | D4.5 | |
| 10 | A baseline exists for the workflow's delivery and quality metrics | Baseline report | D7.1 ([Book 06](../../06-quality-productivity-and-roi/README.md)) | |

Conditions 2–5 are the same four **pilot gates** as in Book 02 ([chapter 1, rule 8](../../02-ai-maturity-assessment/chapters/01-assessment-model.md)): a score of L2 or below on D2.2, D2.3, D2.4 or D6.3 blocks the corresponding pilot in that unit, whatever the dimension median. If any control condition is not met, the workflow stays at A2 or below.

## 7. Common misconceptions

| Misconception | Reality |
| --- | --- |
| "Agentic means autonomous." | In this playbook, agentic means agents do multi-step work **inside guardrails**, with humans specifying, reviewing and approving. |
| "Buying licences makes us agentic." | Tools change the AI-assisted mode. The agentic mode needs changed process, roles and controls (section 2). |
| "A higher maturity score lets agents do more." | No maturity score authorises autonomy by itself ([framework §9](../../../TRANSFORMATION_FRAMEWORK.md#9-governance-gates-for-agent-autonomy)). Autonomy follows the controls in place for that workflow. |
| "If developers feel faster, we are faster." | Perceived speed and measured speed can diverge ([C-04](../../../resources/CLAIM_REGISTER.md)). Measure against a baseline. |
| "More AI-generated code is progress." | Lines of code generated is not a measure of value. Measure delivery, quality and outcomes ([chapter 5, §9](05-build-test-and-review.md#9-kpis)). |

## 8. Who does what

| Role | Responsibility in this chapter |
| --- | --- |
| Engineering leader (CTO, VP Engineering) | Sets the position on autonomy; approves moving a workflow to A3 or A4 |
| Engineering manager | Maintains the per-team list of workflows and their rungs; plans review capacity |
| Tech lead | Makes repositories agent-ready; proposes rung changes with evidence |
| Security | Confirms the control conditions (section 6) for each workflow |
| Enablement hub | Owns the autonomy ladder and readiness conditions as a standard; collects pilot results |

## 9. KPIs

- Workflows per team at each rung, and the evidence recorded for each move
- For each workflow that moved up: change lead time, change fail rate and deployment rework rate against the baseline (DORA metric names, [C-08](../../../resources/CLAIM_REGISTER.md))
- Review wait time before and after the move
- Workflows moved down a rung, and why (a healthy sign that the rule is applied)

## 10. Checklist

- [ ] Each team lists its main workflows and the current rung of each
- [ ] Every proposed move to A3 or A4 shows the ten readiness conditions with evidence, and all control conditions are met
- [ ] A baseline exists before the move, and a measured pilot follows it
- [ ] No workflow lets an agent merge or deploy
- [ ] The decision to move (or not) is recorded with its reason

## 11. References

- [R1](../../../resources/RESEARCH_LIBRARY.md#r1-dora-state-of-ai-assisted-software-development-2025) DORA, State of AI-assisted Software Development 2025
- [R3](../../../resources/RESEARCH_LIBRARY.md#r3-metr-randomised-controlled-trial-july-2025) METR randomised controlled trial, July 2025
- [R16](../../../resources/RESEARCH_LIBRARY.md#r16-building-effective-agents-anthropic-2024) Building effective agents (workflows versus agents)
- [R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide) DORA software delivery metrics
- [Framework §1, §3, §9](../../../TRANSFORMATION_FRAMEWORK.md#9-governance-gates-for-agent-autonomy) Definitions, principles and governance gates
