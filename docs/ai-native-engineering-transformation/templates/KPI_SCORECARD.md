# KPI Scorecard Template

One scorecard per scope (a team, service, workflow or programme) and per comparison. It records what is measured, how, against which baseline, and what must not get worse. Guidance: [Book 06, chapter 1](../books/06-quality-productivity-and-roi/chapters/01-measurement-model-adoption-and-pitfalls.md#6-the-kpi-scorecard-and-its-check). Check it with [`tools/scorecard_check.py`](../tools/scorecard_check.py) before it supports any decision.

> Tolerances and the minimum number of observations are the team's own choices. They are **assumptions to calibrate, not benchmarks.** Never score individuals. Copy this template into a private engagement folder before filling it in with client data.

## 1. Scope and decision

| Field | Value |
| --- | --- |
| Scorecard ID | |
| Scope (team, service, workflow or programme; never an individual) | |
| Decision this scorecard supports (e.g. scale, extend or stop a pilot at the day-90 gate) | |
| Owner (signs off the data and the result) | |
| Hypothesis, from the [pilot charter](PILOT_CHARTER.md): *if* … *then* … *without worsening* … | |
| Comparison method (before/after · comparable team · staggered rollout · alternating or randomised tasks) | |
| Comparison scope, if any (the comparable team's scorecard ID) | |
| Baseline period (start–end) | |
| Current period (start–end); must start after the baseline ends | |
| Minimum observations for outcomes and guardrails | |

## 2. Metrics

Every scorecard needs at least one **outcome**, one **guardrail** in the delivery or quality layer, one **experience** metric and one **value** metric (in an early pilot, a value proxy labelled as such; with none, the scorecard is not decision-ready). Adoption metrics are always **leading**. Lines of code, prompt counts and suggestion acceptance rates are never outcomes or guardrails.

| ID | Metric | Layer (tool adoption · workflow adoption · delivery · quality · experience · value) | Role (leading · outcome · guardrail) | Better when (higher · lower) | Unit | Definition (and version) | Source | Baseline (value, n) | Current (value, n) | Guardrail tolerance |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | |

**Suggested starting set** (choose what fits; use DORA's current names):

| Layer | Role | Example metrics |
| --- | --- | --- |
| Tool adoption | Leading | Weekly active users of sanctioned tools |
| Workflow adoption | Leading | Share of eligible tickets delivered through the agent workflow with its approvals |
| Delivery | Outcome | Change lead time; deployment frequency; time to first review |
| Delivery | Guardrail | Change fail rate; deployment rework rate; failed deployment recovery time |
| Quality | Guardrail | Escaped defects per 100 changes; security findings on changed code |
| Experience | Guardrail | Developer experience survey item or index ([Book 06, chapter 2, §5](../books/06-quality-productivity-and-roi/chapters/02-developer-productivity-and-engineering-effectiveness.md#5-the-developer-experience-survey)) |
| Value | Outcome | Cost per successful outcome (for example, per merged change not reverted within 30 days) |

## 3. Data quality and confounders

| Item | Notes |
| --- | --- |
| Known data gaps (e.g. incidents not linked to deployments) | |
| Definition changes since the baseline (if any, re-baseline) | |
| Staffing, scope or product-phase changes | |
| Tool, model or instruction-file changes during the period | |
| Other process changes introduced at the same time | |

## 4. Check result

| Date | `scorecard_check.py` result (PASS · FAIL · INVALID) | Failures listed | Run by |
| --- | --- | --- | --- |
| | | | |

## 5. Interpretation and decision

| Question | Answer |
| --- | --- |
| Which outcomes moved, and in which direction? | |
| Did any guardrail worsen, even within tolerance? | |
| Do the survey and the system data agree? If not, what explains it? ([chapter 2, §6](../books/06-quality-productivity-and-roi/chapters/02-developer-productivity-and-engineering-effectiveness.md#6-when-perception-and-system-data-disagree)) | |
| What else could explain the result? | |
| Decision and conditions | |
| Decided by, date | |

> A PASS means the scorecard can support a decision. It does not show that AI caused any change.

## 6. Recording the scorecard for the check

The check reads a JSON file with exactly the fields documented at the top of [`scorecard_check.py`](../tools/scorecard_check.py). The fictional [passing](../tools/examples/scorecard-pass.json) and [failing](../tools/examples/scorecard-fail.json) examples show the format; the [examples README](../tools/examples/README.md#kpi-scorecard-examples-fictional) describes them.
