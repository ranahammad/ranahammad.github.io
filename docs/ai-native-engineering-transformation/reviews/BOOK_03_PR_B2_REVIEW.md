# Book 03 PR B2: Review Record

PR: [#4](https://github.com/ranahammad/ranahammad.github.io/pull/4), merged on Rana's approval as merge commit `228bdfd` before the review. Scope: Book 03 chapters 7 and 8, the worked end-to-end example, the agent evaluation plan template and `tools/eval_gate.py`.

## Round 1 (reviewer: ChatGPT, 30 Dec 2026, retrospective, on `main` at `228bdfd`)

Review type: source-level, plus the CI result for the pre-merge head `fa37c50` (run 52464935761, success). The reviewer did not independently run the local checks.

**Outcome: signed off. No blocking findings.**

| # | Question put to the reviewer | Reviewer's answer | Action |
| --- | --- | --- | --- |
| 1 | pass^k for unattended (A4) workflows, pass@k for attended (A2–A3)? | Agree, where k is the real retry budget and the person can inspect and select a result. pass@k is not single-run reliability. | None needed |
| 2 | Is one reviewed transcript per failing regression task enough? | Keep it as the gate's minimum, but it is a floor, not a sufficient practice. For high-impact or security-sensitive tasks, review all failed trials or a documented risk-based sample. | Follow-up below |
| 3 | Should `eval_gate.py` stay in v1? | Yes: compact, standard-library only, clear exit codes, validated input, tied to the worked example by tests. | None needed |

**Follow-ups (done in PR #7, branch `docs/review-followups-dec31`):**

- Transcript sampling policy made explicit in the [evaluation plan template](../templates/AGENT_EVALUATION_PLAN.md#transcript-review-policy), with a pointer from [chapter 8, §5.2](../books/03-agentic-engineering/chapters/08-evaluating-agents-and-worked-example.md#52-the-rules).
- `eval_gate.py` had the same date-parsing gap later found in `scorecard_check.py` (see the [Book 06 PR A record](BOOK_06_PR_A_REVIEW.md)); fixed in the same PR, with regression tests.

Status: signed off retrospectively. Follow-ups await review.
