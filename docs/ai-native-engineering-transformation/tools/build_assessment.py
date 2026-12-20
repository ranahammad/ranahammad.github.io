#!/usr/bin/env python3
"""Generate Book 02 assessment artefacts from assessment_model.py and check coverage.

Usage:
    python3 build_assessment.py            # regenerate templates + run checks
    python3 build_assessment.py --check    # checks only (non-zero exit on failure)

Outputs (relative to docs/ai-native-engineering-transformation/):
    templates/AI_MATURITY_ASSESSMENT.md   questionnaire + engineer survey
    templates/scoring-workbook.csv        blank scoring workbook (one row per sub-capability)
"""
import csv
import io
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import assessment_model as m  # noqa: E402

RESPONDENTS = {
    "EX": "Executive", "EL": "Engineering leader", "SEC": "Security / legal / compliance",
    "PM": "Product or delivery lead", "PLT": "Platform / DevOps lead", "COM": "Commercial / sales lead",
}

WORKBOOK_COLUMNS = [
    "unit", "dimension_id", "dimension", "sub_id", "sub_capability", "applicable", "na_reason",
    "score_1_to_5", "evidence_sources", "evidence_confidence", "data_quality",
    "key_evidence", "notes", "dora_capabilities", "nist_functions",
]


def subs():
    for d in m.DIMENSIONS:
        for s in d["subs"]:
            yield d, s


def check():
    errors = []
    sub_ids = [s[0] for _, s in subs()]
    if len(sub_ids) != len(set(sub_ids)):
        errors.append("Duplicate sub-capability ids")
    for _, s in subs():
        for cap in s[2]:
            if cap not in m.DORA_CAPABILITIES:
                errors.append(f"{s[0]}: unknown DORA capability '{cap}'")
    q_ids = [q[0] for q in m.QUESTIONS] + [q[0] for q in m.SURVEY]
    if len(q_ids) != len(set(q_ids)):
        errors.append("Duplicate question ids")
    for q in m.QUESTIONS:
        if q[1] not in sub_ids:
            errors.append(f"{q[0]} maps to unknown {q[1]}")
        if q[2] not in RESPONDENTS:
            errors.append(f"{q[0]} unknown respondent {q[2]}")
        if q[3] not in m.RESPONSE_TYPES:
            errors.append(f"{q[0]} unknown response type {q[3]}")
    for q in m.SURVEY:
        if q[1] not in sub_ids:
            errors.append(f"{q[0]} maps to unknown {q[1]}")
    asked = {q[1] for q in m.QUESTIONS} | {q[1] for q in m.SURVEY}
    for sid in sub_ids:
        if sid not in asked:
            errors.append(f"{sid} has no questionnaire or survey item")
    # every DORA capability must be covered by at least one sub-capability
    covered = {c for _, s in subs() for c in s[2]}
    for cap in m.DORA_CAPABILITIES:
        if cap not in covered:
            errors.append(f"DORA capability not covered: {cap}")
    # evidence checklist coverage
    ev = ROOT / "templates" / "EVIDENCE_CHECKLIST.md"
    if ev.exists():
        tagged = set(re.findall(r"\bD\d\.\d\b", ev.read_text()))
        for sid in sub_ids:
            if sid not in tagged:
                errors.append(f"{sid} has no evidence item in EVIDENCE_CHECKLIST.md")
    else:
        errors.append("templates/EVIDENCE_CHECKLIST.md missing")
    # rubric coverage: every dimension must have L1..L5 anchors
    rub = ROOT / "books" / "02-ai-maturity-assessment" / "chapters" / "02-scoring-rubric.md"
    if rub.exists():
        text = rub.read_text()
        for d in m.DIMENSIONS:
            sec = re.search(rf"^## {d['id']}\b.*?(?=^## D\d|\Z)", text, re.S | re.M)
            if not sec:
                errors.append(f"Rubric missing section for {d['id']}")
                continue
            for lvl in range(1, 6):
                if f"| L{lvl} " not in sec.group(0):
                    errors.append(f"Rubric {d['id']} missing L{lvl} anchor")
    else:
        errors.append("Scoring rubric chapter missing")
    return errors


