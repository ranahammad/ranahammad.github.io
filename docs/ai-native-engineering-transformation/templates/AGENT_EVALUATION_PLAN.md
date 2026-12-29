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

## 4. Results log

| Date | Agent setup | Regression mean | Gate (exit code) | Transcripts read by | Decision | Signed off by |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

## 5. Review

- [ ] Every regression task with a failed trial has at least one transcript read by a person
- [ ] Graders were spot-checked against human judgement this quarter
- [ ] The task set still reflects the workflow's real work (reviewed on: …)
- [ ] The result is used alongside production metrics, not instead of them ([chapter 8, §4](../books/03-agentic-engineering/chapters/08-evaluating-agents-and-worked-example.md#4-what-the-evaluation-set-cannot-tell-you))
