#!/usr/bin/env python3
"""Fail-closed evaluation gate for an agent workflow (Book 03, chapter 8, section 5).

Usage:
    python3 eval_gate.py results.json

Exit codes:
    0  PASS     the regression suite meets the gate
    1  FAIL     the gate is not met (every unmet requirement is listed)
    2  INVALID  the results file is malformed or incomplete; nothing is evaluated

Evidence class E3 (recommended, provisional). The gate rules are this playbook's design
choice. The vocabulary (task, trial, capability and regression evals, pass@k, pass^k) follows
Anthropic's "Demystifying evals for AI agents" (research library R27). Standard library only.

Results file (JSON object, exactly these keys):
  eval_id        non-empty string
  workflow       non-empty string, the agent workflow evaluated (e.g. "bug-fix A3")
  agent_config   non-empty string: model, tool and instruction-file versions under test
  run_date       "YYYY-MM-DD"
  gate           {"k": int >= 1,
                  "metric": "pass_at_k" | "pass_pow_k",
                  "threshold": number, 0 < threshold <= 1,
                  "min_regression_tasks": int >= 1}
  tasks          non-empty list of
                 {"task_id": non-empty string (unique),
                  "suite": "regression" | "capability",
                  "trials": int >= 1,
                  "successes": int, 0 <= successes <= trials,
                  "transcripts_reviewed": int, 0 <= transcripts_reviewed <= trials}

Per-task estimates, from n trials with c successes (drawing k of the n trials without
replacement):
  pass@k = 1 - C(n - c, k) / C(n, k)   probability that at least one of k trials succeeds
  pass^k = C(c, k) / C(n, k)           probability that all k trials succeed
k must not exceed the trials of any task; otherwise the file is INVALID.

Gate (regression suite only; capability results are reported, never gated, because a
capability suite is expected to start with a low pass rate):
  1  at least min_regression_tasks regression tasks
  2  the mean of the chosen metric over regression tasks >= threshold
  3  no regression task has zero successes
  4  every regression task with a failed trial has at least one transcript reviewed by a person

Limitations (by design):
  * The tool checks the arithmetic and the recorded review counts. It cannot tell whether the
    tasks are representative, whether the graders are correct, or whether the transcripts were
    really read. A named person owns the evaluation set and signs off the result.
  * Small numbers of trials give coarse estimates. The gate is a decision aid, not a
    statistical test.
"""
import argparse
import datetime
import json
import math
import re
import sys

TOP_KEYS = {"eval_id", "workflow", "agent_config", "run_date", "gate", "tasks"}
GATE_KEYS = {"k", "metric", "threshold", "min_regression_tasks"}
TASK_KEYS = {"task_id", "suite", "trials", "successes", "transcripts_reviewed"}
METRICS = {"pass_at_k", "pass_pow_k"}
SUITES = {"regression", "capability"}
# ASCII digits only ([0-9], not \d) and matched with fullmatch, so no trailing newline.
DATE_RE = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}")

EXIT_PASS, EXIT_FAIL, EXIT_INVALID = 0, 1, 2


class Invalid(Exception):
    """The input is malformed; the gate fails closed."""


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


def validate(data):
    """Raise Invalid unless data is a complete, well-formed results object."""
    _exact_keys(data, TOP_KEYS, "results")
    for key in ("eval_id", "workflow", "agent_config"):
        if not _nonempty_str(data[key]):
            raise Invalid(f"{key}: must be a non-empty string")
    # date.fromisoformat() also accepts other ISO 8601 forms (20270101, 2027-W01-1),
    # so the exact lexical form is checked first.
    run_date = data["run_date"]
    if not isinstance(run_date, str) or not DATE_RE.fullmatch(run_date):
        raise Invalid("run_date: must be a date in YYYY-MM-DD form")
    try:
        datetime.date.fromisoformat(run_date)
    except ValueError:
        raise Invalid("run_date: must be a real calendar date in YYYY-MM-DD form") from None

    gate = data["gate"]
    _exact_keys(gate, GATE_KEYS, "gate")
    if not _is_int(gate["k"]) or gate["k"] < 1:
        raise Invalid("gate.k: must be an integer >= 1")
    if gate["metric"] not in METRICS:
        raise Invalid(f"gate.metric: must be one of {sorted(METRICS)}")
    if not _is_number(gate["threshold"]) or not 0 < gate["threshold"] <= 1:
        raise Invalid("gate.threshold: must be a number with 0 < threshold <= 1")
    if not _is_int(gate["min_regression_tasks"]) or gate["min_regression_tasks"] < 1:
        raise Invalid("gate.min_regression_tasks: must be an integer >= 1")

    tasks = data["tasks"]
    if not isinstance(tasks, list) or not tasks:
        raise Invalid("tasks: must be a non-empty list")
    seen = set()
    for i, t in enumerate(tasks):
        where = f"tasks[{i}]"
        _exact_keys(t, TASK_KEYS, where)
        if not _nonempty_str(t["task_id"]):
            raise Invalid(f"{where}.task_id: must be a non-empty string")
        if t["task_id"] in seen:
            raise Invalid(f"{where}.task_id: duplicate {t['task_id']!r}")
        seen.add(t["task_id"])
        if t["suite"] not in SUITES:
            raise Invalid(f"{where}.suite: must be one of {sorted(SUITES)}")
        if not _is_int(t["trials"]) or t["trials"] < 1:
            raise Invalid(f"{where}.trials: must be an integer >= 1")
        for key in ("successes", "transcripts_reviewed"):
            if not _is_int(t[key]) or not 0 <= t[key] <= t["trials"]:
                raise Invalid(f"{where}.{key}: must be an integer from 0 to trials")
        if gate["k"] > t["trials"]:
            raise Invalid(f"{where}: k={gate['k']} exceeds trials={t['trials']}; "
                          "run more trials or lower k")


