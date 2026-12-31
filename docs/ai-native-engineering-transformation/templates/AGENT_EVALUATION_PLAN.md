# Agent Evaluation Plan Template

One plan per agent workflow. It records what is evaluated, how, and what result allows a decision. Guidance: [Book 03, chapter 8](../books/03-agentic-engineering/chapters/08-evaluating-agents-and-worked-example.md#3-building-an-internal-evaluation-set). The gate is run with [`tools/eval_gate.py`](../tools/eval_gate.py).

> Thresholds, k and the minimum number of tasks are the team's own choices. They are **assumptions to calibrate, not benchmarks.** Keep evaluation tasks free of confidential and restricted data.

| Field | Value |
| --- | --- |
| Workflow (and current rung, A0–A4) | |
| Owner (signs off every result) | |
| Agent setup under test (model, tool and version, instruction-file revision, MCP servers) | |
| Decision this plan supports (adopt a change / move a rung / scheduled check) | |
| Last run and result (PASS / FAIL / INVALID) | |

## 1. Tasks

| Task ID | Suite (regression / capability) | Source (past task, incident ID, escaped defect, planned work) | Fixed starting point (commit, environment) | Success criterion | Data class |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

- Every agent incident and escaped defect for this workflow adds a regression task.
- Start small: real tasks and real failures matter more than volume ([C-14](../resources/CLAIM_REGISTER.md)).

## 2. Graders

| Task ID(s) | Grader type (code / model / human) | What it checks (tests, scope of the diff, forbidden actions, rubric) | Calibrated against human grades? |
| --- | --- | --- | --- |
| | | | |

## 3. Gate

| Setting | Value | Reason |
| --- | --- | --- |
| Trials per task (≥ k) | | |
| k | | |
| Metric (`pass_at_k` or `pass_pow_k`; use pass^k for triggered, unattended runs) | | |
| Threshold (0–1) | | |
| Minimum regression tasks | | |

### Transcript review policy

The gate's transcript rule (at least one reviewed transcript for every regression task with a failed trial) is a **floor, not a sufficient practice**. Anthropic's guidance is to read "the transcripts and grades from many trials" ([R27](../resources/RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026)). Choose the policy that fits the workflow's highest risk class ([Book 03, chapter 6, §3](../books/03-agentic-engineering/chapters/06-security-tools-and-approval-gates.md#3-human-approval-gates)) and record it here. The tiers below are this playbook's recommendation (**E3, provisional**).

| Workflow's highest risk class, or security-sensitive tasks | Minimum transcript review | Recorded here |
| --- | --- | --- |
| High or Restricted, or any task touching a security-sensitive path | **Every failed trial** of every task, regression and capability | Who read them, and on what date |
| Medium | Every failed trial of regression tasks, or a documented risk-based sample of them | The sampling rule and its rationale (for example, all failures of tasks from incidents, plus 1 in N of the rest) |
| Low | At least the gate's floor, plus a periodic sample of passing trials to check that graders are not passing wrong work | The sample size and how often |

| Setting | Value |
| --- | --- |
| Risk tier this plan follows | |
| Sampling rule (if any) and rationale | |
| Passing trials sampled per run (to check graders) | |

The gate checks only that at least one review is recorded for each failing regression task. It cannot check that this policy was followed; the owner's sign-off confirms it.

## 4. Results log

| Date | Agent setup | Regression mean | Gate (exit code) | Transcripts read by | Decision | Signed off by |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

## 5. Review

- [ ] Every regression task with a failed trial has at least one transcript read by a person (the gate's floor)
- [ ] The transcript review policy above was followed for this run
- [ ] Graders were spot-checked against human judgement this quarter
- [ ] The task set still reflects the workflow's real work (reviewed on: …)
- [ ] The result is used alongside production metrics, not instead of them ([chapter 8, §4](../books/03-agentic-engineering/chapters/08-evaluating-agents-and-worked-example.md#4-what-the-evaluation-set-cannot-tell-you))