def questionnaire_md():
    out = io.StringIO()
    w = out.write
    w("# AI-Native Engineering Maturity Assessment: Questionnaire\n\n")
    w("> **Generated file. Do not edit by hand.** Edit `tools/assessment_model.py` and run "
      "`python3 tools/build_assessment.py`.\n>\n")
    w("> **Evidence class: E5, author-proposed instrument.** It is not a validated psychometric survey. "
      "The engineer survey adapts themes from the DORA AI Capabilities Model survey "
      "(<https://dora.dev/ai/capabilities-model/questions/>) but does not reproduce it.\n\n")
    w("How to use it is explained in [Book 02, chapter 3: assessment method]"
      "(../books/02-ai-maturity-assessment/chapters/03-assessment-method.md). Answers are **inputs** to scoring; "
      "they are not scores. A \"Yes\" without evidence counts as self-assessment only.\n\n")
    w("## Response types\n\n| Code | Meaning |\n| --- | --- |\n")
    for k, v in m.RESPONSE_TYPES.items():
        w(f"| {k} | {v} |\n")
    w("\n## Respondents\n\n| Code | Role |\n| --- | --- |\n")
    for k, v in RESPONDENTS.items():
        w(f"| {k} | {v} |\n")
    w("\n## Part A: Organisation and leadership questionnaire\n\n")
    w("Completed in a facilitated session or as a pre-read, then validated in interviews. Record an evidence reference "
      "for every Yes/Partly answer.\n")
    for d in m.DIMENSIONS:
        w(f"\n### {d['id']} {d['name']}\n\n")
        if d["applicability"] != "Always":
            w(f"*Applicability: {d['applicability']}.*\n\n")
        w("| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |\n")
        w("| --- | --- | --- | --- | --- | --- | --- | --- |\n")
        for q in m.QUESTIONS:
            if q[1].startswith(d["id"] + "."):
                w(f"| {q[0]} | {q[1]} | {q[2]} | {q[3]} | {q[4]} | {q[5]} |  |  |\n")
    w("\n## Part B: Anonymous engineer survey\n\n")
    w("Scale: 1 = strongly disagree … 5 = strongly agree, plus \"don't know / not applicable\". "
      "Run anonymously, report only aggregates for groups of at least 5 respondents, and add one optional free-text box: "
      "*\"What one change would most improve how you use AI at work?\"*\n\n")
    w("| ID | Sub-capability | Statement |\n| --- | --- | --- |\n")
    for s in m.SURVEY:
        w(f"| {s[0]} | {s[1]} | {s[2]} |\n")
    w("\nE-S07 is reverse-scored: agreement indicates a problem.\n\n")
    w("## Coverage\n\n| Dimension | Sub-capabilities | Questionnaire items | Survey items |\n| --- | --- | --- | --- |\n")
    for d in m.DIMENSIONS:
        n_q = sum(1 for q in m.QUESTIONS if q[1].startswith(d["id"] + "."))
        n_s = sum(1 for q in m.SURVEY if q[1].startswith(d["id"] + "."))
        w(f"| {d['id']} {d['name']} | {len(d['subs'])} | {n_q} | {n_s} |\n")
    return out.getvalue()


def workbook_csv():
    out = io.StringIO()
    wr = csv.writer(out, lineterminator="\n")
    wr.writerow(WORKBOOK_COLUMNS)
    for d, s in subs():
        wr.writerow(["<unit>", d["id"], d["name"], s[0], s[1], "Y", "", "", "", "", "", "", "",
                     "; ".join(s[2]), "; ".join(s[3])])
    return out.getvalue()


def dimensions_table():
    lines = ["| ID | Sub-capability | DORA AI capability | NIST AI RMF | SPACE / DevEx |",
             "| --- | --- | --- | --- | --- |"]
    for d in m.DIMENSIONS:
        app = "" if d["applicability"] == "Always" else " *(where applicable)*"
        lines.append(f"| **{d['id']}** | **{d['name']}**{app} · pillar {d['pillar']} |  |  |  |")
        for s in d["subs"]:
            lines.append(f"| {s[0]} | {s[1]} | {'; '.join(s[2]) or '—'} | {', '.join(s[3]) or '—'} | {', '.join(s[4]) or '—'} |")
    return "\n".join(lines)


def dora_crosswalk_table():
    lines = ["| DORA AI capability (exact name) | Assessed in sub-capability |", "| --- | --- |"]
    for cap in m.DORA_CAPABILITIES:
        hits = [f"{s[0]} {s[1]}" for _, s in subs() if cap in s[2]]
        lines.append(f"| {cap} | {'<br>'.join(hits)} |")
    return "\n".join(lines)


def replace_block(path, name, content):
    text = path.read_text()
    pat = re.compile(rf"(<!-- BEGIN GENERATED: {name} -->\n).*?(<!-- END GENERATED: {name} -->)", re.S)
    if not pat.search(text):
        raise SystemExit(f"Marker '{name}' not found in {path}")
    path.write_text(pat.sub(lambda mt: mt.group(1) + content + "\n" + mt.group(2), text))


def main():
    check_only = "--check" in sys.argv
    if not check_only:
        (ROOT / "templates").mkdir(exist_ok=True)
        (ROOT / "templates" / "AI_MATURITY_ASSESSMENT.md").write_text(questionnaire_md())
        (ROOT / "templates" / "scoring-workbook.csv").write_text(workbook_csv())
        ch = ROOT / "books" / "02-ai-maturity-assessment" / "chapters"
        replace_block(ch / "01-assessment-model.md", "dimensions", dimensions_table())
        replace_block(ch / "04-framework-crosswalk.md", "dora", dora_crosswalk_table())
    errors = check()
    n_subs = sum(1 for _ in subs())
    print(f"dimensions={len(m.DIMENSIONS)} sub_capabilities={n_subs} "
          f"questions={len(m.QUESTIONS)} survey_items={len(m.SURVEY)}")
    if errors:
        print("CHECK FAILED:")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("All coverage checks passed.")


if __name__ == "__main__":
    main()
