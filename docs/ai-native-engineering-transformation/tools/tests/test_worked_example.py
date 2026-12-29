"""Tests that keep the Book 03 chapter 8 worked example honest.

The chapter quotes the result of the approval check and the evaluation gate on these
fictional records; if a rule or a record changes, these tests fail.
"""
import copy
import json
import sys
import unittest
from pathlib import Path

TOOLS = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(TOOLS))
import approval_check as ac  # noqa: E402
import eval_gate as eg  # noqa: E402

EXAMPLES = TOOLS / "examples"
POLICY = (EXAMPLES / "policy.json").read_text(encoding="utf-8")


def load(name):
    return (EXAMPLES / name).read_text(encoding="utf-8")


class WorkedExample(unittest.TestCase):
    def test_slice5_is_medium_and_passes(self):
        code, out = ac.run(load("worked-example-slice5-medium-pass.json"), POLICY)
        self.assertEqual(code, 0, out)
        self.assertIn("risk class: medium", out)

    def test_slice5_fails_if_only_the_delegator_approves(self):
        rec = json.loads(load("worked-example-slice5-medium-pass.json"))
        rec["approvals"] = [{"approver": "Dev A", "type": "human", "role": "engineer",
                             "date": "2027-01-21"}]
        code, out = ac.run(json.dumps(rec), POLICY)
        self.assertEqual(code, 1, out)

    def test_slice1_is_high_human_authored_and_passes(self):
        code, out = ac.run(load("worked-example-slice1-high-pass.json"), POLICY)
        self.assertEqual(code, 0, out)
        self.assertIn("risk class: high", out)

    def test_slice1_fails_if_agent_authored(self):
        rec = json.loads(load("worked-example-slice1-high-pass.json"))
        rec["author"] = {"type": "agent", "id": "reminders-agent"}
        rec["delegated_by"] = "Dev B"
        code, out = ac.run(json.dumps(rec), POLICY)
        self.assertEqual(code, 1, out)

    def test_evaluation_before_and_after_the_agent_upgrade(self):
        code, out = eg.run(load("eval-results-pass.json"))
        self.assertEqual(code, 0, out)
        self.assertIn("mean pass^k=0.900", out)
        code, out = eg.run(load("eval-results-fail.json"))
        self.assertEqual(code, 1, out)
        self.assertIn("mean pass^k=0.683", out)

    def test_incident_regression_task_is_in_the_suite(self):
        data = json.loads(load("eval-results-pass.json"))
        ids = [t["task_id"] for t in data["tasks"] if t["suite"] == "regression"]
        self.assertTrue(any("AIR-007" in i for i in ids))


if __name__ == "__main__":
    unittest.main()
