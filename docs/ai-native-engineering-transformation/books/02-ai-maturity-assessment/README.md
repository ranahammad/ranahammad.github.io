# Book 02: AI Maturity Assessment and Organisational Readiness

**Purpose:** a repeatable method for assessing an engineering organisation's AI maturity, gathering evidence, prioritising gaps and choosing pilots.

**Status:** **Assessment MVP, v0.4** (21 December 2026). Scoring contract hardened over three rounds of independent review and **signed off on 22 Dec 2026** ([Milestone 1 review](../../reviews/MILESTONE_1_REVIEW.md)). Not yet calibrated in a real assessment. Explanatory chapters on readiness topics are to follow.

> **Evidence class: E5, author-proposed.** The dimensions, levels and scoring rules are this playbook's own. They are cross-mapped to the DORA AI Capabilities Model, NIST AI RMF and SPACE/DevEx, but they are not a validated industry standard.

## Executive summary

The assessment measures nine dimensions across each organisational unit. Each score is based on evidence, with an explicit confidence rating. The output is a heatmap, never a single blended score, because weak foundations are what make AI amplify problems instead of benefits. Gaps are prioritised by impact, risk, effort and dependency. The method ends in an executive decision on two or three measured pilots.

## Run an assessment in five steps

1. **Scope:** units, sponsor, access, confidentiality ([method, section 3.1](chapters/03-assessment-method.md#31-scope-and-kick-off)).
2. **Collect evidence:** [questionnaire and survey](../../templates/AI_MATURITY_ASSESSMENT.md), [interview guide](../../templates/INTERVIEW_GUIDE.md), [evidence checklist](../../templates/EVIDENCE_CHECKLIST.md).
3. **Score and calibrate:** [rubric](chapters/02-scoring-rubric.md), [scoring workbook](../../templates/SCORING_WORKBOOK.md), `tools/score_assessment.py`.
4. **Prioritise:** [prioritisation matrix and backlog](../../templates/PRIORITISATION_MATRIX.md), [pilot charter](../../templates/PILOT_CHARTER.md).
5. **Decide:** [findings report](../../templates/FINDINGS_REPORT.md), [executive readout](../../templates/EXECUTIVE_READOUT.md).

## Chapters

| # | Chapter | Status |
| --- | --- | --- |
| 1 | [The assessment model](chapters/01-assessment-model.md): dimensions, sub-capabilities, scoring rules | ✅ |
| 2 | [Scoring rubric](chapters/02-scoring-rubric.md): L1–L5 observable anchors | ✅ |
| 3 | [Running the assessment](chapters/03-assessment-method.md): workflow, roles, calibration, gap analysis, prioritisation | ✅ |
| 4 | [Crosswalk to external frameworks](chapters/04-framework-crosswalk.md): DORA, NIST AI RMF, SPACE/DevEx | ✅ |
| 5 | [Sample assessment report (fictional)](chapters/05-sample-assessment-report.md) | ✅ |
| 6 | Readiness deep-dives: engineering, architecture, data, tooling, security, leadership, culture and client readiness | ⬜ Planned |

## Tools

| Tool | Purpose |
| --- | --- |
| [`tools/assessment_model.py`](../../tools/assessment_model.py) | Single source of truth: dimensions, sub-capabilities, crosswalk tags, questions |
| [`tools/build_assessment.py`](../../tools/build_assessment.py) | Regenerates the questionnaire, workbook and generated tables; checks coverage (every sub-capability has questions, evidence items and rubric anchors) |
| [`tools/score_assessment.py`](../../tools/score_assessment.py) | Validates a filled workbook and its evidence log (fails closed on any error) and produces the heatmap, minimums and pilot gates |
| [`tools/prioritise.py`](../../tools/prioritise.py) | Classifies gaps (Now / Quick win / Plan / Later) by the deterministic rules |
| [`tools/tests/`](../../tools/tests/test_score_assessment.py) | Tests of the scoring contract and prioritisation, plus golden-file smoke tests. Run: `python3 -m unittest discover -s docs/ai-native-engineering-transformation/tools/tests -v` |

These are Python standard library only, and not part of the website build.

## Who does what

| Role | Responsibility |
| --- | --- |
| Executive sponsor | Scope approval, access, decision at the readout |
| Lead assessor | Method, scoring, findings |
| Second assessor | Blind scoring of a sample; calibration |
| Unit coordinators | Logistics, artefacts, sense-checking |
| Security / legal | Policy and contract evidence; data-access approval |

## KPIs for the assessment itself

- Coverage: every applicable sub-capability in every unit scored, with sources
- Evidence ratio: share of scores of 3 or more backed by A or T evidence (the scorer caps any that are not)
- Pilot gates: blocked gates identified and owned before pilots are chosen
- Calibration agreement: share of sampled scores within 1 level between assessors
- Decision achieved at the readout (proceed / rescope / stop)

## Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Optimistic self-assessment | Evidence threshold and the self-assessment vs evidence table |
| Assessment seen as judging people | Systems framing; anonymity; aggregate reporting |
| Client-owned data unavailable | Record data quality "None"; agree measurement with pilot clients |
| Instrument not validated | Calibration; transparent E5 label; refine after each engagement |

## References

DORA AI Capabilities Model; DORA metrics guide; NIST AI RMF; SPACE; DevEx. See the [Research library](../../resources/RESEARCH_LIBRARY.md) and the [crosswalk](chapters/04-framework-crosswalk.md).

## Related

- [Master README](../../README.md)
- [Transformation framework](../../TRANSFORMATION_FRAMEWORK.md)
- [Glossary](../../resources/GLOSSARY.md)
