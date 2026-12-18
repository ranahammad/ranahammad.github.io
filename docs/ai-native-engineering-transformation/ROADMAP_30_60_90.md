# Initial 30–60–90 Day Transformation Roadmap (Generic)

> **Evidence class: E3, recommended.** This is a reusable starting plan. Every organisation's plan must be adjusted after the Assess stage. Durations assume one dedicated transformation lead with part-time support from engineering leadership, security and a few champions. Larger scopes need more people.

This roadmap covers the first three stages of the [transformation lifecycle](TRANSFORMATION_FRAMEWORK.md#6-the-transformation-lifecycle) and prepares the fourth. The six- and twelve-month roadmaps will live in [Book 08](books/08-implementation-and-scaling/README.md).

```mermaid
gantt
    title First 90 days (illustrative)
    dateFormat  YYYY-MM-DD
    axisFormat  Day %j
    section Assess and Align
    Stakeholder interviews          :a1, 2027-01-04, 14d
    Maturity assessment + baseline  :a2, 2027-01-04, 21d
    AI policy v1 + tool catalogue   :a3, 2027-01-11, 21d
    Charter and pilot selection     :a4, 2027-01-25, 7d
    section Enable
    Champions network + training    :b1, 2027-02-01, 21d
    Agent-ready pilot repositories  :b2, 2027-02-01, 14d
    Measurement setup               :b3, 2027-02-01, 14d
    section Pilot and Prove
    Pilots running                  :c1, 2027-02-15, 35d
    Mid-pilot review                :milestone, 2027-03-08, 0d
    Pilot results and scale plan    :c2, 2027-03-22, 10d
```

*The dates are placeholders that show sequence and overlap. Replace them with real start dates.*

## Days 1–30: Assess and Align

**Goal:** understand the starting point, agree the direction and make AI use safe.

| Workstream | Activities | Deliverables | Owner (typical) |
| --- | --- | --- | --- |
| Stakeholder discovery | Interview executives, delivery leads, location heads, security, a sample of engineers and (services firms) key client leads | Stakeholder map; themes and constraints summary | Transformation lead |
| Maturity assessment | Run the questionnaire across teams and locations; review repos, CI/CD, test health, current AI tool use | Maturity heatmap by pillar and location ([Book 02](books/02-ai-maturity-assessment/README.md)) | Transformation lead + champions |
| Baseline metrics | Pull existing delivery and quality data (lead time, PR cycle time, change failure rate, escaped defects); run a short developer experience survey | Baseline report, including data-quality caveats | Transformation lead + engineering analytics |
| Governance quick wins | Draft AI acceptable-use policy; approve an initial tool catalogue; define data classification rules for AI use; check client contracts for AI clauses | AI policy v1; approved tool list; per-client constraints register | CTO + security + legal |
| Alignment | Present findings; agree objectives, success measures and pilot candidates | Transformation charter; pilot shortlist | Executive sponsor |

**Exit criteria:** charter signed off; policy v1 published; baseline captured; 2–3 pilots selected with named teams and success criteria.

## Days 31–60: Enable and start pilots

**Goal:** give pilot teams what they need and start measured experiments.

| Workstream | Activities | Deliverables | Owner (typical) |
| --- | --- | --- | --- |
| Champions network | Nominate a champion per location or unit; run champion onboarding; set up a community-of-practice channel and rhythm | Champions roster; CoP charter | Transformation lead |
| Training | AI literacy session for all staff; hands-on agentic engineering workshop for pilot teams; leadership briefing on measuring and coaching AI work | Training materials; attendance | Transformation lead + champions |
| Agent-ready repositories | For pilot repos: add agent instruction files, document build and test commands, check that tests run headlessly, define review rules | Pilot repos prepared; checklist ([Book 03](books/03-agentic-engineering/README.md)) | Pilot tech leads |
| Guardrails | Configure risk-based review rules; branch protection; least-privilege agent access; logging | Autonomy-by-risk-class policy applied to pilots | Tech leads + security |
| Measurement setup | Instrument pilot metrics; agree comparison method (before/after, or pilot vs comparable team) | Pilot measurement plan | Transformation lead |
| Pilot launch | Start pilots on real backlog work | Pilot kick-off notes | Pilot teams |

**Suggested pilot types** (choose 2–3 that fit the baseline gaps):

1. **AI-assisted code review and quality gate:** low risk, quick to show value, relieves the review bottleneck.
2. **Ticket-to-PR for well-specified, low/medium-risk work:** tests agentic delivery with human review.
3. **Test generation for under-tested modules:** improves safety nets before more agent autonomy.
4. **Legacy codebase comprehension and documentation:** especially relevant for maintenance-heavy client work.
5. **Incident and error triage:** agents summarise errors and link them to code and backlog.

**Exit criteria:** all pilots running with instrumentation; champions active in every location; no unresolved policy blockers.

## Days 61–90: Prove and plan to scale

**Goal:** decide on evidence what to scale, what to fix and what to stop.

| Workstream | Activities | Deliverables | Owner (typical) |
| --- | --- | --- | --- |
| Pilot review | Mid-pilot check (around day 65); final evaluation against success criteria and baseline; collect qualitative feedback | Pilot results report, including failures and lessons | Transformation lead + pilot teams |
| Standards | Turn proven practices into team standards: workflows, coding standards, definition of done | Standards v1 | Enablement hub |
| Scale plan | Choose the workflows to scale; sequence teams and locations; estimate tools, training and support needs | Six-month scale plan; budget request | Transformation lead + sponsor |
| Governance review | Update policy from pilot lessons; review security findings; confirm per-client rules | Policy v1.1; risk register update | CTO + security |
| Communication | Share results honestly with the whole organisation, including what did not work | All-hands update; FAQ | Executive sponsor |
| (Services firms) commercial | Capture internal results as case material where allowed; test interest with 2–3 friendly clients | Offer hypotheses; client feedback | Sales/delivery leadership |

**Exit criteria:** a steering-group decision on what to scale, with budget, owners and a six-month plan.

## Roles in the first 90 days

| Role | Time commitment (typical) | Responsibilities |
| --- | --- | --- |
| Executive sponsor | 2–4 hours per week | Remove blockers, approve policy and budget, communicate intent |
| Transformation lead | Full time | Run the programme end to end |
| CTO / engineering leadership | 2–4 hours per week | Technical direction, standards, pilot selection |
| Security / compliance | 2–4 hours per week | Policy, tool approval, client constraints |
| Champions (one per location or unit) | 10–20% of their time | Local coaching, feedback, adoption |
| Pilot teams | Normal delivery work done the new way | Run pilots, report honestly |

## What this roadmap deliberately does not do

- **It does not roll tools out to everyone in the first month.** Sanctioning tools and policy comes first. Broad rollout follows proven pilots. If shadow AI risk is high, a sanctioned baseline tool may be provided earlier, with policy.
- **It does not set productivity targets before the baseline exists.**
- **It does not restructure teams or roles in the first 90 days.** Role changes follow evidence ([Book 04](books/04-people-and-leadership/README.md)).
