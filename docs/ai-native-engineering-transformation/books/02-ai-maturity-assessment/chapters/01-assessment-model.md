# Chapter 1: The Assessment Model

> **Evidence class: E5, author-proposed.** The dimensions, levels and scoring rules were designed for this playbook. They draw on the DORA AI Capabilities Model, NIST AI RMF and SPACE/DevEx (see [chapter 4](04-framework-crosswalk.md)), but they are not a validated industry instrument.

## 1. Purpose

The assessment answers four questions for an engineering organisation:

1. **Where are we today?** Maturity by dimension and by unit (team, location or business line).
2. **How sure are we?** Evidence confidence and data quality behind each score.
3. **What matters most to fix first?** Gaps ranked by impact, risk and effort.
4. **What should we pilot?** Candidate pilots that address the priority gaps.

## 2. Design principles

| Principle | Why |
| --- | --- |
| **Multidimensional, no blended score** | One overall number hides the weak dimension that will stall adoption. DORA's finding that AI amplifies existing conditions means the weakest foundations matter most. |
| **Evidence over opinion** | Self-assessment is useful but optimistic. Levels of 3 or more need objective evidence (artefacts or telemetry). |
| **Confidence is explicit** | Every score carries a confidence rating and data-quality rating, so leaders know how much weight to put on it. |
| **Units, not just the whole organisation** | Distributed organisations vary by location, client and team. The heatmap shows that variance. |
| **N/A is allowed, with a reason** | Not every dimension applies, e.g. commercial readiness for a pure product company. |
| **Observable anchors** | Levels describe what an assessor can see, not aspirations. |
| **Diagnostic, not a performance review** | Results describe systems, not individuals. Survey responses are anonymous and reported only in aggregate. |

## 3. Structure

```mermaid
flowchart LR
    D[9 dimensions] --> S[41 sub-capabilities]
    S --> Q[Questionnaire items<br/>+ engineer survey]
    S --> E[Evidence checklist items]
    Q --> SC[Score 1-5 per sub-capability<br/>+ sources, confidence, data quality]
    E --> SC
    SC --> H[Heatmap: dimension x unit]
    H --> G[Gap analysis + prioritisation]
    G --> P[Pilot candidates + roadmap]
```

All IDs (D1…D9, D1.1…, Q1.1a…, E-S01…) are shared across the questionnaire, evidence checklist, scoring workbook and rubric. They come from a single source file, [`tools/assessment_model.py`](../../../tools/assessment_model.py), and a build script checks that every sub-capability has questions, evidence items and rubric anchors.

## 4. Dimensions and sub-capabilities

