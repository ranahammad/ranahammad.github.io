# Chapter 1: Measurement Model, Adoption and Pitfalls

> **Evidence classes:** the delivery metrics and the pitfalls of using them are DORA's (**E1**, [R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide), [C-08](../../../resources/CLAIM_REGISTER.md)). Multi-dimensional measurement follows SPACE (**E1**, [R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)). The evidence on why AI's effect is hard to measure is mixed: a randomised trial in a narrow setting (**E1 method**, [C-04](../../../resources/CLAIM_REGISTER.md)), a follow-up its authors call unreliable (**E2**, [C-05](../../../resources/CLAIM_REGISTER.md)) and survey self-report (**E2**, correlational; [C-03](../../../resources/CLAIM_REGISTER.md), [C-15](../../../resources/CLAIM_REGISTER.md)). The six layers and three metric roles are **E5, author-proposed**. The scorecard rules, the comparison guidance and [`scorecard_check.py`](../../../tools/scorecard_check.py) are **E3, recommended** and **provisional**. All example figures are **fictional**.
>
> Covers planned topics 1 (measuring AI adoption) and 12 (productivity measurement pitfalls), and sets out the model the rest of Book 06 uses.

## Executive summary

Most AI programmes can say how many people use the tools. Few can say whether delivery, quality or cost got better, and fewer still can say whether anything got worse. This chapter gives a team one way to answer those questions honestly:

1. **Measure in layers, and never report one layer as another.** Tool adoption and workflow adoption are leading indicators. Delivery, quality, developer experience and value are where outcomes live.
2. **Give every metric a role.** A metric is a *leading* indicator, an *outcome* the change should improve, or a *guardrail* that must not get worse. Guardrails are what stop a faster team from quietly becoming a less stable one.
3. **Take the baseline before the change**, with the same definitions you will use afterwards, and say how the comparison was made.
4. **Never score individuals.** Report teams, services, workflows or programmes.
5. **Check the scorecard before anyone uses it for a decision.** [`scorecard_check.py`](../../../tools/scorecard_check.py) fails closed when a scorecard is incomplete, not comparable, or shows a breached guardrail.

The reason for this care is in the evidence. Developers' sense of their own speed has diverged from measured speed ([C-04](../../../resources/CLAIM_REGISTER.md)), task-level experiments have become hard to run now that most developers use AI ([C-05](../../../resources/CLAIM_REGISTER.md)), and DORA associates more AI adoption with higher throughput *and* higher instability ([C-03](../../../resources/CLAIM_REGISTER.md)). A scorecard that tracks only speed would miss the second half of that finding.

## 1. Objectives

After this chapter, a team can:

1. place any proposed metric in a layer and give it a role;
2. measure AI adoption without mistaking it for value;
3. capture a baseline and choose a comparison method it can defend;
4. build a KPI scorecard with the [template](../../../templates/KPI_SCORECARD.md) and check it with [`scorecard_check.py`](../../../tools/scorecard_check.py);
5. recognise the common ways productivity measurement goes wrong, and avoid them.

## 2. Why measuring AI's effect is hard

| Finding | Source | What it means for measurement |
| --- | --- | --- |
| In METR's 2025 trial with 16 experienced open-source developers on mature repositories they knew well, tasks took 19% longer with early-2025 AI tools, while the developers believed they had been about 20% faster | [C-04](../../../resources/CLAIM_REGISTER.md) (RCT; narrow setting, early-2025 tools; **do not generalise**) | Perceived speed is not measured speed. Use system data alongside surveys, never surveys alone. |
| METR's late-2025 follow-up points to a speed-up, but METR calls the signal unreliable: many developers would no longer work without AI, and some withheld the tasks they most wanted AI for | [C-05](../../../resources/CLAIM_REGISTER.md), [R4](../../../resources/RESEARCH_LIBRARY.md#r4-metr-uplift-update-february-2026) | Once AI is the norm, "with versus without AI" on individual tasks is hard to measure. Measure teams and the delivery system over time instead. |
| More than 80% of DORA's 2025 respondents believe AI has increased their productivity; 30% report little or no trust in AI-generated code | [C-15](../../../resources/CLAIM_REGISTER.md) (survey, self-report) | Belief in productivity gains is widespread, and so is distrust of the output. Both are perceptions; neither is a delivery result. |
| Higher AI adoption is associated with higher throughput and higher instability | [C-03](../../../resources/CLAIM_REGISTER.md) (survey; correlational) | Track instability as a guardrail next to every throughput outcome. |

