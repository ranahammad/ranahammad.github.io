"""Tests for the Book 03 evaluation gate (chapter 8, section 5).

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
import eval_gate as eg  # noqa: E402

EXAMPLES = TOOLS / "examples"
BASE = json.loads((EXAMPLES / "eval-results-pass.json").read_text(encoding="utf-8"))


def rec(**changes):
    r = copy.deepcopy(BASE)
    r.update(changes)
    return r


def gate(**g):
    d = dict(BASE["gate"])
    d.update(g)
    return d


def task(task_id, suite="regression", trials=5, successes=5, reviewed=0):
    return {"task_id": task_id, "suite": suite, "trials": trials,
            "successes": successes, "transcripts_reviewed": reviewed}


def run(r):
    return eg.run(json.dumps(r))


class Estimators(unittest.TestCase):
    def test_pass_at_k(self):
        self.assertAlmostEqual(eg.pass_at_k(5, 5, 3), 1.0)
        self.assertAlmostEqual(eg.pass_at_k(5, 0, 3), 0.0)
        self.assertAlmostEqual(eg.pass_at_k(5, 1, 1), 0.2)
        # 1 - C(3,3)/C(5,3) = 1 - 1/10
        self.assertAlmostEqual(eg.pass_at_k(5, 2, 3), 0.9)

    def test_pass_pow_k(self):
        self.assertAlmostEqual(eg.pass_pow_k(5, 5, 3), 1.0)
        self.assertAlmostEqual(eg.pass_pow_k(5, 2, 3), 0.0)
        # C(4,3)/C(5,3) = 4/10
        self.assertAlmostEqual(eg.pass_pow_k(5, 4, 3), 0.4)

    def test_k_equal_one_metrics_agree(self):
        for c in range(6):
            self.assertAlmostEqual(eg.pass_at_k(5, c, 1), eg.pass_pow_k(5, c, 1))

    def test_pass_pow_k_never_exceeds_pass_at_k(self):
        for n in range(1, 8):
            for c in range(n + 1):
                for k in range(1, n + 1):
                    self.assertLessEqual(eg.pass_pow_k(n, c, k), eg.pass_at_k(n, c, k) + 1e-12)


class Examples(unittest.TestCase):
    def test_pass_example(self):
        code, out = run(BASE)
        self.assertEqual(code, eg.EXIT_PASS, out)
        self.assertIn("PASS", out)

    def test_fail_example(self):
        data = json.loads((EXAMPLES / "eval-results-fail.json").read_text(encoding="utf-8"))
        code, out = run(data)
        self.assertEqual(code, eg.EXIT_FAIL, out)
        self.assertIn("below the threshold", out)
        self.assertIn("no transcript was reviewed", out)


class GateRules(unittest.TestCase):
    def test_too_few_regression_tasks(self):
        code, out = run(rec(gate=gate(min_regression_tasks=7)))
        self.assertEqual(code, eg.EXIT_FAIL)
        self.assertIn("needs at least 7", out)

    def test_only_capability_tasks_fails(self):
        code, out = run(rec(tasks=[task("CAP-1", suite="capability", successes=0)]))
        self.assertEqual(code, eg.EXIT_FAIL)
        self.assertIn("0 regression task(s)", out)

    def test_zero_success_regression_task_fails_even_above_threshold(self):
        tasks = [task(f"R{i}") for i in range(9)] + [task("R9", successes=0, reviewed=1)]
        code, out = run(rec(tasks=tasks, gate=gate(threshold=0.5)))
        self.assertEqual(code, eg.EXIT_FAIL)
        self.assertIn("R9 has no successful trial", out)

    def test_failed_trial_needs_reviewed_transcript(self):
        tasks = [task(f"R{i}") for i in range(5)] + [task("R5", successes=4, reviewed=0)]
        code, out = run(rec(tasks=tasks, gate=gate(threshold=0.5)))
        self.assertEqual(code, eg.EXIT_FAIL)
        self.assertIn("R5 has failed trials", out)
        tasks[-1]["transcripts_reviewed"] = 1
        code, out = run(rec(tasks=tasks, gate=gate(threshold=0.5)))
        self.assertEqual(code, eg.EXIT_PASS, out)

    def test_capability_results_are_not_gated(self):
        tasks = [task(f"R{i}") for i in range(5)] + [task("C1", suite="capability", successes=0)]
        code, out = run(rec(tasks=tasks))
        self.assertEqual(code, eg.EXIT_PASS, out)
        self.assertIn("reported, not gated", out)

    def test_metric_choice_changes_outcome(self):
        # 4/5 successes, k=3: pass@3 = 1.0, pass^3 = 0.4
        tasks = [task(f"R{i}", successes=4, reviewed=1) for i in range(5)]
        code, _ = run(rec(tasks=tasks, gate=gate(metric="pass_at_k")))
        self.assertEqual(code, eg.EXIT_PASS)
        code, out = run(rec(tasks=tasks, gate=gate(metric="pass_pow_k")))
        self.assertEqual(code, eg.EXIT_FAIL)
        self.assertIn("pass^k 0.400", out)

    def test_threshold_boundary_is_inclusive(self):
        tasks = [task(f"R{i}", successes=4, reviewed=1) for i in range(5)]
        code, out = run(rec(tasks=tasks, gate=gate(threshold=0.4)))
        self.assertEqual(code, eg.EXIT_PASS, out)


class FailsClosed(unittest.TestCase):
    def assertInvalid(self, r, fragment):
        code, out = run(r)
        self.assertEqual(code, eg.EXIT_INVALID, out)
        self.assertIn(fragment, out)
        self.assertIn("Nothing was evaluated", out)

    def test_not_json(self):
        code, out = eg.run("{not json")
        self.assertEqual(code, eg.EXIT_INVALID)

    def test_not_an_object(self):
        self.assertInvalid([], "must be an object")

    def test_missing_and_unknown_keys(self):
        r = rec()
        del r["agent_config"]
        self.assertInvalid(r, "missing keys")
        self.assertInvalid(rec(extra=1), "unknown keys")
        bad_task = dict(BASE["tasks"][0], notes="x")
        self.assertInvalid(rec(tasks=[bad_task]), "unknown keys")
        self.assertInvalid(rec(gate={"k": 1, "metric": "pass_at_k", "threshold": 0.5}),
                           "missing keys")

    def test_empty_strings(self):
        self.assertInvalid(rec(eval_id=" "), "eval_id")
        self.assertInvalid(rec(workflow=""), "workflow")

    def test_bad_date(self):
        self.assertInvalid(rec(run_date="03/02/2027"), "run_date")
        self.assertInvalid(rec(run_date=None), "run_date")
        self.assertInvalid(rec(run_date="2027-02-30"), "real calendar date")

    def test_noncanonical_iso_date_is_invalid(self):
        # date.fromisoformat() accepts these ISO 8601 forms; the schema does not.
        for value in ("20270302", "2027-W09-2", "2027-03-02\n"):
            with self.subTest(value=value):
                self.assertInvalid(rec(run_date=value), "run_date: must be a date in YYYY-MM-DD form")

    def test_bad_gate_values(self):
        self.assertInvalid(rec(gate=gate(k=0)), "gate.k")
        self.assertInvalid(rec(gate=gate(k=True)), "gate.k")
        self.assertInvalid(rec(gate=gate(k=2.0)), "gate.k")
        self.assertInvalid(rec(gate=gate(metric="accuracy")), "gate.metric")
        self.assertInvalid(rec(gate=gate(threshold=0)), "gate.threshold")
        self.assertInvalid(rec(gate=gate(threshold=1.5)), "gate.threshold")
        self.assertInvalid(rec(gate=gate(threshold="0.8")), "gate.threshold")
        self.assertInvalid(rec(gate=gate(threshold=float("nan"))), "gate.threshold")
        self.assertInvalid(rec(gate=gate(min_regression_tasks=0)), "min_regression_tasks")

    def test_bad_tasks(self):
        self.assertInvalid(rec(tasks=[]), "non-empty list")
        self.assertInvalid(rec(tasks=[task("R1"), task("R1")]), "duplicate")
        self.assertInvalid(rec(tasks=[task("R1", suite="smoke")]), "suite")
        self.assertInvalid(rec(tasks=[task("R1", trials=0, successes=0)]), "trials")
        self.assertInvalid(rec(tasks=[task("R1", successes=6)]), "successes")
        self.assertInvalid(rec(tasks=[task("R1", successes=-1)]), "successes")
        self.assertInvalid(rec(tasks=[task("R1", reviewed=6)]), "transcripts_reviewed")

    def test_k_larger_than_trials(self):
        self.assertInvalid(rec(tasks=[task("R1", trials=2, successes=2)]), "exceeds trials")


class CommandLine(unittest.TestCase):
    def _cli(self, *args):
        return subprocess.run([sys.executable, str(TOOLS / "eval_gate.py"), *args],
                              capture_output=True, text=True)

    def test_exit_codes(self):
        self.assertEqual(self._cli(str(EXAMPLES / "eval-results-pass.json")).returncode, 0)
        self.assertEqual(self._cli(str(EXAMPLES / "eval-results-fail.json")).returncode, 1)
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as fh:
            fh.write("[]")
        self.assertEqual(self._cli(fh.name).returncode, 2)
        Path(fh.name).unlink()

    def test_missing_file_is_invalid(self):
        proc = self._cli(str(EXAMPLES / "does-not-exist.json"))
        self.assertEqual(proc.returncode, 2)
        self.assertIn("INVALID", proc.stdout)


if __name__ == "__main__":
    unittest.main()
