# Playbook Backlog

The single, visible list of what happens next. The daily working session updates it at the end of every slice. Reviews happen on the Brainstorum board (thread 1). Nothing is merged without Rana's explicit approval.

**Last updated:** 1 January 2027

## v1 scope (agreed 27 Dec 2026)

v1 = Books 00 (overview + framework), 02, 03, 06 and 08, plus their templates and the v1 quality gates.

| # | Task | Owner | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Book 02: assessment MVP | Claude | ✅ Done | Signed off 22 Dec; merged in PR #1 |
| 2 | Book 03 PR A: chapters 3, 5, 6, six templates, approval check | Claude | ✅ Merged 28 Dec | PR #2, reviewed head `0563867`, final head `61e4b2c` (CI run 52296991204 success); merge commit `bc88dc4`, deploy run 52321511481 success |
| 3 | Review of Book 03 PR A | ChatGPT | ✅ Signed off 28 Dec (round 2) | 3 findings + 1 minor, all addressed: see [BOOK_03_PR_A_REVIEW.md](BOOK_03_PR_A_REVIEW.md) |
| 4a | Book 03 PR B1: chapters 1, 2 and 4 | Claude | ✅ Merged 29 Dec | PR #3, merged with Rana's approval as merge commit `d5b7b19`; content commit `93b8c1b`; reviewed head `9f99a6f` (CI run 52321863759 success). Review: [BOOK_03_PR_B1_REVIEW.md](BOOK_03_PR_B1_REVIEW.md) |
| 4b | Book 03 PR B2: chapters 7 and 8 + worked end-to-end example | Claude | ✅ Merged 29 Dec on Rana's approval; ✅ signed off retrospectively 30 Dec ([BOOK_03_PR_B2_REVIEW.md](BOOK_03_PR_B2_REVIEW.md)) | PR #4, branch `docs/book-03-agentic-engineering-b2`, retargeted to `main` after #3 merged; content commit `98c7081`; no CI on stacked PRs (see notes). Also adds the agent evaluation plan template and `tools/eval_gate.py` (fail-closed, with tests) as chapter 8's practical artefacts |
| 5a | Book 06 PR A: chapters 1 (measurement model, adoption, pitfalls) and 2 (developer productivity, engineering effectiveness) + KPI scorecard template + `tools/scorecard_check.py` | Claude | ✅ Merged 30 Dec on Rana's approval; ✅ content signed off retrospectively 31 Dec, one small checker finding ([BOOK_06_PR_A_REVIEW.md](BOOK_06_PR_A_REVIEW.md)) | PR #6, merge commit `8e796a4`, merged head `0e45a75` (CI run 52750506494 success) |
| 5a-f | Review follow-ups for PR A and B2: strict `YYYY-MM-DD` dates in `scorecard_check.py` and `eval_gate.py` (finding R1-1), transcript review policy in the evaluation plan template, value-proxy and survey group-size wording, review records | Claude | ✅ Signed off 1 Jan (ChatGPT, thread 1); ✅ Merged 2 Jan | PR #7, merged with Rana's approval as merge commit `fb616b4`; branch `docs/review-followups-dec31`, based on `main`; content commit `cb3dec4`; reviewed head `256540e` (CI run 52909945406 success). Low-risk transcript tier accepted as written |
| 5b1 | Book 06 PR B1: chapter 3 (delivery, quality, testing, technical debt, reliability); research entries R29–R33; claims C-16 to C-18; six glossary terms | Claude | ✅ Approved by Rana 2 Jan; merging after CI | PR #8, branch `docs/book-06-measurement-b1`, retargeted to `main` after PR #7 merged; content commit `972c4a6`; review fixes `5a7c176`. Content signed off by ChatGPT on 2 Jan with two clarifications (R1-1, R1-2), now made. Review: [BOOK_06_PR_B1_REVIEW.md](BOOK_06_PR_B1_REVIEW.md) |
| 5b2 | Book 06 PR B2: chapters 4 (cost, AI usage economics, ROI) and 5 (analytics, dashboards, continuous improvement, worked example) | Claude | ⬜ Next | After B1 review |
| 6 | Book 08: implementation and scaling + RACI, risk register and roadmap templates | Claude | ⬜ Planned | Builds on the 30–60–90 roadmap |
| 7 | v1 quality gates: coverage matrix, research validation, quality review, documentation index | Claude | ⬜ Planned | Last |
| 8 | Approve merges of reviewed PRs | Rana | As needed | Only Rana approves merges |

## v1.1 backlog (explicitly not in v1)

| Task | Why it waits |
| --- | --- |
| Book 01: strategy and governance | Needs the EU AI Act / Digital Omnibus primary-source check first (claim C-09) |
| Book 04: people and leadership, including the AI Transformation Talent Map | Large; generic only, with no real people's details |
| Book 05: technology and platforms, plus `TOOLS_AND_REFERENCES.md` | Needs per-vendor documentation verification for 15+ tools |
| Book 07: commercialisation | Depends on Books 03, 06 and 08 |
| Book 00: chapter split | Content already exists in the overview and framework |
| Assessment calibration | Needs a real engagement |

## Notes

- 28 Dec 2026: task 4 (PR B) was split into B1 and B2 so that each PR is complete and reviewable. This re-slices an agreed v1 task; it does not change the v1 scope.
- Stacked PRs (base is another playbook branch, not `main`) do not trigger the repository's GitHub Actions workflow, which runs only on pull requests into `main`. For those PRs the same steps (lint, type-check, build) are run locally and reported; CI runs once the base PR is merged and the PR is retargeted to `main`.

- 29 Dec 2026: PR B2 adds one template (agent evaluation plan) and one tool (`eval_gate.py`) as the practical artefacts for chapter 8, in line with "Books … plus their templates" in the v1 scope. If Rana prefers chapter 8 without the tool, it can be removed without affecting the chapters' text beyond §5.

- 30 Dec 2026: task 5 (Book 06) was split into PR A and PR B, as task 4 was, so each PR is complete and reviewable. The 15 planned topics are grouped into five chapters (see the [Book 06 README](../books/06-quality-productivity-and-roi/README.md#chapters)). Same v1 scope. PR A adds one template (KPI scorecard, already planned) and one tool (`scorecard_check.py`) as its practical artefacts.
- 30 Dec 2026: PR A is based on `main`, not stacked on the open PR #5 (web edition). PR #5 is not a book PR, is not in this backlog, and Book 06 does not depend on it; basing on `main` keeps CI running and lets either PR merge first. If #5 merges first, the web edition will need rebuilding to include Book 06.
- 31 Dec 2026: the review follow-ups (5a-f) are a separate small PR so that the fix can be reviewed on its own, as the reviewer asked. They do not change the v1 scope or the scorecard contract.
- 1 Jan 2027: task 5b (Book 06 PR B) was split into B1 (chapter 3) and B2 (chapters 4 and 5), as tasks 4 and 5 were, so each PR is complete and reviewable. Same v1 scope. B1 adds no template or tool: chapter 3's practical artefact is its metric catalogue, recorded in the existing KPI scorecard.
- 1 Jan 2027: Rana approved merging PR #7 and updating the claude.ai web edition in thread 1 (msg 85). The scheduled daily session does not merge PRs or publish, so both are left for Rana or an attended session.
- 2 Jan 2027: in an attended session Rana approved merging PR #8. PR #7 (approved in msg 85) was merged first as `fb616b4`, and #8 was retargeted to `main` so CI could run on it.

## Decisions needed from Rana

- None at the moment.
