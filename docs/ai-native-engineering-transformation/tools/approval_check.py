#!/usr/bin/env python3
"""Fail-closed approval check for agent-produced changes (Book 03, chapter 6, section 3).

Usage:
    python3 approval_check.py change.json [--policy policy.json]

Exit codes:
    0  PASS     the approval requirements for the change's risk class are met
    1  FAIL     a policy requirement is not met (every unmet requirement is listed)
    2  INVALID  the record (or policy) is malformed or incomplete; nothing is evaluated

Evidence class E3 (recommended, provisional). The rules below are this playbook's
design choice; adapt them to your organisation. Standard library only.

Change record (JSON object, exactly these keys):
  change_id            non-empty string
  summary              non-empty string
  author               {"type": "agent"|"human", "id": non-empty string}
  delegated_by         person who delegated the task (string; required when author is an agent, else null)
  declared_risk_class  "low" | "medium" | "high" | "restricted"
  risk_factors         {"impact": "low"|"medium"|"high",
                        "data_sensitivity": "public"|"internal"|"confidential"|"restricted",
                        "reversibility": "easy"|"hard"|"irreversible",
                        "external_exposure": "none"|"internal_users"|"external"}
  changed_paths        non-empty list of repository paths
  client_systems       true if the change touches client code, data, systems or environments
  client_approval      null, or {"reference", "approved_by", "date"} (required when client_systems)
  checks               {"tests": "pass"|"fail"|"not_run", "security_scan": "pass"|"fail"|"not_run"}
  approvals            list of {"approver", "type": "human"|"agent", "role", "date"}

Classification (first match wins):
  1 restricted  data_sensitivity restricted, OR client_systems without a valid client_approval
  2 high        impact high, OR reversibility irreversible, OR data_sensitivity confidential,
                OR a changed path is under a sensitive or security-sensitive path,
                OR (exposure external AND (impact medium OR reversibility hard))
  3 medium      impact medium, OR reversibility hard, OR exposure not none
  4 low         otherwise
A declared class lower than the computed class fails; a higher one is applied (stricter).

Requirements:
  all      tests and security_scan pass; only humans approve; approvers are distinct;
           no approver is the author
  low      >= 1 human approval
  medium   >= 1 human approval from someone other than the author and the delegator
  high     author must be a human; >= 2 independent human approvals (not author, not delegator),
           at least one from a senior role
  security-sensitive paths  additionally need >= 1 independent approval with role "security"
  restricted  always FAIL: not handled by this workflow

Limitations (by design):
  * client_approval is checked for PRESENCE AND SHAPE ONLY. The tool cannot tell whether the
    reference is genuine or whether the approver had authority. A human must verify the approval
    against the client's authoritative record before any agent is given access.
  * All risk factors are declared by people; reviewers must challenge implausible classifications.
  * Exposure to external users classifies as at least Medium even for a low-impact, easily
    reversible change. This is a conservative policy choice of this playbook, not an industry standard.
"""
import argparse
import datetime
import json
import posixpath
import re
import sys
from pathlib import Path

CLASSES = ["low", "medium", "high", "restricted"]
ENUMS = {
    "impact": ["low", "medium", "high"],
    "data_sensitivity": ["public", "internal", "confidential", "restricted"],
    "reversibility": ["easy", "hard", "irreversible"],
    "external_exposure": ["none", "internal_users", "external"],
}
ROLES = ["engineer", "senior_engineer", "tech_lead", "architect", "security", "product_owner"]
CHECK_VALUES = ["pass", "fail", "not_run"]

DEFAULT_POLICY = {
    # Path prefixes whose changes are at least High risk. Adapt to the repository.
    "sensitive_paths": ["src/auth/", "src/payments/", "migrations/", "infra/", ".github/workflows/"],
    # Path prefixes that are SECURITY-sensitive: at least High risk, AND at least one independent
    # approval must come from the "security" role. A path may be in both lists.
    "security_sensitive_paths": ["src/auth/", "src/security/", ".github/workflows/"],
    # Roles that satisfy the senior-approval requirement for High-risk changes.
    "senior_roles": ["senior_engineer", "tech_lead", "architect", "security"],
}

RECORD_KEYS = ["change_id", "summary", "author", "delegated_by", "declared_risk_class", "risk_factors",
               "changed_paths", "client_systems", "client_approval", "checks", "approvals"]
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


class Invalid(Exception):
    pass


def _exact_keys(obj, keys, where, errors):
    if not isinstance(obj, dict):
        errors.append(f"{where} must be an object")
        return False
    missing = [k for k in keys if k not in obj]
    extra = [k for k in obj if k not in keys]
    if missing:
        errors.append(f"{where}: missing key(s): {', '.join(missing)}")
    if extra:
        errors.append(f"{where}: unexpected key(s): {', '.join(extra)}")
    return not missing


def _text(value, where, errors):
    if not isinstance(value, str) or not value.strip():
        errors.append(f"{where} must be a non-empty string")
        return False
    return True


