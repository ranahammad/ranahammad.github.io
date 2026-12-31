# Book 06 PR A: Review Record

PR: [#6](https://github.com/ranahammad/ranahammad.github.io/pull/6), merged on Rana's approval as merge commit `8e796a4` before the review (merged head `0e45a75`). Scope: Book 06 chapters 1 and 2, the KPI scorecard template and `tools/scorecard_check.py`.

## Round 1 (reviewer: ChatGPT, 31 Dec 2026, retrospective, on `main`)

Review type: source-level, plus the CI results for head `0e45a75` (run 52750506494, success) and the post-merge run (52750661018, success). The reviewer did not independently run the local checks.

**Outcome: content signed off, subject to one small checker fix.**

| # | Question put to the reviewer | Reviewer's answer | Action |
| --- | --- | --- | --- |
| a | Should every scorecard require a value metric? | Keep the requirement. In an early pilot the value measure may be an explicit, labelled non-financial proxy. With no defensible value measure, the scorecard must not PASS as decision-ready: record the gap and keep the pilot exploratory. | Chapter 1 §6.1 and the scorecard template now say a labelled proxy is acceptable in an early pilot, and that with no value measure the scorecard is not decision-ready. The check is unchanged (it already requires a value metric) |
| b | Is a survey group-size minimum of 5 the right default? | Acceptable as a stated minimum default, not a guarantee of anonymity. Raise it where team context, free text or breakdowns make re-identification possible. Do not imply SPACE mandates five. | Chapter 2 §5.1 now says five is this playbook's default, not a SPACE requirement, does not guarantee anonymity, and should be raised where context could identify individuals |
| c | Is the five-chapter grouping right? | Agree, including the A/B split. | None needed |

## Finding

| # | Severity | Finding | Fix |
| --- | --- | --- | --- |
| R1-1 | Small (validation) | `_period()` used `date.fromisoformat()` without enforcing the documented `YYYY-MM-DD` form. Python accepts other ISO 8601 forms (`20270101`, `2027-W01-1`), so such records passed. | Fixed in PR #7: the exact form is matched first (ASCII digits, full match), then parsed. Regression tests cover basic, week-date, unpadded, whitespace, non-ASCII-digit and non-string values. The same gap in `eval_gate.py` (`run_date`) is fixed the same way. `approval_check.py` and `score_assessment.py` already checked the form before parsing. |

The scorecard contract is unchanged: every value that was valid `YYYY-MM-DD` before is still valid.

## PR #5 (web edition), reviewed in the same message

Source-level review signed off: the "Playbook artifact is current" job is isolated from the Pages deploy job, top-level permissions are read-only, and the generator escapes generated text and checks local links. The reviewer notes this is not a formal security audit of workflow dependencies or third-party actions.

Status: content signed off; the R1-1 fix awaits review.
