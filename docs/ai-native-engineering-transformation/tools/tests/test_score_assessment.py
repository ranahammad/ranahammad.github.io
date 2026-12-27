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

# Default evidence: an interview and a repository review, from different origins.
DEFAULT_EVIDENCE = [
    {"evidence_id": "EV-I1", "unit": "All", "source_type": "I", "origin": "engineering leaders",
     "observation": "Interviews", "date": "2027-01-12", "collected_by": "AS"},
    {"evidence_id": "EV-A1", "unit": "All", "source_type": "A", "origin": "repositories",
     "observation": "Repository review", "date": "2027-01-12", "collected_by": "AS"},
]


def to_csv(columns, rows, delimiter=","):
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=columns, delimiter=delimiter, lineterminator="\n", extrasaction="ignore")
    w.writeheader()
    w.writerows(rows)
    return buf.getvalue()


def evidence(extra=None, replace=None):
    rows = [dict(r) for r in (replace if replace is not None else DEFAULT_EVIDENCE)]
    return to_csv(m.EVIDENCE_LOG_COLUMNS, rows + (extra or []))


def ev(eid, stype, origin, unit="All"):
    return {"evidence_id": eid, "unit": unit, "source_type": stype, "origin": origin,
            "observation": "x", "date": "2027-01-12", "collected_by": "AS"}


def workbook(units=("Unit A",), overrides=None, drop=None, extra=None, delimiter=","):
    template = list(csv.DictReader(io.StringIO(TEMPLATE.read_text(encoding="utf-8"))))
    rows = []
    for u in units:
        for r in template:
            if (u, r["sub_id"]) in (drop or set()):
                continue
            row = dict(r, unit=u, applicable="Y", score_1_to_5="3", evidence_refs="EV-I1; EV-A1",
                       evidence_confidence="M", data_quality="Good")
            row.update((overrides or {}).get((u, r["sub_id"]), {}))
            rows.append(row)
    return to_csv(m.WORKBOOK_COLUMNS, rows + (extra or []), delimiter)


def score(wb=None, evid=None):
    return s.score_text(wb if wb is not None else workbook(), evid if evid is not None else evidence())


class ValidWorkbooks(unittest.TestCase):
    def test_multiple_units(self):
        md, _ = score(workbook(units=("North", "South")))
        self.assertIn("| Dimension | North | South |", md)
        self.assertIn("🟨 L3 · min L3 · M", md)

    def test_blank_template_round_trip(self):
        rows, errors = s.read_csv(TEMPLATE.read_text(encoding="utf-8"), m.WORKBOOK_COLUMNS, "workbook")
        self.assertEqual(errors, [])
        self.assertEqual([r["sub_id"] for _, r in rows], list(s.expected_subs()))

    def test_blank_evidence_template_has_exact_columns(self):
        header = (ROOT / "templates" / "evidence-log.csv").read_text(encoding="utf-8").strip().split(",")
        self.assertEqual(header, m.EVIDENCE_LOG_COLUMNS)

    def test_semicolon_delimiter_and_bom(self):
        md, _ = score("\ufeff" + workbook(delimiter=";"))
        self.assertIn("Unit A", md)

    def test_column_order_is_free(self):
        rows = list(csv.DictReader(io.StringIO(workbook())))
        cols = list(reversed(m.WORKBOOK_COLUMNS))
        md, _ = score(to_csv(cols, rows))
        self.assertIn("Unit A", md)

    def test_na_with_reason_renders_na(self):
        ov = {("Unit A", sid): {"applicable": "N", "na_reason": "Product company", "score_1_to_5": "",
                                "evidence_refs": "", "evidence_confidence": "", "data_quality": ""}
              for sid in ("D9.1", "D9.2", "D9.3", "D9.4")}
        md, _ = score(workbook(overrides=ov))
        self.assertIn("| D9 Commercial and customer readiness | N/A |", md)

    def test_unit_names_in_other_scripts_allowed(self):
        md, _ = score(workbook(units=("Kuala Lumpur (KL)", "København")))
        self.assertIn("København", md)


