"""Tests for the Book 02 scoring contract.

Run from the repository root:
    python3 -m unittest discover -s docs/ai-native-engineering-transformation/tools/tests -v
Standard library only.
"""
import csv
import io
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
TOOLS = HERE.parent
ROOT = TOOLS.parent
sys.path.insert(0, str(TOOLS))
import assessment_model as m  # noqa: E402
import score_assessment as s  # noqa: E402

TEMPLATE = ROOT / "templates" / "scoring-workbook.csv"


def workbook(units=("Unit A",), overrides=None, drop=None, extra=None, delimiter=","):
    """Build a valid workbook from the blank template, then apply changes.

    overrides: {(unit, sub_id): {column: value}}
    drop: set of (unit, sub_id) rows to omit
    extra: list of row dicts appended as-is
    """
    template = list(csv.DictReader(io.StringIO(TEMPLATE.read_text(encoding="utf-8"))))
    rows = []
    for u in units:
        for r in template:
            row = dict(r, unit=u, applicable="Y", score_1_to_5="3", evidence_sources="I,A",
                       evidence_confidence="M", data_quality="Good")
            if (u, r["sub_id"]) in (drop or set()):
                continue
            row.update((overrides or {}).get((u, r["sub_id"]), {}))
            rows.append(row)
    rows += extra or []
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=m.WORKBOOK_COLUMNS, delimiter=delimiter, lineterminator="\n",
                       extrasaction="ignore")
    w.writeheader()
    w.writerows(rows)
    return buf.getvalue()


class ValidWorkbooks(unittest.TestCase):
    def test_multiple_units(self):
        md, _ = s.score_text(workbook(units=("North", "South")))
        self.assertIn("| Dimension | North | South |", md)
        self.assertIn("🟨 L3 · min L3 · M", md)

    def test_blank_template_round_trip(self):
        # the generated blank workbook has exactly one row per sub-capability
        headers, rows = s.read_workbook(TEMPLATE.read_text(encoding="utf-8"))
        self.assertEqual(headers, m.WORKBOOK_COLUMNS)
        self.assertEqual([r["sub_id"] for r in rows], list(s.expected_subs()))

    def test_semicolon_delimiter_and_bom(self):
        text = "\ufeff" + workbook(delimiter=";")
        md, _ = s.score_text(text)
        self.assertIn("Unit A", md)

    def test_na_with_reason_renders_na(self):
        ov = {("Unit A", sid): {"applicable": "N", "na_reason": "Product company", "score_1_to_5": "",
                                "evidence_sources": "", "evidence_confidence": "", "data_quality": ""}
              for sid in ("D9.1", "D9.2", "D9.3", "D9.4")}
        md, _ = s.score_text(workbook(overrides=ov))
        self.assertIn("| D9 Commercial and customer readiness | N/A |", md)


