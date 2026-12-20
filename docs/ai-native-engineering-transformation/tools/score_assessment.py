#!/usr/bin/env python3
"""Validate a filled scoring workbook and produce a maturity heatmap (Markdown).

Usage:
    python3 score_assessment.py <filled-workbook.csv> [--out heatmap.md]

The tool FAILS CLOSED: if the workbook has any validation error it prints the
errors, writes no heatmap and exits with status 2. A partial or inconsistent
workbook never produces a plausible-looking heatmap.

Scoring contract (Book 02, chapter 1, section 5; constants in assessment_model.py):

  Evidence sources: A artefact review and T telemetry are OBJECTIVE; I interview is
  CORROBORATING; S anonymous survey and SA self-assessment are PERCEPTION.

  Maximum confidence the sources allow:
    H  at least one objective source AND at least two distinct sources
    M  at least one objective source, OR an interview
    L  perception only (S and/or SA)
  Claiming higher confidence than the sources allow is a validation error.

  Evidence threshold: a score of 3 or more needs at least one objective source.
  Otherwise the row is UNSUPPORTED and its dimension is capped at L2 for that unit.

  Dimension level = median of applicable sub-capability scores, rounded DOWN.
  It is a descriptive summary, never permission to enable higher-risk autonomy.
  The heatmap always shows the minimum sub-capability level beside it.

  Weak link: a sub-capability 2 or more levels below the dimension level, or at L1.
  Pilot gate: a CRITICAL sub-capability (assessment_model.CRITICAL_SUBS) scored at or
  below CRITICAL_THRESHOLD blocks pilots in that unit that touch the scope named,
  whatever the dimension median.

  All rows of a dimension marked N/A: the cell shows N/A. There are no unscored
  cells: an applicable row without a score is a validation error.
  No overall blended score is produced, by design.
"""
import argparse
import csv
import io
import math
import statistics
import sys
from collections import OrderedDict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import assessment_model as m  # noqa: E402

LEVEL_ICON = {1: "🟥 L1", 2: "🟧 L2", 3: "🟨 L3", 4: "🟩 L4", 5: "🟦 L5"}
FREE_TEXT = ("unit", "na_reason", "key_evidence", "notes")
FORMULA_START = ("=", "+", "-", "@", "\t", "\r")


class WorkbookError(Exception):
    pass


def expected_subs():
    """sub_id -> (dimension_id, dimension, sub_capability, dora, nist)"""
    out = OrderedDict()
    for d in m.DIMENSIONS:
        for s in d["subs"]:
            out[s[0]] = (d["id"], d["name"], s[1], "; ".join(s[2]), "; ".join(s[3]))
    return out


def read_workbook(text):
    """Parse CSV text (comma, semicolon or tab separated; optional UTF-8 BOM)."""
    text = text.lstrip("\ufeff")
    first = text.splitlines()[0] if text.strip() else ""
    delim = max([",", ";", "\t"], key=first.count) if first else ","
    reader = csv.DictReader(io.StringIO(text), delimiter=delim)
    headers = [h.strip() for h in (reader.fieldnames or [])]
    rows = []
    for raw in reader:
        rows.append({(k or "").strip(): (v if isinstance(v, str) else "").strip() for k, v in raw.items()})
    return headers, rows


def parse_sources(value):
    parts = [p.strip().upper() for p in value.replace(";", ",").split(",") if p.strip()]
    return parts


def allowed_confidence(sources):
    kinds = {m.EVIDENCE_SOURCES[s] for s in sources}
    if "objective" in kinds and len(set(sources)) >= 2:
        return "H"
    if "objective" in kinds or "I" in sources:
        return "M"
    return "L"