class FailClosed(unittest.TestCase):
    def assertInvalid(self, fragment, wb=None, evid=None):
        with self.assertRaises(s.WorkbookError) as cm:
            score(wb, evid)
        self.assertIn(fragment, str(cm.exception))

    # --- file structure (review round 2, finding 1) ---
    def test_duplicate_header(self):
        text = workbook().replace("notes,", "notes,notes,", 1)
        self.assertInvalid("duplicate column(s): notes", text)

    def test_unexpected_extra_header(self):
        lines = workbook().splitlines()
        lines[0] += ",comments"
        lines[1:] = [ln + ",x" for ln in lines[1:]]
        self.assertInvalid("unexpected column(s): comments", "\n".join(lines) + "\n")

    def test_row_with_extra_field(self):
        lines = workbook().splitlines()
        lines[3] += ",overflow"
        self.assertInvalid("fields, expected 15", "\n".join(lines) + "\n")

    def test_row_with_missing_field(self):
        lines = workbook().splitlines()
        lines[3] = lines[3].rsplit(",", 1)[0]
        self.assertInvalid("fields, expected 15", "\n".join(lines) + "\n")

    def test_missing_header(self):
        self.assertInvalid("missing required column(s): evidence_confidence",
                           workbook().replace("evidence_confidence", "confidence", 1))

    def test_evidence_log_duplicate_header(self):
        self.assertInvalid("evidence log: duplicate column(s): origin",
                           evid=evidence().replace("origin,", "origin,origin,", 1))

    def test_empty_evidence_log(self):
        self.assertInvalid("evidence log: no data rows", evid=evidence(replace=[]))

    # --- content ---
    def test_blank_score_is_unscored_not_na(self):
        self.assertInvalid("unscored", workbook(overrides={("Unit A", "D1.1"): {"score_1_to_5": ""}}))

    def test_missing_row(self):
        self.assertInvalid("missing rows for D5.6", workbook(drop={("Unit A", "D5.6")}))

    def test_duplicate_row(self):
        first = next(csv.DictReader(io.StringIO(workbook())))
        self.assertInvalid("duplicate row", workbook(extra=[first]))

    def test_invalid_confidence(self):
        self.assertInvalid("evidence_confidence must be H, M or L",
                           workbook(overrides={("Unit A", "D1.1"): {"evidence_confidence": "X"}}))

    def test_na_without_reason(self):
        self.assertInvalid("N/A without a reason", workbook(overrides={("Unit A", "D9.1"): {
            "applicable": "N", "score_1_to_5": "", "evidence_refs": "", "evidence_confidence": "",
            "data_quality": ""}}))

    def test_na_with_score(self):
        self.assertInvalid("must leave score", workbook(overrides={("Unit A", "D9.1"): {
            "applicable": "N", "na_reason": "x"}}))

    def test_unknown_sub_capability(self):
        extra = [dict(zip(m.WORKBOOK_COLUMNS, ["Unit A", "D1", "x", "D1.9", "x", "Y", "", "3", "EV-A1", "M",
                                               "Good", "", "", "", ""]))]
        self.assertInvalid("unknown sub-capability id 'D1.9'", workbook(extra=extra))

    def test_edited_dimension_metadata(self):
        self.assertInvalid("does not match the model",
                           workbook(overrides={("Unit A", "D1.1"): {"sub_capability": "Something else"}}))

    def test_placeholder_unit(self):
        self.assertInvalid("placeholder", workbook(units=("<unit>",)))

    def test_formula_injection_in_workbook(self):
        self.assertInvalid("formula character",
                           workbook(overrides={("Unit A", "D1.1"): {"key_evidence": "=HYPERLINK(\"x\")"}}))

    def test_formula_injection_in_evidence_log(self):
        bad = ev("EV-X1", "A", "repos")
        bad["observation"] = "@SUM(1)"
        self.assertInvalid("formula character", evid=evidence(extra=[bad]))

    def test_unknown_evidence_ref(self):
        self.assertInvalid("not in the evidence log: EV-Q9",
                           workbook(overrides={("Unit A", "D1.1"): {"evidence_refs": "EV-A1; EV-Q9"}}))

    def test_evidence_from_another_unit(self):
        self.assertInvalid("belong to another unit: EV-B1",
                           workbook(overrides={("Unit A", "D1.1"): {"evidence_refs": "EV-B1"}}),
                           evidence(extra=[ev("EV-B1", "A", "unit B repos", unit="Unit B")]))

    def test_duplicate_evidence_id(self):
        self.assertInvalid("duplicate evidence_id EV-A1", evid=evidence(extra=[ev("EV-A1", "T", "pipeline")]))

    def test_invalid_evidence_type(self):
        self.assertInvalid("source_type must be", evid=evidence(extra=[ev("EV-X1", "Q", "x")]))

    # --- unit names (review round 2, finding 3) ---
    def test_unit_with_pipe_rejected(self):
        self.assertInvalid("no | or line breaks", workbook(units=("North | South",)))

    def test_unit_with_line_break_rejected(self):
        self.assertInvalid("no | or line breaks", workbook(units=("North\nSouth",)))

    def test_unit_with_markdown_rejected(self):
        self.assertInvalid("no | or line breaks", workbook(units=("**North**",)))

    def test_cli_exits_non_zero_and_writes_nothing(self):
        cases = {
            "missing row": workbook(drop={("Unit A", "D1.1")}),
            "duplicate header": workbook().replace("notes,", "notes,notes,", 1),
            "extra field": "\n".join(workbook().splitlines()[:3] + [workbook().splitlines()[3] + ",x"]) + "\n",
            "pipe in unit": workbook(units=("A|B",)),
        }
        for name, text in cases.items():
            with self.subTest(name), tempfile.TemporaryDirectory() as d:
                wb, evf, out = Path(d) / "wb.csv", Path(d) / "ev.csv", Path(d) / "heatmap.md"
                wb.write_text(text, encoding="utf-8")
                evf.write_text(evidence(), encoding="utf-8")
                r = subprocess.run([sys.executable, "-I", str(TOOLS / "score_assessment.py"), str(wb),
                                    "--evidence", str(evf), "--out", str(out)], capture_output=True, text=True)
                self.assertEqual(r.returncode, 2, r.stderr)
                self.assertFalse(out.exists())
                self.assertIn("No heatmap was produced", r.stderr)


