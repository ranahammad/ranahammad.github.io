#!/usr/bin/env python3
"""Fail-closed check of a KPI scorecard against its baseline (Book 06, chapter 1, section 6).

Usage:
    python3 scorecard_check.py scorecard.json

Exit codes:
    0  PASS     the scorecard is complete and comparable, and no guardrail metric is breached
    1  FAIL     the scorecard cannot support a decision (every problem is listed)
    2  INVALID  the file is malformed or incomplete; nothing is evaluated

Evidence class E3 (recommended, provisional). The rules are this playbook's design choice,
built on DORA's metric guidance (research library R21), SPACE (R6) and DevEx (R7).
Standard library only.

Scorecard file (JSON object, exactly these keys; duplicate keys are INVALID):
  scorecard_id       non-empty string
  scope_name         non-empty string: the team, service, workflow or programme measured
  scope_level        "team" | "service" | "workflow" | "programme" | "individual"
                     ("individual" is accepted by the schema so that the check can FAIL it
                     with a reason: this playbook never scores individuals)
  baseline_period    {"start": "YYYY-MM-DD", "end": "YYYY-MM-DD"}
  current_period     {"start": "YYYY-MM-DD", "end": "YYYY-MM-DD"}
  min_observations   int >= 1: the fewest observations (changes, deployments, survey
                     responses...) an outcome or guardrail value may rest on
  metrics            non-empty list of
    {"metric_id": non-empty string (unique),
     "name": non-empty string,
     "layer": "tool_adoption" | "workflow_adoption" | "delivery" | "quality"
              | "experience" | "value",
     "role": "leading" | "outcome" | "guardrail",
     "direction": "higher_is_better" | "lower_is_better",
     "unit_of_measure": non-empty string,
     "definition": non-empty string,
     "definition_version_baseline": non-empty string,
     "definition_version_current": non-empty string,
     "source": non-empty string: system or survey the value comes from,
     "baseline": finite number or null,
     "current": finite number or null,
     "baseline_n": int >= 0,
     "current_n": int >= 0,
     "tolerance": for guardrails, a number >= 0 (the largest relative worsening accepted,
                  e.g. 0.05 for 5%); for leading and outcome metrics, null}

Checks (FAIL, with every reason listed):
  1  scope_level is not "individual"
  2  the baseline period ends before the current period starts
  3  at least one outcome metric; at least one guardrail in the delivery or quality layer;
     at least one experience metric; at least one value metric
  4  adoption metrics (tool_adoption, workflow_adoption) are only ever "leading"
  5  excluded activity measures (lines of code, prompt or suggestion counts, acceptance
     rates) are never an outcome or a guardrail
  6  every metric has a baseline and a current value, measured with the same definition
     version
  7  outcome and guardrail values rest on at least min_observations, in both periods
  8  no guardrail has worsened by more than its tolerance (the tolerance is inclusive). When the baseline is 0 the
     relative change is undefined, so any worsening counts as a breach.

Limitations (by design):
  * PASS means the scorecard can support a decision. It does not show that AI caused any
    change: the tool compares two periods of one scope and cannot see seasonality, team
    changes or other confounders. Comparison against a comparable team is done by running
    the check on both scopes and comparing the reports (chapter 1, section 5).
  * Check 5 matches metric names and IDs against a short keyword list. It catches the
    common cases, not every disguised activity metric; reviewers still read the definitions.
  * The tool trusts the recorded values, counts and definition versions. A named owner
    signs off the scorecard and the data behind it.
  * The tolerances are the team's own choices: assumptions to calibrate, not benchmarks.
"""
import argparse
import datetime
import json
import math
import re
import sys

TOP_KEYS = {"scorecard_id", "scope_name", "scope_level", "baseline_period",
            "current_period", "min_observations", "metrics"}
PERIOD_KEYS = {"start", "end"}
# ASCII digits only ([0-9], not \d) and matched with fullmatch, so no trailing newline.
DATE_RE = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}")
METRIC_KEYS = {"metric_id", "name", "layer", "role", "direction", "unit_of_measure",
               "definition", "definition_version_baseline", "definition_version_current",
               "source", "baseline", "current", "baseline_n", "current_n", "tolerance"}
