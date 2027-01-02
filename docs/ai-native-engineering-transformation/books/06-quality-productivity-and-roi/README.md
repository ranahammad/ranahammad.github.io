# Book 06: Engineering Quality, Productivity and ROI

**Purpose:** Ensure AI adoption produces measurable engineering and business improvements, and show honestly when it does not.

**Status:** **In progress, v0.2** (1 January 2027). Chapters 1 and 2, the KPI scorecard template and the scorecard check are merged (PR A). Chapter 3 is in review (PR B1). Chapters 4 and 5 are planned for PR B2.

> **Evidence classes:** DORA's delivery metrics and their pitfalls, SPACE and DevEx are **E1, established**. SLOs and error budgets are **E1** (Google SRE). Evidence on AI's effect on productivity is mixed and is labelled per claim: one randomised trial in a narrow setting, a follow-up its authors call unreliable, and survey self-report. Evidence on AI and code quality is thin: one peer-reviewed open-source study ([claim register](../../resources/CLAIM_REGISTER.md)). The six measurement layers and three metric roles are **E5, author-proposed**. Scorecard rules and the check are **E3, recommended** and **provisional**. The starter survey items are **E5 and not a validated instrument**. All example figures are **fictional**, and every threshold is an **assumption, not a benchmark**.

**Depends on:** [Book 02](../02-ai-maturity-assessment/README.md) (the assessment baseline, D4.5 and D7), [Book 03](../03-agentic-engineering/README.md) (agent workflows, PR disclosure, delivery signals).

## Executive summary

Measuring AI adoption is easy; measuring its effect is not. Book 06 gives a team a measurement model it can defend:
- **six layers** (tool adoption, workflow adoption, delivery, quality, experience, value) and **three roles** (leading, outcome, guardrail), so adoption is never reported as value and speed is never reported without stability;
- baselines taken before the change, versioned definitions and a stated comparison method;
- productivity measured for teams across several SPACE dimensions, with perception and system data side by side;
- delivery measured with DORA's five metrics per service, and every throughput outcome paired with instability, quality, maintainability and (where SLOs exist) reliability guardrails;
- **a KPI scorecard, checked by a fail-closed tool before it supports any decision.**

## Chapters

The 15 planned topics are grouped into five chapters.

| # | Chapter | Planned topics covered | Status |
| --- | --- | --- | --- |
| 1 | [Measurement model, adoption and pitfalls](chapters/01-measurement-model-adoption-and-pitfalls.md) | 1, 12 | ✅ PR A |
| 2 | [Developer productivity and engineering effectiveness](chapters/02-developer-productivity-and-engineering-effectiveness.md) | 2, 3 | ✅ PR A |
| 3 | [Delivery, quality, testing, technical debt and reliability](chapters/03-delivery-quality-testing-technical-debt-and-reliability.md) | 4–8 | 🔍 PR B1 (in review) |
| 4 | Cost, AI usage economics and ROI | 9, 10, 13 | ⬜ PR B2 |
| 5 | Engineering analytics, executive dashboards and continuous improvement, with a worked example | 11, 14, 15 | ⬜ PR B2 |

## Templates and tools

| Artefact | Purpose |
| --- | --- |
| [KPI scorecard](../../templates/KPI_SCORECARD.md) | Outcomes, guardrails and leading indicators for one scope, with baseline and decision |
| [`tools/scorecard_check.py`](../../tools/scorecard_check.py) + [examples](../../tools/examples/README.md#kpi-scorecard-examples-fictional) | Fail-closed check that a scorecard is complete, comparable and within its guardrails (exit 0 pass, 1 fail, 2 invalid) |
| [Pilot charter](../../templates/PILOT_CHARTER.md) (Book 02) | The hypothesis and comparison method a scorecard tests |

## Boundaries

- Vendor-neutral: no analytics product is recommended. Tools are described by what they must do.
- Delivery mechanics (CI gates, canaries, incident handling) stay in [Book 03, chapter 7](../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md); this book measures them.
- Pricing and commercial models stay in Book 07. Book 06 measures cost; it does not quote prices.
- Team-level only. Nothing in this book supports scoring individual developers.

## Original planned topic list (for traceability)

1. Measuring AI adoption
2. Developer productivity
3. Engineering effectiveness
4. Delivery performance
5. Software quality
6. Testing effectiveness
7. Technical debt
8. Reliability
9. Cost efficiency
10. AI usage economics
11. Engineering analytics
12. Productivity measurement pitfalls
13. ROI frameworks
14. Executive dashboards
15. Continuous improvement

## Standard sections (every book)

Each book will also include: executive summary, objectives, detailed chapters, practical implementation guidance, who does what, how to execute, required resources, recommended tools, practical examples, benefits, risks and mitigation, kpis, checklists, references, further reading, glossary.

## Related

- [Master README](../../README.md)
- [Transformation framework, §10](../../TRANSFORMATION_FRAMEWORK.md#10-measurement-model-summary)
- [30–60–90 roadmap](../../ROADMAP_30_60_90.md)
- [Research library](../../resources/RESEARCH_LIBRARY.md) and [claim register](../../resources/CLAIM_REGISTER.md)