class Round3Hardening(unittest.TestCase):
    """Review round 3: real dates, robust origin comparison, malformed CSV."""

    def assertInvalid(self, fragment, wb=None, evid=None):
        with self.assertRaises(s.WorkbookError) as cm:
            score(wb, evid)
        self.assertIn(fragment, str(cm.exception))

    def test_impossible_date_rejected(self):
        for bad in ("2026-19-42", "2026-02-30", "2026-1-5", "21/12/2026"):
            with self.subTest(bad):
                rec = ev("EV-X1", "A", "repos")
                rec["date"] = bad
                self.assertInvalid("real date", evid=evidence(extra=[rec]))

    def test_leap_day_accepted(self):
        rec = ev("EV-X1", "A", "repos")
        rec["date"] = "2028-02-29"
        md, _ = score(evid=evidence(extra=[rec]))
        self.assertIn("Unit A", md)

    def test_equivalent_origins_are_one_origin(self):
        variants = [("Release Dashboard", "release   dashboard"), ("STRASSE logs", "straße logs"),
                    ("ｒｅｌｅａｓｅ dashboard", "release dashboard")]
        for a, b in variants:
            with self.subTest(a=a, b=b):
                recs = [ev("EV-X1", "A", a), ev("EV-X2", "T", b)]
                self.assertInvalid("max M", workbook(overrides={("Unit A", "D1.1"): {
                    "evidence_refs": "EV-X1; EV-X2", "evidence_confidence": "H"}}), evidence(extra=recs))

    def test_malformed_quoting_is_a_validation_error(self):
        lines = workbook().splitlines()
        lines[3] = '"Unit A"x' + lines[3][len("Unit A"):]
        self.assertInvalid("malformed CSV", "\n".join(lines) + "\n")

    def test_unclosed_quote_is_a_validation_error(self):
        lines = workbook().splitlines()
        lines[3] = '"' + lines[3]
        self.assertInvalid("malformed CSV", "\n".join(lines) + "\n")

    def test_nul_character_rejected(self):
        self.assertInvalid("NUL characters", workbook().replace("Unit A", "Unit\x00A", 1))

    def test_cli_malformed_csv_exits_2_with_no_output(self):
        lines = workbook().splitlines()
        lines[3] = '"' + lines[3]
        with tempfile.TemporaryDirectory() as d:
            wb, evf, out = Path(d) / "wb.csv", Path(d) / "ev.csv", Path(d) / "heatmap.md"
            wb.write_text("\n".join(lines) + "\n", encoding="utf-8")
            evf.write_text(evidence(), encoding="utf-8")
            r = subprocess.run([sys.executable, "-I", str(TOOLS / "score_assessment.py"), str(wb),
                                "--evidence", str(evf), "--out", str(out)], capture_output=True, text=True)
            self.assertEqual(r.returncode, 2, r.stderr)
            self.assertFalse(out.exists())
            self.assertIn("malformed CSV", r.stderr)
            self.assertNotIn("Traceback", r.stderr)


