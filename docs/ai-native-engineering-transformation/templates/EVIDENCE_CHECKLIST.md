# Evidence Collection Checklist

Use this list to gather objective evidence for the assessment. Each item is tagged with the sub-capabilities it supports. Record every piece of evidence as a row in the [evidence log](evidence-log.csv), with its source type (**A** artefact review, **T** telemetry, **I** interview, **S** survey, **SA** self-assessment) and its **origin**: the system, document or group of people it comes from. The scoring workbook cites these ids. Confidence depends on how many *independent origins* support a score ([how to fill both files](SCORING_WORKBOOK.md)).

> **Access and confidentiality:** request only what is needed. Do not copy client code or confidential data out of the organisation's systems. Record *what you observed* (for example "branch protection requires 1 reviewer on 9 of 12 repos"), not the contents. Where telemetry is client-owned and unavailable, mark data quality "None". Missing access is not a low score.

## 1. Documents and policies (A)

| ✓ | Item | Supports | What to look for |
| --- | --- | --- | --- |
| ☐ | AI strategy or stance statement; leadership communications | D1.1, D8.3 | Written, dated, communicated to all engineers; honest about effects on roles |
| ☐ | AI opportunity backlog or portfolio | D1.2 | Prioritised by value and feasibility; owner; review date |
| ☐ | Budget or investment records for AI engineering | D1.3 | Named sponsor, budget line, stage (licences vs pilots vs programme) |
| ☐ | Product roadmap and AI feature evaluation reports | D1.4 | AI features evaluated against user outcomes |
| ☐ | AI acceptable-use policy | D2.1 | Version, date, owner; covers engineering; disclosure rules |
| ☐ | Approved AI tool catalogue and request process | D2.1 | Up to date; request turnaround |
| ☐ | Data classification policy and AI data rules | D2.2 | States which data may go to which tools |
| ☐ | Vendor agreements / DPAs for AI tools | D2.2 | Retention, training-use, data residency terms |
| ☐ | Client AI constraints register; sample of client contracts | D2.3, D9.3 | Allowed tools, confidentiality, approval requirements per client |
| ☐ | Records of client approval before agent access | D2.3 | Dated approvals |
| ☐ | Accountability and review rules (PR templates, CODEOWNERS policy) | D2.4 | Named human owner; risk-based review |
| ☐ | Gap assessment or certificates (ISO/IEC 42001, NIST AI RMF, EU AI Act readiness) | D2.5 | Scope and date |
| ☐ | Training records (LMS) | D3.1 | Completion by role |
| ☐ | Learning paths, mentoring or academy material | D3.2, D3.4 | Agentic skills; junior development plan |
| ☐ | Career framework or role descriptions | D3.5 | Updated for AI-enabled work |
| ☐ | Agent threat model; security standards | D6.3 | Prompt injection, excessive permissions, secrets; reference to OWASP guidance |
| ☐ | Post-incident reviews (last 6 months) | D6.4 | Blameless; change-related causes tracked |
| ☐ | Pilot reports or evaluations | D7.4 | Baseline/comparison; failures reported |
| ☐ | Champions roster; community-of-practice charter | D8.2 | Named per unit; activity |
| ☐ | Team standards and working agreements per unit (compared side by side) | D8.4 | Shared standards applied across locations, or local variants |
| ☐ | Leaders' own AI use and coaching evidence (e.g. retro or 1:1 notes, demos, internal posts) | D3.3 | Managers and tech leads model and coach AI-enabled work |
| ☐ | Offer documents, proposals and RFP responses | D9.2, D9.3 | AI-enabled offerings; AI use described |
| ☐ | Commercial analysis of AI impact (pricing, staffing, IP) | D9.4 | Exists; date; owner |

## 2. Repository and engineering-system review (A)

Sample repositories: all repositories of the units assessed if there are fewer than 15, otherwise the 10–15 most active plus 3 legacy ones.