def _date(value, where, errors):
    if not isinstance(value, str) or not DATE_RE.match(value):
        errors.append(f"{where} must be a date written YYYY-MM-DD")
        return False
    try:
        datetime.date.fromisoformat(value)
    except ValueError:
        errors.append(f"{where} is not a real calendar date")
        return False
    return True


def _enum(value, allowed, where, errors):
    if value not in allowed:
        errors.append(f"{where} must be one of: {', '.join(allowed)}")
        return False
    return True


def validate_policy(policy):
    errors = []
    if _exact_keys(policy, ["sensitive_paths", "security_sensitive_paths", "senior_roles"], "policy", errors):
        sr = policy["senior_roles"]
        for key in ("sensitive_paths", "security_sensitive_paths"):
            v = policy[key]
            if not isinstance(v, list) or not all(isinstance(p, str) and p.strip() for p in v):
                errors.append(f"policy.{key} must be a list of non-empty strings")
        if not isinstance(sr, list) or not sr or not all(r in ROLES for r in sr):
            errors.append(f"policy.senior_roles must be a non-empty list drawn from: {', '.join(ROLES)}")
    if errors:
        raise Invalid("\n".join(errors))


def validate_record(rec):
    errors = []
    if not _exact_keys(rec, RECORD_KEYS, "record", errors):
        raise Invalid("\n".join(errors))
    _text(rec["change_id"], "change_id", errors)
    _text(rec["summary"], "summary", errors)
    if _exact_keys(rec["author"], ["type", "id"], "author", errors):
        _enum(rec["author"]["type"], ["agent", "human"], "author.type", errors)
        _text(rec["author"]["id"], "author.id", errors)
        if rec["author"].get("type") == "agent":
            _text(rec["delegated_by"], "delegated_by (required when the author is an agent)", errors)
        elif rec["delegated_by"] is not None:
            errors.append("delegated_by must be null when the author is a human")
    _enum(rec["declared_risk_class"], CLASSES, "declared_risk_class", errors)
    if _exact_keys(rec["risk_factors"], list(ENUMS), "risk_factors", errors):
        for k, allowed in ENUMS.items():
            _enum(rec["risk_factors"][k], allowed, f"risk_factors.{k}", errors)
    paths = rec["changed_paths"]
    if not isinstance(paths, list) or not paths or not all(isinstance(p, str) and p.strip() for p in paths):
        errors.append("changed_paths must be a non-empty list of non-empty strings")
    else:
        for p in paths:
            parts = p.replace("\\", "/").split("/")
            if p.startswith(("/", "\\")) or ".." in parts or re.match(r"^[A-Za-z]:", p):
                errors.append(f"changed_paths entry '{p[:60]}' must be a relative repository path without '..'")
    if not isinstance(rec["client_systems"], bool):
        errors.append("client_systems must be true or false")
    ca = rec["client_approval"]
    if ca is not None and rec["client_systems"] is False:
        errors.append("client_approval must be null when client_systems is false")
    if ca is not None and _exact_keys(ca, ["reference", "approved_by", "date"], "client_approval", errors):
        _text(ca["reference"], "client_approval.reference", errors)
        _text(ca["approved_by"], "client_approval.approved_by", errors)
        _date(ca["date"], "client_approval.date", errors)
    if _exact_keys(rec["checks"], ["tests", "security_scan"], "checks", errors):
        for k in ("tests", "security_scan"):
            _enum(rec["checks"][k], CHECK_VALUES, f"checks.{k}", errors)
    apps = rec["approvals"]
    if not isinstance(apps, list):
        errors.append("approvals must be a list (it may be empty)")
    else:
        for i, a in enumerate(apps):
            w = f"approvals[{i}]"
            if _exact_keys(a, ["approver", "type", "role", "date"], w, errors):
                _text(a["approver"], f"{w}.approver", errors)
                _enum(a["type"], ["human", "agent"], f"{w}.type", errors)
                _enum(a["role"], ROLES, f"{w}.role", errors)
                _date(a["date"], f"{w}.date", errors)
    if errors:
        raise Invalid("\n".join(errors))


def _norm(name):
    return " ".join(name.casefold().split())


def _norm_path(path):
    return posixpath.normpath(path.replace("\\", "/")).lstrip("/")


def matching_paths(paths, prefixes):
    pre = [_norm_path(x).rstrip("/") + "/" for x in prefixes]
    return [p for p in paths if any((_norm_path(p) + "/").startswith(x) for x in pre)]


def security_paths(rec, policy):
    return matching_paths(rec["changed_paths"], policy["security_sensitive_paths"])


