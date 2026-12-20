# Scoring Workbook: How to Use It

The workbook is a CSV file, [`scoring-workbook.csv`](scoring-workbook.csv), with one row per sub-capability. Copy all its rows once for each unit assessed, and keep every row: a unit with missing rows is rejected. It opens in Excel, Google Sheets or any spreadsheet tool.

## Columns

| Column | Fill in | Allowed values |
| --- | --- | --- |
| `unit` | Yes | The unit name, e.g. a location, business line or client account. Replace `<unit>`. |
| `dimension_id`, `dimension`, `sub_id`, `sub_capability` | Pre-filled | **Do not edit.** Edited rows are rejected. |
| `applicable` | Yes | `Y` or `N` |
| `na_reason` | If N | Why the sub-capability does not apply. Leave score, sources, confidence and data quality blank. |
| `score_1_to_5` | If Y | 1–5, from the [rubric](../books/02-ai-maturity-assessment/chapters/02-scoring-rubric.md). Required. |
| `evidence_sources` | If Y | Comma-separated: `A` artefact review, `T` telemetry, `I` interview, `S` survey, `SA` self-assessment |
| `evidence_confidence` | If Y | `H`, `M` or `L`, no higher than the sources allow ([rules](../books/02-ai-maturity-assessment/chapters/01-assessment-model.md#52-evidence-and-confidence)) |
| `data_quality` | If Y | `Good`, `Partial`, `Poor` or `None` |
| `key_evidence` | Recommended | What you observed, with evidence-log references, e.g. "2 of 11 repos have agent instruction files (EV-14)". Never paste client code or personal data. |
| `notes` | Optional | Calibration notes, disagreements |
| `dora_capabilities`, `nist_functions` | Pre-filled | Crosswalk tags; do not edit |

## Quick reference: confidence

| You have… | Highest confidence allowed |
| --- | --- |
| An artefact or telemetry source plus at least one other source | H |
| An artefact or telemetry source alone, or an interview | M |
| Only survey and/or self-assessment | L |

Scores of **3 or more** also need an artefact or telemetry source. Without one, the dimension is capped at L2.

## Producing the heatmap

```bash
python3 docs/ai-native-engineering-transformation/tools/score_assessment.py my-workbook.csv --out heatmap.md
```

The tool **fails closed**. If anything in the workbook is invalid, it lists every error, writes no heatmap and exits with status 2. Fix the errors and run it again. When the workbook is valid, it produces:

- the heatmap (dimension × unit), showing level, **minimum sub-capability level** and confidence;
- **pilot gates**: critical sub-capabilities (D2.2, D2.3, D2.4, D6.3) at L2 or below, and the pilots they block;
- flags (weak links, capped dimensions) and warnings.

It never produces an overall score. Scoring rules: [Book 02, chapter 1, section 5](../books/02-ai-maturity-assessment/chapters/01-assessment-model.md#5-scoring-rules).

## Spreadsheet tips

- **Save as CSV UTF-8.** Comma-, semicolon- and tab-separated files are all accepted, as is the byte-order mark Excel adds.
- **Formula safety:** a free-text cell starting with `=`, `+`, `-` or `@` is rejected, because spreadsheets can run it as a formula. Rephrase it, or start it with an apostrophe (`'`).
- Keep the workbook in the engagement's agreed storage location, not on personal devices ([method, section 5](../books/02-ai-maturity-assessment/chapters/03-assessment-method.md#5-confidentiality-and-evidence-handling)).

## Example and tests

- [`examples/exampleco-workbook.csv`](../books/02-ai-maturity-assessment/examples/exampleco-workbook.csv) is a fictional filled workbook. Its committed output is [`exampleco-heatmap.md`](../books/02-ai-maturity-assessment/examples/exampleco-heatmap.md), and a test checks that the scorer reproduces it exactly.
- Run all tests from the repository root:

  ```bash
  python3 -m unittest discover -s docs/ai-native-engineering-transformation/tools/tests -v
  ```

## Regenerating the blank workbook

The blank workbook is generated from [`tools/assessment_model.py`](../tools/assessment_model.py). After editing the model, run:

```bash
python3 docs/ai-native-engineering-transformation/tools/build_assessment.py
```
