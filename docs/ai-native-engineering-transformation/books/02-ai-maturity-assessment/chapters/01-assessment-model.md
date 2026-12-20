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
| **Evidence over opinion** | Self-assessment is useful but optimistic. Levels of 3 or more need evidence beyond self-report. |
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

### 5.1 Fields recorded for each sub-capability

| Field | Values | Meaning |
| --- | --- | --- |
| `applicable` | Y / N | N requires `na_reason` |
| `score_1_to_5` | 1–5 | From the [rubric](02-scoring-rubric.md). All conditions of a level must be met. |
| `evidence_sources` | I, A, T, S, SA (comma-separated) | **I** interview · **A** artefact review (repos, CI, policies, dashboards) · **T** telemetry (tool, CI or delivery data) · **S** anonymous survey · **SA** stakeholder self-assessment |
| `evidence_confidence` | H / M / L | **H** two or more independent sources agree, at least one A or T · **M** one non-SA source, or sources partly disagree · **L** self-assessment only, or conflicting evidence |
| `data_quality` | Good / Partial / Poor / None | The quality of the underlying data, e.g. metrics exist but cover only some teams = Partial |

### 5.2 Rules

1. **Evidence threshold.** A score of 3 or more based only on self-assessment is *unsupported*. The dimension level is capped at L2 until evidence is found.
2. **Dimension level** = median of its sub-capability scores, **rounded down**.
3. **Weak-link flag** when any sub-capability is two or more levels below the dimension level, or at L1.
4. **Dimension confidence** = the lowest confidence among its sub-capabilities.
5. **No overall score.** Reports show the heatmap and narrative findings. If a summary is unavoidable, describe the *profile*, e.g. "L3 in workflow, L2 in governance and measurement", never an average.
6. **Separate evidence from self-assessment** in the findings report. Show where the two disagree; that gap is itself a finding.

[`tools/score_assessment.py`](../../../tools/score_assessment.py) applies these rules to a filled [scoring workbook](../../../templates/scoring-workbook.csv) and produces the heatmap.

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
