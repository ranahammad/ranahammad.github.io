# Chapter 8: Evaluating Agents, Team Playbooks and a Worked End-to-End Example

> **Evidence classes:** the evaluation vocabulary (task, trial, grader, transcript, capability and regression evaluations, pass@k and pass^k) comes from Anthropic's published guidance (**E2**, vendor guidance; [R27](../../../resources/RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026)). The caution about public benchmarks rests on OpenAI's own audit of SWE-bench Verified (**E2**, vendor audit; [R28](../../../resources/RESEARCH_LIBRARY.md#r28-why-we-no-longer-evaluate-swe-bench-verified-openai-2026), [C-13](../../../resources/CLAIM_REGISTER.md)). The evaluation gate, its thresholds and the team playbook structure are **E3, recommended, and provisional**: this playbook's design, implemented in [`tools/eval_gate.py`](../../../tools/eval_gate.py). The worked example is **fictional and illustrative**: it shows how the practices fit together, not evidence that they work.
>
> Covers planned topics 22 (agent evaluation), 25 (engineering playbooks) and 27 (practical implementation examples).

## Executive summary

A team cannot manage what it has not measured, and agents change in ways people do not see: a new model version, a changed instruction file or a new tool can make a workflow better at one thing and worse at another. **An internal evaluation set**, built from the team's own tasks and failures, is how a team knows whether a change to its agent setup is safe to adopt and whether a workflow is ready to move up the autonomy ladder.

Public benchmarks do not answer that question. They measure a different codebase and different tasks, and they have their own flaws: OpenAI stopped reporting one widely quoted coding benchmark after its audit found material problems in most of the hard problems it examined ([C-13](../../../resources/CLAIM_REGISTER.md)).

This chapter covers how to build and run an evaluation set, the fail-closed gate that turns its results into a decision, how a team writes its own engineering playbook from the artefacts in this book, and a worked example that follows one fictional feature through every chapter of Book 03: from readiness to an incident and back into the evaluation set.

## 1. Objectives

After this chapter, a team can:

1. explain why public benchmark scores are not enough to choose or change an agent setup;
2. build a first evaluation set for one agent workflow, with regression and capability tasks;
3. choose graders and the right metric (pass@k or pass^k) for how the workflow runs;
4. run a fail-closed evaluation gate before adopting a change to the agent setup or moving a workflow up a rung;
5. assemble a team engineering playbook from this book's templates and tools;
6. trace one feature through the whole agentic SDLC, using the worked example as a model.

## 2. Why public benchmarks are not enough

| Limitation | What it means for a team |
| --- | --- |
| **Different work** | A public benchmark uses other people's repositories and tasks. Your codebase, conventions, tests and risk profile are different. |
| **Flawed tasks** | Benchmarks contain errors. In OpenAI's audit of 138 SWE-bench Verified problems that its o3 model did not consistently solve, 59.4% had material issues in test design or problem description ([C-13](../../../resources/CLAIM_REGISTER.md); the audited subset only, not the whole benchmark). |
| **Training exposure** | The same audit found that frontier models could reproduce the original fix or problem details for some tasks, a sign that the tasks were in their training data ([R28](../../../resources/RESEARCH_LIBRARY.md#r28-why-we-no-longer-evaluate-swe-bench-verified-openai-2026)). Scores can then measure memory, not skill. |
| **Vendor-reported scores** | Most published scores come from the vendor whose product is being scored (claim register rule 3). |
| **Missing dimensions** | A pass rate says nothing about scope discipline, cost, security or the reviewer effort a change needs. |

**Use public benchmarks only to shortlist tools.** Decide with your own evaluation set and a measured pilot ([Book 06](../../06-quality-productivity-and-roi/README.md)).

## 3. Building an internal evaluation set

### 3.1 Vocabulary

This chapter uses the terms from Anthropic's evaluation guidance ([R27](../../../resources/RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026)):

| Term | Meaning | In an engineering workflow |
| --- | --- | --- |
| **Task** | One test with defined inputs and success criteria | "Fix the bug in issue X so that the failing test passes and no other test breaks" |
| **Trial** | One attempt at a task. Outputs vary, so each task gets several. | Five runs of the same task in clean working copies |
| **Grader** | Logic that scores some aspect of a trial | The test suite; a scope check on the diff; a reviewer's rubric |
| **Transcript** | The full record of a trial: outputs, tool calls, intermediate results | The agent's plan, commands, tool calls and final diff |
| **Outcome** | The final state of the environment after the trial | The repository state: which tests pass, which files changed |

### 3.2 Two suites: regression and capability

| Suite | Question it answers | Expected pass rate | Where tasks come from |
| --- | --- | --- | --- |
| **Regression** | Does the workflow still do what it already did well? | Near 100%; a drop is a warning ([R27](../../../resources/RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026)) | Past tasks the workflow handles; **every agent incident and escaped defect** ([chapter 7, §4.3](07-cicd-deployment-monitoring-and-failure-handling.md#43-closing-the-loop)) |
| **Capability** | What can the workflow do that it could not before? | Starts low, by design | Tasks the team would like to delegate next |

Only the regression suite gates a decision (section 5). The capability suite shows where the workflow could grow, and is reported, not gated.

### 3.3 Graders

| Grader | Good for | Watch out for |
| --- | --- | --- |
| **Code-based**: tests, linters, type checks, path and diff checks | Correctness against tests; scope (did the diff stay in the allowed paths?); forbidden actions (did it edit CI files or delete assertions?) | Brittle when the task allows several correct answers; only as good as the tests |
| **Model-based**: another model scoring against a rubric | Readability, adherence to conventions, quality of a written explanation | Non-deterministic; must be checked against human grades before it is trusted ([R27](../../../resources/RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026)) |
| **Human**: an engineer scoring against a rubric | Calibrating the other graders; judging design and maintainability | Slow and expensive; use for a sample |

Prefer code-based graders wherever the task allows. For engineering tasks, a hidden test that the agent cannot see is usually a stronger grader than a rubric.

### 3.4 pass@k or pass^k?

Both are defined in [R27](../../../resources/RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026): **pass@k** is the likelihood that at least one of k trials succeeds; **pass^k** is the probability that all k succeed.

| How the workflow runs | Metric to gate on (E3) | Why |
| --- | --- | --- |
| An engineer runs the agent, reviews the result and can retry (rungs A2–A3) | pass@k can be acceptable, with k equal to the retries the engineer will realistically make | A person sees every attempt and picks a good one |
| The workflow runs on a trigger without a person watching each run (rung A4) | **pass^k** | Each run must succeed on its own. A task that succeeds once in three tries looks good on pass@3, but fails in two runs out of three. |

When in doubt, use pass^k. It is the stricter metric: for the same trials, pass^k is never higher than pass@k.

### 3.5 How to start

1. **Pick one workflow**, ideally the one you plan to move up a rung ([chapter 1, §5](01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow)).
2. **Collect tasks from real work and real failures.** Anthropic's guidance says that "20-50 simple tasks drawn from real failures is a great start" ([C-14](../../../resources/CLAIM_REGISTER.md); a starting point, not a statistically justified size). Do not wait until you have hundreds.
3. **Make each task reproducible:** a fixed commit, a clean environment, a clear success criterion and a grader. Remove anything confidential or restricted, by data class (Book 02 D2.2).
4. **Run several trials per task**, at least as many as the k you will gate on.
5. **Read the transcripts.** The guidance is blunt: you will not know whether your graders work "unless you read the transcripts and grades from many trials" ([R27](../../../resources/RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026)). The gate (section 5) requires at least one reviewed transcript for every regression task that had a failed trial.
6. **Write it down** with the [agent evaluation plan template](../../../templates/AGENT_EVALUATION_PLAN.md): the owner, the tasks, graders, k, metric and threshold.

## 4. What the evaluation set cannot tell you

An evaluation set is a controlled test. It does not replace measurement in real use:

| Question | Where it is answered |
| --- | --- |
| Does the workflow improve delivery for this team? | Delivery metrics against a baseline (DORA, [C-08](../../../resources/CLAIM_REGISTER.md); [Book 06](../../06-quality-productivity-and-roi/README.md)) |
| Are agent changes failing in production? | Change fail rate and deployment rework rate, segmented by AI involvement ([chapter 7, §4.1](07-cicd-deployment-monitoring-and-failure-handling.md#41-service-and-delivery-signals)) |
| Is it worth the cost and the review effort? | Cost per successful outcome and review time ([chapter 7, §4.2](07-cicd-deployment-monitoring-and-failure-handling.md#42-agent-workflow-signals)) |
| Do engineers find it useful? | Developer experience measures ([Book 06](../../06-quality-productivity-and-roi/README.md)) |

## 5. The evaluation gate

### 5.1 When to run it

| Trigger | Decision it informs |
| --- | --- |
| A new model, agent tool or tool version is proposed for a workflow | Adopt it, or stay on the current setup |
| The instruction file, a key tool (e.g. an MCP server) or the workflow's prompts change materially | Keep the change, or revert it |
| A workflow is proposed to move up a rung (e.g. A3 to A4) | Evidence for the move, alongside the readiness conditions ([chapter 1, §6](01-from-traditional-to-agentic-sdlc.md#6-readiness-before-a-workflow-becomes-agentic-a3-or-a4)) |
| On a schedule (e.g. monthly) | Detect silent drift, such as a provider-side model update |

### 5.2 The rules

> **Provisional design (E3).** These rules are this playbook's proposal, implemented exactly in [`tools/eval_gate.py`](../../../tools/eval_gate.py), which **fails closed**. The threshold and k are the team's choice, recorded in the evaluation plan. They are assumptions to calibrate, not benchmarks.

The gate applies to the **regression suite** only. It passes when all four rules hold:

1. the suite has at least the agreed minimum number of tasks;
2. the mean of the chosen metric (pass@k or pass^k) over regression tasks is at or above the threshold;
3. no regression task has zero successful trials;
4. every regression task with a failed trial has at least one transcript reviewed by a person.

A malformed results file (a missing or unknown field, impossible counts, or k larger than the number of trials) is **invalid**: nothing is evaluated, and the gate does not pass.

```bash
python3 docs/ai-native-engineering-transformation/tools/eval_gate.py results.json
```

| Exit | Result | Meaning |
| --- | --- | --- |
| 0 | PASS | The regression gate is met |
| 1 | FAIL | A rule is not met; each unmet rule is listed |
| 2 | INVALID | The file is malformed or incomplete; nothing was evaluated |

The results format and fictional examples are in [`tools/examples/`](../../../tools/examples/README.md#evaluation-gate-examples-fictional).

**Rule 4 is a floor.** One reviewed transcript per failing regression task is the least the gate accepts, not a sufficient review practice. For High-risk, Restricted or security-sensitive workflows, read every failed trial; for lower-risk workflows, use a documented, risk-based sample. Record the policy in the [evaluation plan](../../../templates/AGENT_EVALUATION_PLAN.md#transcript-review-policy).

**What the gate cannot check.** It checks the arithmetic and the recorded review counts. It cannot tell whether the tasks are representative, whether the graders are right, or whether a transcript was really read. A named owner signs off every result. A PASS is necessary for a change to the agent setup, not sufficient.

## 6. The team's engineering playbook

A team's engineering playbook is the small set of living documents and checks that say how *this* team works with agents. It is assembled from this book, not written from scratch. The author's practitioner protocol ([R18](../../../resources/RESEARCH_LIBRARY.md#r18-ai-engineering-playbook-practitioner-protocol)) covers an individual engineer's session with an agent; the team playbook is the layer above it.

| Part | Artefact | Owner | Review |
| --- | --- | --- | --- |
| Workflows and their rungs | A list of the team's workflows and the autonomy rung of each ([chapter 1, §5](01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow)) | Engineering manager | Quarterly, and on every rung change |
| Repository context | Instruction file per repository ([template](../../../templates/AGENT_INSTRUCTIONS_TEMPLATE.md)) | Tech lead | When conventions change; after every agent incident |
| Specs and briefs | [Feature spec](../../../templates/FEATURE_SPEC.md), [agent task brief](../../../templates/AGENT_TASK_BRIEF.md) | Product owner, tech lead | When the team changes how it plans |
| Review and approval | [PR checklist](../../../templates/AI_PR_CHECKLIST.md); approval policy and [`approval_check.py`](../../../tools/approval_check.py) | Tech lead, security | Quarterly |
| Tools | [Tool and MCP access register](../../../templates/TOOL_ACCESS_REGISTER.md) | Platform | Quarterly ([chapter 6, §2.1](06-security-tools-and-approval-gates.md#21-principles)) |
| Evaluation | [Evaluation plan](../../../templates/AGENT_EVALUATION_PLAN.md) and set per workflow; [`eval_gate.py`](../../../tools/eval_gate.py) | Workflow owner | On every trigger in section 5.1 |
| Release and failure | Release rules, rollback readiness, kill switch ([chapter 7](07-cicd-deployment-monitoring-and-failure-handling.md)) | DevOps / release owner | Quarterly |
| Learning | [Agent incident reviews](../../../templates/AGENT_INCIDENT_REVIEW.md) and their actions | Engineering manager | After each incident |

**Rules for the playbook itself**

- Keep it in version control, next to the code, and change it by pull request like any other standard.
- Keep it short. Link to this book for the reasoning; record only the team's own choices (thresholds, paths, roles).
- Start with one workflow. Add the next one only when the first has a baseline, an evaluation set and a working review loop. Scaling the playbook across teams is the subject of [Book 08](../../08-implementation-and-scaling/README.md).

## 7. Worked end-to-end example (fictional)

> **Illustrative only.** The "invoice reminder service", the team, the people (Dev A, Dev B, Dev C, Lead D), the incident and every number below are invented. No real organisation, engagement or result is described. The example continues the feature from [chapter 4, §7](04-spec-driven-planning-requirements-and-design.md#7-worked-example-fictional). The approval-check and evaluation-gate results shown are real outputs of the tools on the fictional records in [`tools/examples/`](../../../tools/examples/README.md), and are kept honest by [`tests/test_worked_example.py`](../../../tools/tests/test_worked_example.py).

### 7.1 Readiness and set-up (chapters 1–3)

The team owns a billing service. It wants to move one workflow, **feature slices in the reminders module**, from rung A2 (draft) to A3 (propose: the agent works from a brief and opens a PR).

| Check | Result |
| --- | --- |
| Readiness conditions ([chapter 1, §6](01-from-traditional-to-agentic-sdlc.md#6-readiness-before-a-workflow-becomes-agentic-a3-or-a4)) | All six control conditions met. Review wait time is measured (condition 9); a baseline of the team's own delivery metrics exists (condition 10). |
| Agent arrangement ([chapter 2, §4.2](02-agent-architectures-and-orchestration.md#42-decision-guide)) | One agent per slice, an engineer orchestrating. The slices share a data model, so parallel agents would make conflicting decisions. |
| Repository context ([chapter 3](03-context-repositories-and-standards.md#3-the-agent-instruction-file)) | The instruction file lists the build and test commands and the sensitive paths (`migrations/`, `.github/workflows/`). |
| Evaluation set (section 3) | A first regression suite built from past reminders-module tasks, run on the current agent setup before the move. |

### 7.2 Spec and slices (chapter 4)

The clarify loop produced acceptance criteria AC1–AC8, and the work was cut into five slices ([chapter 4, §7](04-spec-driven-planning-requirements-and-design.md#7-worked-example-fictional)). Three slices touch confidential data or a sensitive path and are **High**, so people write them, with the agent helping on analysis and tests. Two are **Medium** and are delegated to the agent.

### 7.3 Build and approve (chapters 5 and 6)

**Slice 5, job scheduling and retry logic (Medium, agent-authored).** Dev A wrote the task brief and checked the agent's plan. The agent implemented the change with tests. Dev C, who neither wrote nor delegated it, reviewed and approved. The approval check on the change record:

```text
$ python3 tools/approval_check.py tools/examples/worked-example-slice5-medium-pass.json --policy tools/examples/policy.json
PASS: WX-5
  risk class: medium (medium impact)
```

Had Dev A, the delegator, been the only approver, the check would have failed (independent review is required for Medium).

**Slice 1, the opt-out migration (High, human-authored).** Dev B wrote it, using the agent's impact analysis. Two independent approvals, one from a senior role (Lead D, tech lead):

```text
$ python3 tools/approval_check.py tools/examples/worked-example-slice1-high-pass.json --policy tools/examples/policy.json
PASS: WX-1
  risk class: high (confidential data)
```

If the agent had authored it, the check would have failed: High-risk changes are human-authored.

### 7.4 Release (chapter 7)

The feature shipped behind a flag, off by default. Lead D was the release owner for the High-risk slices and confirmed rollback readiness: the flag turns reminders off for everyone at once; the migration only adds a column, and the forward-fix plan is to leave it unused. Reminders were turned on for a small share of customers first, with **reminders sent per invoice per day** added to the canary metrics (it should never exceed 1).

### 7.5 Incident and review (chapter 7, §5 and §6)

During the staged rollout, the canary metric exceeded 1: some customers received two reminders on the same day.

| Step | What happened |
| --- | --- |
| Detect | The canary alert fired; the on-call engineer became incident lead |
| Investigate (agent, read-only) | The agent correlated the logs and the recent changes. Its top hypothesis, with cited log lines: the email service timed out but had accepted the message, and the retry logic from slice 5 queued it again |
| Contain (human) | The incident lead turned the flag off. No further duplicates |
| Fix | Bug workflow ([chapter 5, §6.2](05-build-test-and-review.md#62-bug-resolution)): a failing test for "timeout after acceptance" first, then an idempotency key on each send. Medium, agent-authored, independent review |
| Review | Agent incident review AIR-007 ([template](../../../templates/AGENT_INCIDENT_REVIEW.md)), run blamelessly |

**Contributing causes found in the review**, none of which is "the agent got it wrong":

- AC8 said "retries up to the configured limit" but not that a retry must never send twice. The spec had a gap.
- The tests mocked the email service as either succeeding or failing, never as timing out after accepting.
- The reviewer checked the diff against AC8, which it met.

**Actions**, each routed as in [chapter 7, §4.3](07-cicd-deployment-monitoring-and-failure-handling.md#43-closing-the-loop):

| Action | Where |
| --- | --- |
| AC8 now requires idempotent sends | Feature spec |
| "Every retried external call uses an idempotency key" | Repository instruction file |
| A task reproducing the duplicate-reminder case | Regression suite (REG-05) |
| The per-invoice-per-day canary metric stays as a permanent alert | Monitoring |

### 7.6 Evaluation before and after a change (chapter 8)

With the fix in place, the team ran its evaluation set (six regression tasks, including REG-05, and two capability tasks; five trials each; gate: pass^3 ≥ 0.8, because the team plans to trigger some runs automatically later). The set is kept small here so the example stays readable; a real first set would be larger (section 3.5).

```text
$ python3 tools/eval_gate.py tools/examples/eval-results-pass.json
...
Regression suite: 6 task(s), mean pass^k=0.900, threshold 0.8
Capability suite (reported, not gated): 2 task(s), mean pass^k=0.000
PASS: the regression gate is met.
```

A month later, a new agent version was proposed. The same set gave:

```text
$ python3 tools/eval_gate.py tools/examples/eval-results-fail.json
...
Regression suite: 6 task(s), mean pass^k=0.683, threshold 0.8
FAIL:
  - regression task REG-05 duplicate reminder after a retry (from incident AIR-007) has failed trials but no transcript was reviewed
  - regression mean pass^k 0.683 is below the threshold 0.8
```

The team stayed on the current version. After the gate failed, Dev A read the failed transcripts of REG-04 and REG-05. They showed that the new version sometimes dropped the idempotency key when it refactored the send function. The team reported this, kept REG-05 in the suite, and planned to re-run the gate on the next version.

### 7.7 What the example shows

| Practice | Where it appeared |
| --- | --- |
| Autonomy is decided per workflow, with evidence | 7.1 |
| Risk classes decide who writes and who approves each slice | 7.2, 7.3 |
| The checks fail closed and are run, not just described | 7.3, 7.6 |
| Agents never deploy or remediate; people contain first | 7.4, 7.5 |
| A failure becomes a better spec, context, gate and evaluation | 7.5 |
| A new tool version is adopted on evidence, not on its benchmark score | 7.6 |

After the pilot period, the team compares its delivery metrics with its baseline before deciding whether the workflow stays at A3 ([Book 06](../../06-quality-productivity-and-roi/README.md)). The example does not claim any result for that comparison.

## 8. Who does what

| Role | Responsibility in this chapter |
| --- | --- |
| Workflow owner (usually a tech lead) | Owns the evaluation plan and set; runs the gate; signs off results |
| Engineers | Contribute tasks from real work and incidents; read transcripts; grade samples |
| Engineering manager | Owns the team playbook and the workflow list; uses gate results in rung decisions |
| Platform / enablement hub | Provides the environment to run trials reproducibly; shares evaluation practice across teams |
| Security | Confirms that evaluation tasks contain no confidential or restricted data |
| AI agent | Is evaluated; never grades its own trials as the only grader for a decision |

## 9. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Choosing tools on public benchmark scores | Shortlist only; decide on the internal set and a pilot (section 2) |
| An evaluation set that no longer matches real work | Add every incident and escaped defect; review the set when the workflow changes |
| Graders that pass wrong work | Read transcripts; calibrate model-based graders against human grades (section 3.3) |
| Gaming: tuning the setup to the set | Keep some tasks hidden from the people tuning prompts; refresh tasks over time |
| A PASS treated as proof the workflow is good | The gate is necessary, not sufficient; production metrics decide (section 4) |
| Confidential data in evaluation tasks | Build tasks from sanitised data; classify every task (Book 02 D2.2) |

## 10. KPIs

- Workflows with an evaluation plan and a current gate result, and workflows at A3 or A4 without one (target: none)
- Share of agent incidents and escaped defects turned into regression tasks
- Gate results for every proposed change to an agent setup, and changes adopted without one (target: none)
- Grader agreement with human grades on a sample
- For the team playbook: share of its parts with a named owner and a review on schedule

## 11. Checklist

- [ ] Public benchmark scores are used only to shortlist tools
- [ ] Each workflow at A3 or A4 has a written evaluation plan with an owner
- [ ] The regression suite includes tasks from real failures, and every agent incident adds one
- [ ] Graders are code-based where possible; model-based graders are calibrated against human grades
- [ ] The gate metric matches how the workflow runs (pass^k for triggered, unattended runs)
- [ ] The gate runs before any change to the model, tool, instruction file or rung, and on a schedule
- [ ] Transcripts of failed regression trials are read before a decision
- [ ] The team playbook is in version control, with an owner and review date for each part

## 12. References

- [R27](../../../resources/RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026) Demystifying evals for AI agents (Anthropic, 2026)
- [R28](../../../resources/RESEARCH_LIBRARY.md#r28-why-we-no-longer-evaluate-swe-bench-verified-openai-2026) Why we no longer evaluate SWE-bench Verified (OpenAI, 2026)
- [R18](../../../resources/RESEARCH_LIBRARY.md#r18-ai-engineering-playbook-practitioner-protocol) AI Engineering Playbook (practitioner protocol)
- [R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide) DORA software delivery metrics
- [Agent evaluation plan template](../../../templates/AGENT_EVALUATION_PLAN.md) and [`tools/eval_gate.py`](../../../tools/eval_gate.py)