def validate(headers, rows):
    """Return (errors, warnings). Errors are fatal."""
    errors, warnings = [], []
    missing = [c for c in m.WORKBOOK_COLUMNS if c not in headers]
    if missing:
        errors.append(f"Missing required columns: {', '.join(missing)}")
        return errors, warnings
    if not rows:
        errors.append("The workbook has no rows")
        return errors, warnings

    exp = expected_subs()
    seen = {}
    units = OrderedDict()
    for i, r in enumerate(rows, start=2):
        where = f"row {i}"
        unit, sid = r["unit"], r["sub_id"]
        if not unit or unit == "<unit>":
            errors.append(f"{where}: unit name is blank or still the placeholder")
        else:
            units.setdefault(unit, set())
        for col in FREE_TEXT:
            if r[col].startswith(FORMULA_START):
                errors.append(f"{where}: column '{col}' starts with a formula character "
                              "(= + - @); rephrase it or start it with an apostrophe")
        if sid not in exp:
            errors.append(f"{where}: unknown sub-capability id '{sid}'")
            continue
        where = f"row {i} ({unit or '?'} {sid})"
        did, dname, sname, dora, nist = exp[sid]
        if (r["dimension_id"], r["dimension"], r["sub_capability"]) != (did, dname, sname):
            errors.append(f"{where}: dimension or sub-capability text does not match the model; do not edit pre-filled columns")
        if (r["dora_capabilities"], r["nist_functions"]) != (dora, nist):
            warnings.append(f"{where}: crosswalk columns differ from the model (ignored)")
        key = (unit, sid)
        if key in seen:
            errors.append(f"{where}: duplicate row (first seen at row {seen[key]})")
            continue
        seen[key] = i
        if unit and unit != "<unit>":
            units[unit].add(sid)

        app = r["applicable"].upper()
        score_txt, conf, dq = r["score_1_to_5"], r["evidence_confidence"].upper(), r["data_quality"]
        sources = parse_sources(r["evidence_sources"])
        if app == "N":
            if not r["na_reason"]:
                errors.append(f"{where}: N/A without a reason")
            if score_txt or sources or conf or dq:
                errors.append(f"{where}: N/A row must leave score, evidence sources, confidence and data quality blank")
            continue
        if app != "Y":
            errors.append(f"{where}: applicable must be Y or N")
            continue
        if not score_txt:
            errors.append(f"{where}: applicable but unscored; score it or mark N/A with a reason")
            continue
        try:
            score = int(score_txt)
            if not 1 <= score <= 5:
                raise ValueError
        except ValueError:
            errors.append(f"{where}: score must be a whole number from 1 to 5")
            continue
        if not sources:
            errors.append(f"{where}: evidence_sources is required")
            continue
        bad = [s for s in sources if s not in m.EVIDENCE_SOURCES]
        if bad:
            errors.append(f"{where}: unknown evidence source(s) {', '.join(bad)}; use A, T, I, S, SA")
            continue
        if len(sources) != len(set(sources)):
            errors.append(f"{where}: an evidence source is listed twice")
        if conf not in m.CONFIDENCE:
            errors.append(f"{where}: evidence_confidence must be H, M or L")
            continue
        if dq not in m.DATA_QUALITY:
            errors.append(f"{where}: data_quality must be Good, Partial, Poor or None")
        allowed = allowed_confidence(sources)
        if m.CONFIDENCE.index(conf) > m.CONFIDENCE.index(allowed):
            errors.append(f"{where}: confidence {conf} is higher than the sources {','.join(sources)} allow (max {allowed})")
        r["_score"], r["_conf"], r["_sources"] = score, conf, sources
        objective = any(m.EVIDENCE_SOURCES[s] == "objective" for s in sources)
        r["_unsupported"] = score >= 3 and not objective
        if score >= 3 and conf == "L":
            warnings.append(f"{where}: score {score} rests on low-confidence evidence")

    for unit, got in units.items():
        missing_ids = [s for s in exp if s not in got]
        if missing_ids:
            errors.append(f"unit '{unit}': missing rows for {', '.join(missing_ids)}")
    return errors, warnings


def summarise(rows):
    units = list(OrderedDict.fromkeys(r["unit"] for r in rows))
    dims = [(d["id"], d["name"]) for d in m.DIMENSIONS]
    cell, gates = {}, {u: [] for u in units}
    for r in rows:
        if r["sub_id"] in m.CRITICAL_SUBS and "_score" in r and r["_score"] <= m.CRITICAL_THRESHOLD:
            gates[r["unit"]].append((r["sub_id"], r["_score"], m.CRITICAL_SUBS[r["sub_id"]]))
    for u in units:
        for did, _ in dims:
            app = [r for r in rows if r["unit"] == u and r["dimension_id"] == did and "_score" in r]
            if not app:
                cell[(u, did)] = {"na": True}
                continue
            scores = [r["_score"] for r in app]
            level = math.floor(statistics.median(scores))
            unsupported = [r["sub_id"] for r in app if r["_unsupported"]]
            if unsupported:
                level = min(level, 2)
            weak = [r["sub_id"] for r in app if r["_score"] <= level - 2 or r["_score"] == 1]
            conf = min((r["_conf"] for r in app), key=m.CONFIDENCE.index)
            blockers = [r["sub_id"] for r in app if r["sub_id"] in m.CRITICAL_SUBS and r["_score"] <= m.CRITICAL_THRESHOLD]
            cell[(u, did)] = {"level": level, "min": min(scores), "conf": conf, "weak": weak,
                              "unsupported": unsupported, "blockers": blockers}
    return units, dims, cell, gates