class Confidence(unittest.TestCase):
    """Review round 2, finding 2: H requires independent records, not just two types."""

    def conf(self, refs, records, claimed):
        return score(workbook(overrides={("Unit A", "D1.1"): {"evidence_refs": refs,
                                                              "evidence_confidence": claimed}}),
                     evidence(extra=records))

    def test_two_records_same_origin_cannot_be_high(self):
        recs = [ev("EV-X1", "A", "Release dashboard"), ev("EV-X2", "T", "release dashboard")]
        with self.assertRaises(s.WorkbookError) as cm:
            self.conf("EV-X1; EV-X2", recs, "H")
        self.assertIn("max M", str(cm.exception))

    def test_two_artefacts_from_different_origins_can_be_high(self):
        recs = [ev("EV-X1", "A", "CI configuration"), ev("EV-X2", "A", "branch protection settings")]
        md, _ = self.conf("EV-X1; EV-X2", recs, "H")
        self.assertIn("Unit A", md)

    def test_single_objective_record_is_at_most_medium(self):
        with self.assertRaises(s.WorkbookError) as cm:
            self.conf("EV-A1", [], "H")
        self.assertIn("max M", str(cm.exception))

    def test_perception_only_is_low(self):
        recs = [ev("EV-X1", "S", "survey"), ev("EV-X2", "SA", "questionnaire")]
        with self.assertRaises(s.WorkbookError) as cm:
            self.conf("EV-X1; EV-X2", recs, "M")
        self.assertIn("max L", str(cm.exception))

    def test_interview_alone_is_medium(self):
        md, _ = self.conf("EV-I1", [], "M")
        self.assertIn("❗", md)  # medium confidence, but no objective record: capped


class ScoringRules(unittest.TestCase):
    def test_unsupported_score_caps_dimension(self):
        md, _ = score(workbook(overrides={("Unit A", "D4.3"): {"score_1_to_5": "4", "evidence_refs": "EV-I1"}}))
        self.assertIn("| D4 Engineering workflow and agentic SDLC | 🟧 L2 · min L3 · M ❗ |", md)

    def test_survey_is_not_objective_evidence(self):
        md, _ = score(workbook(overrides={("Unit A", "D3.1"): {"evidence_refs": "EV-S1",
                                                               "evidence_confidence": "L"}}),
                      evidence(extra=[ev("EV-S1", "S", "survey")]))
        self.assertIn("❗", md)

    def test_critical_gate_blocks_regardless_of_median(self):
        md, _ = score(workbook(overrides={("Unit A", "D2.3"): {"score_1_to_5": "1"}}))
        self.assertIn("🟨 L3 · min L1 · M ⚠ ⛔", md)
        self.assertIn("⛔ **Unit A / D2.3** at L1: blocks any agent access to client code", md)

    def test_minimum_always_shown(self):
        md, _ = score(workbook(overrides={("Unit A", "D5.6"): {"score_1_to_5": "2"}}))
        self.assertIn("| D5 Platform, data and architecture | 🟨 L3 · min L2 · M |", md)

    def test_lowest_confidence_wins(self):
        md, _ = score(workbook(overrides={("Unit A", "D1.1"): {"score_1_to_5": "2", "evidence_refs": "EV-SA1",
                                                               "evidence_confidence": "L"}}),
                      evidence(extra=[ev("EV-SA1", "SA", "questionnaire")]))
        self.assertIn("| D1 Strategy and value alignment | 🟨 L3 · min L2 · L |", md)

    def test_no_overall_score(self):
        md, _ = score()
        self.assertNotIn("overall:", md.lower())


class GoldenFiles(unittest.TestCase):
    def test_smoke_fixture(self):
        fx = HERE / "fixtures"
        md, _ = s.score_text((fx / "smoke-workbook.csv").read_text(encoding="utf-8"),
                             (fx / "smoke-evidence.csv").read_text(encoding="utf-8"))
        self.assertEqual(md, (fx / "smoke-heatmap.md").read_text(encoding="utf-8"))

    def test_exampleco_is_reproducible(self):
        ex = ROOT / "books" / "02-ai-maturity-assessment" / "examples"
        md, _ = s.score_text((ex / "exampleco-workbook.csv").read_text(encoding="utf-8"),
                             (ex / "exampleco-evidence-log.csv").read_text(encoding="utf-8"))
        self.assertEqual(md, (ex / "exampleco-heatmap.md").read_text(encoding="utf-8"))

    def test_generator_coverage_checks(self):
        r = subprocess.run([sys.executable, "-I", str(TOOLS / "build_assessment.py"), "--check"],
                           capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)


if __name__ == "__main__":
    unittest.main()
