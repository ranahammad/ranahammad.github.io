#!/usr/bin/env python3
"""Validate a filled scoring workbook against its evidence log and produce a maturity heatmap (Markdown).

Usage:
    python3 score_assessment.py <workbook.csv> --evidence <evidence-log.csv> [--out heatmap.md]

The tool FAILS CLOSED: if either file has any validation error it prints every error,
writes no heatmap and exits with status 2.

Scoring contract (Book 02, chapter 1, section 5; constants in assessment_model.py):

  Files. Both CSVs must have EXACTLY the documented columns (any order, no duplicates,
  no extras), and every row must have exactly as many fields as the header.
  Comma, semicolon or tab separated; an optional UTF-8 byte-order mark is accepted.
  Malformed quoting or NUL characters are validation errors. Evidence dates must be real
  calendar dates (YYYY-MM-DD).

  Evidence. Each applicable row cites evidence records by id (evidence_refs). Each record
  in the evidence log has a source type and an ORIGIN: the system, document or group of
  people it comes from. Records that share an origin are not independent. Origins are compared
  after Unicode NFKC normalisation, case-folding and whitespace collapsing; declared origins
  do not prove independence, which remains an assessor judgement checked in calibration.
    A artefact review, T telemetry ............ objective
    I interview ............................... corroborating
    S anonymous survey, SA self-assessment .... perception

  Maximum confidence the cited records allow:
    H  at least two records from DIFFERENT origins, at least one of them objective
    M  at least one objective record, OR at least one interview record
    L  perception records only
  Claiming higher confidence than the records allow is a validation error.

  Evidence threshold: a score of 3 or more needs at least one objective record.
  Otherwise the row is UNSUPPORTED and its dimension is capped at L2 for that unit.

  Dimension level = median of applicable sub-capability scores, rounded DOWN: a
  descriptive summary, never permission to enable higher-risk autonomy. The heatmap
  always shows the minimum sub-capability level beside it.
  Weak link: a sub-capability 2 or more levels below the dimension level, or at L1.
  Pilot gate: a CRITICAL sub-capability (assessment_model.CRITICAL_SUBS) at or below
  CRITICAL_THRESHOLD blocks the named pilot scope in that unit, whatever the median.
  N/A requires a reason; an applicable row without a score is an error, never N/A.
  No overall blended score is produced, by design.
"""
import argparse
import csv
import datetime
import io
import math
import re
import statistics
import sys
import unicodedata
from collections import OrderedDict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import assessment_model as m  # noqa: E402

LEVEL_ICON = {1: "🟥 L1", 2: "🟧 L2", 3: "🟨 L3", 4: "🟩 L4", 5: "🟦 L5"}
FORMULA_START = ("=", "+", "-", "@", "\t", "\r")
# Unit names appear in the Markdown heatmap: letters (any script), digits, spaces and . , & ( ) / ' -
UNIT_RE = re.compile(r"^[^\W_][\w .,&()/'\-]{0,59}$", re.UNICODE)
EVIDENCE_ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
ALL_UNITS = "All"


class WorkbookError(Exception):
    pass


def expected_subs():
    """sub_id -> (dimension_id, dimension, sub_capability, dora, nist)"""
    out = OrderedDict()
    for d in m.DIMENSIONS:
        for s in d["subs"]:
            out[s[0]] = (d["id"], d["name"], s[1], "; ".join(s[2]), "; ".join(s[3]))
    return out


def read_csv(text, columns, label):
    """Strictly parse CSV text against an exact column set. Returns (rows, errors).

    rows: list of (line_number, dict). Fully blank lines are skipped.
    """
    errors = []
    text = text.lstrip("\ufeff")
    lines = text.splitlines()
    if not lines or not lines[0].strip():
        return [], [f"{label}: the file is empty or has no header row"]
    if "\x00" in text:
        return [], [f"{label}: the file contains NUL characters; re-save it as CSV UTF-8"]
    first = lines[0]
    delim = max([",", ";", "\t"], key=first.count)
    reader = csv.reader(io.StringIO(text), delimiter=delim, strict=True)
    try:
        header = [h.strip() for h in next(reader)]
    except csv.Error as e:
        return [], [f"{label} line {reader.line_num}: malformed CSV ({e}); check quotation marks"]
    dupes = sorted({h for h in header if header.count(h) > 1})
    if dupes:
        errors.append(f"{label}: duplicate column(s): {', '.join(dupes)}")
    missing = [c for c in columns if c not in header]
    if missing:
        errors.append(f"{label}: missing required column(s): {', '.join(missing)}")
    extra = [h for h in header if h not in columns]
    if extra:
        errors.append(f"{label}: unexpected column(s): {', '.join(extra or ['(blank)'])}. "
                      "Only the documented columns are accepted")
    if errors:
        return [], errors
    rows = []
    while True:
        try:
            fields = next(reader)
        except StopIteration:
            break
        except csv.Error as e:
            errors.append(f"{label} line {reader.line_num}: malformed CSV ({e}); check quotation marks")
            break
        line = reader.line_num
        if not fields or all(not f.strip() for f in fields):
            continue
        if len(fields) != len(header):
            errors.append(f"{label} line {line}: {len(fields)} fields, expected {len(header)} "
                          "(a stray delimiter or a missing value)")
            continue
        rows.append((line, {h: f.strip() for h, f in zip(header, fields)}))
    if not rows and not errors:
        errors.append(f"{label}: no data rows")
    return rows, errors