| ✓ | Item | Supports | What to look for |
| --- | --- | --- | --- |
| ☐ | Agent instruction files (e.g. AGENTS.md or tool-specific equivalents) | D4.2 | Present; current; contain build, test, conventions and do-not-touch areas |
| ☐ | README build and test commands | D4.2, D5.1 | Can a newcomer or an agent run the tests headlessly? |
| ☐ | Specifications and tickets (sample of 10 recent) | D4.2 | Clear acceptance criteria; verifiable |
| ☐ | Agent workflow definitions (CI jobs, bots, scripts) | D4.3 | Which workflows; where humans approve |
| ☐ | Version control coverage | D4.4 | Code, configuration, infrastructure-as-code, prompts and agent instructions under version control |
| ☐ | Branch protection, required reviewers, CODEOWNERS | D2.4, D6.1 | Enforced on main branches; stricter for sensitive paths |
| ☐ | CI pipeline configuration | D6.1, D6.3 | Tests, linters, SAST, dependency and secret scanning; merge blocked on failure |
| ☐ | AI review bot configuration | D6.2 | Runs on every PR? Advisory or gating? |
| ☐ | Architecture overview and test structure | D5.6 | Module boundaries; isolated test runs |
| ☐ | Internal platform documentation | D5.1 | Self-service paths; owner |
| ☐ | Tool integration register (e.g. MCP servers) and permissions | D5.3 | Reviewed; least privilege; owners |
| ☐ | AI tool admin console / SSO configuration | D5.2 | Company identity; central logs |
| ☐ | Internal knowledge access for AI (docs, tickets, code search) | D5.5 | Governed access; scope |
| ☐ | Data catalogue or documentation hub | D5.4 | Findable, owned, current |

## 3. Telemetry (T)

Use 3–6 months where available. Record the data source and coverage for each item.

| ✓ | Item | Supports | Notes |
| --- | --- | --- | --- |
| ☐ | PR size, time to first review, time to merge | D4.4, D4.5 | From the Git platform API or analytics tools |
| ☐ | CI feedback time and failure rates | D6.1 | |
| ☐ | DORA delivery metrics: change lead time, deployment frequency, failed deployment recovery time, change fail rate, deployment rework rate | D7.1 | Note which are measured and how |
| ☐ | Escaped defects and rework | D7.2, D6.4 | Definition used |
| ☐ | AI tool usage by team (active users, workflows) | D8.1, D7.3 | **Adoption indicator only**, never productivity |
| ☐ | AI tool cost by team or workflow | D7.3 | Licences plus usage-based spend |
| ☐ | Security findings on recent changes | D6.3 | Trend; any AI-attributable patterns |

## 4. Interviews (I)

Use the [interview guide](INTERVIEW_GUIDE.md). Minimum coverage per assessment:

| ✓ | Group | Number (typical) | Supports |
| --- | --- | --- | --- |
| ☐ | Executives / sponsor | 2–3 | D1, D2, D7.4, D8.3, D9 |
| ☐ | Engineering leaders (heads, managers, tech leads) | 1–2 per unit | D3, D4, D6, D7, D8 |
| ☐ | Engineers (individual or small groups) | 4–6 per unit | D3.2, D3.4, D4, D5, D6.2, D8 |
| ☐ | Security / legal / compliance | 1–2 | D2, D5.2, D5.3, D6.3 |
| ☐ | Product or delivery leads | 1–2 | D1.4, D4.2 |
| ☐ | Platform / DevOps | 1–2 | D5, D6.1, D7.1, D7.3 |
| ☐ | Commercial / sales (if D9 applies) | 1–2 | D9.1–D9.4 |

## 5. Survey (S)

| ✓ | Item | Supports |
| --- | --- | --- |
| ☐ | Anonymous engineer survey ([Part B of the questionnaire](AI_MATURITY_ASSESSMENT.md#part-b-anonymous-engineer-survey)) | Items map to D1.1, D2.1, D2.2, D3.1–D3.4, D4.1, D4.2, D4.5, D5.1, D5.4, D6.1, D6.2, D7.2, D8.1–D8.3 |
| ☐ | Response rate per unit recorded (report only units with 5 or more responses) | All of the above |
