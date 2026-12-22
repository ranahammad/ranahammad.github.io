#!/usr/bin/env python3
"""Regenerate the smoke-test fixture from the BLANK workbook template.

Fills two units with known values so the expected heatmap is easy to reason about:
  Unit A: every sub-capability L3, citing an interview and a repository review
          (different origins, so confidence H is allowed), except
          D2.3 = 1 (critical gate) and D4.3 = 4 citing the interview only (unsupported).
  Unit B: every sub-capability L2 citing an interview and a self-assessment; D9 marked N/A.
Writes tests/fixtures/smoke-workbook.csv, smoke-evidence.csv and smoke-heatmap.md.
Review any change to the expected heatmap by hand before committing it.
"""
import csv
import io
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
import assessment_model as m  # noqa: E402
import score_assessment as s  # noqa: E402

TEMPLATE = HERE.parent.parent / "templates" / "scoring-workbook.csv"

EVIDENCE = [
    ("EV-A-I1", "Unit A", "I", "Unit A engineering leaders", "Interviews with leaders"),
    ("EV-A-A1", "Unit A", "A", "Unit A repositories", "Repository and CI review"),
    ("EV-B-I1", "Unit B", "I", "Unit B engineering leaders", "Interviews with leaders"),
    ("EV-B-SA1", "Unit B", "SA", "Unit B questionnaire", "Leadership questionnaire"),
]


def to_csv(columns, rows):
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=columns, lineterminator="\n")
    w.writeheader()
    w.writerows(rows)
    return buf.getvalue()


def build():
    template = list(csv.DictReader(io.StringIO(TEMPLATE.read_text(encoding="utf-8"))))
    out = []
    for unit in ("Unit A", "Unit B"):
        for r in template:
            r = dict(r, unit=unit)
            if unit == "Unit A":
                r.update(applicable="Y", score_1_to_5="3", evidence_refs="EV-A-I1; EV-A-A1",
                         evidence_confidence="H", data_quality="Good")
                if r["sub_id"] == "D2.3":
                    r.update(score_1_to_5="1", key_evidence="No client constraints register")
                if r["sub_id"] == "D4.3":
                    r.update(score_1_to_5="4", evidence_refs="EV-A-I1", evidence_confidence="M",
                             key_evidence="Reported in interviews; not yet seen")
            elif r["dimension_id"] == "D9":
                r.update(applicable="N", na_reason="Internal product unit; sells no services")
            else:
                r.update(applicable="Y", score_1_to_5="2", evidence_refs="EV-B-I1; EV-B-SA1",
                         evidence_confidence="M", data_quality="Partial")
            out.append(r)
    log = [dict(zip(m.EVIDENCE_LOG_COLUMNS, e + ("2027-01-12", "Assessor"))) for e in EVIDENCE]
    return to_csv(m.WORKBOOK_COLUMNS, out), to_csv(m.EVIDENCE_LOG_COLUMNS, log)


if __name__ == "__main__":
    wb, ev = build()
    fx = HERE / "fixtures"
    (fx / "smoke-workbook.csv").write_text(wb, encoding="utf-8")
    (fx / "smoke-evidence.csv").write_text(ev, encoding="utf-8")
    md, _ = s.score_text(wb, ev)
    (fx / "smoke-heatmap.md").write_text(md, encoding="utf-8")
    print("fixture regenerated")
