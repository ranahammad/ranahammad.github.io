# Pilot Charter

Fill one charter per pilot **before** the pilot starts. The executive sponsor (or delegate) signs it at the day-30 or day-60 decision gate. Guidance: [framework lifecycle](../TRANSFORMATION_FRAMEWORK.md#6-the-transformation-lifecycle) and [30–60–90 roadmap](../ROADMAP_30_60_90.md).

## 1. Identity

| Field | Value |
| --- | --- |
| Pilot ID and name | P-0X: |
| Linked backlog items / gaps | B-.., G-.. |
| Pilot owner (accountable) | |
| Team(s) and unit | |
| Executive sponsor | |
| Start / end dates (time-box, typically 6–8 weeks) | |
| Version / date | |

## 2. Hypothesis

> *If* we [change], *then* [measurable outcome] will improve by [direction or magnitude to be tested], *without* worsening [guardrail metric].

Example: *If* AI review runs on every PR, with human review required only for high-risk paths, *then* median time to first review will fall, *without* an increase in change fail rate or escaped defects.

## 3. Scope

| In scope | Out of scope |
| --- | --- |
| Repositories / services: | |
| Workflows: | |
| Change risk classes allowed: Low / Medium | High and restricted changes (see [autonomy gates](../TRANSFORMATION_FRAMEWORK.md#9-governance-gates-for-agent-autonomy)) |

## 4. Measurement

Keep three layers separate. Never report adoption as an outcome.

| Layer | Metric | Baseline (value, period, source) | Target or expected direction | Data source |
| --- | --- | --- | --- | --- |
| Tool adoption | e.g. share of PRs with AI review | | | |
| Workflow adoption | e.g. share of eligible tickets delivered via the agent workflow | | | |
| Outcome | e.g. median time to first review; change lead time | | | |
| Guardrail (must not worsen) | e.g. change fail rate, escaped defects, security findings, DevEx score | | | |
| Cost | e.g. tool spend; cost per merged change | | | |

**Comparison method** (pick one and justify):
- ☐ Before/after on the same team (simplest; vulnerable to seasonal and other changes)
- ☐ Pilot team vs comparable team (better; record how comparable)
- ☐ Alternating or randomised assignment of eligible tasks (strongest; more effort)

Known confounders and how they will be handled:

## 5. Guardrails and approvals

| Item | Value |
| --- | --- |
| **Pilot gates clear?** In this unit, critical sub-capabilities covering the pilot's scope must be above L2: D2.2 (if confidential, client or personal data), D2.3 (if any client code, data, systems or environments), D2.4 (if the agent can open, change or merge code), D6.3 (if the agent has tool, repository or environment permissions). Give the heatmap reference. | ☐ Yes · ☐ No: pilot cannot start |
| Data classification of code and data involved | Public / Internal / Confidential / Client-confidential / Restricted |
| **Client approval required?** If yes: approver, date, reference. **No agent may be connected to client code, data, systems or environments without recorded approval.** | |
| Approved tools and versions | |
| Agent permissions (repos, branches, tools, MCP servers, secrets) | Least privilege; list explicitly |
| Human approval points | e.g. every PR approved by a named reviewer; high-risk paths need senior approval |
| Security checks | SAST, dependency, secret scanning; threat model reference |
| Logging and audit | Where agent actions are logged; retention |
| Stop conditions | e.g. a security incident, change fail rate above the agreed threshold, a client objection |

## 6. Resources and cost

| Item | Estimate (planning assumption) |
| --- | --- |
| Pilot team time | |
| Champion / enablement support | |
| Tool licences and usage spend | |
| Security / legal review time | |
| Measurement setup | |

## 7. Risks

| Risk | Likelihood | Impact | Mitigation | Owner |
| --- | --- | --- | --- | --- |
| | | | | |

## 8. Exit criteria and decision

At the end of the time-box, the sponsor decides:

| Decision | Criteria (set before the start) |
| --- | --- |
| **Scale** | Outcome improved per hypothesis; guardrails held; team wants to continue; cost acceptable |
| **Extend / adjust** | Mixed results with a clear, testable adjustment |
| **Stop** | No outcome improvement, a guardrail breached, or unacceptable cost or risk |

Results must be reported honestly, including failure, in the pilot results section of the [findings report](FINDINGS_REPORT.md) or the programme review.

## 9. Sign-off

| Role | Name | Decision | Date |
| --- | --- | --- | --- |
| Pilot owner | | | |
| Security / compliance | | | |
| Client approver (if applicable) | | | |
| Executive sponsor | | Approve / Reject | |
