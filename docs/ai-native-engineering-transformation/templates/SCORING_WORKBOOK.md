# Scoring Workbook: How to Use It

The workbook is a CSV file, [`scoring-workbook.csv`](scoring-workbook.csv), with one row per sub-capability. Copy the rows once for each unit assessed. It opens in Excel, Google Sheets or any spreadsheet tool. Keep it as CSV, so that the scoring tool can read it.

## Columns

| Column | Fill in | Allowed values |
| --- | --- | --- |
| `unit` | Yes | The unit name, e.g. a location, business line or client account |
| `dimension_id`, `dimension`, `sub_id`, `sub_capability` | Pre-filled | Do not edit |
| `applicable` | Yes | `Y` or `N` |
| `na_reason` | If N | Why the sub-capability does not apply |
| `score_1_to_5` | If Y | 1–5, from the [rubric](../books/02-ai-maturity-assessment/chapters/02-scoring-rubric.md) |
| `evidence_sources` | If Y | Comma-separated: `I` interview, `A` artefact review, `T` telemetry, `S` survey, `SA` self-assessment |
| `evidence_confidence` | If Y | `H`, `M` or `L` ([definitions](../books/02-ai-maturity-assessment/chapters/01-assessment-model.md#51-fields-recorded-for-each-sub-capability)) |
| `data_quality` | If Y | `Good`, `Partial`, `Poor` or `None` |
| `key_evidence` | Recommended | What you observed, with evidence-log references, e.g. "2 of 11 repos have agent instruction files (EV-14)" |
| `notes` | Optional | Calibration notes, disagreements |
| `dora_capabilities`, `nist_functions` | Pre-filled | Crosswalk tags; do not edit |

## Producing the heatmap

```bash
python3 docs/ai-native-engineering-transformation/tools/score_assessment.py my-workbook.csv --out heatmap.md
```

The tool:
- checks every row for missing or invalid values and lists data issues to fix;
- applies the [scoring rules](../books/02-ai-maturity-assessment/chapters/01-assessment-model.md#52-rules): median rounded down, evidence threshold, weak-link flags, lowest confidence;
- outputs a Markdown heatmap (dimension × unit) plus a list of flags.

It never produces an overall score.

## Example

[`examples/exampleco-workbook.csv`](../books/02-ai-maturity-assessment/examples/exampleco-workbook.csv) is a fictional filled workbook. Its output is [`exampleco-heatmap.md`](../books/02-ai-maturity-assessment/examples/exampleco-heatmap.md).

## Regenerating the blank workbook

The blank workbook is generated from [`tools/assessment_model.py`](../tools/assessment_model.py). After editing the model, run:

```bash
python3 docs/ai-native-engineering-transformation/tools/build_assessment.py
```