None of these sources says AI does or does not improve productivity in your organisation. Together they say that the answer has to come from your own data, collected with care.

## 3. The measurement model

### 3.1 Six layers

The [framework](../../../TRANSFORMATION_FRAMEWORK.md#10-measurement-model-summary) summarises measurement in four layers, and the [30–60–90 roadmap](../../../ROADMAP_30_60_90.md#three-kinds-of-adoption-dont-confuse-them) separates tool adoption, workflow adoption and business outcome. Book 06 uses six layers that fit both:

| Layer | Question | Typical measures | Framework layer |
| --- | --- | --- | --- |
| **Tool adoption** | Are people using the sanctioned tools? | Weekly active users of approved tools; training completion | 1. Adoption and enablement |
| **Workflow adoption** | Has the way work gets done changed? | Share of eligible tickets delivered through an agent workflow with its approvals ([Book 03, chapter 1, §5](../../03-agentic-engineering/chapters/01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow)) | 1. Adoption and enablement |
| **Delivery** | Is work reaching users faster, and more reliably? | DORA metrics: change lead time, deployment frequency, failed deployment recovery time, change fail rate, deployment rework rate ([C-08](../../../resources/CLAIM_REGISTER.md)) | 2. Delivery performance |
| **Quality** | Is what we ship good, and staying good? | Escaped defects, security findings, rework, reliability against SLOs | 3. Quality and sustainability |
| **Experience** | Is the work sustainable for the people doing it? | Developer experience survey, review load, time waiting on feedback ([chapter 2](02-developer-productivity-and-engineering-effectiveness.md)) | 3. Quality and sustainability |
| **Value** | Is it worth what it costs? | Cost per successful outcome, time to market, client satisfaction | 4. Business value |

### 3.2 Three roles

Every metric on a scorecard has exactly one role:

| Role | Meaning | Example | Rule |
| --- | --- | --- | --- |
| **Leading** | Shows whether the change is happening at all | Share of eligible tickets through the agent workflow | Explains results; never reported as a result. Adoption metrics are always leading. |
| **Outcome** | What the change is meant to improve | Change lead time; cost per merged and accepted change | Needs a baseline and enough observations. |
| **Guardrail** | What must not get worse | Change fail rate; escaped defects; developer experience score | Needs a baseline, enough observations and a stated **tolerance**: the largest worsening the team accepts. |

This is the same structure as the hypothesis in the [pilot charter](../../../templates/PILOT_CHARTER.md): *if* we change X, *then* outcome Y improves, *without* worsening guardrail Z.

### 3.3 Excluded as standalone measures

Lines of code generated, number of prompts and raw suggestion acceptance rates are **never outcomes or guardrails** ([framework §10](../../../TRANSFORMATION_FRAMEWORK.md#10-measurement-model-summary)). They measure activity, which SPACE warns should "never be used in isolation either to reward or to penalize developers" ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)). At most they are leading indicators that explain a result. More generated code can just as easily mean more to review and maintain.

## 4. Measuring AI adoption

### 4.1 Tool adoption

| Measure | How to collect | Caution |
| --- | --- | --- |
| Weekly active users of sanctioned tools, as a share of the team | Tool admin console or licence report | Counts access and habit, not value |
| Share of the team trained on the AI policy and the team's workflows | Learning records | Training is not practice |
| Use of unsanctioned tools (shadow AI) | Survey; network or expense signals where policy allows | Self-report under-counts; keep it anonymous |
| AI usage and cost visible by team | Tool billing | Feeds the value layer; see Book 02 D7.3 |

### 4.2 Workflow adoption

| Measure | How to collect | Caution |
| --- | --- | --- |
| Share of eligible tickets delivered through a defined agent workflow, with its approvals | Issue tracker labels plus the PR disclosure ([AI PR checklist](../../../templates/AI_PR_CHECKLIST.md)) | Define "eligible" before the pilot and keep it fixed |
| Rung of each workflow on the autonomy ladder (A0–A4) | Workflow register ([Book 03, chapter 1, §5](../../03-agentic-engineering/chapters/01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow)) | A higher rung is not a better result by itself |
| Share of agent-produced PRs merged without major rework | Repository data | Also a quality signal ([Book 03, chapter 7, §4.2](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#42-agent-workflow-signals)) |

### 4.3 What adoption can and cannot tell you

Adoption tells you whether the change reached the team. It cannot tell you whether the change helped. Book 02 scores this distinction directly (D8.1, "tool use vs workflow change vs outcomes"). Report adoption separately, and make scale decisions on outcomes with guardrails intact, as the [roadmap's day-90 gate](../../../ROADMAP_30_60_90.md#three-kinds-of-adoption-dont-confuse-them) requires.

## 5. Baselines and comparisons

### 5.1 Capturing a baseline

- **Before the change.** Take the baseline before tools or workflows are introduced to the team, not after. The roadmap's first 30 days include this step.
- **Same definitions.** Write down how each metric is calculated and give the definition a version. If the definition changes, re-baseline; do not compare across definitions. The check fails a scorecard whose definition versions differ between periods.
- **Enough observations.** A median of six changes says little. Set a minimum number of observations (changes, deployments, survey responses) for outcomes and guardrails, and say what it is. The number is a team choice: an **assumption to calibrate, not a benchmark**.
- **Comparable periods.** Use periods of similar length and avoid known distortions (a release freeze, a holiday period, a reorganisation) or record them.
- **Data-quality caveats.** Record known gaps, for example incidents that are not linked to deployments.

### 5.2 Choosing a comparison

The [pilot charter](../../../templates/PILOT_CHARTER.md) asks for one of these methods. In order of strength:

| Method | How | Strength | Weakness |
| --- | --- | --- | --- |
| **Before/after, same team** | Compare the baseline period with the pilot period | Simplest; uses existing data | Anything else that changed (season, staffing, product phase) is mixed in |
| **Pilot team vs comparable team** | Run the same scorecard for a team that has not adopted the change | Controls for organisation-wide changes | Teams are never fully comparable; record how they differ |
| **Staggered rollout** | Teams adopt in waves; each wave is compared with those not yet started | Uses the rollout itself as a comparison | Needs planning; later waves learn from earlier ones |
| **Alternating or randomised assignment of eligible tasks** | Eligible tasks are assigned to the AI workflow or the existing workflow by a fixed rule | Strongest | Effort; and, as METR found, people may withhold tasks they want AI for ([C-05](../../../resources/CLAIM_REGISTER.md)) |

`scorecard_check.py` compares two periods of one scope. For a comparison-team design, run the check on both teams' scorecards and compare the two reports side by side.

### 5.3 Segmenting by AI involvement

Where PRs disclose AI involvement ([Book 03, chapter 7, §4.1](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#41-service-and-delivery-signals)), change fail rate and deployment rework rate can be compared for AI-assisted and other changes. Compare like with like (similar risk classes and services). Treat a difference as a prompt to investigate, not as proof of cause: if agents are given the simpler work, their changes will look safer for that reason alone.

### 5.4 Confounders to record

- staffing changes, new joiners and leavers;
- changes in product phase, scope or priorities;
- tool, model or instruction-file changes during the period;
- process changes introduced alongside AI (for example, a new review rule);
- changes to how incidents, defects or deployments are recorded;
- the novelty of being measured.

## 6. The KPI scorecard and its check

### 6.1 Minimum content

A scorecard for one scope (team, service, workflow or programme) contains at least:

- one **outcome**;
- one **guardrail** in the delivery or quality layer, such as change fail rate or escaped defects;
- one **experience** metric, because SPACE asks for at least one perceptual measure ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021));
- one **value** metric, such as cost per successful outcome. In an early pilot with no cost data, a non-financial value proxy is acceptable if its name says it is a proxy (for example, "lead time for client-requested changes (value proxy)"). With no defensible value measure at all, the scorecard is not decision-ready: record the gap and keep the pilot exploratory rather than waiving the requirement;
- leading indicators from the adoption layers, to explain the results.

Use the [KPI scorecard template](../../../templates/KPI_SCORECARD.md) to agree the scorecard with the team and its sponsor, then record it as JSON for the check.

### 6.2 Running the check

```bash
python3 docs/ai-native-engineering-transformation/tools/scorecard_check.py \
  docs/ai-native-engineering-transformation/tools/examples/scorecard-pass.json
```

| Exit code | Meaning |
| --- | --- |
| 0 PASS | Complete and comparable; no guardrail breached |
| 1 FAIL | The scorecard cannot support a decision; every reason is listed |
| 2 INVALID | The file is malformed or incomplete; nothing is evaluated |

The check fails a scorecard when: the scope is an individual; the periods overlap; the minimum content is missing; an adoption metric is used as an outcome or guardrail; an excluded activity measure is used as an outcome or guardrail; a value or a baseline is missing; a definition changed between periods; an outcome or guardrail rests on too few observations; or a guardrail is worse than its tolerance.

On the fictional [failing example](../../../tools/examples/scorecard-fail.json), the check reports:

```text
FAIL:
  - TA1: adoption metrics are leading indicators only, never 'outcome'
  - D1: definition changed between periods (v1 -> v2); re-baseline first
  - D2: guardrail breached, worse by 25.0% (tolerance 10.0%)
  - X1: current rests on 9 observation(s); the scorecard needs at least 15
  - X1: guardrail breached, worse by 8.8% (tolerance 5.0%)
```

That scorecard would have looked like a success: lead time fell by more than 40% and cost per change by 10%. The check shows why it cannot be reported that way: the lead-time definition changed, change fail rate rose beyond its tolerance, and the experience score fell on too few responses to read reliably.

### 6.3 What PASS means

PASS means the scorecard is **fit to support a decision**. It does not mean the change worked, and it never shows that AI caused a result. The tool cannot see confounders, cannot tell whether the data behind each value is right, and matches excluded activity measures by name only. A named owner signs off the scorecard and its data, and the decision is still a human one, taken at the [roadmap's decision gates](../../../ROADMAP_30_60_90.md#decision-gates).

## 7. Measurement pitfalls

| Pitfall | What it looks like | Instead | Source |
| --- | --- | --- | --- |
| **Setting metrics as goals** | "Every team deploys daily by Q3" | Set directions and guardrails; let teams improve against their own baseline | DORA ([R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide)) |
| **One metric to rule them all** | A single "AI productivity score" | Several metrics across layers, some in tension with each other | DORA ([R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide)); SPACE, at least three dimensions ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)) |
| **Disparate comparisons and competition** | League tables of teams with different systems | Compare a team or service with its own past; DORA metrics apply at application or service level | DORA ([R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide)) |
| **Scoring individuals** | Per-developer AI usage or output dashboards | Report anonymised, aggregate results at team level | SPACE ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)) |
| **Activity as value** | Lines generated, prompts sent, suggestions accepted | Leading indicators at most (section 3.3) | SPACE; [framework §10](../../../TRANSFORMATION_FRAMEWORK.md#10-measurement-model-summary) |
| **Adoption as outcome** | "85% of engineers now use AI" reported as success | Report adoption separately, as explanation | [Roadmap](../../../ROADMAP_30_60_90.md#three-kinds-of-adoption-dont-confuse-them) |
| **Self-report as proof** | "Developers say they are 30% faster" | Pair perception with system data ([chapter 2, §6](02-developer-productivity-and-engineering-effectiveness.md#6-when-perception-and-system-data-disagree)) | [C-04](../../../resources/CLAIM_REGISTER.md) |
| **Speed without stability** | Lead time falls; nobody checks change fail rate | A guardrail for every throughput outcome | [C-03](../../../resources/CLAIM_REGISTER.md) |
| **Moving definitions** | "Lead time" quietly redefined mid-pilot | Version definitions; re-baseline on change | This playbook (E3) |
| **No baseline** | Measurement starts after rollout | Baseline first; the roadmap does not set targets before it exists | [Roadmap](../../../ROADMAP_30_60_90.md) |
| **Too few observations** | A trend read from a handful of changes or responses | A stated minimum; wait for more data | This playbook (E3) |
| **Hidden costs** | Faster authoring, slower and heavier review | Track review wait time and review load ([chapter 2, §7](02-developer-productivity-and-engineering-effectiveness.md#7-engineering-effectiveness-the-flow-of-work)) | This playbook (E3), using DevEx's feedback loops ([R7](../../../resources/RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023)) |
| **Siloed ownership** | Development owns throughput, operations owns stability | Share the whole scorecard across the teams involved | DORA ([R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide)) |
| **Measurement instead of improvement** | Months spent perfecting data pipelines | Start with existing data and conversations; refine later | DORA ([R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide)) |

## 8. Who does what

| Role | Responsibility |
| --- | --- |
| Executive sponsor | Agrees the outcomes and guardrails; makes the decision the scorecard supports |
| Transformation lead | Owns the measurement plan, the comparison method and the scorecard sign-off |
| Engineering analytics (or a named engineer) | Extracts the data, versions the definitions, runs the check |
| Engineering managers and tech leads | Explain results with the team; record confounders; never use team data to rank individuals |
| Teams | Answer the experience survey; challenge metrics that would distort their work |
| Security and quality leads | Set the guardrails and tolerances for security and quality |

## 9. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Metrics are gamed once they become targets | No metric targets; guardrails; several metrics in tension (section 7) |
| Measurement erodes trust ("surveillance") | Team-level reporting only; publish what is collected and why; never individual dashboards |
| A good-looking result is reported without its guardrails | Scorecards are checked before use; FAIL blocks reporting as a result |
| Baseline is missing or weak | Baseline in the first 30 days; record caveats; extend the period rather than guess |
| The tool's PASS is read as proof | Section 6.3 is quoted on every report; the decision remains human |

## 10. KPIs for the measurement system itself

- share of pilots with a baseline captured before the change;
- share of scorecards that pass the check before a decision is taken;
- number of decisions taken on adoption metrics alone (target direction: zero);
- time from period end to a checked scorecard.

## 11. Checklist

- [ ] Every metric has a layer, a role, a versioned definition and a source
- [ ] Adoption metrics are leading only; excluded activity measures are not outcomes or guardrails
- [ ] Every throughput outcome has an instability guardrail
- [ ] The baseline was taken before the change, with the same definitions
- [ ] The comparison method and known confounders are recorded
- [ ] A minimum number of observations is stated and met
- [ ] Results are reported for teams, services, workflows or programmes, never individuals
- [ ] The scorecard passes `scorecard_check.py` before it supports a decision
- [ ] Reports state that a PASS is not evidence of cause

## 12. References

- [R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide) DORA software delivery metrics guide (definitions and pitfalls)
- [R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021) The SPACE of Developer Productivity
- [R7](../../../resources/RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023) DevEx: What Actually Drives Productivity
- [R1](../../../resources/RESEARCH_LIBRARY.md#r1-dora-state-of-ai-assisted-software-development-2025) DORA, State of AI-assisted Software Development 2025
- [R3](../../../resources/RESEARCH_LIBRARY.md#r3-metr-randomised-controlled-trial-july-2025) and [R4](../../../resources/RESEARCH_LIBRARY.md#r4-metr-uplift-update-february-2026) METR studies
- [KPI scorecard template](../../../templates/KPI_SCORECARD.md); [pilot charter](../../../templates/PILOT_CHARTER.md)
