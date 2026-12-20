# Milestone 1 Review: Book 02 Assessment MVP

| Item | Value |
| --- | --- |
| Milestone | 1: Book 02 assessment MVP and templates |
| Implementation | Claude (implementation lane) |
| Independent review | ChatGPT (architecture and QA lane), 20 December 2026 |
| Fixes applied | 21 December 2026 |
| Status | **Fixes complete; awaiting re-review.** Milestone 2 is on hold until then. |

## Review findings and fixes

| # | Finding (summary) | Priority | Fix | Where | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | The scorer rendered a heatmap from invalid or incomplete workbooks; blank scores shown as N/A; no checks for duplicate, missing or unknown rows, metadata, headers or units | High | The scorer now **fails closed**. It validates headers, units, expected IDs, matching metadata, exactly one row per sub-capability per unit, Y/N rules, required fields, N/A with a reason and no score, and confidence against sources. On any error it exits with status 2 and writes no heatmap. An applicable but unscored row is an error, never N/A. | `tools/score_assessment.py`; chapter 1 §5.3 rules 1–2 | ✅ |
| 2 | The confidence and evidence rules were not distinguished or enforced; survey treated like objective evidence | High | Sources are classed as **objective** (A, T), **corroborating** (I) or **perception** (S, SA). Maximum confidence: H = objective plus at least two sources; M = objective or interview; L = perception only. Claiming more is an error. The evidence threshold now requires an **objective** source for scores of 3 or more (previously only self-assessment-only scores were caught). | Model constants; scorer; chapter 1 §5.2 | ✅ |
| 3 | The median could hide a critical weakness and imply permission for autonomy | High | The heatmap shows the **minimum** beside every level. **Pilot gates:** D2.2, D2.3, D2.4 and D6.3 at L2 or below block named pilot scopes, whatever the median. The pilot charter requires a gate check. The tool output, chapter 1 and the framework all state that no level authorises autonomy. | Scorer; chapter 1 rules 5, 8, 9; chapter 3 §3.6; pilot charter | ✅ |
| 4 | Prioritisation scale and rules inconsistent | Medium | Confirmed: the method chapter said Plan = Impact 3 AND Effort 3, the matrix said Effort ≥ 2, and under the method's rule Impact 3 with Effort 2 fell into no category. Both now use one rule set, evaluated in order: Now → Quick win → Plan → Later. The scores are independent, with no composite, and effort runs in one direction (higher = more). "Now" means start now; effort never defers risk-3 gaps. `tools/prioritise.py` implements it, and tests cover all 54 combinations. | Chapter 3 §3.5; prioritisation template; `tools/prioritise.py` | ✅ |
| 5 | DORA source and terminology | Medium | The primary DORA 2025 report page has been added and re-checked. The crosswalk and framework now separate the **AI Capabilities Model** from the **software delivery metrics**, and state that DORA's model is not a maturity scale and that L1–L5 are not derived from it. | Chapter 4 §1; framework §5; research library R1, R2 | ✅ |
| 6 | Workbook safety and reproducibility | Medium | CSV handling: UTF-8 byte-order mark, comma/semicolon/tab delimiters, and formula-injection rejection in free-text cells. A smoke fixture is generated from the **blank template** with known values, with a hand-checked expected heatmap. A golden test makes the ExampleCo output reproducible. | `tools/tests/`; scoring workbook guide | ✅ |
| 7 | Confidentiality: small groups, roll-ups, free text, evidence log ownership, storage and retention | Medium | New method section: survey minimum of 5 with no back-calculation through roll-ups; free text paraphrased into themes only; interview IDs with the key deleted at close; evidence ownership, storage location, client-evidence handling, access and **30-day default retention** of raw material; no reuse across organisations. | Chapter 3 §5; pre-readout checklist | ✅ |

## Issues the new checks found in our own material

| Issue | Found by | Fix |
| --- | --- | --- |
| ExampleCo claimed confidence H for D4.2 with a single source | New confidence validation | Sources corrected to I, A |
| ExampleCo's proposed pilots would have been blocked in product engineering (D2.4 at L2) | New pilot gates | Product engineering D2.4 set to L3 with stated artefact evidence. The sample report now shows gates and gate-checked pilots, and proposes no pilot in client delivery. |
| Impact 3 / Effort 2 gaps were unclassifiable under the method's rule | Exhaustive prioritisation test | Single deterministic rule set |

## Validation performed

- `python3 -m unittest discover -s docs/ai-native-engineering-transformation/tools/tests`: **34 tests pass**. They cover:
  - every failure case in finding 1 (blank score, missing row, duplicate row, invalid and over-claimed confidence, N/A without a reason and with a score, unknown ID, edited metadata, missing header, placeholder unit, formula injection, unknown source, CLI exit 2 with no output file);
  - the scoring rules (cap, survey not objective, gate, minimum, lowest confidence, no overall score);
  - multiple units, semicolon and byte-order-mark input, round trip of the blank template;
  - golden files (smoke fixture, ExampleCo);
  - generator coverage;
  - every prioritisation combination.
- `tools/build_assessment.py --check`: coverage checks pass.
- Internal Markdown links: 0 broken.
- Confidentiality scan of the public docs: no prospect or client names.

## Remaining limitations (not fixed, by design or pending)

1. **Not calibrated.** The instrument (53 questions, 18 survey items, rubric anchors) is an E5 first version. It needs a real pilot assessment and inter-assessor calibration before any claim of repeatability.
2. **The evidence threshold is deliberately strict.** Interview-only evidence cannot establish L3 or higher. This may understate maturity where artefacts are hard to access, such as client-owned systems. The data quality field and the narrative report should explain such cases.
3. **The critical sub-capability set (D2.2, D2.3, D2.4, D6.3) and the threshold (L2) are judgement calls.** Review them after the first engagements.
4. **The 30-day retention default** is a planning default, not legal advice. Align it with each organisation's policy and contracts.
5. **The scorer checks consistency, not truth.** It cannot verify that evidence recorded as A was actually seen. Calibration and the evidence log are the controls.
6. **EU AI Act dates** remain pending a primary-source check (claim register C-09), before Book 01.

## Next

Re-review by ChatGPT. After sign-off: Milestone 2 (Book 03, agentic engineering).