def classify(rec, policy):
    f = rec["risk_factors"]
    client_ok = rec["client_approval"] is not None
    if f["data_sensitivity"] == "restricted":
        return "restricted", "restricted data"
    if rec["client_systems"] and not client_ok:
        return "restricted", "client systems without a recorded client approval"
    sensitive = sorted(set(matching_paths(rec["changed_paths"], policy["sensitive_paths"]))
                       | set(security_paths(rec, policy)))
    if f["impact"] == "high":
        return "high", "high impact"
    if f["reversibility"] == "irreversible":
        return "high", "irreversible"
    if f["data_sensitivity"] == "confidential":
        return "high", "confidential data"
    if sensitive:
        return "high", f"sensitive path(s): {', '.join(sensitive)}"
    if f["external_exposure"] == "external" and (f["impact"] == "medium" or f["reversibility"] == "hard"):
        return "high", "externally exposed and not low-impact or easily reversible"
    if f["impact"] == "medium":
        return "medium", "medium impact"
    if f["reversibility"] == "hard":
        return "medium", "hard to reverse"
    if f["external_exposure"] != "none":
        return "medium", f"exposure: {f['external_exposure']}"
    return "low", "low impact, easily reversible, not exposed, no sensitive data"


def evaluate(rec, policy):
    """Return (result, risk_class, reasons). result is PASS or FAIL."""
    computed, why = classify(rec, policy)
    declared = rec["declared_risk_class"]
    failures = []
    if CLASSES.index(declared) < CLASSES.index(computed):
        failures.append(f"declared class '{declared}' is lower than the computed class '{computed}' ({why})")
    effective = max(declared, computed, key=CLASSES.index)

    if effective == "restricted":
        failures.append("restricted: not handled by this workflow (no agent access); "
                        "use the organisation's restricted-change process")
        return "FAIL", effective, why, failures

    for k in ("tests", "security_scan"):
        if rec["checks"][k] != "pass":
            failures.append(f"checks.{k} is '{rec['checks'][k]}', must be 'pass'")

    author = _norm(rec["author"]["id"])
    delegator = _norm(rec["delegated_by"]) if rec["delegated_by"] else None
    humans, seen = [], set()
    for a in rec["approvals"]:
        name = _norm(a["approver"])
        if a["type"] != "human":
            failures.append(f"approval by '{a['approver']}' is not from a human; agents cannot approve")
            continue
        if name in seen:
            failures.append(f"'{a['approver']}' approved more than once; each approver counts once")
            continue
        seen.add(name)
        if name == author:
            failures.append(f"'{a['approver']}' is the author and cannot approve their own change")
            continue
        humans.append((name, a["role"]))

    independent = [h for h in humans if h[0] != delegator]
    if effective == "low":
        if len(humans) < 1:
            failures.append("low risk needs 1 human approval from someone other than the author")
    elif effective == "medium":
        if len(independent) < 1:
            failures.append("medium risk needs 1 human approval from someone other than the author "
                            "and the person who delegated the task")
    elif effective == "high":
        if rec["author"]["type"] != "human":
            failures.append("high risk changes must be authored by a human; agents may only analyse and propose")
        if len(independent) < 2:
            failures.append("high risk needs 2 independent human approvals (not the author or delegator)")
        if not any(role in policy["senior_roles"] for _, role in independent):
            failures.append(f"high risk needs at least one independent approval from a senior role "
                            f"({', '.join(policy['senior_roles'])})")
    sec = security_paths(rec, policy)
    if sec and not any(role == "security" for _, role in independent):
        failures.append(f"security-sensitive path(s) {', '.join(sec)} need at least one independent "
                        "approval from the 'security' role")
    return ("FAIL" if failures else "PASS"), effective, why, failures


def run(record_text, policy_text=None):
    """Return (exit_code, report). Never raises on bad input."""
    try:
        try:
            rec = json.loads(record_text)
        except json.JSONDecodeError as e:
            raise Invalid(f"record is not valid JSON: {e}")
        policy = DEFAULT_POLICY
        if policy_text is not None:
            try:
                policy = json.loads(policy_text)
            except json.JSONDecodeError as e:
                raise Invalid(f"policy is not valid JSON: {e}")
            validate_policy(policy)
        validate_record(rec)
    except Invalid as e:
        lines = str(e).splitlines()
        return 2, "INVALID: the record was not evaluated.\n" + "\n".join(f"  - {x}" for x in lines) + "\n"
    result, cls, why, failures = evaluate(rec, policy)
    out = [f"{result}: {rec['change_id']}", f"  risk class: {cls} ({why})"]
    if rec["declared_risk_class"] != cls:
        out.append(f"  declared class: {rec['declared_risk_class']}")
    for f in failures:
        out.append(f"  - {f}")
    return (0 if result == "PASS" else 1), "\n".join(out) + "\n"


def main(argv=None):
    ap = argparse.ArgumentParser(description="Fail-closed approval check for agent-produced changes.")
    ap.add_argument("record")
    ap.add_argument("--policy")
    a = ap.parse_args(argv)
    try:
        record_text = Path(a.record).read_text(encoding="utf-8-sig")
        policy_text = Path(a.policy).read_text(encoding="utf-8-sig") if a.policy else None
    except (OSError, UnicodeDecodeError) as e:
        print(f"INVALID: cannot read input ({e})", file=sys.stderr)
        return 2
    code, report = run(record_text, policy_text)
    (sys.stdout if code == 0 else sys.stderr).write(report)
    return code


if __name__ == "__main__":
    sys.exit(main())
