# Chapter 4: Crosswalk to External Frameworks

> **Purpose:** show how the assessment relates to recognised frameworks, so that results can be explained in familiar terms. The mappings are **approximate by design.** Where concepts differ, this chapter says so rather than forcing a one-to-one match.
>
> Sources verified 20–21 December 2026: DORA, State of AI-assisted Software Development 2025 (primary report), <https://dora.dev/research/2025/dora-report/>; DORA AI Capabilities Model, <https://dora.dev/ai/capabilities-model/>, with its survey questions, <https://dora.dev/ai/capabilities-model/questions/>; DORA metrics guide, <https://dora.dev/guides/dora-metrics/>; NIST AI RMF, <https://www.nist.gov/itl/ai-risk-management-framework>; SPACE, <https://queue.acm.org/detail.cfm?id=3454124>; DevEx, <https://queue.acm.org/detail.cfm?id=3595878>.

## 1. DORA AI Capabilities Model (2025)

> **Two different DORA things.** The **AI Capabilities Model** (this section) names seven organisational capabilities that research links to AI amplifying good outcomes. The **software delivery metrics** ([section 2](#2-dora-software-delivery-metrics)) measure delivery performance. They are not the same thing, and neither is a maturity scale.
>
> **DORA's model is not a maturity model.** It does not define levels and does not score organisations. This playbook's L1–L5 levels are its own (E5). The crosswalk shows *where* each DORA capability is examined; it does not claim equivalence, endorsement or a DORA-derived score.

DORA identified seven capabilities that amplify the effect of AI adoption on outcomes. DORA introduced the model on 23 September 2025 and published a companion report in December 2025. The names below are exactly as listed on DORA's survey-questions page.

<!-- BEGIN GENERATED: dora -->
| DORA AI capability (exact name) | Assessed in sub-capability |
| --- | --- |
| Clear and communicated AI stance | D1.1 AI stance articulated and communicated<br>D2.1 AI acceptable-use policy and approved tool catalogue<br>D3.1 AI literacy across all roles<br>D8.3 Change communication, trust and psychological safety |
| Healthy data ecosystems | D5.4 Healthy internal data ecosystem |
| AI-accessible internal data | D4.2 Specification and context practices; agent-ready repositories<br>D5.5 AI access to internal knowledge and data |
| Strong version control practices | D4.4 Version control discipline and small batches |
| Working in small batches | D4.4 Version control discipline and small batches |
| User-centric focus | D1.4 AI in the products and services the organisation builds<br>D9.1 Understanding of client demand for AI |
| Quality internal platform | D5.1 Quality internal developer platform |
<!-- END GENERATED: dora -->

### Fit notes

| DORA capability | How this assessment differs |
| --- | --- |
| Clear and communicated AI stance | DORA measures *clarity* of the stance, not its content. This assessment also checks policy content (D2.1) and client constraints (D2.3), which DORA does not cover. |
| Healthy data ecosystems | DORA asks about data accessibility, silos and quality. D5.4 uses the same idea at organisational level, judged from artefacts as well as perception. |
| AI-accessible internal data | DORA measures how often AI uses internal context. D5.5 assesses whether governed access exists; D4.2 assesses repository-level context such as agent instruction files. That is a broader, engineering-specific reading. |
| Strong version control practices | DORA includes AI prompts in version control. D4.4 also covers agent instruction files. |
| Working in small batches | Close match (D4.4). |
| User-centric focus | DORA measures team focus on users. This assessment applies it to AI product features (D1.4) and to client demand in services firms (D9.1). Neither is a perfect match. |
| Quality internal platform | Close match (D5.1). D5.2 and D5.3 add AI-specific platform controls that DORA does not measure. |

**Comparability warning:** the engineer survey adapts DORA *themes* but not DORA's validated items or scales. Do not compare results with DORA's published distributions.

## 2. DORA software delivery metrics

D7.1 asks which of DORA's delivery metrics are measured. As of December 2026, DORA groups them as:

| Group | Metric |
| --- | --- |
| Throughput | Change lead time · Deployment frequency · Failed deployment recovery time |
| Instability | Change fail rate · Deployment rework rate |

The playbook's earlier draft used older names (lead time for changes, change failure rate). The current DORA names are used from this chapter onwards. [Book 06](../../06-quality-productivity-and-roi/README.md) will use them throughout.

## 3. NIST AI Risk Management Framework

NIST AI RMF 1.0 organises AI risk activity into four functions: **GOVERN, MAP, MEASURE, MANAGE.** The model tags each sub-capability with the functions it most supports (see the [dimension table](01-assessment-model.md#4-dimensions-and-sub-capabilities)).

| NIST function | Mostly assessed in | Caveat |
| --- | --- | --- |
| GOVERN | D1.1, D1.3, D2.x, D3.1, D3.3, D3.5, D8.3, D9.3 | NIST GOVERN covers organisation-wide AI risk culture; this assessment covers engineering use only |
| MAP | D1.2, D1.4, D2.2, D5.3–D5.5, D6.3, D9.1 | NIST MAP is about context and risk identification for *AI systems*; here it is applied to AI tools in the SDLC |
| MEASURE | D6.1, D6.2, D7.x | NIST MEASURE focuses on AI system trustworthiness metrics; D7 focuses on engineering outcomes |
| MANAGE | D2.3, D2.4, D4.3, D5.2, D5.3, D6.3, D6.4, D7.4 | Close in spirit: prioritising and acting on risks |

This assessment is **not** a NIST AI RMF conformity assessment. Organisations building AI products need a separate, system-level risk assessment.

## 4. SPACE and DevEx

| Concept | Where it appears | Note |
| --- | --- | --- |
| Satisfaction and well-being (S) | D3.1, D3.4, D3.5, D7.2, D8.3; survey items E-S14–E-S16 | Measured by perception only |
| Performance (P) | D3.2, D7.1, D7.4 | Outcome-based, never output-based |
| Activity (A) | D4.1, D7.3, D8.1 | **Activity is never scored as success on its own.** It indicates adoption only. |
| Communication and collaboration (C) | D3.3, D6.2, D8.2, D8.4 | Includes review interaction and cross-location practice |
| Efficiency and flow (E) | D3.2, D4.1, D4.3, D5.1, D7.2 | |
| Feedback loops (FL) | D4.4, D4.5, D6.1 | CI feedback time and review wait time |
| Cognitive load (CL) | D4.2, D5.1, D5.5, D5.6 | Agent-ready context reduces it for humans and agents alike |
| Flow state (FS) | D4.5 | Review interruptions |

## 5. Using the crosswalk in a readout

- To align with DORA language: "Your weakest DORA capability areas are X and Y, which the research links to AI amplifying problems rather than benefits." Cite the DORA report, but don't claim a DORA score.
- To align with governance and risk teams: map D2 findings to NIST functions.
- To discuss developer experience: use the SPACE dimensions and emphasise that activity metrics are not productivity.
