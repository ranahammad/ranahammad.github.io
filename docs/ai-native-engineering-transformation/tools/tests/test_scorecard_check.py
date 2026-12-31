"""Tests for the Book 06 KPI scorecard check (chapter 1, section 6).

Run from the repository root:
    python3 -m unittest discover -s docs/ai-native-engineering-transformation/tools/tests -v
"""
import copy
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

TOOLS = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(TOOLS))
import scorecard_check as sc  # noqa: E402

EXAMPLES = TOOLS / "examples"
BASE = json.loads((EXAMPLES / "scorecard-pass.json").read_text(encoding="utf-8"))


def card(**changes):
    r = copy.deepcopy(BASE)
    r.update(changes)
    return r


def with_metric(mid, **changes):
    r = copy.deepcopy(BASE)
    for m in r["metrics"]:
        if m["metric_id"] == mid:
            m.update(changes)
            return r
    raise KeyError(mid)


def without(*mids):
    r = copy.deepcopy(BASE)
    r["metrics"] = [m for m in r["metrics"] if m["metric_id"] not in mids]
    return r


def run(r):
    return sc.run(json.dumps(r))


class ExamplesTest(unittest.TestCase):
    def test_pass_example(self):
        code, out = run(BASE)
        self.assertEqual(code, sc.EXIT_PASS, out)
        self.assertIn("does not show that AI caused", out)
        self.assertIn("Outcomes improved: 2 of 2", out)

    def test_fail_example_lists_every_reason(self):
        text = (EXAMPLES / "scorecard-fail.json").read_text(encoding="utf-8")
        code, out = sc.run(text)
        self.assertEqual(code, sc.EXIT_FAIL, out)
        for expected in ("TA1: adoption metrics are leading indicators only",
                         "D1: definition changed between periods",
                         "D2: guardrail breached, worse by 25.0%",
                         "X1: current rests on 9 observation(s)",
                         "X1: guardrail breached"):
            self.assertIn(expected, out)
        self.assertIn("NOT COMPARABLE", out)

    def test_cli_exit_codes(self):
        script = str(TOOLS / "scorecard_check.py")
        for name, expected in (("scorecard-pass.json", 0), ("scorecard-fail.json", 1)):
            proc = subprocess.run([sys.executable, script, str(EXAMPLES / name)],
                                  capture_output=True, text=True)
            self.assertEqual(proc.returncode, expected, proc.stdout)
        proc = subprocess.run([sys.executable, script, str(EXAMPLES / "missing.json")],
                              capture_output=True, text=True)
        self.assertEqual(proc.returncode, 2)
        self.assertIn("INVALID", proc.stdout)


