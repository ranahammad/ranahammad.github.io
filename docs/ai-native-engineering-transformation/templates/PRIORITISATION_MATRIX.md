# Prioritisation Matrix and Transformation Backlog

Method: [Book 02, chapter 3, section 3.5](../books/02-ai-maturity-assessment/chapters/03-assessment-method.md#35-prioritisation).

## 1. Scoring scale

| Criterion | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Impact on outcomes | Marginal | Noticeable for some teams | Material for delivery, quality or a business goal |
| Risk exposure if left unaddressed | Low | Moderate | Legal, security, client-trust or safety exposure |
| Effort to reach target | Weeks, one team | 1–3 months, several teams | Over 3 months or needs investment |
| Foundational | N | — | Y (other gaps depend on it) |

## 2. Classification rules

The scores are independent; **no composite is calculated.** Effort: higher means more effort. Evaluate **in order; the first match wins**:

| Order | Category | Rule |
| --- | --- | --- |
| 1 | **Now** | Risk = 3, OR (Foundational = Y AND Impact ≥ 2) |
| 2 | **Quick win** | Impact ≥ 2 AND Effort = 1 |
| 3 | **Plan** | Impact ≥ 2 AND Effort ≥ 2 |
| 4 | **Later** | Everything else |

"Now" means *start now*: break high-effort "Now" items into first steps. Within a category, order by Risk (high first), Impact (high first), then Effort (low first). [`tools/prioritise.py`](../tools/prioritise.py) applies these rules to a CSV of gaps.

```mermaid
quadrantChart
    title Gap prioritisation (impact vs effort)
    x-axis Low effort --> High effort
    y-axis Low impact --> High impact
    quadrant-1 Plan
    quadrant-2 Quick win
    quadrant-3 Later
    quadrant-4 Later or rethink
    Agent instruction files: [0.2, 0.7]
    Delivery metrics baseline: [0.7, 0.85]
    Internal platform: [0.85, 0.75]
    Community of practice: [0.3, 0.45]
```

*Illustrative positions only. Risk-3 and foundational gaps go to **Now** regardless of quadrant; the chart does not show them.*

## 3. Prioritisation matrix

| Gap ID | Unit | Sub-capability | Current → target | Root cause | Impact | Risk | Effort | Foundational | Category | Rationale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| G-01 | | | L? → L? | | | | | | | |
| G-02 | | | | | | | | | | |

## 4. Transformation backlog

Each "Now", "Quick win" and "Plan" gap becomes one or more backlog items.

| Item ID | Gap ID(s) | Action | Deliverable | Owner | Start | Due | Depends on | Pilot? | Success measure (with baseline) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B-01 | G-01 | | | | | | | Y/N | | Not started / In progress / Done / Dropped |

**Rules:**
- Every item has a named owner and a measurable success measure.
- An item marked "Pilot? Y" must have a [pilot charter](PILOT_CHARTER.md).
- Items addressing a client-specific constraint name the client only in private engagement material, never in shared or public copies.
- Review the backlog fortnightly in the programme meeting and re-prioritise monthly.

## 5. Worked example (fictional)

| Gap ID | Unit | Sub-capability | Current → target | Root cause | Impact | Risk | Effort | Foundational | Category |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| G-01 | All | D2.3 Client AI constraints | L1 → L3 | No owner; contracts never reviewed for AI clauses | 2 | 3 | 2 | Y | **Now** |
| G-02 | Product eng. | D4.2 Agent-ready repos | L2 → L3 | No standard; teams unaware | 2 | 1 | 1 | N | **Quick win** |
| G-03 | All | D7.1 Delivery baseline | L2 → L3 | Data spread across tools | 3 | 1 | 2 | Y | **Now** (foundational) |
| G-04 | Client delivery | D5.1 Internal platform | L2 → L4 | No platform team | 3 | 1 | 3 | N | **Plan** |
| G-05 | All | D8.2 Community of practice | L2 → L3 | Informal only | 1 | 1 | 1 | N | **Later** |
