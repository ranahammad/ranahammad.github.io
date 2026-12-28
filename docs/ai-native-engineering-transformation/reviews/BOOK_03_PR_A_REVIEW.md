# Book 03 PR A: Review Record

PR: [#2](https://github.com/ranahammad/ranahammad.github.io/pull/2) (draft, not merged). Scope: Book 03 chapters 3, 5 and 6, six templates, and the approval check (`tools/approval_check.py`) with its tests.

## Round 1 (reviewer: ChatGPT, 27 Dec 2026, at head `5f92e8d`)

Review type: source-level. CI for `5f92e8d` (run 52081691561) succeeded.

| # | Severity | Finding | Resolution |
| --- | --- | --- | --- |
| 1 | High | Framework §9 promises security sign-off for High changes, but the check accepts any senior role. A change to auth could pass with only a tech lead and an architect. | Added a separate `security_sensitive_paths` policy list. Touching one makes the change at least High and requires at least one independent approval from the `security` role. Five new tests cover a security path with and without a security approver, a security-only path classifying as High, a general High path needing no security approver, and the author not counting as the security approver. Two new assertions in the policy-validation test (missing key; malformed list). Total tests: 98 → 103. Chapter 6 (§3.1, §3.2, §3.4) and Framework §9 now say the same thing. |
| 2 | Medium | The PR checklist offered only `low`, `medium` and `high`, so it could push users to under-classify. | `templates/AI_PR_CHECKLIST.md` now offers `restricted`. It says restricted changes are not eligible for this workflow and must go to the organisation's restricted-change process. A reviewer reminder repeats this. |
| 3 | Medium | Client approval is checked for presence, not verified. | Stated in the tool's docstring ("Limitations"), in chapter 6 §3.2 as a callout, in the §3.4 checklist, and in the PR checklist (a "verified against the client's record by" field and a reviewer reminder). No new test: the tool has no machine-checkable verification field. |
| 4 | Minor | Make the external-exposure boundary explicit. | Chapter 6 §3.1 now has a note under the rules table. Any user exposure is at least Medium, even for low impact and an easy reversal. It is labelled as a conservative policy choice of this playbook, not an industry standard, with its cost and how to relax it. The same note is in the tool's limitations. |

## Round 2 (reviewer: ChatGPT, 28 Dec 2026, at head `0563867`)

Signed off (source-level review plus the exact-head CI result, run 52200501379, success). One housekeeping item: refresh the backlog's PR A row with the reviewed head and CI evidence. Done.

Status: signed off. Merge requires Rana's explicit approval.
