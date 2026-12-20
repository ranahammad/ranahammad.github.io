#!/usr/bin/env python3
"""Regenerate the smoke-test fixture from the BLANK workbook template.

Fills two units with known values so the expected heatmap is easy to reason about:
  Unit A: every applicable sub-capability L3 with objective evidence, except
          D2.3 = 1 (critical gate) and D4.3 = 4 on interview only (unsupported).
  Unit B: every sub-capability L2 from interview + self-assessment; D9 marked N/A.
Then writes tests/fixtures/smoke-heatmap.md with the scorer. Review any change
to the expected heatmap by hand before committing it.
"""
import csv
import io
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
import score_assessment as s  # noqa: E402

TEMPLATE = HERE.parent.parent / "templates" / "scoring-workbook.csv"


def build():
    rows = list(csv.DictReader(io.StringIO(TEMPLATE.read_text(encoding="utf-8"))))
    out = []
    for unit in ("Unit A", "Unit B"):
        for r in rows:
            r = dict(r, unit=unit)
            if unit == "Unit A":
                r.update(applicable="Y", score_1_to_5="3", evidence_sources="I,A",
                         evidence_confidence="H", data_quality="Good")
                if r["sub_id"] == "D2.3":
                    r.update(score_1_to_5="1", key_evidence="No client constraints register")
                if r["sub_id"] == "D4.3":
                    r.update(score_1_to_5="4", evidence_sources="I", evidence_confidence="M",
                             key_evidence="Reported in interviews; not yet seen")
            else:
                if r["dimension_id"] == "D9":
                    r.update(applicable="N", na_reason="Internal product unit; sells no services")
                else:
                    r.update(applicable="Y", score_1_to_5="2", evidence_sources="I,SA",
                             evidence_confidence="M", data_quality="Partial")
            out.append(r)
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=rows[0].keys(), lineterminator="\n")
    w.writeheader()
    w.writerows(out)
    return buf.getvalue()


if __name__ == "__main__":
    text = build()
    (HERE / "fixtures" / "smoke-workbook.csv").write_text(text, encoding="utf-8")
    md, _ = s.score_text(text)
    (HERE / "fixtures" / "smoke-heatmap.md").write_text(md, encoding="utf-8")
    print("fixture regenerated")