class FailClosed(unittest.TestCase):
    def assertInvalid(self, text, fragment):
        with self.assertRaises(s.WorkbookError) as cm:
            s.score_text(text)
        self.assertIn(fragment, str(cm.exception))

    def test_blank_score_is_unscored_not_na(self):
        self.assertInvalid(workbook(overrides={("Unit A", "D1.1"): {"score_1_to_5": ""}}), "unscored")

    def test_missing_row(self):
        self.assertInvalid(workbook(drop={("Unit A", "D5.6")}), "missing rows for D5.6")

    def test_duplicate_row(self):
        extra = [dict(zip(m.WORKBOOK_COLUMNS, next(csv.reader(io.StringIO(workbook().splitlines()[1])))))]
        self.assertInvalid(workbook(extra=extra), "duplicate row")

    def test_invalid_confidence(self):
        self.assertInvalid(workbook(overrides={("Unit A", "D1.1"): {"evidence_confidence": "X"}}),
                           "evidence_confidence must be H, M or L")

    def test_confidence_higher_than_sources_allow(self):
        self.assertInvalid(workbook(overrides={("Unit A", "D1.1"): {"evidence_sources": "S",
                                                                    "evidence_confidence": "H"}}),
                           "higher than the sources")

    def test_single_objective_source_cannot_be_high(self):
        self.assertInvalid(workbook(overrides={("Unit A", "D1.1"): {"evidence_sources": "A",
                                                                    "evidence_confidence": "H"}}),
                           "max M")

    def test_na_without_reason(self):
        self.assertInvalid(workbook(overrides={("Unit A", "D9.1"): {"applicable": "N", "score_1_to_5": "",
                                                                    "evidence_sources": "", "evidence_confidence": "",
                                                                    "data_quality": ""}}), "N/A without a reason")

    def test_na_with_score(self):
        self.assertInvalid(workbook(overrides={("Unit A", "D9.1"): {"applicable": "N", "na_reason": "x"}}),
                           "must leave score")

    def test_unknown_sub_capability(self):
        extra = [dict(zip(m.WORKBOOK_COLUMNS, ["Unit A", "D1", "x", "D1.9", "x", "Y", "", "3", "A", "M", "Good",
                                               "", "", "", ""]))]
        self.assertInvalid(workbook(extra=extra), "unknown sub-capability id 'D1.9'")

    def test_edited_dimension_metadata(self):
        self.assertInvalid(workbook(overrides={("Unit A", "D1.1"): {"sub_capability": "Something else"}}),
                           "does not match the model")

    def test_missing_header(self):
        text = workbook().replace("evidence_confidence", "confidence", 1)
        self.assertInvalid(text, "Missing required columns: evidence_confidence")

    def test_placeholder_unit(self):
        self.assertInvalid(workbook(units=("<unit>",)), "placeholder")

    def test_formula_injection(self):
        self.assertInvalid(workbook(overrides={("Unit A", "D1.1"): {"key_evidence": "=HYPERLINK(\"x\")"}}),
                           "formula character")

    def test_unknown_source(self):
        self.assertInvalid(workbook(overrides={("Unit A", "D1.1"): {"evidence_sources": "A,Q"}}),
                           "unknown evidence source")

    def test_cli_exits_non_zero_and_writes_nothing(self):
        with tempfile.TemporaryDirectory() as d:
            bad = Path(d) / "bad.csv"
            out = Path(d) / "heatmap.md"
            bad.write_text(workbook(drop={("Unit A", "D1.1")}), encoding="utf-8")
            r = subprocess.run([sys.executable, "-I", str(TOOLS / "score_assessment.py"), str(bad),
                                "--out", str(out)], capture_output=True, text=True)
            self.assertEqual(r.returncode, 2)
            self.assertFalse(out.exists())
            self.assertIn("No heatmap was produced", r.stderr)


class ScoringRules(unittest.TestCase):
    def test_unsupported_score_caps_dimension(self):
        md, _ = s.score_text(workbook(overrides={("Unit A", "D4.3"): {"score_1_to_5": "4",
                                                                      "evidence_sources": "I"}}))
        self.assertIn("| D4 Engineering workflow and agentic SDLC | 🟧 L2 · min L3 · M ❗ |", md)

    def test_survey_is_not_objective_evidence(self):
        md, _ = s.score_text(workbook(overrides={("Unit A", "D3.1"): {"evidence_sources": "S,SA",
                                                                      "evidence_confidence": "L"}}))
        self.assertIn("❗", md)

    def test_critical_gate_blocks_regardless_of_median(self):
        md, _ = s.score_text(workbook(overrides={("Unit A", "D2.3"): {"score_1_to_5": "1"}}))
        self.assertIn("🟨 L3 · min L1 · M ⚠ ⛔", md)
        self.assertIn("⛔ **Unit A / D2.3** at L1: blocks any agent access to client code", md)

    def test_minimum_always_shown(self):
        md, _ = s.score_text(workbook(overrides={("Unit A", "D5.6"): {"score_1_to_5": "2"}}))
        self.assertIn("| D5 Platform, data and architecture | 🟨 L3 · min L2 · M |", md)

    def test_lowest_confidence_wins(self):
        md, _ = s.score_text(workbook(overrides={("Unit A", "D1.1"): {"score_1_to_5": "2",
                                                                      "evidence_sources": "SA",
                                                                      "evidence_confidence": "L"}}))
        self.assertIn("| D1 Strategy and value alignment | 🟨 L3 · min L2 · L |", md)

    def test_no_overall_score(self):
        md, _ = s.score_text(workbook())
        self.assertNotIn("overall:", md.lower())


class GoldenFiles(unittest.TestCase):
    def test_smoke_fixture(self):
        text = (HERE / "fixtures" / "smoke-workbook.csv").read_text(encoding="utf-8")
        expected = (HERE / "fixtures" / "smoke-heatmap.md").read_text(encoding="utf-8")
        self.assertEqual(s.score_text(text)[0], expected)

    def test_exampleco_is_reproducible(self):
        ex = ROOT / "books" / "02-ai-maturity-assessment" / "examples"
        md, _ = s.score_text((ex / "exampleco-workbook.csv").read_text(encoding="utf-8"))
        self.assertEqual(md, (ex / "exampleco-heatmap.md").read_text(encoding="utf-8"))

    def test_generator_coverage_checks(self):
        r = subprocess.run([sys.executable, "-I", str(TOOLS / "build_assessment.py"), "--check"],
                           capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)


if __name__ == "__main__":
    unittest.main()
