# Chapter 3: Delivery, Quality, Testing, Technical Debt and Reliability

> **Evidence classes:** the five delivery metrics and their definitions are DORA's (**E1**, [R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide), [C-08](../../../resources/CLAIM_REGISTER.md)). Service level indicators, objectives and error budgets follow Google's SRE practice (**E1**, [R29](../../../resources/RESEARCH_LIBRARY.md#r29-implementing-slos-google-the-site-reliability-workbook-chapter-2)). That coverage is a weak indicator of test effectiveness comes from a peer-reviewed study (**E1 method**, [C-16](../../../resources/CLAIM_REGISTER.md)); the value of mutation testing from one company's large observational study (**E2**, [C-18](../../../resources/CLAIM_REGISTER.md)). DORA's maintainability measures are **E1** ([R32](../../../resources/RESEARCH_LIBRARY.md#r32-dora-capability-code-maintainability)). The evidence on AI and code quality is **thin**: one peer-reviewed observational study of open-source projects (**E2**, [C-17](../../../resources/CLAIM_REGISTER.md)) and survey correlation (**E2**, [C-03](../../../resources/CLAIM_REGISTER.md)). The metric catalogue (section 2), the pairing rules and the error-budget link to agent autonomy (section 7.3) are **E3, recommended** and **provisional**. All windows and thresholds are **assumptions to calibrate, not benchmarks**.
>
> Covers planned topics 4 (delivery performance), 5 (software quality), 6 (testing effectiveness), 7 (technical debt) and 8 (reliability). Uses the measurement model of [chapter 1](01-measurement-model-adoption-and-pitfalls.md).

## Executive summary

Chapter 1 said that every throughput outcome needs a guardrail. This chapter supplies the guardrails: how to measure whether what a team ships is stable, tested, maintainable and reliable, and how to tell early if AI-assisted work is making any of these worse.

1. **Measure delivery with DORA's five metrics, per service, and always in pairs.** Report change lead time or deployment frequency only next to change fail rate and deployment rework rate. DORA associates higher AI adoption with higher throughput *and* higher instability ([C-03](../../../resources/CLAIM_REGISTER.md)).
2. **Write the definitions down before the baseline.** What counts as a deployment, a failure or an escaped defect is a local decision. DORA's guide does not settle all of it, and a definition that moves mid-pilot makes the comparison worthless.
3. **Coverage is not test effectiveness.** Use coverage to find untested code, never as a target ([C-16](../../../resources/CLAIM_REGISTER.md)). Check whether tests can fail, with mutation testing where the tooling allows ([C-18](../../../resources/CLAIM_REGISTER.md)), and watch for generated tests that only restate the code.
4. **Watch maintainability from the first month.** A peer-reviewed study of AI coding tool adoption in open-source projects reports a short-lived speed-up and lasting increases in static analysis warnings and code complexity ([C-17](../../../resources/CLAIM_REGISTER.md)). It is one open-source study and does not predict your result, but it is a reason to measure.
5. **Tie reliability to autonomy.** Where a service has an SLO, its error budget is a guardrail. When a service has spent its budget, and the service owner has confirmed that the exhaustion reflects the service's current reliability and that the workflow can affect the service, that workflow is not moved up the autonomy ladder. This is a brake on promotion, not a suspension of agent use.

## 1. Objectives

After this chapter, a team can:

1. define the five DORA delivery metrics for its own services, with the local decisions recorded;
2. choose quality, testing, maintainability and reliability guardrails for a KPI scorecard, and pair each throughput outcome with them;
3. judge whether its tests would catch a defect, rather than only how much code they run;
4. see early signs that AI-assisted change is adding complexity or debt;
5. use SLOs and error budgets as a brake on expanding agent autonomy.

## 2. The metric catalogue

This catalogue is a **starting set**, not a required list. Pick the few that fit the scope, give each a versioned definition, and record them in the [KPI scorecard](../../../templates/KPI_SCORECARD.md). "Usual role" uses the three roles of [chapter 1, §3.2](01-measurement-model-adoption-and-pitfalls.md#32-three-roles). A metric the scorecard check treats as an outcome or guardrail must rest on enough observations ([chapter 1, §5.1](01-measurement-model-adoption-and-pitfalls.md#51-capturing-a-baseline)).

| Metric | Layer | Usual role | Starting definition (v1) | Typical source | AI-specific caution |
| --- | --- | --- | --- | --- | --- |
| Change lead time | Delivery | Outcome | Median time from commit to running in production (section 3) | Version control + deployment log | Faster authoring can move the wait into review; read with [chapter 2, §7](02-developer-productivity-and-engineering-effectiveness.md#7-engineering-effectiveness-the-flow-of-work) |
| Deployment frequency | Delivery | Outcome | Production deployments per week, per service | Deployment log | More, smaller changes are good only if instability holds |
| Change fail rate | Delivery | Guardrail | Share of deployments needing immediate intervention | Deployment log + incident records | Agents may be given easier work; compare like with like ([chapter 1, §5.3](01-measurement-model-adoption-and-pitfalls.md#53-segmenting-by-ai-involvement)) |
| Deployment rework rate | Delivery | Guardrail | Share of deployments that are unplanned and caused by a production incident | Deployment log + incident records | As above |
| Failed deployment recovery time | Delivery | Guardrail (or outcome) | Median time from a failed deployment to recovery | Incident records | Recovery that depends on an agent's explanation needs a human check |
| Escaped defects per 100 changes | Quality | Guardrail | Defects found in production and traced to a change deployed in the period, per 100 deployed changes (section 4) | Issue tracker | Trace to the change, not to the author |
| Severe security findings on changed code | Quality | Guardrail | New high or critical findings from the agreed scanners, on code changed in the period | Security scanners | Fix the scanner ruleset version for the whole comparison |
| Reverted within 30 days | Quality | Guardrail | Share of merged changes reverted within 30 days | Version control | The window is an assumption; keep it fixed |
| Static analysis warnings on changed code | Quality | Guardrail or leading | New warnings per 1,000 changed lines, fixed ruleset | Static analysis | A measured effect in [C-17](../../../resources/CLAIM_REGISTER.md); watch it from the start |
| Complexity of changed code | Quality | Leading | Median cyclomatic or cognitive complexity of changed functions | Static analysis | Complexity metrics were designed for human-written code ([C-17](../../../resources/CLAIM_REGISTER.md) limitations) |
| Mutation score of changed code | Quality | Leading | Share of generated mutants in changed code that tests detect | Mutation testing tool | Sample if a full run is too slow (section 5.3) |
| Flaky test rate | Quality | Guardrail or leading | Share of test runs that fail and pass on retry without a code change | CI | Agents that retry until green hide flakiness |
| Bug fixes with a failing test first | Quality | Leading | Share of bug-fix changes that add a test that fails without the fix | Version control + CI | The rule is in [Book 03, chapter 5, §4.1](../../03-agentic-engineering/chapters/05-build-test-and-review.md#41-what-good-looks-like) |
| SLO attainment | Quality | Guardrail | Share of SLO windows in which the SLO was met, per service | Monitoring | Only where an SLO exists and is agreed (section 7) |
| Error budget consumed by changes | Quality | Guardrail | Share of the period's error budget spent on incidents caused by deployments | Monitoring + incident records | Section 7.3 ties this to autonomy |

Coverage of changed code is deliberately missing from the guardrails. It is useful for finding untested code (section 5.1), and the [framework](../../../TRANSFORMATION_FRAMEWORK.md#10-measurement-model-summary) lists it among quality measures, but on a scorecard treat it as **leading at most**.

**Which layer?** The scorecard has one quality layer. Testing, maintainability and reliability metrics are all recorded as `quality`. A scorecard needs at least one guardrail in the delivery or quality layer; this chapter recommends more than one (section 8).

## 3. Delivery performance

### 3.1 DORA's five metrics

DORA defines ([R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide), [C-08](../../../resources/CLAIM_REGISTER.md)):

| Metric | DORA's definition | Kind |
| --- | --- | --- |
| **Change lead time** | "The amount of time it takes for a change to go from committed to version control to deployed in production." | Throughput |
| **Deployment frequency** | "The number of deployments over a given period or the time between deployments." | Throughput |
| **Failed deployment recovery time** | "The time it takes to recover from a deployment that fails and requires immediate intervention." | Throughput |
| **Change fail rate** | "The ratio of deployments that require immediate intervention following a deployment." | Instability |
| **Deployment rework rate** | "The ratio of deployments that are unplanned but happen as a result of an incident in production." | Instability |

The metrics "are meant to be applied at the application or service level" ([R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide)). Measure each service separately. A team that owns several services can report them side by side, but should not blend them into one number.

### 3.2 Decisions to record before the baseline

DORA's guide gives the definitions but leaves several choices to the team. Record each one in the metric's definition, give it a version, and do not change it during the comparison ([chapter 1, §5.1](01-measurement-model-adoption-and-pitfalls.md#51-capturing-a-baseline)).

| Decision | Options | Recommendation (E3) |
| --- | --- | --- |
| What is a deployment? | Each pipeline run to production; each release; each feature-flag change | Each change to what runs in production through the pipeline. Record feature-flag changes separately if the team uses them to release |
| When does the lead-time clock start? | First commit; last commit; PR opened; merge | The commit, as DORA says. If the data only supports merge time, say so in the definition and keep it |
| What is "immediate intervention"? | Rollback; hotfix; forward fix; manual mitigation | Any unplanned action to restore service or correctness after a deployment, as DORA's examples of a rollback or "hotfix" suggest |
| How is a failure linked to a deployment? | Incident record names the change; time-window heuristic | The incident record names the change. Record the share of incidents with no link as a data-quality caveat |
| Which statistic? | Mean; median; percentiles | Median for times, with the count of observations; report the 90th percentile next to it when the tail matters |

### 3.3 AI and delivery

- **Pair every throughput outcome with the two instability metrics.** This is the scorecard rule from chapter 1 made specific. DORA's 2025 finding that AI adoption goes with both higher throughput and higher instability ([C-03](../../../resources/CLAIM_REGISTER.md)) is correlational, but it is exactly the pattern a throughput-only scorecard would miss.
- **Lead time can hide a queue.** If authoring gets faster and reviews do not, change lead time may barely move while PRs wait longer for review. Break lead time down with the review-flow measures in [chapter 2, §7](02-developer-productivity-and-engineering-effectiveness.md#7-engineering-effectiveness-the-flow-of-work).
- **More changes stress the pipeline.** Agent workflows can raise the number of changes faster than CI capacity grows ([Book 03, chapter 7, §2.3](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#23-capacity-more-changes-same-pipeline)). Pipeline queue time belongs on the team's own dashboard.
- **Segment by AI involvement, carefully.** Where PRs disclose AI involvement, compare instability for AI-assisted and other changes of similar risk, as [chapter 1, §5.3](01-measurement-model-adoption-and-pitfalls.md#53-segmenting-by-ai-involvement) describes. A difference is a prompt to investigate, not a finding.

How the pipeline, canaries and rollbacks work is in [Book 03, chapter 7](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md). This chapter only measures them.

## 4. Software quality

### 4.1 Escaped defects

An escaped defect is one found after release rather than before ([glossary](../../../resources/GLOSSARY.md)). To be comparable across periods, the definition needs four parts:

1. **Where it was found:** production, or reported by a user or client.
2. **What it is traced to:** a change deployed in the measurement period. Trace to the change and the workflow, **never to the author**.
3. **Which severities count:** for example, the two highest levels of the team's existing scale. Keep the scale fixed.
4. **How long the window stays open:** defects found up to a set time after the period ends (for example 30 days) still count for it. Report the scorecard only after the window closes, or mark the value provisional.

Normalise by volume (per 100 deployed changes) so that a team that ships more is not penalised for it.

### 4.2 Other quality signals

| Signal | Use | Caution |
| --- | --- | --- |
| Severe security findings on changed code | Guardrail for any scope that handles sensitive data | A new scanner or ruleset changes the numbers: re-baseline |
| Reverted within 30 days | Guardrail; a cheap proxy for changes that should not have shipped | The glossary's *rework rate* is a broader version of the same idea |
| Share of agent PRs merged without major rework | Leading; first-pass quality of delegated work | Defined in [Book 03, chapter 7, §4.2](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#42-agent-workflow-signals) |
| Client-reported incidents | Guardrail at programme level | Slow and noisy; use over quarters, not weeks |

### 4.3 What the evidence says about AI and code quality

The evidence is thin, and it is worth saying so plainly to sponsors.

- In a peer-reviewed difference-in-differences study of 806 open-source repositories that adopted one AI coding tool, compared with 1,380 matched repositories that did not, the authors found a large but **transient** increase in development velocity and **persistent** increases in static analysis warnings and code complexity. They identify the extra warnings and complexity as major factors in the later slowdown ([C-17](../../../resources/CLAIM_REGISTER.md)).
- The limits matter: open-source projects only, one tool, adoption detected from a committed configuration file, no data on how much the tool was used, and complexity metrics designed for human-written code. It is **not** evidence about enterprise teams with mandatory review, or about current tools.
- DORA's survey data point the same way at a much coarser level: more AI adoption, more instability ([C-03](../../../resources/CLAIM_REGISTER.md)).

**What to do with this (E3):** collect one maintainability signal on every AI pilot from the start, however short the pilot (static analysis warnings on changed code is the cheapest). Fix the ruleset and its version, record a baseline, and normalise by the amount of code changed. Read it over months, not weeks: a short pilot collects the signal, but interpreting it may need a longer window. It is a signal by default; make it a guardrail only when the team has agreed a tolerance (section 8). If it worsens, the [closing-the-loop table](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#43-closing-the-loop) says where the fix goes: usually the repository instruction file, a CI check, or a lower autonomy rung.

## 5. Testing effectiveness

### 5.1 Coverage shows what is not tested; it does not show what is

In a study of five large Java programs with 31,000 generated test suites, coverage was only low to moderately correlated with how many faults (injected as mutants) the suites detected, once the number of tests was controlled for. Stronger kinds of coverage did no better. The authors conclude that coverage "should not be used as a quality target" ([C-16](../../../resources/CLAIM_REGISTER.md)).

This matters more with AI. Generating tests that raise coverage is easy. [Book 03, chapter 5, §4.2](../../03-agentic-engineering/chapters/05-build-test-and-review.md#42-pitfalls-of-generated-tests) lists the pitfalls: tests that snapshot current behaviour, tautological tests, over-mocking, coverage theatre, and weakened assertions. Each of them can raise coverage without raising the chance of catching a defect.

**Use coverage to find gaps** (changed code with no tests at all), not to judge the suite.

### 5.2 Measures that test whether tests can fail

| Measure | What it shows | Cost |
| --- | --- | --- |
| **Mutation score** on changed code | Whether tests detect small, deliberate faults. At Google, where surviving mutants in changed code are shown during code review, developers who used mutation testing wrote more tests and improved their suites, and the study found mutants coupled with real faults ([C-18](../../../resources/CLAIM_REGISTER.md)) | Compute-heavy; run on changed code only, or sample |
| **Bug fixes with a failing test first** | Whether fixes come with a test that would have caught the bug | Cheap: check that the new test fails on the parent commit |
| **Removed or weakened assertions** | Whether tests were changed to pass rather than code fixed | Cheap: CI flags them ([Book 03, chapter 5, §4.2](../../03-agentic-engineering/chapters/05-build-test-and-review.md#42-pitfalls-of-generated-tests)) |
| **Escaped defects with no covering test** | Which defects the suite missed, and why | Part of the defect review |
| **Flaky test rate** | Whether a red build can be trusted | Needs retry data from CI |
| **Test suite duration** | The feedback loop for people and agents ([R7](../../../resources/RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023)) | Already in CI |

### 5.3 Introducing mutation testing

Mutation testing is established in research but less common in day-to-day practice, and a full run over a large codebase can be slow. A practical start (E3):

1. Run it on the code **changed in each PR**, not the whole repository, as Google's system does ([R31](../../../resources/RESEARCH_LIBRARY.md#r31-does-mutation-testing-improve-testing-practices-google-icse-2021)).
2. Show surviving mutants to the reviewer as **information**, not as a blocking gate, at first.
3. Track the mutation score of changed code as a leading indicator for a few months before deciding whether a threshold is useful.
4. Pay special attention to tests an agent wrote for code the same agent wrote: that is where a suite is most likely to restate the implementation.

### 5.4 Flaky tests and agents

An agent that is told to "make the build pass" may retry a flaky test until it is green, or quietly change it. Both hide a real signal. Record retries in CI, count tests that fail and pass without a code change, and require a human decision before any test is quarantined ([Book 03, chapter 7, §2.2](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#22-rules-for-agents-in-the-pipeline)).

## 6. Technical debt and maintainability

### 6.1 What to measure

DORA describes code maintainability as the ability to find, reuse and change code and to manage dependencies, and notes that "as codebases grow, technical debt is a major concern" ([R32](../../../resources/RESEARCH_LIBRARY.md#r32-dora-capability-code-maintainability)). Its suggested measures include the share of duplicate and unused code, the share of applications not on the latest stable library versions, and how long library upgrades take. For an AI programme, add the two signals the open-source study found moving ([C-17](../../../resources/CLAIM_REGISTER.md)):

| Measure | Usual role | Note |
| --- | --- | --- |
| Static analysis warnings on changed code | Leading; a guardrail only once a tolerance is agreed | Fixed ruleset and version, a recorded baseline, and counts normalised by changed code |
| Complexity of changed functions | Leading | Use one metric and one tool throughout |
| Duplicate code share | Leading | Generated code can repeat patterns instead of reusing them |
| Dependencies more than one major version behind | Leading | DORA suggests library age and version spread |
| Time to make a routine change in a hot spot | Leading | An engineer's estimate or a tracked task; a direct sign of debt |

None of these is a good outcome on its own, and none should become a target ([chapter 1, §7](01-measurement-model-adoption-and-pitfalls.md#7-measurement-pitfalls)). Their value is as trends next to delivery outcomes: a throughput gain that comes with rising complexity and warnings may not last.

### 6.2 AI can pay debt down too

Agents are also used to reduce debt: refactoring, dependency upgrades, removing dead code ([Book 03, chapter 5, §6.3](../../03-agentic-engineering/chapters/05-build-test-and-review.md#63-refactoring)). When that is the pilot's purpose, the same measures become its **outcomes**, and delivery instability becomes the guardrail. Record which purpose the pilot has, so that a debt-reduction pilot is not judged on lead time.

### 6.3 Making debt visible

- Keep debt items in the normal backlog with a label, not in a separate list nobody reads.
- When an agent-produced change is merged with a known shortcut, record it in the PR disclosure ([AI PR checklist](../../../templates/AI_PR_CHECKLIST.md)) and open a backlog item.
- Review the maintainability trend at the same cadence as the scorecard, with the tech lead.

## 7. Reliability

### 7.1 SLIs, SLOs and error budgets

Google's SRE practice ([R29](../../../resources/RESEARCH_LIBRARY.md#r29-implementing-slos-google-the-site-reliability-workbook-chapter-2)) gives the vocabulary:

- a **service level indicator (SLI)** is "an indicator of the level of service that you are providing", best expressed as good events divided by valid events (for example, successful requests divided by all requests);
- a **service level objective (SLO)** is a target for an SLI over a window;
- the **error budget** is "100% minus the SLO": the amount of unreliability the service may spend;
- an **error budget policy**, agreed in advance by product, development and operations, says what happens when the budget runs out. The workbook's examples include prioritising reliability work and halting some changes until the service is back within its SLO.

This book does not teach SLO design; the SRE workbook does. It uses SLOs where they exist.

### 7.2 Reliability on the scorecard

| Metric | Role | Note |
| --- | --- | --- |
| SLO attainment (share of windows met) | Guardrail | Only for services with an agreed SLO |
| Error budget consumed by deployment-caused incidents | Guardrail | Links reliability to change, and so to delivery |
| Failed deployment recovery time | Guardrail or outcome | DORA's throughput metric; also a reliability signal |

If a service has no SLO, do not invent one for the scorecard. Use change fail rate and failed deployment recovery time, and record "no SLO" as a data-quality caveat.

### 7.3 Error budgets as a brake on autonomy (E3)

This playbook links the error budget to the [autonomy ladder](../../03-agentic-engineering/chapters/01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow):

1. **While a service is within its error budget**, the normal rules for moving a workflow up a rung apply.
2. **When the budget is exhausted, the service owner first checks relevance.** Two questions, with the answers recorded: does the exhaustion reflect the service's current reliability (rather than, for example, an upstream outage or a mis-measured SLI that the error budget policy excludes)? And can the workflow actually affect the service (does it change the service's code, configuration or deployment)? If either answer is no, the brake does not apply to that workflow.
3. **If both answers are yes**, no agent workflow that changes that service moves up a rung, and A3 and A4 workflows on that service are reviewed by the workflow owner. Whether they drop a rung is the owner's decision, recorded with the reason.
4. **When an incident spending the budget was caused by an agent-produced change**, the blameless review ([Book 03, chapter 7, §6](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#6-incident-investigation-workflow)) adds a regression task to the workflow's evaluation set, as the closing-the-loop table requires.

This is a brake on promotion, not a suspension of agent use: workflows below A3 carry on, and existing A3 and A4 workflows keep their rung unless the owner decides otherwise.

Write this into the service's error budget policy, so that it is agreed before it is needed rather than argued about during an incident. The policy defines the trigger (what counts as exhausted, over which window, and which incidents are excluded) and how often the owner reviews the affected workflows while the brake is on. The rule is provisional: it is this playbook's design, not a published SRE practice.

## 8. Putting it together on the scorecard

For an AI pilot, a defensible set of guardrails looks like this (E3):

| If the outcome is… | Pair it with at least… |
| --- | --- |
| Change lead time or deployment frequency | Change fail rate **and** deployment rework rate |
| Cost per successful outcome (value) | Escaped defects per 100 changes, so that cheaper is not worse |
| Share of eligible work through an agent workflow (this is leading, not an outcome) | Nothing: it explains results and is never one ([chapter 1, §3.2](01-measurement-model-adoption-and-pitfalls.md#32-three-roles)) |
| Any outcome, for a service with an SLO | SLO attainment |
| Any outcome, from the start of the pilot | A maintainability signal (static analysis warnings on changed code), collected from day one and interpreted over more than one quarter; a guardrail only once the team has agreed a tolerance (section 4.3) |

The KPI scorecard's [suggested starting set](../../../templates/KPI_SCORECARD.md#2-metrics) already contains the delivery and quality guardrails; this chapter explains how to define them. [`scorecard_check.py`](../../../tools/scorecard_check.py) checks that a scorecard has at least one delivery or quality guardrail and that no guardrail has worsened beyond its tolerance. It cannot check that the guardrails are the *right* ones for the outcome; the pairing table above is for the people who agree the scorecard.

## 9. Who does what

| Role | Responsibility |
| --- | --- |
| Tech lead | Agrees the local definitions in section 3.2; owns the testing and maintainability signals for the team |
| Engineering manager | Reviews the quality and maintainability trend with the team; never attributes defects to individuals |
| DevOps / platform | Provides deployment, incident-link and CI retry data; keeps scanner and analyser versions stable |
| QA or test lead (where the role exists) | Introduces mutation testing on changed code; reviews escaped defects for missing tests |
| SRE or service owner | Owns SLOs and the error budget policy, including the autonomy rule in section 7.3 |
| Security lead | Sets which findings count as severe and the tolerance for that guardrail |
| Transformation lead | Makes sure every throughput outcome on a scorecard is paired as in section 8 |

## 10. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Coverage becomes the quality target and generated tests inflate it | Coverage is leading at most; test effectiveness is checked with mutation score and failing-test-first (section 5) |
| Definitions of deployment, failure or defect shift during the pilot | Recorded and versioned before the baseline (section 3.2); the scorecard check fails a changed definition version |
| Incidents are not linked to changes, so instability looks better than it is | Share of unlinked incidents recorded as a caveat; improve linking before the baseline if it is high |
| A quick throughput gain hides growing complexity | A maintainability signal on every pilot, read over months (section 4.3) |
| Defect data is used to blame developers or "the AI" | Trace to change and workflow only; blameless review ([Book 03, chapter 7, §6.3](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#63-blameless-review)) |
| Agents retry or weaken flaky tests until the build is green | Retries recorded; quarantine needs a human decision (section 5.4) |
| Autonomy expands on a service that is already unreliable | Error budget rule (section 7.3) |
| The one study on AI and code quality is over-generalised | Quote it with its population and limits ([claim register, rule 1](../../../resources/CLAIM_REGISTER.md#rules)) |

## 11. KPIs

Per service or team, against its baseline:

- change fail rate and deployment rework rate next to every throughput outcome;
- escaped defects per 100 changes;
- static analysis warnings on changed code;
- mutation score of changed code (once introduced), and share of bug fixes with a failing test first;
- flaky test rate;
- SLO attainment and error budget consumed by changes, where SLOs exist.

For the measurement system itself: share of incidents linked to a change, and share of scorecards where every throughput outcome is paired with both instability metrics.

## 12. Checklist

- [ ] The five DORA metrics are defined per service, using DORA's current names
- [ ] The decisions in section 3.2 are recorded in each definition, with a version, before the baseline
- [ ] Every throughput outcome is paired with change fail rate and deployment rework rate
- [ ] Escaped defects have a location, a trace-to-change rule, a severity scale and a closing window
- [ ] Coverage is not an outcome or guardrail; test effectiveness is checked in another way
- [ ] Bug fixes come with a test that fails without the fix
- [ ] At least one maintainability signal is tracked from the start of the pilot, with a fixed ruleset, a recorded baseline and counts normalised by changed code
- [ ] Services with SLOs use SLO attainment as a guardrail, and the error budget policy includes the autonomy rule, its relevance check, trigger and review cadence
- [ ] No quality data is attributed to individual developers

## 13. References

- [R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide) DORA software delivery metrics guide
- [R29](../../../resources/RESEARCH_LIBRARY.md#r29-implementing-slos-google-the-site-reliability-workbook-chapter-2) Implementing SLOs (Google, The Site Reliability Workbook)
- [R30](../../../resources/RESEARCH_LIBRARY.md#r30-coverage-is-not-strongly-correlated-with-test-suite-effectiveness-icse-2014) Coverage is not strongly correlated with test suite effectiveness
- [R31](../../../resources/RESEARCH_LIBRARY.md#r31-does-mutation-testing-improve-testing-practices-google-icse-2021) Does mutation testing improve testing practices?
- [R32](../../../resources/RESEARCH_LIBRARY.md#r32-dora-capability-code-maintainability) DORA capability: code maintainability
- [R33](../../../resources/RESEARCH_LIBRARY.md#r33-speed-at-the-cost-of-quality-msr-2026) Speed at the cost of quality (He et al., MSR 2026)
- [R1](../../../resources/RESEARCH_LIBRARY.md#r1-dora-state-of-ai-assisted-software-development-2025) DORA, State of AI-assisted Software Development 2025
- [Book 03, chapter 5](../../03-agentic-engineering/chapters/05-build-test-and-review.md) (testing and review) and [chapter 7](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md) (CI/CD, monitoring, incidents)
- [KPI scorecard template](../../../templates/KPI_SCORECARD.md)