def split_list(value):
    return [p.strip() for p in re.split(r"[;,]", value) if p.strip()]


def check_formula(label, line, row, cols, errors):
    for col in cols:
        if row.get(col, "").startswith(FORMULA_START):
            errors.append(f"{label} line {line}: column '{col}' starts with a formula character "
                          "(= + - @); rephrase it or start it with an apostrophe")


def check_unit(label, line, unit, errors, allow_all=False):
    if allow_all and unit == ALL_UNITS:
        return True
    if not unit or unit == "<unit>":
        errors.append(f"{label} line {line}: unit name is blank or still the placeholder")
        return False
    if not UNIT_RE.match(unit):
        errors.append(f"{label} line {line}: unit name '{unit[:40]}' may only contain letters, digits, spaces "
                      "and . , & ( ) / ' - (max 60 characters); no | or line breaks")
        return False
    return True


def validate_evidence(rows):
    errors, log = [], {}
    for line, r in rows:
        eid = r["evidence_id"]
        check_formula("evidence log", line, r, ("unit", "origin", "observation", "collected_by"), errors)
        if not EVIDENCE_ID_RE.match(eid):
            errors.append(f"evidence log line {line}: invalid evidence_id '{eid[:32]}'")
            continue
        if eid in log:
            errors.append(f"evidence log line {line}: duplicate evidence_id {eid}")
            continue
        check_unit("evidence log", line, r["unit"], errors, allow_all=True)
        st = r["source_type"].upper()
        if st not in m.EVIDENCE_SOURCES:
            errors.append(f"evidence log line {line} ({eid}): source_type must be A, T, I, S or SA")
        if not r["origin"]:
            errors.append(f"evidence log line {line} ({eid}): origin is required")
        if not r["observation"]:
            errors.append(f"evidence log line {line} ({eid}): observation is required")
        if not valid_date(r["date"]):
            errors.append(f"evidence log line {line} ({eid}): date must be a real date written YYYY-MM-DD")
        log[eid] = {"unit": r["unit"], "type": st, "origin": normalise_origin(r["origin"])}
    return log, errors


def valid_date(value):
    if not DATE_RE.match(value):
        return False
    try:
        datetime.date.fromisoformat(value)
    except ValueError:
        return False
    return True


def normalise_origin(value):
    """Compare origin labels by meaning of the text, not its form: Unicode NFKC, case-folded,
    whitespace collapsed. Whether two origins are truly independent stays an assessor judgement."""
    return " ".join(unicodedata.normalize("NFKC", value).casefold().split())


def allowed_confidence(records):
    kinds = [m.EVIDENCE_SOURCES.get(r["type"]) for r in records]
    origins = {r["origin"] for r in records}
    if "objective" in kinds and len(origins) >= 2:
        return "H"
    if "objective" in kinds or any(r["type"] == "I" for r in records):
        return "M"
    return "L"


