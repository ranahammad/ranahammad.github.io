"""Tests for the Book 03 approval check (chapter 6, section 3).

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
import approval_check as ac  # noqa: E402

BASE = json.loads((TOOLS / "examples" / "change-medium-pass.json").read_text(encoding="utf-8"))


def rec(**changes):
    r = copy.deepcopy(BASE)
    for k, v in changes.items():
        r[k] = v
    return r


def factors(**f):
    d = dict(BASE["risk_factors"])
    d.update(f)
    return d


def human(name, role="engineer", date="2027-01-14"):
    return {"approver": name, "type": "human", "role": role, "date": date}


def run(r, policy=None):
    return ac.run(json.dumps(r), None if policy is None else json.dumps(policy))


class Classification(unittest.TestCase):
    def cls(self, **kw):
        r = rec(**kw)
        ac.validate_record(r)
        return ac.classify(r, ac.DEFAULT_POLICY)[0]

    def test_low(self):
        self.assertEqual(self.cls(risk_factors=factors(impact="low")), "low")

    def test_medium_by_impact_reversibility_or_exposure(self):
        self.assertEqual(self.cls(risk_factors=factors(impact="medium")), "medium")
        self.assertEqual(self.cls(risk_factors=factors(impact="low", reversibility="hard")), "medium")
        self.assertEqual(self.cls(risk_factors=factors(impact="low", external_exposure="external")), "medium")

    def test_high_rules(self):
        self.assertEqual(self.cls(risk_factors=factors(impact="high")), "high")
        self.assertEqual(self.cls(risk_factors=factors(impact="low", reversibility="irreversible")), "high")
        self.assertEqual(self.cls(risk_factors=factors(impact="low", data_sensitivity="confidential")), "high")
        self.assertEqual(self.cls(risk_factors=factors(impact="medium", external_exposure="external")), "high")

    def test_sensitive_path_makes_high(self):
        self.assertEqual(self.cls(risk_factors=factors(impact="low"), changed_paths=["src/auth/x.py"]), "high")
        self.assertEqual(self.cls(risk_factors=factors(impact="low"), changed_paths=["./migrations/0001.sql"]), "high")
        self.assertEqual(self.cls(risk_factors=factors(impact="low"), changed_paths=["src//auth/x.py"]), "high")

    def test_similar_name_is_not_sensitive(self):
        self.assertEqual(self.cls(risk_factors=factors(impact="low"), changed_paths=["src/authorize.py"]), "low")

    def test_restricted(self):
        self.assertEqual(self.cls(risk_factors=factors(data_sensitivity="restricted")), "restricted")
        self.assertEqual(self.cls(client_systems=True, client_approval=None), "restricted")

    def test_client_approval_lifts_restriction(self):
        ca = {"reference": "CL-7", "approved_by": "Client CTO", "date": "2027-01-10"}
        self.assertEqual(self.cls(client_systems=True, client_approval=ca), "medium")


class Requirements(unittest.TestCase):
    def test_example_medium_passes(self):
        code, out = run(BASE)
        self.assertEqual(code, 0, out)
        self.assertIn("PASS", out)

    def test_examples_on_disk(self):
        ex = TOOLS / "examples"
        expected = {"change-medium-pass.json": 0, "change-medium-fail-self-approval.json": 1,
                    "change-high-fail-agent-author.json": 1}
        for name, code in expected.items():
            with self.subTest(name):
                self.assertEqual(ac.run((ex / name).read_text(encoding="utf-8"))[0], code)

    def test_delegator_cannot_be_the_only_medium_approver(self):
        code, out = run(rec(approvals=[human("dev a")]))  # case-insensitive match with "Dev A"
        self.assertEqual(code, 1)
        self.assertIn("other than the author and the person who delegated", out)

    def test_delegator_may_approve_low(self):
        code, out = run(rec(risk_factors=factors(impact="low"), declared_risk_class="low",
                            approvals=[human("Dev A")]))
        self.assertEqual(code, 0, out)

    def test_author_cannot_approve(self):
        r = rec(author={"type": "human", "id": "Dev C"}, delegated_by=None, approvals=[human("Dev C")])
        code, out = run(r)
        self.assertEqual(code, 1)
        self.assertIn("is the author", out)

    def test_agent_approval_never_counts(self):
        a = {"approver": "review-bot", "type": "agent", "role": "engineer", "date": "2027-01-14"}
        code, out = run(rec(approvals=[a]))
        self.assertEqual(code, 1)
        self.assertIn("agents cannot approve", out)

    def test_duplicate_approver_counts_once(self):
        r = rec(author={"type": "human", "id": "Dev C"}, delegated_by=None, declared_risk_class="high",
                risk_factors=factors(impact="high"),
                approvals=[human("Dev B", "tech_lead"), human("dev b", "tech_lead")])
        code, out = run(r)
        self.assertEqual(code, 1)
        self.assertIn("more than once", out)

    def test_failed_or_missing_checks_fail(self):
        for t in ("fail", "not_run"):
            with self.subTest(t):
                code, out = run(rec(checks={"tests": t, "security_scan": "pass"}))
                self.assertEqual(code, 1)

    def test_under_declared_class_fails(self):
        code, out = run(rec(risk_factors=factors(impact="high"), declared_risk_class="medium"))
        self.assertEqual(code, 1)
        self.assertIn("lower than the computed class 'high'", out)

    def test_over_declared_class_is_applied(self):
        code, out = run(rec(risk_factors=factors(impact="low"), declared_risk_class="high"))
        self.assertEqual(code, 1)  # high now needs a human author and two approvals
        self.assertIn("authored by a human", out)

    def test_high_passes_with_human_author_and_two_independent_approvals_one_senior(self):
        r = rec(author={"type": "human", "id": "Dev C"}, delegated_by=None, declared_risk_class="high",
                risk_factors=factors(impact="high"),
                approvals=[human("Dev B"), human("Lead D", "tech_lead")])
        code, out = run(r)
        self.assertEqual(code, 0, out)

    def test_high_without_senior_fails(self):
        r = rec(author={"type": "human", "id": "Dev C"}, delegated_by=None, declared_risk_class="high",
                risk_factors=factors(impact="high"), approvals=[human("Dev B"), human("Dev E")])
        code, out = run(r)
        self.assertEqual(code, 1)
        self.assertIn("senior role", out)

    def test_restricted_always_fails(self):
        r = rec(author={"type": "human", "id": "Dev C"}, delegated_by=None, declared_risk_class="restricted",
                risk_factors=factors(data_sensitivity="restricted"),
                approvals=[human("Dev B"), human("Lead D", "tech_lead"), human("Sec F", "security")])
        code, out = run(r)
        self.assertEqual(code, 1)
        self.assertIn("not handled by this workflow", out)

    def test_client_systems_without_approval_fails_as_restricted(self):
        code, out = run(rec(client_systems=True, client_approval=None))
        self.assertEqual(code, 1)
        self.assertIn("client systems without a recorded client approval", out)

    def test_custom_policy(self):
        policy = {"sensitive_paths": ["src/reminders/"], "security_sensitive_paths": [], "senior_roles": ["tech_lead"]}
        code, out = run(BASE, policy)
        self.assertEqual(code, 1)
        self.assertIn("sensitive path", out)


class SecuritySensitivePaths(unittest.TestCase):
    """Review of PR A, finding 1: security sign-off is enforced, not just promised."""

    def high_human(self, paths, approvals):
        return rec(author={"type": "human", "id": "Dev C"}, delegated_by=None, declared_risk_class="high",
                   risk_factors=factors(impact="low"), changed_paths=paths, approvals=approvals)

    def test_security_path_without_security_approver_fails(self):
        code, out = run(self.high_human(["src/auth/login.py"],
                                        [human("Lead D", "tech_lead"), human("Arch E", "architect")]))
        self.assertEqual(code, 1)
        self.assertIn("need at least one independent approval from the 'security' role", out)

    def test_security_path_with_security_approver_passes(self):
        code, out = run(self.high_human(["src/auth/login.py"],
                                        [human("Dev B"), human("Sec F", "security")]))
        self.assertEqual(code, 0, out)

    def test_security_only_path_is_high(self):
        r = rec(risk_factors=factors(impact="low"), declared_risk_class="low", changed_paths=["src/security/keys.py"])
        ac.validate_record(r)
        self.assertEqual(ac.classify(r, ac.DEFAULT_POLICY)[0], "high")

    def test_general_high_path_needs_no_security_approver(self):
        code, out = run(self.high_human(["src/payments/charge.py"],
                                        [human("Dev B"), human("Lead D", "tech_lead")]))
        self.assertEqual(code, 0, out)

    def test_author_cannot_be_the_security_approver(self):
        r = self.high_human(["src/auth/login.py"], [human("Dev B"), human("Sec F", "security")])
        r["author"] = {"type": "human", "id": "Sec F"}
        code, out = run(r)
        self.assertEqual(code, 1)
        self.assertIn("'security' role", out)


class FailClosed(unittest.TestCase):
    def assertInvalid(self, record_text, fragment, policy_text=None):
        code, out = ac.run(record_text, policy_text)
        self.assertEqual(code, 2, out)
        self.assertIn("INVALID", out)
        self.assertIn(fragment, out)

    def test_not_json(self):
        self.assertInvalid("{not json", "not valid JSON")

    def test_not_an_object(self):
        self.assertInvalid("[]", "record must be an object")

    def test_missing_key(self):
        r = rec()
        del r["approvals"]
        self.assertInvalid(json.dumps(r), "missing key(s): approvals")

    def test_unexpected_key(self):
        self.assertInvalid(json.dumps(rec(override=True)), "unexpected key(s): override")

    def test_bad_enum(self):
        self.assertInvalid(json.dumps(rec(risk_factors=factors(impact="tiny"))), "risk_factors.impact")

    def test_agent_author_without_delegator(self):
        self.assertInvalid(json.dumps(rec(delegated_by=None)), "delegated_by")

    def test_human_author_with_delegator(self):
        self.assertInvalid(json.dumps(rec(author={"type": "human", "id": "Dev C"})), "must be null")

    def test_malformed_approval(self):
        self.assertInvalid(json.dumps(rec(approvals=[{"approver": "Dev B"}])), "approvals[0]: missing key(s)")

    def test_approval_with_impossible_date(self):
        self.assertInvalid(json.dumps(rec(approvals=[human("Dev B", date="2027-02-30")])), "real calendar date")

    def test_approvals_not_a_list(self):
        self.assertInvalid(json.dumps(rec(approvals="Dev B")), "approvals must be a list")

    def test_bad_client_approval(self):
        self.assertInvalid(json.dumps(rec(client_systems=True, client_approval={"reference": "x"})),
                           "client_approval: missing key(s)")

    def test_client_approval_without_client_systems(self):
        ca = {"reference": "CL-7", "approved_by": "Client CTO", "date": "2027-01-10"}
        self.assertInvalid(json.dumps(rec(client_approval=ca)), "must be null when client_systems is false")

    def test_path_traversal_rejected(self):
        for p in ("../secrets.txt", "/etc/passwd", "src/../../x", "C:\\\\x"):
            with self.subTest(p):
                self.assertInvalid(json.dumps(rec(changed_paths=[p])), "relative repository path")

    def test_empty_paths(self):
        self.assertInvalid(json.dumps(rec(changed_paths=[])), "changed_paths")

    def test_invalid_policy(self):
        self.assertInvalid(json.dumps(BASE), "policy", json.dumps({"sensitive_paths": "src/"}))
        self.assertInvalid(json.dumps(BASE), "senior_roles",
                           json.dumps({"sensitive_paths": [], "security_sensitive_paths": [],
                                       "senior_roles": ["boss"]}))
        self.assertInvalid(json.dumps(BASE), "missing key(s): security_sensitive_paths",
                           json.dumps({"sensitive_paths": [], "senior_roles": ["tech_lead"]}))
        self.assertInvalid(json.dumps(BASE), "policy.security_sensitive_paths",
                           json.dumps({"sensitive_paths": [], "security_sensitive_paths": "src/auth/",
                                       "senior_roles": ["tech_lead"]}))

    def test_cli_exit_codes(self):
        with tempfile.TemporaryDirectory() as d:
            bad = Path(d) / "bad.json"
            bad.write_text("{", encoding="utf-8")
            cases = [(TOOLS / "examples" / "change-medium-pass.json", 0),
                     (TOOLS / "examples" / "change-high-fail-agent-author.json", 1),
                     (bad, 2), (Path(d) / "missing.json", 2)]
            for path, code in cases:
                with self.subTest(path.name):
                    r = subprocess.run([sys.executable, "-I", str(TOOLS / "approval_check.py"), str(path)],
                                       capture_output=True, text=True)
                    self.assertEqual(r.returncode, code, r.stdout + r.stderr)
                    self.assertNotIn("Traceback", r.stderr)


if __name__ == "__main__":
    unittest.main()