SCOPE_LEVELS = {"team", "service", "workflow", "programme", "individual"}
LAYERS = {"tool_adoption", "workflow_adoption", "delivery", "quality", "experience", "value"}
ADOPTION_LAYERS = {"tool_adoption", "workflow_adoption"}
ROLES = {"leading", "outcome", "guardrail"}
DIRECTIONS = {"higher_is_better", "lower_is_better"}

# Activity measures the framework excludes as standalone measures (framework section 10).
EXCLUDED_PATTERNS = [
    re.compile(r"lines?[\s_-]*of[\s_-]*code", re.I),
    re.compile(r"(?<![a-z])loc(?![a-z])", re.I),
    re.compile(r"(?<![a-z])prompts?(?![a-z])", re.I),
    re.compile(r"acceptance[\s_-]*rate", re.I),
    re.compile(r"accepted[\s_-]*(suggestions?|completions?|lines?)", re.I),
    re.compile(r"(suggestions?|completions?)[\s_-]*accepted", re.I),
]

EXIT_PASS, EXIT_FAIL, EXIT_INVALID = 0, 1, 2

# The tolerance is inclusive; EPSILON absorbs floating-point error (0.012 / 0.12 != 0.1).
EPSILON = 1e-9


class Invalid(Exception):
    """The input is malformed; the check fails closed."""


def _is_int(v):
    return isinstance(v, int) and not isinstance(v, bool)


def _is_number(v):
    return (isinstance(v, (int, float)) and not isinstance(v, bool)
            and math.isfinite(v))


def _nonempty_str(v):
    return isinstance(v, str) and v.strip() != ""


def _exact_keys(obj, keys, where):
    if not isinstance(obj, dict):
        raise Invalid(f"{where}: must be an object")
    missing = keys - obj.keys()
    unknown = obj.keys() - keys
    if missing:
        raise Invalid(f"{where}: missing keys {sorted(missing)}")
    if unknown:
        raise Invalid(f"{where}: unknown keys {sorted(unknown)}")


