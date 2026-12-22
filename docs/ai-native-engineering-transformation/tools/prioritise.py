#!/usr/bin/env python3
"""Deterministic gap classification for the prioritisation matrix (Book 02, chapter 3, section 3.5).

Impact, Risk and Effort are independent scores from 1 to 3 (Effort: 1 = weeks, 3 = over 3 months
or needs investment). Foundational is Y or N. No composite score is calculated.

Rules are evaluated in order; the first match wins:
  1. Now        Risk = 3, OR (Foundational = Y AND Impact >= 2)
  2. Quick win  Impact >= 2 AND Effort = 1
  3. Plan       Impact >= 2 AND Effort >= 2
  4. Later      everything else (Impact = 1 and not caught by rule 1)

"Now" means start now: a high-effort Now item is broken into first steps; effort never
defers a risk-3 gap. Within a category, order by Risk (high first), then Impact (high first),
then Effort (low first), then gap id.

Usage:
    python3 prioritise.py gaps.csv     # CSV with columns gap_id,impact,risk,effort,foundational
"""
import csv
import sys

CATEGORIES = ("Now", "Quick win", "Plan", "Later")


def classify(impact, risk, effort, foundational):
    for name, v in (("impact", impact), ("risk", risk), ("effort", effort)):
        if v not in (1, 2, 3):
            raise ValueError(f"{name} must be 1, 2 or 3")
    if foundational not in ("Y", "N"):
        raise ValueError("foundational must be Y or N")
    if risk == 3 or (foundational == "Y" and impact >= 2):
        return "Now"
    if impact >= 2 and effort == 1:
        return "Quick win"
    if impact >= 2:
        return "Plan"
    return "Later"


def sort_key(g):
    return (CATEGORIES.index(g["category"]), -g["risk"], -g["impact"], g["effort"], g["gap_id"])


def main(path):
    gaps = []
    with open(path, newline="", encoding="utf-8-sig") as f:
        for r in csv.DictReader(f):
            g = {"gap_id": r["gap_id"].strip(), "impact": int(r["impact"]), "risk": int(r["risk"]),
                 "effort": int(r["effort"]), "foundational": r["foundational"].strip().upper()}
            g["category"] = classify(g["impact"], g["risk"], g["effort"], g["foundational"])
            gaps.append(g)
    print("| Gap | Impact | Risk | Effort | Foundational | Category |\n| --- | --- | --- | --- | --- | --- |")
    for g in sorted(gaps, key=sort_key):
        print(f"| {g['gap_id']} | {g['impact']} | {g['risk']} | {g['effort']} | {g['foundational']} | {g['category']} |")


if __name__ == "__main__":
    main(sys.argv[1])