def pass_at_k(n, c, k):
    """Probability that at least one of k trials (drawn from n, c successful) succeeds."""
    return 1.0 - math.comb(n - c, k) / math.comb(n, k)


def pass_pow_k(n, c, k):
    """Probability that all k trials (drawn from n, c successful) succeed."""
    return math.comb(c, k) / math.comb(n, k)


def evaluate(data):
    """Return (passed, report_lines, failures). data must already be valid."""
    gate = data["gate"]
    k = gate["k"]
    metric_fn = pass_at_k if gate["metric"] == "pass_at_k" else pass_pow_k
    metric_label = "pass@k" if gate["metric"] == "pass_at_k" else "pass^k"
    lines = [f"Evaluation {data['eval_id']}: {data['workflow']} ({data['agent_config']}), "
             f"run {data['run_date']}, k={k}"]
    failures = []
    scores = {"regression": [], "capability": []}
    for t in data["tasks"]:
        n, c = t["trials"], t["successes"]
        at, pw = pass_at_k(n, c, k), pass_pow_k(n, c, k)
        scores[t["suite"]].append(metric_fn(n, c, k))
        lines.append(f"  [{t['suite']}] {t['task_id']}: {c}/{n} trials, "
                     f"pass@{k}={at:.3f}, pass^{k}={pw:.3f}")
        if t["suite"] == "regression":
            if c == 0:
                failures.append(f"regression task {t['task_id']} has no successful trial")
            if c < n and t["transcripts_reviewed"] < 1:
                failures.append(f"regression task {t['task_id']} has failed trials but no "
                                "transcript was reviewed")

    reg = scores["regression"]
    if len(reg) < gate["min_regression_tasks"]:
        failures.append(f"{len(reg)} regression task(s); the gate needs at least "
                        f"{gate['min_regression_tasks']}")
    if reg:
        mean = sum(reg) / len(reg)
        lines.append(f"Regression suite: {len(reg)} task(s), mean {metric_label}={mean:.3f}, "
                     f"threshold {gate['threshold']}")
        if mean < gate["threshold"]:
            failures.append(f"regression mean {metric_label} {mean:.3f} is below the "
                            f"threshold {gate['threshold']}")
    if scores["capability"]:
        cap = scores["capability"]
        lines.append(f"Capability suite (reported, not gated): {len(cap)} task(s), "
                     f"mean {metric_label}={sum(cap) / len(cap):.3f}")
    return (not failures), lines, failures


def run(text):
    """Return (exit_code, output_text) for the JSON text of a results file."""
    try:
        data = json.loads(text)
    except (json.JSONDecodeError, TypeError) as exc:
        return EXIT_INVALID, f"INVALID: not valid JSON ({exc})"
    try:
        validate(data)
    except Invalid as exc:
        return EXIT_INVALID, f"INVALID: {exc}\nNothing was evaluated."
    passed, lines, failures = evaluate(data)
    if passed:
        return EXIT_PASS, "\n".join(lines + ["PASS: the regression gate is met."])
    return EXIT_FAIL, "\n".join(lines + ["FAIL:"] + [f"  - {f}" for f in failures])


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("results", help="path to the results JSON file")
    args = parser.parse_args(argv)
    try:
        with open(args.results, encoding="utf-8") as fh:
            text = fh.read()
    except OSError as exc:
        print(f"INVALID: cannot read {args.results} ({exc})")
        return EXIT_INVALID
    code, out = run(text)
    print(out)
    return code


if __name__ == "__main__":
    sys.exit(main())
