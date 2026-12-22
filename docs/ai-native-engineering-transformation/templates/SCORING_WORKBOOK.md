# Scoring Workbook and Evidence Log: How to Use Them

Scoring uses two CSV files that open in Excel, Google Sheets or any spreadsheet tool:

| File | What it holds |
| --- | --- |
| [`scoring-workbook.csv`](scoring-workbook.csv) | One row per sub-capability, per unit: the score, the evidence it rests on, confidence and data quality |
| [`evidence-log.csv`](evidence-log.csv) | One row per evidence record: what was observed, where it came from, when and by whom |

Copy all the workbook rows once for each unit assessed, and keep every row: a unit with missing rows is rejected.

## Exact columns

Each file must have **exactly** these columns: no duplicates, no extra columns, in any order. Every row must have the same number of fields as the header. Add comments in the `notes` column, not in new columns.

### Scoring workbook

| Column | Fill in | Allowed values |
| --- | --- | --- |
| `unit` | Yes | The unit name, e.g. a location, business line or client account. Replace `<unit>`. Letters, digits, spaces and `. , & ( ) / ' -` only; up to 60 characters; no `\|` or line breaks. |
| `dimension_id`, `dimension`, `sub_id`, `sub_capability` | Pre-filled | **Do not edit.** Edited rows are rejected. |
| `applicable` | Yes | `Y` or `N` |
| `na_reason` | If N | Why the sub-capability does not apply. Leave score, evidence refs, confidence and data quality blank. |
| `score_1_to_5` | If Y | 1–5, from the [rubric](../books/02-ai-maturity-assessment/chapters/02-scoring-rubric.md). Required. |
| `evidence_refs` | If Y | Evidence-log ids, separated by `;` or `,`, e.g. `EV-014; EV-022`. Each must exist in the log for the same unit, or for `All`. |
| `evidence_confidence` | If Y | `H`, `M` or `L`, no higher than the cited records allow (below) |
| `data_quality` | If Y | `Good`, `Partial`, `Poor` or `None` |
| `key_evidence` | Recommended | A one-line summary of what the cited records show. Never paste client code or personal data. |
| `notes` | Optional | Calibration notes, disagreements |
| `dora_capabilities`, `nist_functions` | Pre-filled | Crosswalk tags; do not edit |

### Evidence log

| Column | Meaning |
| --- | --- |
| `evidence_id` | Unique id, e.g. `EV-014` (letters, digits, `-`, `_`, `.`) |
| `unit` | The unit the record is about, or `All` for organisation-wide evidence such as a company policy |
| `source_type` | `A` artefact review · `T` telemetry · `I` interview · `S` anonymous survey · `SA` self-assessment |
| `origin` | **The system, document or group of people the record comes from**, e.g. "Unit 2 repositories and CI", "release dashboard", "Unit 2 engineering leaders". Records sharing an origin are not independent. Labels are compared ignoring case, accents of form and extra spaces, so write each origin the same way every time. |
| `observation` | What was observed, e.g. "Branch protection requires 1 reviewer on 9 of 12 repos". No code, credentials, personal or client-confidential text. |
| `date` | A real calendar date, written `YYYY-MM-DD` |
| `collected_by` | Assessor initials or role |

## Quick reference: confidence

| Cited evidence | Highest confidence allowed |
| --- | --- |
| Two or more records from **different origins**, at least one artefact (A) or telemetry (T) | H |
| At least one artefact or telemetry record, or an interview record | M |
| Only survey and/or self-assessment records | L |

Two artefact records from the same dashboard count as **one** origin. Scores of **3 or more** also need at least one artefact or telemetry record; without one, the dimension is capped at L2.

## Producing the heatmap

```bash
python3 docs/ai-native-engineering-transformation/tools/score_assessment.py my-workbook.csv \
  --evidence my-evidence-log.csv --out heatmap.md
```

The tool **fails closed**. If anything in either file is invalid, it lists every error, writes no heatmap and exits with status 2. Fix the errors and run it again. When both files are valid, it produces:

- the heatmap (dimension × unit), showing level, **minimum sub-capability level** and confidence;
- **pilot gates**: critical sub-capabilities (D2.2, D2.3, D2.4, D6.3) at L2 or below, and the pilots they block;
- flags (weak links, capped dimensions) and warnings.

It never produces an overall score. Scoring rules: [Book 02, chapter 1, section 5](../books/02-ai-maturity-assessment/chapters/01-assessment-model.md#5-scoring-rules).

## Spreadsheet tips

- **Save as CSV UTF-8.** Comma-, semicolon- and tab-separated files are all accepted, as is the byte-order mark Excel adds. Broken quotation marks or NUL characters are reported as errors.
- **Formula safety:** a free-text cell starting with `=`, `+`, `-` or `@` is rejected, because spreadsheets can run it as a formula. Rephrase it, or start it with an apostrophe (`'`).
- Keep both files in the engagement's agreed storage location, not on personal devices ([method, section 5](../books/02-ai-maturity-assessment/chapters/03-assessment-method.md#5-confidentiality-and-evidence-handling)).

## Example and tests

- The fictional ExampleCo files, [`exampleco-workbook.csv`](../books/02-ai-maturity-assessment/examples/exampleco-workbook.csv) and [`exampleco-evidence-log.csv`](../books/02-ai-maturity-assessment/examples/exampleco-evidence-log.csv), produce the committed [`exampleco-heatmap.md`](../books/02-ai-maturity-assessment/examples/exampleco-heatmap.md). A test checks that the scorer reproduces it exactly.
- Run all tests from the repository root:

  ```bash
  python3 -m unittest discover -s docs/ai-native-engineering-transformation/tools/tests -v
  ```

## Regenerating the blank templates

Both blank files are generated from [`tools/assessment_model.py`](../tools/assessment_model.py). After editing the model, run:

```bash
python3 docs/ai-native-engineering-transformation/tools/build_assessment.py
```