The nine dimensions map to the [eight framework pillars](../../../TRANSFORMATION_FRAMEWORK.md#4-the-eight-transformation-pillars). Pillar 4 (agentic engineering practice) is assessed through two dimensions: D4 workflow and D6 quality, security and reliability, because quality controls deserve their own scrutiny.

<!-- BEGIN GENERATED: dimensions -->
| ID | Sub-capability | DORA AI capability | NIST AI RMF | SPACE / DevEx |
| --- | --- | --- | --- | --- |
| **D1** | **Strategy and value alignment** · pillar 1 |  |  |  |
| D1.1 | AI stance articulated and communicated | Clear and communicated AI stance | GOVERN | — |
| D1.2 | AI opportunity portfolio prioritised by value | — | MAP | — |
| D1.3 | Executive sponsorship and investment | — | GOVERN | — |
| D1.4 | AI in the products and services the organisation builds | User-centric focus | MAP | — |
| **D2** | **Governance, risk, privacy and client constraints** · pillar 2 |  |  |  |
| D2.1 | AI acceptable-use policy and approved tool catalogue | Clear and communicated AI stance | GOVERN | — |
| D2.2 | Data classification and privacy rules for AI use | — | GOVERN, MAP | — |
| D2.3 | Client and contractual AI constraints recorded and enforced | — | GOVERN, MANAGE | — |
| D2.4 | Human accountability and autonomy-by-risk rules | — | GOVERN, MANAGE | — |
| D2.5 | Regulatory and standards alignment (e.g. EU AI Act, ISO/IEC 42001, NIST AI RMF) | — | GOVERN | — |
| **D3** | **People, skills and leadership** · pillar 3 |  |  |  |
| D3.1 | AI literacy across all roles | Clear and communicated AI stance | GOVERN | S |
| D3.2 | Agentic engineering skills among engineers | — | — | P, E |
| D3.3 | Leaders use AI tools and coach AI-enabled work | — | GOVERN | C |
| D3.4 | Talent pipeline and junior engineer development | — | — | S |
| D3.5 | Roles, career paths and performance expectations updated | — | GOVERN | S |
| **D4** | **Engineering workflow and agentic SDLC** · pillar 4 |  |  |  |
| D4.1 | AI use across SDLC stages (plan, build, test, review, operate) | — | — | A, E |
| D4.2 | Specification and context practices; agent-ready repositories | AI-accessible internal data | — | CL |
| D4.3 | Agent workflows with defined human approval points | — | MANAGE | E |
| D4.4 | Version control discipline and small batches | Strong version control practices; Working in small batches | — | FL |
| D4.5 | Review capacity and flow (wait times, review load) | — | — | FL, FS |
| **D5** | **Platform, data and architecture** · pillar 5 |  |  |  |
| D5.1 | Quality internal developer platform | Quality internal platform | — | E, CL |
| D5.2 | Governed access to AI models and tools (identity, gateway, logging) | — | MANAGE | — |
| D5.3 | Tool integration governance (e.g. MCP servers, agent permissions) | — | MAP, MANAGE | — |
| D5.4 | Healthy internal data ecosystem | Healthy data ecosystems | MAP | — |
| D5.5 | AI access to internal knowledge and data | AI-accessible internal data | MAP | CL |
| D5.6 | Architecture modularity and testability | — | — | CL |
| **D6** | **Quality, security and reliability** · pillar 4 |  |  |  |
| D6.1 | Automated tests and quality gates in CI | — | MEASURE | FL |
| D6.2 | AI-assisted and human code review | — | MEASURE | C |
| D6.3 | Security of AI-generated code and agent threat model | — | MAP, MANAGE | — |
| D6.4 | Reliability and incident practice | — | MANAGE | — |
| **D7** | **Measurement and value realisation** · pillar 6 |  |  |  |
| D7.1 | Delivery performance baseline (DORA delivery metrics) | — | MEASURE | P |
| D7.2 | Quality and developer experience measurement | — | MEASURE | S, E |
| D7.3 | AI usage and cost visibility | — | MEASURE | A |
| D7.4 | Value and ROI method with baselines and comparisons | — | MEASURE, MANAGE | P |
| **D8** | **Adoption and change management** · pillar 7 |  |  |  |
| D8.1 | Adoption depth: tool use vs workflow change vs outcomes | — | — | A |
| D8.2 | Champions network and community of practice | — | — | C |
| D8.3 | Change communication, trust and psychological safety | Clear and communicated AI stance | GOVERN | S |
| D8.4 | Consistency across locations and teams | — | — | C |
| **D9** | **Commercial and customer readiness** *(where applicable)* · pillar 8 |  |  |  |
| D9.1 | Understanding of client demand for AI | User-centric focus | MAP | — |
| D9.2 | AI-enabled offerings defined | — | — | — |
| D9.3 | Client transparency and trust (disclosure, evidence, contract terms) | — | GOVERN | — |
| D9.4 | Commercial and delivery model readiness (pricing, staffing, IP) | — | — | — |
<!-- END GENERATED: dimensions -->

**Cross-cutting dimensions** the reviewer asked to keep visible:

| Cross-cutting concern | Where it is assessed |
| --- | --- |
| Data readiness | D5.4, D5.5, D2.2 |
| Product AI use cases | D1.4 |
| Client-contract constraints | D2.3, D9.3 |
| Workforce and talent pipeline | D3.4, D3.5 |

## 5. Scoring rules

These rules are the **scoring contract**. [`tools/score_assessment.py`](../../../tools/score_assessment.py) enforces them, and [`tools/tests/`](../../../tools/tests/test_score_assessment.py) tests them. The constants live in [`tools/assessment_model.py`](../../../tools/assessment_model.py).

### 5.1 Fields recorded for each sub-capability

| Field | Values | Meaning |
| --- | --- | --- |
| `applicable` | Y / N | N requires `na_reason`, and score, sources, confidence and data quality must be left blank |
| `score_1_to_5` | 1–5 | From the [rubric](02-scoring-rubric.md). All conditions of a level must be met. Required when applicable. |
| `evidence_refs` | Evidence-log ids, e.g. `EV-014; EV-022` | Required when applicable. Each id is a record in the [evidence log](../../../templates/evidence-log.csv) for the same unit (or `All`). See section 5.2. |
| `evidence_confidence` | H / M / L | Must not exceed what the cited records allow (section 5.2) |
| `data_quality` | Good / Partial / Poor / None | The quality of the underlying data, e.g. metrics exist but cover only some teams = Partial |

### 5.2 Evidence and confidence

Scores cite **evidence records**, not just evidence types. Every record is a row in the evidence log, with an id, the unit it concerns (or `All`), its **source type**, its **origin**, the observation, the date and who collected it.

**Origin** is the underlying system, document or group of people the record comes from. Records that share an origin are **not independent**: two screenshots of the same dashboard, a repository review and CI telemetry drawn from the same pipeline configuration, or an interview and a self-assessment from the same manager. Write the origin consistently. Labels are compared after Unicode normalisation, case-folding and whitespace collapsing, so "Release Dashboard" and "release  dashboard" count as one origin.

Source types:

| Code | Source | Counts as |
| --- | --- | --- |
| **A** | Artefact review: repositories, CI configuration, policies, dashboards, documents | **Objective** |
| **T** | Telemetry: tool, CI, delivery or usage data | **Objective** |
| **I** | Interview | **Corroborating**: people's account, tested by the assessor |
| **S** | Anonymous survey | **Perception**: useful for experience and culture, not objective evidence |
| **SA** | Stakeholder self-assessment (questionnaire answers) | **Perception** |

If the assessor was *shown* the thing during an interview, such as a repository setting or a dashboard, record it as **A**, not I.

**Maximum confidence the cited records allow:**

| Confidence | Requires |
| --- | --- |
| **H** | At least **two records from different origins**, at least one of them objective (A or T) |
| **M** | At least one objective record, **or** at least one interview record |
| **L** | Perception records only (S and/or SA) |

The scorer can only compare *declared* origin labels. Origin identity is **not machine-verifiable**: whether two records are genuinely independent is the assessor's judgement, which calibration checks.

The assessor may record a *lower* confidence than allowed, e.g. when sources disagree. Recording a *higher* confidence is a validation error.

### 5.3 Rules

1. **Fail closed.** The scorer validates the workbook *and* the evidence log before calculating anything. Any of the following stops it, with no heatmap produced:
   - **structure:** a missing, duplicate or unexpected column (each file must have exactly its documented columns, in any order), or a row with too many or too few fields;
   - **workbook rows:** a blank, placeholder or unsafe unit name; unknown or duplicate sub-capability rows; missing rows for a unit; edited pre-filled columns; an applicable row without a score; an N/A row without a reason or with a score; invalid values; cited evidence ids that are missing from the log or belong to another unit; confidence higher than the cited records allow;
   - **evidence log:** duplicate or invalid ids, unknown source types, a missing origin or observation, or a date that is not a real calendar date;
   - **parsing:** malformed quoting or NUL characters;
   - **safety:** a free-text cell starting with a formula character.
2. **N/A is not unscored.** N/A is a deliberate judgement with a reason. An applicable sub-capability without a score is an error, never shown as N/A.
3. **Evidence threshold.** A score of 3 or more needs at least one cited **objective** record (A or T). Otherwise the row is *unsupported* and that dimension is capped at L2 for that unit until objective evidence is found. Interviews and surveys alone cannot establish L3 or higher.
4. **Dimension level** = median of its sub-capability scores, **rounded down**. It is a *descriptive summary*.
5. **The minimum is always shown** beside the dimension level, so a median cannot hide a weak sub-capability.
6. **Weak-link flag** when any sub-capability is two or more levels below the dimension level, or at L1.
7. **Dimension confidence** = the lowest confidence among its sub-capabilities.
8. **Pilot gates.** Four critical sub-capabilities gate pilots, whatever the dimension median. A score of **L2 or below** blocks, in that unit:

   | Critical sub-capability | Blocks |
   | --- | --- |
   | D2.2 Data classification and privacy rules | Pilots involving confidential, client or personal data |
   | D2.3 Client and contractual AI constraints | Any agent access to client code, data, systems or environments |
   | D2.4 Accountability and autonomy-by-risk rules | Any agent that can open, change or merge code |
   | D6.3 Agent threat model and AI-code security | Any agent with tool, repository or environment permissions |

   The gate lifts only when the sub-capability is raised and re-scored with evidence. Every pilot charter must confirm the relevant gates are clear.
9. **No level authorises autonomy.** Agent permissions follow the controls actually in place for a specific workflow ([framework §9](../../../TRANSFORMATION_FRAMEWORK.md#9-governance-gates-for-agent-autonomy)), never a maturity level on its own.
10. **No overall score.** Reports show the heatmap and narrative findings. If a summary is unavoidable, describe the *profile*, e.g. "L3 in workflow, L2 in governance and measurement", never an average.
11. **Separate evidence from self-assessment** in the findings report. Show where the two disagree; that gap is itself a finding.

## 6. Units of assessment

Choose units that match how change will be managed:

- **Location or delivery centre** for distributed organisations
- **Business line or product area** for product companies
- **Client account** for services companies, where client constraints differ a lot

Score each unit separately. Assess company-wide items, such as the policy existing, once, and copy them to each unit where applicable. Note any local deviations.

## 7. Limitations

- The instrument has **not been statistically validated**. Treat scores as structured professional judgement, not measurement.
- Survey items are adapted, not copied, from DORA themes. Comparisons with DORA's published benchmarks are **not valid**.
- Small units (fewer than 5 survey respondents) cannot report survey results without risking anonymity.
- Telemetry may be owned by clients (in services firms) and unavailable. Record that as data quality "None", not as a low score.
