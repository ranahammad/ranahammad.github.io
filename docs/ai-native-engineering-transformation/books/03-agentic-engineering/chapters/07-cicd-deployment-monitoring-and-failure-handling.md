# Chapter 7: CI/CD, Deployment, Monitoring and Failure Handling

> **Evidence classes:** the delivery metrics are DORA's current definitions (**E1**, [R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide), [C-08](../../../resources/CLAIM_REGISTER.md)). Canary releases follow Google's SRE guidance (**E1**, [R25](../../../resources/RESEARCH_LIBRARY.md#r25-canarying-releases-google-the-site-reliability-workbook-chapter-16)); blameless postmortems follow the SRE book (**E1**, [R26](../../../resources/RESEARCH_LIBRARY.md#r26-postmortem-culture-learning-from-failure-google-site-reliability-engineering-chapter-15)). The link between more AI adoption and more delivery instability is DORA 2025 survey research (**E2**, correlational; [C-03](../../../resources/CLAIM_REGISTER.md)). The agent-specific controls, the failure-mode table and the incident investigation workflow are **E3, recommended**: this playbook's design, built on those sources. They are **provisional** and should be calibrated in real use.
>
> Covers planned topics 18 (CI/CD integration), 19 (deployment), 20 (monitoring and feedback) and 23 (failure handling), plus the incident investigation workflow referred to in [chapter 5](05-build-test-and-review.md).

## Executive summary

Agents make changes cheaper to produce, so more changes reach the pipeline. DORA's 2025 research associates higher AI adoption with higher throughput **and** higher delivery instability ([C-03](../../../resources/CLAIM_REGISTER.md)). The pipeline, the release process and production monitoring are where that instability is either contained or passed on to users.

This chapter does not invent a new delivery model. It applies established practice (automated gates, progressive delivery, canary analysis, blameless postmortems) to a world with more changes and a new kind of contributor. Four rules run through it:

1. **The pipeline is the gate, and agents cannot change the gate.** CI configuration is a security-sensitive path ([chapter 6, §3.1](06-security-tools-and-approval-gates.md#31-classify-the-change)).
2. **Agents never deploy, and never remediate production by themselves.** Release and remediation decisions stay with named people (the autonomy ladder has no rung for this: [chapter 1, §5](01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow)).
3. **Every change can be undone quickly**, and AI-assisted changes are traceable in production.
4. **Agent failures are handled like any other failure:** detect, contain, review blamelessly, fix the system.

## 1. Objectives

After this chapter, a team can:

1. configure CI so that agent-produced changes pass the same or stricter gates than human ones, and cannot weaken them;
2. release agent-produced changes progressively, with a rollback path and a named release owner;
3. monitor both the service and the agent workflows, and feed what they learn back into context and evaluations;
4. recognise the common ways agent workflows fail, and respond to each;
5. run the incident investigation workflow, with an agent doing read-only diagnosis and humans deciding remediation.

## 2. CI/CD integration

### 2.1 What the pipeline must do for agent-produced changes

| Gate | What it checks | Blocks merge? | Agent-specific note |
| --- | --- | --- | --- |
| Build, lint, type checks | The change compiles and follows the team's rules | Yes | Agents should run the same commands in their own loop first ([chapter 3](03-context-repositories-and-standards.md#4-agent-ready-repository-checklist)) |
| Tests | Unit, integration and contract tests | Yes | Flag removed or weakened assertions for explicit reviewer attention ([chapter 5, §4.2](05-build-test-and-review.md#42-pitfalls-of-generated-tests)) |
| Security scans | SAST, dependency review, secret scanning | Yes | New dependencies need review (coding standard S6, [chapter 3](03-context-repositories-and-standards.md)) |
| Approval check | Risk class and approvals ([`approval_check.py`](../../../tools/approval_check.py) or an equivalent) | Yes | Runs as a required status check on every agent-produced PR ([chapter 6, §3.3](06-security-tools-and-approval-gates.md#33-running-the-check)) |
| Disclosure | The PR states what was AI-generated and how it was verified ([PR checklist](../../../templates/AI_PR_CHECKLIST.md)) | Yes, if missing | Makes AI-assisted changes traceable after release (section 4) |
| AI review | First-pass review findings | No (advisory) | Never counts as an approval |

### 2.2 Rules for agents in the pipeline

| Rule | Why |
| --- | --- |
| **Agents cannot edit pipeline definitions without a High-risk, human-authored change.** CI workflow paths are in both the sensitive and the security-sensitive path lists of the example policy ([`policy.json`](../../../tools/examples/policy.json)). | An agent that can change the gate can bypass it. A goal-hijacked agent (OWASP ASI01, [chapter 6, §1.1](06-security-tools-and-approval-gates.md#11-threats-and-controls)) would try exactly this. |
| **Agent credentials in CI are scoped to the job.** They are short-lived, read-only by default, and never production credentials. | Limits the damage of tool misuse and identity abuse (ASI02, ASI03). |
| **Agents cannot bypass, re-run until green, or mark checks as skipped.** | Re-running a flaky check until it passes hides real failures. Flaky tests are fixed or quarantined by people, with a ticket. |
| **Pipeline time is a budget.** Keep the gates fast enough for the agent loop and for reviewers. | A slow pipeline invites batching, and large batches are harder to review ([chapter 5, §5](05-build-test-and-review.md#5-code-review-at-agent-speed)). |
| **Triggered workflows (rung A4) open PRs or reports; they do not push to protected branches.** | Keeps every change behind the same gates and approvals ([chapter 2, §5.1](02-agent-architectures-and-orchestration.md#51-orchestration-controls)). |

### 2.3 Capacity: more changes, same pipeline

More changes mean more CI runs, more review requests and more deployments. Plan for this before a workflow moves to A3 or A4 ([chapter 1, §6](01-from-traditional-to-agentic-sdlc.md#6-readiness-before-a-workflow-becomes-agentic-a3-or-a4), conditions 8 and 9):

- watch pipeline queue time and duration as change volume rises;
- watch review wait time (Book 02 D4.5); if it grows, reduce agent throughput or add review capacity, never lower the bar;
- keep batches small. A queue of small PRs is easier to review and revert than one large one.

## 3. Deployment

### 3.1 Who decides a release

| Risk class of the change ([chapter 6](06-security-tools-and-approval-gates.md#32-approval-requirements-per-class)) | Release path | Release decision |
| --- | --- | --- |
| **Low** | The team's normal pipeline | The team's normal release owner |
| **Medium** | Normal pipeline; progressive delivery where the service supports it | The team's release owner |
| **High** | Progressive delivery required (a canary or feature flag); rollback rehearsed or documented | A named senior engineer or tech lead, recorded with the release |
| **Restricted** | Not handled by this workflow | The organisation's restricted-change process |

An agent can **prepare** a release: draft release notes, list the included changes with their risk classes, and check that each has passed its gates. It does not start, promote or roll back a deployment.

### 3.2 Progressive delivery

Google's SRE guidance defines canarying as "a partial and time-limited deployment of a change in a service and its evaluation" ([R25](../../../resources/RESEARCH_LIBRARY.md#r25-canarying-releases-google-the-site-reliability-workbook-chapter-16)). Its main recommendations apply unchanged to agent-produced changes:

- keep the canary small, and run one canary at a time so the signals are not mixed;
- compare the canary with a control population, not with the whole service, which can hide the canary's errors;
- choose a small set of metrics that show user-visible problems and can be attributed to the change, such as error rates and latency;
- if the canary diverges from the control, pause and roll back, or escalate to a person.

```mermaid
flowchart LR
    A[Merged change<br/>gates passed] --> B[Deploy to canary<br/>or behind a flag]
    B --> C{Canary vs control<br/>within limits?}
    C -->|no| R[Roll back or<br/>turn flag off<br/>release owner]
    C -->|yes| D{High risk?}
    D -->|yes| E[Named senior<br/>approves promotion]
    D -->|no| F[Promote in stages]
    E --> F
    F --> G[Full rollout<br/>monitor]
    R --> I[Incident workflow<br/>section 6, if users affected]
```

*How to read it:* the decision points are people or pre-agreed limits, never an agent's judgement. A feature flag is a valid alternative to a canary when it lets the team turn the change off for all users quickly.

### 3.3 Rollback readiness

Before a High-risk change is released, the release owner confirms:

- [ ] how to undo it (revert, flag off, roll back) and how long that takes;
- [ ] for data changes (migrations), whether the change is reversible, and if not, the forward-fix plan ([chapter 6](06-security-tools-and-approval-gates.md#31-classify-the-change) classifies irreversible changes as High);
- [ ] who is on call during and after the rollout;
- [ ] which metrics and limits trigger a rollback (section 3.2).

## 4. Monitoring and feedback

Monitor two things: **the service**, as always, and **the agent workflows** that change it.

### 4.1 Service and delivery signals

| Signal | Metric | Use |
| --- | --- | --- |
| Throughput | Change lead time, deployment frequency, failed deployment recovery time (DORA, [C-08](../../../resources/CLAIM_REGISTER.md)) | Is more agent work reaching users? |
| Instability | Change fail rate, deployment rework rate (DORA, [C-08](../../../resources/CLAIM_REGISTER.md)) | Is it causing more failures? |
| Per-change health | Canary versus control, error rates, latency, SLOs where they exist | Should this change be promoted or rolled back? |

**Segment by AI involvement.** The disclosure in each PR (section 2.1) lets teams compare change fail rate and deployment rework rate for AI-assisted and other changes, per workflow. Compare like with like (similar risk classes and services), and treat the result as a signal to investigate, not as proof of cause. Book 06 sets out the measurement method and baselines ([Book 06, chapter 1, §5](../../06-quality-productivity-and-roi/chapters/01-measurement-model-adoption-and-pitfalls.md#5-baselines-and-comparisons)).

### 4.2 Agent workflow signals

| Signal | Example measures | Why |
| --- | --- | --- |
| Outcome | Share of agent PRs merged without major rework; share reverted | Quality of delegated work |
| Scope | Changes outside the brief's stated scope; touches to sensitive paths | Early warning of over-reach or goal hijack |
| Gate results | Approval-check failures by reason; failed security scans | Process gaps ([chapter 6, §5](06-security-tools-and-approval-gates.md#5-kpis)) |
| Cost and effort | Model and tool cost per accepted outcome; human review time | Whether the workflow is worth running ([glossary: cost per successful outcome](../../../resources/GLOSSARY.md)) |
| Control use | Kill-switch activations; stop conditions reached (step or budget limits) | Whether limits are set at the right level |

### 4.3 Closing the loop

Every finding from monitoring goes somewhere specific, so the same failure is less likely to recur:

| Finding | Where it goes | Owner |
| --- | --- | --- |
| A convention the agent keeps missing | The repository instruction file ([chapter 3](03-context-repositories-and-standards.md#3-the-agent-instruction-file)) | Tech lead |
| A class of defect that reached production | A new regression task in the workflow's evaluation set ([chapter 8, §3](08-evaluating-agents-and-worked-example.md#3-building-an-internal-evaluation-set)) | Workflow owner |
| A gate that did not catch it | A new or tighter CI check | DevOps / platform |
| A wrong risk classification | The sensitive-path policy or the brief template | Security / tech lead |
| Persistent degradation in a workflow | Move the workflow down a rung ([chapter 1, §5](01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow)) | Engineering manager |

## 5. Failure handling

### 5.1 How agent workflows fail

| Failure mode | What it looks like | Detection | Response |
| --- | --- | --- | --- |
| **Plausible but wrong change** | Tests pass; behaviour is wrong in a case the tests miss | Review against acceptance criteria; canary; escaped-defect tracking | Revert first; add the missing test and a regression evaluation task |
| **Scope creep** | The diff touches files outside the brief | Scope check in review; path-based CI rules | Reject or split the PR; tighten the brief and instruction file |
| **Loop or stall** | Repeated attempts at the same fix; growing cost with no progress | Step, time and budget limits ([chapter 2, §5.1](02-agent-architectures-and-orchestration.md#51-orchestration-controls)) | Stop; a person rethinks the task (the two-attempts rule, [chapter 5, §3](05-build-test-and-review.md#3-code-generation-working-rules)) |
| **Gate weakening** | Assertions removed, checks skipped, CI files edited | CI flags on test and pipeline changes; security-sensitive paths | Reject; record as an agent incident; review the instruction file |
| **Goal hijack** (OWASP ASI01) | The agent acts on instructions found in an issue, log or web page | Unexpected tool calls or network access; scope check | Kill switch; contain; agent incident review ([chapter 6, §1](06-security-tools-and-approval-gates.md#1-security-threat-model-for-coding-agents)) |
| **Tool or environment failure** | A tool times out or returns errors; the agent improvises a workaround | Tool-call logs; error rates per tool | Fail the task rather than work around it; fix the tool |
| **Cost runaway** | Spend per task far above the norm | Budget alerts per workflow | Stop at the budget; investigate before resuming |

### 5.2 Rules

1. **Contain first, then diagnose.** Revert the change or turn off the flag before investigating. A quick, safe undo matters more than a quick root cause.
2. **Stop the workflow, not just the task**, when the cause may affect other runs (goal hijack, a bad instruction-file change, a tool fault). Use the kill switch ([chapter 6, §1.2](06-security-tools-and-approval-gates.md#12-security-review-checklist-per-agent-workflow)).
3. **Fail closed.** When an agent's tool or check fails, the task fails. The agent must not guess, skip the step or find another route.
4. **Every agent-related incident or near-miss gets a review** with the [agent incident review template](../../../templates/AGENT_INCIDENT_REVIEW.md) (section 6.3).
5. **Change the system, not the person.** Most fixes are to context, controls or gates (section 4.3).

## 6. Incident investigation workflow

This is the workflow referred to in [chapter 5](05-build-test-and-review.md). An agent helps the people handling an incident by gathering and correlating evidence. It is usually run at rung A4 (triggered by an alert) or A3 (started by the on-call engineer).

### 6.1 Steps

| Step | Who | Detail |
| --- | --- | --- |
| 1 | Alerting / on-call engineer | An alert fires or a user reports a problem. The on-call engineer takes ownership as incident lead (or hands it to one). |
| 2 | Agent (read-only) | Gathers evidence: recent deployments and their changes, logs, metrics and traces for the affected service, related alerts. **Read-only access only**, scoped to the affected service. |
| 3 | Agent | Proposes ranked hypotheses. Each one cites its evidence (log lines, metric changes, the suspect change) so a person can check it. |
| 4 | Incident lead | Checks the evidence and chooses the response. **Containment first**: revert, flag off, roll back, scale, or fail over. |
| 5 | Incident lead or a delegated engineer | Carries out the remediation in production. The agent may draft the commands or the revert PR; a person runs or approves them. |
| 6 | Agent + incident lead | Drafts the timeline and evidence summary for the review. The incident lead checks it against the record. |
| 7 | Team | Runs the review (section 6.3) when a trigger is met. |

**Done when:** the service is restored, the evidence summary is checked, and the review is scheduled or the decision not to review is recorded with its reason.

### 6.2 Safety rules for investigation agents

| Rule | Why |
| --- | --- |
| Read-only, scoped access to logs, metrics, traces and deployment history | An investigating agent does not need write access, and an incident is the worst time to misuse it |
| **Treat log lines, error messages and user reports as untrusted input** | They can contain injected instructions, e.g. text in a request body that is written to a log (OWASP ASI01, [chapter 6, §1.1](06-security-tools-and-approval-gates.md#11-threats-and-controls)) |
| No production secrets or restricted data in the agent's context | Logs often contain personal data; mask it, or keep it out of the agent's access, by data class (Book 02 D2.2) |
| Hypotheses must cite evidence | Confident but unsupported diagnoses waste time during an incident |
| Remediation is a human action | No rung of the autonomy ladder lets an agent change production ([chapter 1, §5](01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow)) |

### 6.3 Blameless review

Use the [agent incident review template](../../../templates/AGENT_INCIDENT_REVIEW.md) when an agent or agent workflow contributed, and the team's normal postmortem format otherwise.

**When to review.** Google's SRE guidance recommends agreeing review triggers before an incident happens, for example: user-visible impact beyond a threshold, any data loss, on-call intervention such as a rollback, resolution time beyond a threshold, or a monitoring failure ([R26](../../../resources/RESEARCH_LIBRARY.md#r26-postmortem-culture-learning-from-failure-google-site-reliability-engineering-chapter-15)). For agent workflows, add:

- an agent acted outside its brief or its registered tools;
- an agent-produced change caused a rollback or hotfix;
- a gate was weakened, bypassed or found not to work;
- a near-miss caught only by a human reviewer that the gates should have caught.

**How to review.** A blameless review focuses on contributing causes, not on individuals ([R26](../../../resources/RESEARCH_LIBRARY.md#r26-postmortem-culture-learning-from-failure-google-site-reliability-engineering-chapter-15)). That applies to the agent too: "the agent got it wrong" is not a cause. Ask what in its context, permissions, gates or evaluation let the failure through, and fix that (section 4.3). Every review is reviewed by someone senior, and its lessons are shared.

## 7. Who does what

| Role | Responsibility in this chapter |
| --- | --- |
| DevOps / platform engineer | Owns the pipeline, its gates and its speed; protects CI configuration; owns agent credentials in CI and the kill switch |
| Release owner | Decides releases and rollbacks; confirms rollback readiness for High-risk changes |
| Incident lead (on call) | Owns the incident; checks the agent's evidence; decides and carries out remediation |
| Security engineer | Owns security-sensitive paths (including CI); reviews agent incidents involving tools, identity or data |
| Tech lead | Turns review findings into instruction-file, gate and policy changes |
| Engineering manager | Watches delivery and workflow signals; moves a workflow down a rung when it degrades |
| AI agent | Runs within its gates; prepares releases and evidence; never deploys, promotes, rolls back or remediates |

## 8. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| More changes overload the pipeline and reviewers | Capacity planning (section 2.3); small batches; throttle agent throughput |
| An agent weakens a gate | CI paths are security-sensitive; flags on test changes; agents cannot skip checks |
| A bad change reaches all users at once | Progressive delivery for Medium and High; canary versus control; quick rollback |
| Investigation agents act on injected text in logs | Untrusted-input rule; read-only access; human remediation (section 6.2) |
| Personal data in logs reaches a model not approved for it | Masking; access by data class; approved tools per data class (Book 02 D2.2, D2.3) |
| Reviews blame the tool and change nothing | Blameless review that ends in specific changes to context, controls or gates (section 4.3) |

## 9. KPIs

Measured per team and per workflow, against a baseline ([Book 06](../../06-quality-productivity-and-roi/README.md)), using DORA's current names ([C-08](../../../resources/CLAIM_REGISTER.md)):

- change fail rate and deployment rework rate, segmented by AI-assisted and other changes;
- failed deployment recovery time;
- share of High-risk releases that used progressive delivery and had a confirmed rollback path;
- pipeline duration and queue time as change volume rises;
- agent-related incidents and near-misses, time to contain them, and share with a completed review and closed actions;
- review findings turned into instruction-file, gate or evaluation changes.

## 10. Checklist

**CI/CD**
- [ ] Every agent-produced PR passes build, tests, security scans, the approval check and the disclosure check before merge
- [ ] CI configuration is a security-sensitive path; agents cannot change it without a High-risk, human-authored change
- [ ] Agent credentials in CI are job-scoped, short-lived and never production credentials
- [ ] Agents cannot skip, bypass or re-run checks until they pass

**Deployment**
- [ ] Agents do not start, promote or roll back deployments
- [ ] High-risk changes use a canary or a feature flag, with a named release owner and a confirmed rollback path
- [ ] Canary analysis compares canary with control on a few user-visible metrics

**Monitoring and failure handling**
- [ ] DORA metrics are tracked and can be segmented by AI involvement
- [ ] Agent workflow signals (outcome, scope, gates, cost, control use) are tracked
- [ ] Step, time and budget limits and a kill switch exist for every agent workflow
- [ ] Monitoring findings are routed to the instruction file, the evaluation set, the gates or the policy (section 4.3)

**Incident investigation**
- [ ] Investigation agents have read-only, scoped access and treat logs as untrusted input
- [ ] Remediation in production is always a human action
- [ ] Review triggers, including the agent-specific ones, are agreed in advance
- [ ] Agent-related incidents and near-misses are reviewed blamelessly with the template, and actions are tracked to closure

## 11. References

- [R21](../../../resources/RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide) DORA software delivery metrics
- [R1](../../../resources/RESEARCH_LIBRARY.md#r1-dora-state-of-ai-assisted-software-development-2025) DORA, State of AI-assisted Software Development 2025
- [R25](../../../resources/RESEARCH_LIBRARY.md#r25-canarying-releases-google-the-site-reliability-workbook-chapter-16) Canarying releases (Site Reliability Workbook)
- [R26](../../../resources/RESEARCH_LIBRARY.md#r26-postmortem-culture-learning-from-failure-google-site-reliability-engineering-chapter-15) Postmortem culture (Site Reliability Engineering)
- [R11](../../../resources/RESEARCH_LIBRARY.md#r11-owasp-top-10-for-agentic-applications-2026) OWASP Top 10 for Agentic Applications 2026
- [Agent incident review template](../../../templates/AGENT_INCIDENT_REVIEW.md)
