# Chapter 3: Running the Assessment

> **Evidence class: E3, recommended method.** The durations and effort figures are **planning assumptions** for a mid-sized engineering organisation (roughly 50–300 engineers, 2–5 units). They are not benchmarks. Adjust them after the first engagement.

## 1. Workflow

```mermaid
flowchart LR
    A[1. Scope and<br/>kick-off] --> B[2. Collect<br/>evidence]
    B --> C[3. Score and<br/>calibrate]
    C --> D[4. Analyse gaps<br/>and prioritise]
    D --> E[5. Executive<br/>readout]
    E --> F{Decision gate}
    F -->|proceed| G[Pilot charters<br/>and roadmap]
    F -->|stop or rescope| H[Close with<br/>findings report]
```

| Step | Activities | Outputs | Typical duration |
| --- | --- | --- | --- |
| 1. Scope and kick-off | Agree units, sponsor, access, confidentiality rules, timeline; send the questionnaire pre-read; launch the survey | Assessment charter (scope, units, access list) | Week 1 |
| 2. Collect evidence | Interviews, artefact and repository review, telemetry pull, survey close | Completed questionnaire, evidence log, survey aggregates | Weeks 1–3 |
| 3. Score and calibrate | Score sub-capabilities per unit; calibration session with a second assessor or the client's champions; resolve disagreements | Filled [scoring workbook](../../../templates/scoring-workbook.csv); [heatmap](../../../tools/score_assessment.py) | Week 3–4 |
| 4. Analyse gaps and prioritise | Gap analysis, root causes, [prioritisation matrix](../../../templates/PRIORITISATION_MATRIX.md), pilot candidates | Transformation backlog; draft [findings report](../../../templates/FINDINGS_REPORT.md) | Week 4 |
| 5. Executive readout | Present findings and options; decision gate | [Executive readout](../../../templates/EXECUTIVE_READOUT.md); decision record | Week 5 |

**Indicative effort:** one lead assessor at about 60–80% of their time for 5 weeks, plus a second assessor for calibration (2–3 days). Client time: 45–60 minutes per interviewee, about 2 hours per platform or security lead for evidence walk-throughs, and 10 minutes per engineer for the survey. *Planning assumptions only.*

## 2. Roles

| Role | Responsibility |
| --- | --- |
| Executive sponsor | Approves scope, opens doors, receives the readout, makes the gate decision |
| Lead assessor | Runs the method, scores, writes findings; independent of the teams assessed where possible |
| Second assessor / calibrator | Independently scores a sample (at least two units or 30% of sub-capabilities) and challenges scores |
| Unit coordinators (often future champions) | Schedule interviews, gather artefacts, sense-check findings |
| Security / legal contact | Provides policy and contract evidence; approves any data access |

## 3. Step details

### 3.1 Scope and kick-off

- **Choose units** (see [chapter 1, section 6](01-assessment-model.md#6-units-of-assessment)) and decide whether D9 applies.
- **Agree confidentiality:** interviews are non-attributable; survey results are reported only for groups of 5 or more; no client code leaves client systems.
- **Agree access:** read-only access to repositories (or a guided screen-share), CI configuration, and delivery analytics where they exist.
- **Communicate purpose to staff:** the assessment examines systems, not people, and results will be shared back.

### 3.2 Collect evidence

- Follow the [evidence checklist](../../../templates/EVIDENCE_CHECKLIST.md) and [interview guide](../../../templates/INTERVIEW_GUIDE.md).
- **Triangulate:** for each sub-capability, aim for one self-reported source (questionnaire or interview) plus one objective source (artefact or telemetry).
- Keep an **evidence log**: ID, sub-capability, source type, what was observed, date, who showed it.
- Record disagreements, for example leadership says "every PR gets AI review" but repository settings show it on 3 of 12 repos. **These gaps are findings.**

### 3.3 Score and calibrate

1. The lead assessor scores every sub-capability per unit using the [rubric](02-scoring-rubric.md).
2. The second assessor scores a sample blind.
3. In the **calibration session**, discuss every difference of 1 level or more and agree a score, recording the rationale. If differences exceed 1 level on more than 20% of the sample, revisit the anchors and rescore.
4. Run `python3 tools/score_assessment.py <workbook.csv> --out heatmap.md`. Fix any data issues it reports.

### 3.4 Gap analysis

For each dimension and unit:

1. **Target level:** agree a 12-month target with the sponsor. Not every dimension needs L5. A realistic default is to reach L3 in all applicable dimensions before pushing any dimension to L4 and beyond, because weak foundations limit the benefit (DORA amplifier finding).
2. **Gap** = target − current.
3. **Root cause:** ask "why is this at L2?" until you reach something actionable (policy missing, no owner, no platform team, client constraint, skills).
4. **Dependencies:** some gaps block others. For example, D2 governance must reach L3 before agents connect to client code (D4.3 at L4).

### 3.5 Prioritisation

Score each gap in the [prioritisation matrix](../../../templates/PRIORITISATION_MATRIX.md):

| Criterion | 1 | 2 | 3 |
| --- | --- | --- | --- |
| **Impact on outcomes** | Marginal | Noticeable for some teams | Material for delivery, quality or a business goal |
| **Risk exposure** if left unaddressed | Low | Moderate | Legal, security, client-trust or safety exposure |
| **Effort** to reach target | Weeks, one team | 1–3 months, several teams | Over 3 months or needs investment |
| **Foundational?** | No | — | Yes: other gaps depend on it |

Then classify:

| Category | Rule | Typical examples |
| --- | --- | --- |
| **Now (must-do)** | Risk 3, or foundational with impact 2+ | Policy and tool catalogue, client constraints register, data rules |
| **Quick win** | Impact 2+ and effort 1 | Agent instruction files in pilot repos; AI review on PRs in one team |
| **Plan** | Impact 3 and effort 3 | Internal platform investment; delivery-metrics baseline across units |
| **Later** | Impact 1 | Nice-to-have refinements |

### 3.6 From gaps to pilots and roadmap

- Choose **2–3 pilot candidates** that address priority gaps, can show measurable change within 6–8 weeks, and carry acceptable risk. Fill a [pilot charter](../../../templates/PILOT_CHARTER.md) for each.
- Build the **transformation backlog** (format in the prioritisation matrix template). Sequence it into the [30–60–90 day roadmap](../../../ROADMAP_30_60_90.md).
- At the **executive readout**, ask for a decision: proceed with the pilots and roadmap, rescope, or stop.

## 4. Quality checks before the readout

- [ ] Every applicable sub-capability in every unit has a score, sources, confidence and data quality.
- [ ] All N/A entries have reasons.
- [ ] Calibration done; disagreements documented.
- [ ] No unsupported scores of 3 or more remain unflagged.
- [ ] Findings separate evidence from self-assessment.
- [ ] Nothing in the report identifies an individual interviewee or survey respondent.
- [ ] Client-confidential details are not included in any material shared beyond the client.
- [ ] Every quantified claim cites its source (see the [claim register](../../../resources/CLAIM_REGISTER.md)).

## 5. Common pitfalls

| Pitfall | Mitigation |
| --- | --- |
| Treating licence counts as maturity | D8.1 separates tool use, workflow change and outcomes |
| Leadership optimism | Evidence threshold; the self-assessment vs evidence comparison |
| Assessing only the "AI team" | Cover every unit in scope; include legacy repositories |
| Turning findings into blame | Systems framing; aggregate reporting |
| Promising a score improvement | Targets are set by the sponsor after the baseline; no guaranteed uplift |
