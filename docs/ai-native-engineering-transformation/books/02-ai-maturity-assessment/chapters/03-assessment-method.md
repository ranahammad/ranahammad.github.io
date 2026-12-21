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
- Keep an **evidence log** ([template](../../../templates/evidence-log.csv)): one row per evidence record with id, unit (or `All`), source type, **origin** (the system, document or group of people it comes from), observation, date and collector. The workbook cites these ids, and confidence depends on how many *independent origins* support a score ([chapter 1, section 5.2](01-assessment-model.md#52-evidence-and-confidence)).
- Record disagreements, for example leadership says "every PR gets AI review" but repository settings show it on 3 of 12 repos. **These gaps are findings.**

### 3.3 Score and calibrate

1. The lead assessor scores every sub-capability per unit using the [rubric](02-scoring-rubric.md).
2. The second assessor scores a sample blind.
3. In the **calibration session**, discuss every difference of 1 level or more and agree a score, recording the rationale. If differences exceed 1 level on more than 20% of the sample, revisit the anchors and rescore.
4. Run `python3 tools/score_assessment.py <workbook.csv> --evidence <evidence-log.csv> --out heatmap.md`. If it reports errors, fix them all; it produces no heatmap until both files are valid.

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

The four scores are **independent**; no composite score is calculated. For Effort, **higher means more effort**. Classify with these rules, **in order; the first match wins**:

| Order | Category | Rule | Typical examples |
| --- | --- | --- | --- |
| 1 | **Now (must-do)** | Risk = 3, OR (Foundational = Y AND Impact ≥ 2) | Policy and tool catalogue, client constraints register, data rules |
| 2 | **Quick win** | Impact ≥ 2 AND Effort = 1 | Agent instruction files in pilot repos; AI review on PRs in one team |
| 3 | **Plan** | Impact ≥ 2 AND Effort ≥ 2 | Internal platform investment |
| 4 | **Later** | Everything else (Impact = 1) | Nice-to-have refinements |

- **"Now" means start now, not finish now.** A high-effort "Now" item is broken into first steps. Effort never defers a risk-3 gap, and a high-effort gap never becomes "Now" unless it is risk 3 or foundational.
- **Tie-break within a category:** Risk (high first), then Impact (high first), then Effort (low first).
- [`tools/prioritise.py`](../../../tools/prioritise.py) applies exactly these rules to a CSV of gaps. A test checks that every combination of scores maps to exactly one category.

### 3.6 From gaps to pilots and roadmap

- Choose **2–3 pilot candidates** that address priority gaps, can show measurable change within 6–8 weeks, and carry acceptable risk. **Check the pilot gates first:** a candidate is ineligible in a unit where a critical sub-capability that covers its scope is at L2 or below ([chapter 1, rule 8](01-assessment-model.md#53-rules)). Fix the gate first, or choose a pilot outside that scope. Fill a [pilot charter](../../../templates/PILOT_CHARTER.md) for each.
- Build the **transformation backlog** (format in the prioritisation matrix template). Sequence it into the [30–60–90 day roadmap](../../../ROADMAP_30_60_90.md).
- At the **executive readout**, ask for a decision: proceed with the pilots and roadmap, rescope, or stop.

## 4. Quality checks before the readout

- [ ] Every applicable sub-capability in every unit has a score, sources, confidence and data quality.
- [ ] All N/A entries have reasons.
- [ ] Calibration done; disagreements documented.
- [ ] No unsupported scores of 3 or more remain unflagged.
- [ ] Findings separate evidence from self-assessment.
- [ ] Nothing in the report identifies an individual interviewee or survey respondent; small groups are suppressed and cannot be back-calculated ([section 5](#5-confidentiality-and-evidence-handling)).
- [ ] Pilot candidates have been checked against the pilot gates.
- [ ] The workbook passes the scorer with no errors.
- [ ] Client-confidential details are not included in any material shared beyond the client.
- [ ] Every quantified claim cites its source (see the [claim register](../../../resources/CLAIM_REGISTER.md)).

## 5. Confidentiality and evidence handling

Assessments collect sensitive material: people's candid views, security weaknesses and, in services firms, client information. These rules apply to every engagement. Record any client-specific variation in the assessment charter.

### 5.1 Survey anonymity

- **Minimum group size: 5.** Report survey results only for groups of 5 or more respondents. Suppress any smaller group, and say so in the report.
- **No back-calculation through roll-ups.** If a unit is suppressed, don't publish a total that lets its results be worked out from the other units (e.g. "all units" minus the reported ones). Either suppress a second unit as well, or report only the combined total.
- **Demographic splits** (role, seniority, location) follow the same minimum and are used only when needed for a finding.
- **Free text:** never quote free-text answers verbatim in shared material. Paraphrase them into themes, and remove names, project names, client names and anything that identifies a person or small team.

### 5.2 Interviews

- Notes are filed under an interview ID (e.g. `U2-EL-03`), never a name. The key linking IDs to names stays with the lead assessor and is deleted at engagement close.
- Quotes in reports are anonymised and checked for identifiability, e.g. "the only security engineer in unit 3" identifies a person.

### 5.3 Evidence log: ownership, storage and retention

| Question | Default rule (agree in the assessment charter) |
| --- | --- |
| **Who owns the evidence?** | The assessed organisation owns its evidence and the findings about it. The assessor holds it as a processor for the engagement only. |
| **Where is it stored?** | In the assessed organisation's systems where possible, or in an access-controlled engagement workspace agreed in the charter. Never on personal devices or in personal cloud accounts. |
| **Client evidence (services firms)** | Evidence about *their clients'* code, contracts or systems stays in the services firm's or client's own systems. The evidence log records observations ("4 of 6 sampled contracts silent on AI"), not copies of contracts or code. |
| **What goes in the log** | Observations, artefact references and dates. No source code, credentials, personal data or client-confidential text. |
| **Who can see it** | The lead and second assessor, plus named sponsor delegates. Raw interview notes and survey responses are never shared with managers of the people involved. |
| **Retention** | Raw notes, survey exports and the interview key are deleted **within 30 days** of the executive readout, unless the charter states another period. The final report and anonymised workbook are kept as the organisation decides. |
| **Reuse** | Evidence and findings from one organisation are never reused for another, even anonymised, without written permission. |

The retention period and storage location are defaults for planning. Align them with the organisation's own data-protection policy and any client contract. This is not legal advice.

## 6. Common pitfalls

| Pitfall | Mitigation |
| --- | --- |
| Treating licence counts as maturity | D8.1 separates tool use, workflow change and outcomes |
| Leadership optimism | Evidence threshold; the self-assessment vs evidence comparison |
| Assessing only the "AI team" | Cover every unit in scope; include legacy repositories |
| Turning findings into blame | Systems framing; aggregate reporting |
| Promising a score improvement | Targets are set by the sponsor after the baseline; no guaranteed uplift |