class InvalidTest(unittest.TestCase):
    def assertInvalid(self, r_or_text, fragment=""):
        text = r_or_text if isinstance(r_or_text, str) else json.dumps(r_or_text)
        code, out = sc.run(text)
        self.assertEqual(code, sc.EXIT_INVALID, out)
        self.assertIn(fragment, out)

    def test_not_json(self):
        self.assertInvalid("{not json", "not valid JSON")

    def test_not_an_object(self):
        self.assertInvalid([], "must be an object")

    def test_duplicate_keys(self):
        text = json.dumps(BASE)
        text = text.replace('"scorecard_id": ', '"scorecard_id": "dup", "scorecard_id": ', 1)
        self.assertInvalid(text, "duplicate key 'scorecard_id'")

    def test_missing_and_unknown_top_keys(self):
        r = card()
        del r["metrics"]
        self.assertInvalid(r, "missing keys ['metrics']")
        self.assertInvalid(card(extra=1), "unknown keys ['extra']")

    def test_bad_scope_level(self):
        self.assertInvalid(card(scope_level="person"), "scope_level")

    def test_bad_dates(self):
        self.assertInvalid(card(baseline_period={"start": "2026-02-30", "end": "2026-03-31"}),
                           "baseline_period.start")
        self.assertInvalid(card(current_period={"start": "2027-03-31", "end": "2027-01-01"}),
                           "end is before start")
        self.assertInvalid(card(current_period={"start": "2027-01-01"}), "missing keys")

    def test_noncanonical_iso_dates_are_invalid(self):
        # date.fromisoformat() accepts these ISO 8601 forms; the schema does not.
        for value in ("20270101", "2027-W01-1", "2027-W011", "2027-1-01", "2027-01-01\n",
                      " 2027-01-01", "\u0662\u0660\u0662\u0667-01-01", 20270101):
            with self.subTest(value=value):
                self.assertInvalid(card(current_period={"start": value, "end": "2027-03-31"}),
                                   "current_period.start: must be a date in YYYY-MM-DD form")

    def test_bad_min_observations(self):
        for bad in (0, -1, 1.5, True, "15"):
            self.assertInvalid(card(min_observations=bad), "min_observations")

    def test_empty_metrics(self):
        self.assertInvalid(card(metrics=[]), "non-empty list")

    def test_metric_keys_exact(self):
        r = copy.deepcopy(BASE)
        del r["metrics"][0]["source"]
        self.assertInvalid(r, "missing keys ['source']")
        r = copy.deepcopy(BASE)
        r["metrics"][0]["owner"] = "x"
        self.assertInvalid(r, "unknown keys ['owner']")

    def test_duplicate_metric_id(self):
        r = copy.deepcopy(BASE)
        r["metrics"][1]["metric_id"] = r["metrics"][0]["metric_id"]
        self.assertInvalid(r, "duplicate")

    def test_bad_enums(self):
        self.assertInvalid(with_metric("D1", layer="speed"), ".layer")
        self.assertInvalid(with_metric("D1", role="target"), ".role")
        self.assertInvalid(with_metric("D1", direction="up"), ".direction")

    def test_empty_strings(self):
        self.assertInvalid(with_metric("D1", definition="  "), ".definition")
        self.assertInvalid(with_metric("D1", definition_version_current=""),
                           ".definition_version_current")

    def test_bad_values(self):
        for bad in ("52", True, float("nan"), float("inf")):
            r = with_metric("D1", baseline=bad)
            self.assertInvalid(json.dumps(r, allow_nan=True), ".baseline")

    def test_bad_counts(self):
        for bad in (-1, 1.0, None, False):
            self.assertInvalid(with_metric("D1", current_n=bad), ".current_n")

    def test_guardrail_needs_tolerance(self):
        self.assertInvalid(with_metric("D2", tolerance=None), "a guardrail needs")
        self.assertInvalid(with_metric("D2", tolerance=-0.1), "a guardrail needs")

    def test_tolerance_only_on_guardrails(self):
        self.assertInvalid(with_metric("D1", tolerance=0.1), "must be null unless")


class FailTest(unittest.TestCase):
    def assertFails(self, r, fragment):
        code, out = run(r)
        self.assertEqual(code, sc.EXIT_FAIL, out)
        self.assertIn(fragment, out)

    def test_individual_scope_fails(self):
        self.assertFails(card(scope_level="individual"), "never scores individuals")

    def test_overlapping_periods_fail(self):
        self.assertFails(card(current_period={"start": "2026-12-15", "end": "2027-03-31"}),
                         "must end before the current period starts")

    def test_required_coverage(self):
        self.assertFails(without("D1", "V1"), "no outcome metric")
        self.assertFails(without("D2", "D3", "Q1"), "no guardrail in the delivery or quality")
        self.assertFails(without("X1"), "no developer experience metric")
        self.assertFails(without("V1"), "no value metric")

    def test_experience_guardrail_alone_does_not_cover_delivery(self):
        r = without("D2", "D3", "Q1")
        self.assertNotIn("no developer experience", run(r)[1])

    def test_adoption_cannot_be_outcome_or_guardrail(self):
        self.assertFails(with_metric("TA1", role="outcome"), "TA1: adoption metrics")
        self.assertFails(with_metric("WA1", role="guardrail", tolerance=0.1),
                         "WA1: adoption metrics")

    def test_excluded_activity_measures(self):
        for name in ("Lines of code generated", "LOC per week", "Prompts per developer",
                     "AI suggestion acceptance rate", "Accepted completions",
                     "suggestions_accepted"):
            r = with_metric("D1", name=name)
            self.assertFails(r, "D1: activity measures")

    def test_excluded_names_allowed_as_leading(self):
        code, out = run(with_metric("TA1", name="AI suggestion acceptance rate"))
        self.assertEqual(code, sc.EXIT_PASS, out)

    def test_similar_words_not_excluded(self):
        for name in ("Cost per merged and accepted change", "Blocked deployments",
                     "Allocation of review time"):
            code, out = run(with_metric("V1", name=name))
            self.assertEqual(code, sc.EXIT_PASS, out)

    def test_definition_change_fails_and_is_not_counted(self):
        r = with_metric("D1", definition_version_current="v2")
        self.assertFails(r, "re-baseline first")
        self.assertIn("Outcomes improved: 1 of 1", run(r)[1])

    def test_missing_values_fail(self):
        self.assertFails(with_metric("D1", baseline=None), "D1: no baseline value")
        self.assertFails(with_metric("TA1", current=None), "TA1: no current value")

    def test_min_observations(self):
        self.assertFails(with_metric("D2", baseline_n=14), "D2: baseline rests on 14")
        code, out = run(with_metric("D2", baseline_n=15))
        self.assertEqual(code, sc.EXIT_PASS, out)

    def test_leading_metrics_exempt_from_min_observations(self):
        code, out = run(with_metric("TA1", baseline_n=0, current_n=0))
        self.assertEqual(code, sc.EXIT_PASS, out)


