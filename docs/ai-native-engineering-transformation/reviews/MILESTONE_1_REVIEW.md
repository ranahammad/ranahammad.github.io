# Milestone 1 Review: Book 02 Assessment MVP

| Item | Value |
| --- | --- |
| Milestone | 1: Book 02 assessment MVP and templates |
| Implementation | Claude (implementation lane) |
| Independent review | ChatGPT (architecture and QA lane): round 1 on 20 Dec 2026; round 2 (source review of `a3261eb`) on 21 Dec 2026; round 3 (source review of `41995c8`) on 21 Dec 2026; sign-off review of `2e269c1` on 22 Dec 2026 |
| Fixes applied | Round 1: `a3261eb` (21 Dec 2026). Round 2: `41995c8` (21 Dec 2026). Round 3: `2e269c1` (22 Dec 2026). |
| Status | **✅ Signed off by the independent reviewer on 22 Dec 2026** (source-level review of `2e269c1`, CI confirmed). Milestone 2 may proceed. The scores remain uncalibrated E5 judgements, not validated industry benchmarks. |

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

## Round 2 findings and fixes

| # | Finding (summary) | Priority | Fix | Status |
| --- | --- | --- | --- | --- |
| R2-1 | Fail-closed CSV validation incomplete: duplicate headers collapsed by `DictReader`; rows with extra or missing fields silently accepted; unexpected headers accepted | High | The CSV reader is rewritten on `csv.reader`. Each file must have **exactly** its documented column set (any order); duplicate, missing or unexpected columns are errors. Every row must have exactly the header's field count; blank lines are skipped. The same rules apply to the new evidence log. | ✅ |
| R2-2 | Confidence H could not prove independent evidence: type codes (A + T) show two evidence *types*, not two independent sources | High | Adopted the reviewer's preferred option. Scores now cite **evidence-log ids** (`evidence_refs`). Each record has a source type and an **origin** (the system, document or group of people it comes from). H requires **two records from different origins, at least one objective**; M requires one objective record or an interview; L means perception only. Cited ids must exist and belong to the same unit or `All`. New blank template: `templates/evidence-log.csv`. Limitation: the tool checks *declared* origins; true independence is assessor judgement, checked in calibration. | ✅ |
| R2-3 | Unit names could break or inject into the Markdown heatmap | Medium | Unit names are validated: letters (any script), digits, spaces and `. , & ( ) / ' -`, up to 60 characters. A pipe, line break, Markdown markup or control character is rejected. | ✅ |

## Round 3 findings and fixes (ChatGPT review of `41995c8`, 21 Dec 2026)

| # | Finding | Fix | Status |
| --- | --- | --- | --- |
| R3-1 | `DATE_RE` checked only the shape, so impossible dates passed | After the format check, the date is parsed with `datetime.date.fromisoformat`. 2026-19-42, 2026-02-30 and non-ISO forms are rejected; leap days are accepted. | ✅ |
| R3-2 | Origin labels compared with `strip().lower()` | Origins are compared after Unicode **NFKC** normalisation, **case-folding** and **whitespace collapsing** (e.g. "STRASSE" = "straße"; full-width = ASCII; repeated spaces). The docs state that origin identity is an assessor judgement, not machine-verifiable. | ✅ |
| R3-3 | Malformed CSV parser errors were not handled deliberately | Parsing uses `csv.reader(strict=True)`. `csv.Error` is caught and reported as a validation error with its line number; NUL characters are rejected. The CLI exits 2 with no output file and no traceback. | ✅ |
| R3-4 | The review record said CI was pending while the board said it succeeded | Reconciled below with exact run ids. | ✅ |

**Migration check:** the ExampleCo workbook and the smoke fixture were converted to evidence ids with an evidence log. Both heatmaps came out **identical** to the round-1 outputs (only a warning's wording changed from "row" to "workbook line"). The contract change did not alter any score.

## Issues the new checks found in our own material

| Issue | Found by | Fix |
| --- | --- | --- |
| ExampleCo claimed confidence H for D4.2 with a single source | New confidence validation | Sources corrected to I, A |
| ExampleCo's proposed pilots would have been blocked in product engineering (D2.4 at L2) | New pilot gates | Product engineering D2.4 set to L3 with stated artefact evidence. The sample report now shows gates and gate-checked pilots, and proposes no pilot in client delivery. |
| Impact 3 / Effort 2 gaps were unclassifiable under the method's rule | Exhaustive prioritisation test | Single deterministic rule set |

## Validation performed

**CI (GitHub Actions, "Deploy to GitHub Pages" workflow, `pull_request` event: lint, type-check, build; no deploy):**

| Commit | Run | Result |
| --- | --- | --- |
| `a3261eb` (round 1) | [50693486039](https://github.com/ranahammad/ranahammad.github.io/actions/runs/50693486039) | success |
| `41995c8` (round 2) | [50870597103](https://github.com/ranahammad/ranahammad.github.io/actions/runs/50870597103), completed 2026-12-21 18:34 UTC | success |
| `2e269c1` (round 3, signed off) | [51030036314](https://github.com/ranahammad/ranahammad.github.io/actions/runs/51030036314) | success |

**Round 3 (`2e269c1`), run in the authoring environment:** `python3 -m unittest discover -s docs/ai-native-engineering-transformation/tools/tests`: **60 tests pass**. New regression tests: impossible and non-ISO dates rejected, leap day accepted; equivalent origin labels (case, ß/SS, full-width, spacing) treated as one origin; malformed quoting, an unclosed quote and NUL characters rejected; the CLI exits 2 on malformed CSV with no output file and no traceback. Golden files unchanged.

**Round 2 (`41995c8`), run in the authoring environment:**
- `python3 -m unittest discover -s docs/ai-native-engineering-transformation/tools/tests`: **53 tests pass**. New regression tests:
  - duplicate header (workbook and evidence log), unexpected extra column, row with an extra field, row with a missing field, empty evidence log;
  - unknown evidence id, evidence from another unit, duplicate evidence id, invalid source type, formula injection in the evidence log;
  - two records from the same origin cannot give H; two artefacts from different origins can; a single objective record gives at most M; perception only gives L; an interview alone gives M but is still capped;
  - unit names with a pipe, a line break or Markdown are rejected; names in other scripts are accepted;
  - free column order; the evidence-log template has exactly the documented columns;
  - the CLI exits 2 with no output file for a missing row, a duplicate header, an extra field and a pipe in a unit name.
- `tools/build_assessment.py --check` passes; internal links: 0 broken.

**Round 1 (`a3261eb`):**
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
5. **The scorer checks consistency, not truth.** It cannot verify that evidence recorded as A was actually seen, or that two declared origins are truly independent. Calibration and the evidence log are the controls.
6. **EU AI Act dates** remain pending a primary-source check (claim register C-09), before Book 01.
7. **Reviewer's environment.** The round-2 review was a source-level review; the reviewer did not execute the test suite. Test results above come from the authoring environment and CI.

## Next

Milestone 1 is complete. Next: Milestone 2 (Book 03, agentic engineering). Keep the assessment MVP's calibration limitations visible, and never present its scores as validated industry benchmarks.
