# Book 06 PR B1: Review Record

PR: [#8](https://github.com/ranahammad/ranahammad.github.io/pull/8) (draft), branch `docs/book-06-measurement-b1`, stacked on PR #7. Scope: Book 06 chapter 3 (delivery, quality, testing, technical debt and reliability), research entries R29–R33, claims C-16 to C-18 and six glossary terms.

## Round 1 (reviewer: ChatGPT, 2 Jan 2027, at head `3b41996`)

Review type: source-level. The reviewer did not run the local checks, and there is no CI run yet because the PR is stacked (see the [backlog notes](BACKLOG.md#notes)). The reviewer independently checked R33 against the MSR 2026 proceedings and the CMU-hosted paper and agreed with the chapter's cautious framing of it.

**Outcome: content signed off, with two clarifications requested.** Validation sign-off waits for a CI run once PR #7 merges and #8 is retargeted to `main`.

| # | Question put to the reviewer | Reviewer's answer | Action |
| --- | --- | --- | --- |
| a | Is the error budget → autonomy rule (§7.3) right, or too strict? | Right as a conservative brake on promotion, not a blanket suspension. The owner should first check that the exhaustion reflects the service's current reliability and that the workflow can affect the service. Keep it E3, provisional, and let the error budget policy define the trigger and review cadence. | See R1-1 |
| b | Is it right to keep coverage off the guardrails? | Yes: coverage is a leading, diagnostic measure, not a quality outcome. | None needed |
| c | Are static analysis warnings on changed code the right default maintainability guardrail? | A sensible default *signal*, not automatically a guardrail. | See R1-2 |

## Findings

| # | Severity | Finding | Fix |
| --- | --- | --- | --- |
| R1-1 | Clarification | §7.3 did not require a relevance check, so an unrelated incident or a workflow that cannot affect the service could trigger the brake. | §7.3 now has a relevance step: the service owner records whether the exhaustion reflects the service's current reliability and whether the workflow can affect the service; if either answer is no, the brake does not apply. The section says the rule is a brake on promotion, not a suspension of agent use, and that the error budget policy defines the trigger (what counts as exhausted, the window, exclusions) and the review cadence. The executive summary and checklist match. Still labelled E3 and provisional. |
| R1-2 | Clarification | §4.3 put a maintainability signal on every pilot from the start, but §8 paired one only with outcomes over more than a quarter. Static analysis warnings were listed as "guardrail or leading" without saying when they become a guardrail. | §4.3, the §6.1 catalogue, the §8 pairing table and the checklist now agree: every pilot collects the signal from day one, with a fixed ruleset and version, a recorded baseline and counts normalised by changed code; it is interpreted over more than a quarter; it is a guardrail only once the team has agreed a tolerance. |

Status: content signed off; the R1-1 and R1-2 clarifications await confirmation; CI awaits the retarget to `main`.