def validate(rows, log):
    """rows: list of (line, dict). Returns (errors, warnings, scored_rows)."""
    errors, warnings, scored = [], [], []
    exp = expected_subs()
    seen, units = {}, OrderedDict()
    for line, r in rows:
        where = f"workbook line {line}"
        unit, sid = r["unit"], r["sub_id"]
        check_formula("workbook", line, r, ("unit", "na_reason", "key_evidence", "notes"), errors)
        unit_ok = check_unit("workbook", line, unit, errors)
        if unit_ok:
            units.setdefault(unit, set())
        if sid not in exp:
            errors.append(f"{where}: unknown sub-capability id '{sid[:20]}'")
            continue
        where = f"workbook line {line} ({unit if unit_ok else '?'} {sid})"
        did, dname, sname, dora, nist = exp[sid]
        if (r["dimension_id"], r["dimension"], r["sub_capability"]) != (did, dname, sname):
            errors.append(f"{where}: dimension or sub-capability text does not match the model; "
                          "do not edit pre-filled columns")
        if (r["dora_capabilities"], r["nist_functions"]) != (dora, nist):
            warnings.append(f"{where}: crosswalk columns differ from the model (ignored)")
        key = (unit, sid)
        if key in seen:
            errors.append(f"{where}: duplicate row (first seen at line {seen[key]})")
            continue
        seen[key] = line
        if unit_ok:
            units[unit].add(sid)

        app = r["applicable"].upper()
        score_txt, conf, dq = r["score_1_to_5"], r["evidence_confidence"].upper(), r["data_quality"]
        refs = split_list(r["evidence_refs"])
        if app == "N":
            if not r["na_reason"]:
                errors.append(f"{where}: N/A without a reason")
            if score_txt or refs or conf or dq:
                errors.append(f"{where}: N/A row must leave score, evidence refs, confidence and data quality blank")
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
        if not refs:
            errors.append(f"{where}: evidence_refs is required (ids from the evidence log)")
            continue
        if len(refs) != len(set(refs)):
            errors.append(f"{where}: an evidence id is cited twice")
        unknown = [e for e in refs if e not in log]
        if unknown:
            errors.append(f"{where}: evidence id(s) not in the evidence log: {', '.join(unknown)}")
            continue
        wrong_unit = [e for e in refs if log[e]["unit"] not in (unit, ALL_UNITS)]
        if wrong_unit:
            errors.append(f"{where}: evidence id(s) belong to another unit: {', '.join(wrong_unit)}")
            continue
        if conf not in m.CONFIDENCE:
            errors.append(f"{where}: evidence_confidence must be H, M or L")
            continue
        if dq not in m.DATA_QUALITY:
            errors.append(f"{where}: data_quality must be Good, Partial, Poor or None")
        records = [log[e] for e in set(refs)]
        allowed = allowed_confidence(records)
        if m.CONFIDENCE.index(conf) > m.CONFIDENCE.index(allowed):
            errors.append(f"{where}: confidence {conf} is higher than the cited evidence allows (max {allowed}); "
                          "H needs two records from different origins, at least one objective")
        objective = any(m.EVIDENCE_SOURCES[x["type"]] == "objective" for x in records)
        scored.append({"unit": unit, "dimension_id": did, "sub_id": sid, "score": score, "conf": conf,
                       "unsupported": score >= 3 and not objective})
        if score >= 3 and conf == "L":
            warnings.append(f"{where}: score {score} rests on low-confidence evidence")
    for unit, got in units.items():
        missing_ids = [s for s in exp if s not in got]
        if missing_ids:
            errors.append(f"workbook unit '{unit}': missing rows for {', '.join(missing_ids)}")
    return errors, warnings, scored, list(units)


def summarise(units, scored):
    dims = [(d["id"], d["name"]) for d in m.DIMENSIONS]
    cell, gates = {}, {u: [] for u in units}
    for r in scored:
        if r["sub_id"] in m.CRITICAL_SUBS and r["score"] <= m.CRITICAL_THRESHOLD:
            gates[r["unit"]].append((r["sub_id"], r["score"], m.CRITICAL_SUBS[r["sub_id"]]))
    for u in units:
        for did, _ in dims:
            app = [r for r in scored if r["unit"] == u and r["dimension_id"] == did]
            if not app:
                cell[(u, did)] = {"na": True}
                continue
            scores = [r["score"] for r in app]
            level = math.floor(statistics.median(scores))
            unsupported = [r["sub_id"] for r in app if r["unsupported"]]
            if unsupported:
                level = min(level, 2)
            weak = [r["sub_id"] for r in app if r["score"] <= level - 2 or r["score"] == 1]
            conf = min((r["conf"] for r in app), key=m.CONFIDENCE.index)
            blockers = [r["sub_id"] for r in app
                        if r["sub_id"] in m.CRITICAL_SUBS and r["score"] <= m.CRITICAL_THRESHOLD]
            cell[(u, did)] = {"level": level, "min": min(scores), "conf": conf, "weak": weak,
                              "unsupported": unsupported, "blockers": blockers}
    return dims, cell, gates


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


def score_text(workbook_text, evidence_text):
    """Return (markdown, warnings). Raise WorkbookError listing every error if anything is invalid."""
    ev_rows, ev_err = read_csv(evidence_text, m.EVIDENCE_LOG_COLUMNS, "evidence log")
    wb_rows, wb_err = read_csv(workbook_text, m.WORKBOOK_COLUMNS, "workbook")
    errors = ev_err + wb_err
    log, log_err = validate_evidence(ev_rows)
    errors += log_err
    warnings, scored, units = [], [], []
    if not wb_err:
        v_err, warnings, scored, units = validate(wb_rows, log)
        errors += v_err
    if errors:
        raise WorkbookError("\n".join(errors))
    dims, cell, gates = summarise(units, scored)
    return render(units, dims, cell, gates, warnings), warnings


def main(argv=None):
    ap = argparse.ArgumentParser(description="Validate a scoring workbook and produce the maturity heatmap.")
    ap.add_argument("workbook")
    ap.add_argument("--evidence", required=True, help="evidence log CSV cited by evidence_refs")
    ap.add_argument("--out")
    a = ap.parse_args(argv)
    try:
        md, warnings = score_text(Path(a.workbook).read_text(encoding="utf-8-sig"),
                                  Path(a.evidence).read_text(encoding="utf-8-sig"))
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
