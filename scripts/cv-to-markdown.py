#!/usr/bin/env python3
"""Convert cv/cv.html into public/rana-hammad-hussain-cv.md.

Run after editing cv/cv.html (needs pandoc):
    python3 scripts/cv-to-markdown.py
"""
import re
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parent.parent
md = subprocess.run(
    ["pandoc", "-f", "html", "-t", "gfm", "--wrap=none", str(root / "cv/cv.html")],
    check=True, capture_output=True, text=True,
).stdout

# Drop layout wrappers.
md = re.sub(r"^</?div[^>]*>\s*$", "", md, flags=re.M)
md = re.sub(r"<span[^>]*>(.*?)</span>", r"\1", md)

# Company lines: **COMPANY (via X)**Location  ->  ### COMPANY (via X) + location.
def company(m):
    return f"### {m.group(1).strip()}\n\n*{m.group(2).strip()}*"
md = re.sub(r"^\*\*([A-Z]{2,}[^*]*?)\*\*([A-Z].*)$", company, md, flags=re.M)

# Role lines: **Role**Dates  ->  **Role** · Dates
md = re.sub(r"^(\*\*[^*]+\*\*)(\S.*)$", r"\1 · \2", md, flags=re.M)

# Header contact line: separate the links.
md = re.sub(r"(\]\([^)]+\)|>) (?=\[|Open)", r"\1 · ", md)

md = re.sub(r"\n{3,}", "\n\n", md).strip() + "\n"
out = root / "public/rana-hammad-hussain-cv.md"
out.write_text(md)
print(f"wrote {out.relative_to(root)}")