class GuardrailTest(unittest.TestCase):
    def test_within_tolerance_passes(self):
        # 0.12 -> 0.132 is exactly 10% worse: tolerance 0.10 is inclusive.
        code, out = run(with_metric("D2", current=0.132))
        self.assertEqual(code, sc.EXIT_PASS, out)
        self.assertIn("worse, within tolerance", out)

    def test_beyond_tolerance_fails(self):
        code, out = run(with_metric("D2", current=0.14))
        self.assertEqual(code, sc.EXIT_FAIL, out)
        self.assertIn("D2: guardrail breached, worse by 16.7%", out)

    def test_higher_is_better_direction(self):
        code, out = run(with_metric("X1", current=3.2))  # 5.9% worse, tolerance 5%
        self.assertEqual(code, sc.EXIT_FAIL, out)
        code, out = run(with_metric("X1", current=4.5))
        self.assertEqual(code, sc.EXIT_PASS, out)

    def test_improvement_never_breaches(self):
        code, out = run(with_metric("D2", current=0.01, tolerance=0))
        self.assertEqual(code, sc.EXIT_PASS, out)

    def test_zero_tolerance(self):
        code, out = run(with_metric("D3", current=0.0501, tolerance=0))
        self.assertEqual(code, sc.EXIT_FAIL, out)

    def test_zero_baseline_any_worsening_breaches(self):
        r = with_metric("D3", baseline=0, current=0.01, tolerance=0.5)
        code, out = run(r)
        self.assertEqual(code, sc.EXIT_FAIL, out)
        self.assertIn("worse from a baseline of 0", out)
        code, out = run(with_metric("D3", baseline=0, current=0, tolerance=0.5))
        self.assertEqual(code, sc.EXIT_PASS, out)

    def test_negative_baseline_uses_magnitude(self):
        # e.g. a net-score metric: -10 -> -11 is 10% worse when higher is better.
        r = with_metric("X1", baseline=-10, current=-11, tolerance=0.1)
        self.assertEqual(run(r)[0], sc.EXIT_PASS)
        r = with_metric("X1", baseline=-10, current=-11.5, tolerance=0.1)
        self.assertEqual(run(r)[0], sc.EXIT_FAIL)


class ReportTest(unittest.TestCase):
    def test_unequal_periods_note(self):
        r = card(baseline_period={"start": "2026-12-01", "end": "2026-12-31"})
        self.assertIn("differ in length by more than 50%", run(r)[1])
        self.assertNotIn("differ in length", run(BASE)[1])

    def test_file_round_trip(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "card.json"
            path.write_text(json.dumps(BASE), encoding="utf-8")
            self.assertEqual(sc.main([str(path)]), sc.EXIT_PASS)
            path.write_bytes(b"\xff\xfe\x00")
            self.assertEqual(sc.main([str(path)]), sc.EXIT_INVALID)


if __name__ == "__main__":
    unittest.main()