def render(units, dims, cell, gates, warnings):
    out = []
    w = out.append
    w("# Maturity Heatmap\n")
    w("> Generated by `tools/score_assessment.py`. Each cell shows the dimension level (median of its "
      "sub-capabilities, rounded down) and the **minimum** sub-capability level. Levels are descriptive summaries: "
      "**no level authorises agent autonomy.** No overall score is produced.\n")
    w("Cell format: **level** · min L*n* · confidence (H/M/L) · ⚠ weak link · ❗ capped at L2 (a score of 3+ lacks objective evidence) · ⛔ pilot gate blocked\n")
    w("| Dimension | " + " | ".join(units) + " |")
    w("| --- |" + " --- |" * len(units))
    for did, dname in dims:
        cells = []
        for u in units:
            c = cell[(u, did)]
            if c.get("na"):
                cells.append("N/A")
                continue
            txt = f"{LEVEL_ICON[c['level']]} · min L{c['min']} · {c['conf']}"
            txt += " ⚠" if c["weak"] else ""
            txt += " ❗" if c["unsupported"] else ""
            txt += " ⛔" if c["blockers"] else ""
            cells.append(txt)
        w(f"| {did} {dname} | " + " | ".join(cells) + " |")

    w("\n## Pilot gates\n")
    w(f"A critical sub-capability at L{m.CRITICAL_THRESHOLD} or below blocks the pilots named, in that unit, "
      "until it is raised and re-scored. The dimension level does not override this.\n")
    any_gate = False
    for u in units:
        for sid, score, scope in gates[u]:
            any_gate = True
            w(f"- ⛔ **{u} / {sid}** at L{score}: blocks {scope}.")
    if not any_gate:
        w("- No critical gates are blocked.")

    w("\n## Flags\n")
    any_flag = False
    for (u, did), c in cell.items():
        if c.get("na"):
            continue
        if c["weak"]:
            any_flag = True
            w(f"- ⚠ **{u} / {did}**: weak link in {', '.join(c['weak'])} (lowest score L{c['min']}).")
        if c["unsupported"]:
            any_flag = True
            w(f"- ❗ **{u} / {did}**: {', '.join(c['unsupported'])} scored 3 or more without artefact or telemetry evidence; "
              "level capped at L2 until objective evidence is found.")
    if not any_flag:
        w("- None.")
    if warnings:
        w("\n## Warnings\n")
        for x in warnings:
            w(f"- {x}")
    return "\n".join(out) + "\n"


def score_text(text):
    """Return (markdown, warnings). Raise WorkbookError with all errors if invalid."""
    headers, rows = read_workbook(text)
    errors, warnings = validate(headers, rows)
    if errors:
        raise WorkbookError("\n".join(errors))
    units, dims, cell, gates = summarise(rows)
    return render(units, dims, cell, gates, warnings), warnings


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("workbook")
    ap.add_argument("--out")
    a = ap.parse_args(argv)
    text = Path(a.workbook).read_text(encoding="utf-8-sig")
    try:
        md, warnings = score_text(text)
    except WorkbookError as e:
        lines = str(e).splitlines()
        print(f"Workbook is not valid ({len(lines)} error(s)). No heatmap was produced.", file=sys.stderr)
        for line in lines:
            print(f"  - {line}", file=sys.stderr)
        return 2
    if a.out:
        Path(a.out).write_text(md, encoding="utf-8")
    else:
        sys.stdout.write(md)
    if warnings:
        print(f"{len(warnings)} warning(s); see the Warnings section.", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