def _no_duplicate_keys(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise Invalid(f"duplicate key {key!r}")
        obj[key] = value
    return obj


def _strict_date(value, where):
    """Parse a calendar date written exactly YYYY-MM-DD.

    date.fromisoformat() also accepts other ISO 8601 forms (for example 20270101 or
    2027-W01-1), so the lexical form is checked first and anything else is INVALID.
    """
    if not isinstance(value, str) or not DATE_RE.fullmatch(value):
        raise Invalid(f"{where}: must be a date in YYYY-MM-DD form")
    try:
        return datetime.date.fromisoformat(value)
    except ValueError:
        raise Invalid(f"{where}: must be a real calendar date in YYYY-MM-DD form") from None


def _period(obj, where):
    _exact_keys(obj, PERIOD_KEYS, where)
    dates = {}
    for key in ("start", "end"):
        dates[key] = _strict_date(obj[key], f"{where}.{key}")
    if dates["end"] < dates["start"]:
        raise Invalid(f"{where}: end is before start")
    return dates["start"], dates["end"]


def validate(data):
    """Raise Invalid unless data is a complete, well-formed scorecard."""
    _exact_keys(data, TOP_KEYS, "scorecard")
    for key in ("scorecard_id", "scope_name"):
        if not _nonempty_str(data[key]):
            raise Invalid(f"{key}: must be a non-empty string")
    if data["scope_level"] not in SCOPE_LEVELS:
        raise Invalid(f"scope_level: must be one of {sorted(SCOPE_LEVELS)}")
    _period(data["baseline_period"], "baseline_period")
    _period(data["current_period"], "current_period")
    if not _is_int(data["min_observations"]) or data["min_observations"] < 1:
        raise Invalid("min_observations: must be an integer >= 1")

    metrics = data["metrics"]
    if not isinstance(metrics, list) or not metrics:
        raise Invalid("metrics: must be a non-empty list")
    seen = set()
    for i, m in enumerate(metrics):
        where = f"metrics[{i}]"
        _exact_keys(m, METRIC_KEYS, where)
        for key in ("metric_id", "name", "unit_of_measure", "definition",
                    "definition_version_baseline", "definition_version_current", "source"):
            if not _nonempty_str(m[key]):
                raise Invalid(f"{where}.{key}: must be a non-empty string")
        if m["metric_id"] in seen:
            raise Invalid(f"{where}.metric_id: duplicate {m['metric_id']!r}")
        seen.add(m["metric_id"])
        if m["layer"] not in LAYERS:
            raise Invalid(f"{where}.layer: must be one of {sorted(LAYERS)}")
        if m["role"] not in ROLES:
            raise Invalid(f"{where}.role: must be one of {sorted(ROLES)}")
        if m["direction"] not in DIRECTIONS:
            raise Invalid(f"{where}.direction: must be one of {sorted(DIRECTIONS)}")
        for key in ("baseline", "current"):
            if m[key] is not None and not _is_number(m[key]):
                raise Invalid(f"{where}.{key}: must be a finite number or null")
        for key in ("baseline_n", "current_n"):
            if not _is_int(m[key]) or m[key] < 0:
                raise Invalid(f"{where}.{key}: must be an integer >= 0")
        if m["role"] == "guardrail":
            if not _is_number(m["tolerance"]) or m["tolerance"] < 0:
                raise Invalid(f"{where}.tolerance: a guardrail needs a number >= 0")
        elif m["tolerance"] is not None:
            raise Invalid(f"{where}.tolerance: must be null unless role is guardrail")


def _worsening(m):
    """Return (worsened, relative_worsening or None). Values must be present."""
    delta = m["current"] - m["baseline"]
    worse = delta < 0 if m["direction"] == "higher_is_better" else delta > 0
    if not worse:
        return False, 0.0
    if m["baseline"] == 0:
        return True, None
    return True, abs(delta) / abs(m["baseline"])


def _excluded(m):
    text = f"{m['metric_id']} {m['name']}"
    return any(p.search(text) for p in EXCLUDED_PATTERNS)


def _fmt(v):
    return "n/a" if v is None else f"{v:g}"


def evaluate(data):
    """Return (passed, report_lines, failures). data must already be valid."""
    failures = []
    b_start, b_end = _period(data["baseline_period"], "baseline_period")
    c_start, c_end = _period(data["current_period"], "current_period")
    b_days, c_days = (b_end - b_start).days + 1, (c_end - c_start).days + 1
    lines = [f"Scorecard {data['scorecard_id']}: {data['scope_name']} ({data['scope_level']})",
             f"Baseline {b_start}..{b_end} ({b_days} days); "
             f"current {c_start}..{c_end} ({c_days} days)"]

    if data["scope_level"] == "individual":
        failures.append("scope_level is 'individual': this playbook never scores individuals; "
                        "report at team, service, workflow or programme level")
    if b_end >= c_start:
        failures.append("the baseline period must end before the current period starts")

    metrics = data["metrics"]
    has = lambda pred: any(pred(m) for m in metrics)  # noqa: E731
    if not has(lambda m: m["role"] == "outcome"):
        failures.append("no outcome metric: the scorecard cannot show value")
    if not has(lambda m: m["role"] == "guardrail" and m["layer"] in {"delivery", "quality"}):
        failures.append("no guardrail in the delivery or quality layer "
                        "(e.g. change fail rate, escaped defects)")
    if not has(lambda m: m["layer"] == "experience"):
        failures.append("no developer experience metric (SPACE asks for at least one "
                        "perceptual measure)")
    if not has(lambda m: m["layer"] == "value"):
        failures.append("no value metric (e.g. cost per successful outcome)")

    minimum = data["min_observations"]
    for m in metrics:
        mid = m["metric_id"]
        if m["layer"] in ADOPTION_LAYERS and m["role"] != "leading":
            failures.append(f"{mid}: adoption metrics are leading indicators only, "
                            f"never '{m['role']}'")
        if m["role"] != "leading" and _excluded(m):
            failures.append(f"{mid}: activity measures such as lines of code, prompt counts "
                            "or acceptance rates cannot be an outcome or a guardrail")
        if m["definition_version_baseline"] != m["definition_version_current"]:
            failures.append(f"{mid}: definition changed between periods "
                            f"({m['definition_version_baseline']} -> "
                            f"{m['definition_version_current']}); re-baseline first")
        missing = [k for k in ("baseline", "current") if m[k] is None]
        if missing:
            failures.append(f"{mid}: no {' or '.join(missing)} value")
        if m["role"] != "leading":
            for key, label in (("baseline_n", "baseline"), ("current_n", "current")):
                if m[key] < minimum:
                    failures.append(f"{mid}: {label} rests on {m[key]} observation(s); "
                                    f"the scorecard needs at least {minimum}")

        comparable = m["definition_version_baseline"] == m["definition_version_current"]
        status, change = ("no data" if missing else "NOT COMPARABLE"), "n/a"
        if not missing and comparable:
            delta = m["current"] - m["baseline"]
            if m["baseline"] != 0:
                change = f"{delta / abs(m['baseline']):+.1%}"
            else:
                change = f"{delta:+g} (baseline 0)"
            worsened, rel = _worsening(m)
            if delta == 0:
                status = "unchanged"
            else:
                status = "worse" if worsened else "improved"
            if m["role"] == "guardrail" and worsened:
                status = "worse, within tolerance"
                if rel is None or rel > m["tolerance"] + EPSILON:
                    status = "BREACH"
                    limit = f"{m['tolerance']:.1%}"
                    how = ("from a baseline of 0" if rel is None
                           else f"by {rel:.1%}")
                    failures.append(f"{mid}: guardrail breached, worse {how} "
                                    f"(tolerance {limit})")
        lines.append(f"  [{m['layer']}/{m['role']}] {mid}: {_fmt(m['baseline'])} -> "
                     f"{_fmt(m['current'])} {m['unit_of_measure']} ({change}), {status}; "
                     f"n={m['baseline_n']}/{m['current_n']}")

    outcomes = [m for m in metrics if m["role"] == "outcome"
                and m["baseline"] is not None and m["current"] is not None
                and m["definition_version_baseline"] == m["definition_version_current"]]
    better = sum(1 for m in outcomes if m["current"] != m["baseline"] and not _worsening(m)[0])
    lines.append(f"Outcomes improved: {better} of {len(outcomes)} with data "
                 "(comparable data only; direction, not evidence of cause)")
    if b_days and c_days and max(b_days, c_days) > 1.5 * min(b_days, c_days):
        lines.append("Note: the periods differ in length by more than 50%; "
                     "compare rates, not totals")
    return (not failures), lines, failures


def run(text):
    """Return (exit_code, output_text) for the JSON text of a scorecard file."""
    try:
        data = json.loads(text, object_pairs_hook=_no_duplicate_keys)
    except Invalid as exc:
        return EXIT_INVALID, f"INVALID: {exc}\nNothing was evaluated."
    except (json.JSONDecodeError, TypeError, ValueError) as exc:
        return EXIT_INVALID, f"INVALID: not valid JSON ({exc})"
    try:
        validate(data)
    except Invalid as exc:
        return EXIT_INVALID, f"INVALID: {exc}\nNothing was evaluated."
    passed, lines, failures = evaluate(data)
    if passed:
        return EXIT_PASS, "\n".join(lines + [
            "PASS: the scorecard is complete and comparable, and no guardrail is breached.",
            "This does not show that AI caused any change."])
    return EXIT_FAIL, "\n".join(lines + ["FAIL:"] + [f"  - {f}" for f in failures])


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("scorecard", help="path to the scorecard JSON file")
    args = parser.parse_args(argv)
    try:
        with open(args.scorecard, encoding="utf-8") as fh:
            text = fh.read()
    except (OSError, UnicodeDecodeError) as exc:
        print(f"INVALID: cannot read {args.scorecard} ({exc})")
        return EXIT_INVALID
    code, out = run(text)
    print(out)
    return code


if __name__ == "__main__":
    sys.exit(main())
