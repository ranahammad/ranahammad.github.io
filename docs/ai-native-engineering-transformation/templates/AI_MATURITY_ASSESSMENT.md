# AI-Native Engineering Maturity Assessment: Questionnaire

> **Generated file. Do not edit by hand.** Edit `tools/assessment_model.py` and run `python3 tools/build_assessment.py`.
>
> **Evidence class: E5, author-proposed instrument.** It is not a validated psychometric survey. The engineer survey adapts themes from the DORA AI Capabilities Model survey (<https://dora.dev/ai/capabilities-model/questions/>) but does not reproduce it.

How to use it is explained in [Book 02, chapter 3: assessment method](../books/02-ai-maturity-assessment/chapters/03-assessment-method.md). Answers are **inputs** to scoring; they are not scores. A "Yes" without evidence counts as self-assessment only.

## Response types

| Code | Meaning |
| --- | --- |
| YPN | Yes / Partly / No / Don't know, plus evidence reference |
| L5 | Five-point scale, anchors given in the question |
| MC | Multiple choice (options given) |
| NUM | Number or range (state the unit) |
| TXT | Short free text |

## Respondents

| Code | Role |
| --- | --- |
| EX | Executive |
| EL | Engineering leader |
| SEC | Security / legal / compliance |
| PM | Product or delivery lead |
| PLT | Platform / DevOps lead |
| COM | Commercial / sales lead |

## Part A: Organisation and leadership questionnaire

Completed in a facilitated session or as a pre-read, then validated in interviews. Record an evidence reference for every Yes/Partly answer.

### D1 Strategy and value alignment

| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q1.1a | D1.1 | EX | L5 | How clearly has leadership stated what the organisation wants from AI in engineering? (1 = not stated, 3 = stated but not widely known, 5 = stated, communicated and reinforced) | Strategy doc, all-hands slides, intranet page |  |  |
| Q1.1b | D1.1 | EL | YPN | Do engineers know what AI use is expected, allowed and encouraged? | Policy page, onboarding material, survey result for E-S01 |  |  |
| Q1.2a | D1.2 | EX | YPN | Is there a documented list of AI opportunities prioritised by expected value and feasibility? | Opportunity backlog or portfolio |  |  |
| Q1.2b | D1.2 | EX | TXT | Which two or three AI outcomes matter most to the business in the next 12 months? | Interview notes |  |  |
| Q1.3a | D1.3 | EX | YPN | Is there a named executive sponsor with budget for AI engineering transformation? | Org chart, budget line |  |  |
| Q1.3b | D1.3 | EX | MC | Current AI engineering investment stage: none / ad hoc licences / funded pilots / funded programme / multi-year programme | Budget records |  |  |
| Q1.4a | D1.4 | PM | MC | Do the products or services you build include AI features? none / exploring / in development / in production / core to offering | Product roadmap, release notes |  |  |
| Q1.4b | D1.4 | PM | YPN | Are AI product features evaluated against user outcomes (not only technical metrics)? | Evaluation reports, product analytics |  |  |

### D2 Governance, risk, privacy and client constraints

| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q2.1a | D2.1 | SEC | YPN | Is there a published AI acceptable-use policy covering engineering? | Policy document with version and date |  |  |
| Q2.1b | D2.1 | SEC | YPN | Is there an approved list of AI tools, with a process to request new ones? | Tool catalogue, request form |  |  |
| Q2.2a | D2.2 | SEC | YPN | Do data classification rules state which data may be sent to which AI tools? | Classification policy, DLP configuration |  |  |
| Q2.2b | D2.2 | SEC | YPN | Are enterprise agreements in place for AI tools that state data retention and training-use terms? | Vendor contracts / DPAs |  |  |
| Q2.3a | D2.3 | SEC | YPN | Is there a register of client or contractual constraints on AI use (allowed tools, code confidentiality, data residency)? | Constraints register; sample of contracts reviewed |  |  |
| Q2.3b | D2.3 | EL | YPN | Before an agent is connected to client code, data or environments, is explicit approval required and recorded? | Approval records |  |  |
| Q2.4a | D2.4 | EL | YPN | Is there a rule that every AI-produced change has a named accountable human? | Policy, PR templates |  |  |
| Q2.4b | D2.4 | EL | YPN | Are agent permissions and required human review defined by change risk (e.g. auth, payments, migrations, infrastructure)? | Branch protection, CODEOWNERS, review rules |  |  |
| Q2.5a | D2.5 | SEC | MC | Alignment with external frameworks: none / aware / gap assessment done / aligned / certified (name which: EU AI Act, ISO/IEC 42001, NIST AI RMF, other) | Gap assessment, certificates |  |  |

### D3 People, skills and leadership

| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q3.1a | D3.1 | EL | NUM | What share of staff completed AI literacy training in the last 12 months? (%) | LMS records |  |  |
| Q3.2a | D3.2 | EL | L5 | How capable are engineers at delegating multi-step work to agents and verifying the result? (1 = few have tried, 3 = common for simple tasks, 5 = routine with good verification habits) | Work samples, survey E-S05 |  |  |
| Q3.3a | D3.3 | EL | YPN | Do engineering managers and tech leads use AI tools in their own work and coach their teams on them? | Interviews, 1:1 or retro notes |  |  |
| Q3.4a | D3.4 | EL | YPN | Is there a deliberate plan for how junior engineers build fundamentals when agents handle routine tasks? | Learning paths, mentoring programme |  |  |
| Q3.5a | D3.5 | EX | YPN | Have role descriptions, career ladders or performance expectations been updated for AI-enabled work? | Career framework version history |  |  |

### D4 Engineering workflow and agentic SDLC

| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q4.1a | D4.1 | EL | MC | In which SDLC stages is AI routinely used? (tick all: planning, requirements, design, coding, testing, review, documentation, deployment, incident response) | Workflow docs, survey E-S03 |  |  |
| Q4.2a | D4.2 | EL | NUM | What share of active repositories have agent instruction files (e.g. AGENTS.md) and documented build and test commands? (%) | Repository scan |  |  |
| Q4.2b | D4.2 | PM | YPN | Are specifications or acceptance criteria written clearly enough for an agent to implement and a reviewer to verify? | Sample of tickets and specs |  |  |
| Q4.3a | D4.3 | EL | MC | Most advanced agent workflow in regular use: none / in-editor assistance / agent drafts PRs / agent runs defined workflows with approval gates / multiple coordinated agent workflows | Workflow definitions, PR history |  |  |
| Q4.4a | D4.4 | PLT | YPN | Are code, configuration, infrastructure definitions and AI prompts or agent instructions kept in version control? | Repository review |  |  |
| Q4.4b | D4.4 | PLT | NUM | Median pull request size and median time from first commit to merge (state units) | Git/PR analytics |  |  |
| Q4.5a | D4.5 | EL | NUM | Median time a pull request waits for first review (hours) | PR analytics |  |  |

### D5 Platform, data and architecture

| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q5.1a | D5.1 | PLT | L5 | How well does the internal platform let teams build, test and deploy without tickets or hand-offs? (1 = mostly manual, 3 = partly self-service, 5 = fully self-service and well documented) | Platform docs, survey E-S10 |  |  |
| Q5.2a | D5.2 | PLT | YPN | Is access to AI models and tools tied to company identity (SSO), with usage logged centrally? | Admin console, gateway logs |  |  |
| Q5.3a | D5.3 | SEC | YPN | Is there a process to review and approve tool integrations for agents (e.g. MCP servers) and limit their permissions? | Integration register, review records |  |  |
| Q5.4a | D5.4 | PLT | L5 | How easy is it to find and use reliable internal data and documentation? (1 = siloed and unreliable, 5 = unified, high quality, easy to access) | Survey E-S11, data catalogue |  |  |
| Q5.5a | D5.5 | PLT | YPN | Can approved AI tools access relevant internal knowledge (docs, tickets, code search) under access controls? | Integration configuration |  |  |
| Q5.6a | D5.6 | EL | L5 | How modular and testable is the main codebase? (1 = tightly coupled, hard to test in isolation, 5 = clear boundaries, fast isolated tests) | Architecture review, test run times |  |  |

### D6 Quality, security and reliability

| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q6.1a | D6.1 | PLT | YPN | Do all main repositories run automated tests and quality checks on every pull request, and block merging on failure? | CI configuration, branch protection |  |  |
| Q6.1b | D6.1 | PLT | NUM | Typical CI feedback time for a pull request (minutes) | CI analytics |  |  |
| Q6.2a | D6.2 | EL | MC | Code review approach: human only / AI review optional / AI review on every PR plus human review / risk-based human review with AI review on every PR | PR history, review bot configuration |  |  |
| Q6.3a | D6.3 | SEC | YPN | Is there a threat model for AI agents (e.g. prompt injection, excessive permissions, secret exposure), referencing OWASP agentic or LLM guidance? | Threat model document |  |  |
| Q6.3b | D6.3 | SEC | YPN | Are security scans (SAST, dependency, secret scanning) applied to all changes including AI-generated ones? | CI configuration, scan reports |  |  |
| Q6.4a | D6.4 | PLT | YPN | Are incidents reviewed blamelessly, with change-related causes tracked? | Post-incident reviews |  |  |

### D7 Measurement and value realisation

| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q7.1a | D7.1 | EL | MC | Which DORA delivery metrics are measured today? (tick: change lead time, deployment frequency, failed deployment recovery time, change fail rate, deployment rework rate) | Dashboard, data source |  |  |
| Q7.2a | D7.2 | EL | YPN | Are escaped defects, rework and developer experience measured regularly? | Defect data, DevEx survey results |  |  |
| Q7.3a | D7.3 | PLT | YPN | Can you see AI tool usage and cost by team or workflow? | Usage dashboard, invoices |  |  |
| Q7.4a | D7.4 | EX | YPN | Has any AI initiative been evaluated against a baseline or comparison group, with results documented? | Pilot reports |  |  |

### D8 Adoption and change management

| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q8.1a | D8.1 | EL | NUM | Share of engineers actively using sanctioned AI tools weekly (%), and share of teams that have changed a workflow because of AI (%) | Usage data, team interviews |  |  |
| Q8.2a | D8.2 | EL | YPN | Are there named AI champions and an active community of practice? | Roster, channel activity |  |  |
| Q8.3a | D8.3 | EX | YPN | Has leadership communicated honestly how AI affects roles and jobs? | Communications, survey E-S14 |  |  |
| Q8.4a | D8.4 | EL | L5 | How consistent is AI practice across locations and teams? (1 = very uneven, 5 = shared standards applied everywhere) | Per-unit heatmap |  |  |

### D9 Commercial and customer readiness

*Applicability: Where the organisation sells engineering services or AI-enabled offerings; otherwise N/A with reason.*

| ID | Sub-capability | Respondent | Type | Question | Evidence to request | Answer | Evidence ref |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q9.1a | D9.1 | COM | TXT | What are clients asking about AI in sales, renewals and RFPs? | RFP extracts, CRM notes |  |  |
| Q9.2a | D9.2 | COM | MC | AI-enabled offerings: none / ideas / defined / piloted with clients / sold | Offer documents |  |  |
| Q9.3a | D9.3 | COM | YPN | Do client contracts and proposals describe how AI is used in delivery? | Contract templates, proposals |  |  |
| Q9.4a | D9.4 | COM | YPN | Has the effect of AI on pricing, staffing models and IP ownership been analysed? | Commercial analysis |  |  |

## Part B: Anonymous engineer survey

Scale: 1 = strongly disagree … 5 = strongly agree, plus "don't know / not applicable". Run anonymously, report only aggregates for groups of at least 5 respondents, and add one optional free-text box: *"What one change would most improve how you use AI at work?"*

| ID | Sub-capability | Statement |
| --- | --- | --- |
| E-S01 | D1.1 | I know how I am and am not allowed to use AI at work. |
| E-S02 | D2.1 | I know which AI tools I am allowed to use. |
| E-S03 | D4.1 | I use AI for more than writing code (e.g. planning, testing, review, documentation). |
| E-S04 | D3.1 | I have had enough training to use AI tools well. |
| E-S05 | D3.2 | I can hand a multi-step task to an AI agent and reliably check the result. |
| E-S06 | D6.2 | I trust AI-generated code only after I have verified it. |
| E-S07 | D4.5 | Code review is a bottleneck in my team. |
| E-S08 | D4.2 | Our repositories and tickets give AI tools enough context to do good work. |
| E-S09 | D6.1 | Our automated tests catch most problems before code is merged. |
| E-S10 | D5.1 | I can build, test and deploy without waiting for other teams. |
| E-S11 | D5.4 | I can find reliable internal documentation and data when I need it. |
| E-S12 | D3.3 | My manager or tech lead helps me use AI effectively. |
| E-S13 | D8.2 | I know who to ask for help with AI tools and practices. |
| E-S14 | D8.3 | I feel safe raising concerns about AI quality or risk. |
| E-S15 | D3.4 | Junior engineers in my team are still building strong fundamentals. |
| E-S16 | D7.2 | AI tools have improved my day-to-day experience of work. (agreement; also ask 'why' in free text) |
| E-S17 | D2.2 | I know what data I must never paste into an AI tool. |
| E-S18 | D8.1 | AI has changed how my team works, not just how fast I type. |

E-S07 is reverse-scored: agreement indicates a problem.

## Coverage

| Dimension | Sub-capabilities | Questionnaire items | Survey items |
| --- | --- | --- | --- |
| D1 Strategy and value alignment | 4 | 8 | 1 |
| D2 Governance, risk, privacy and client constraints | 5 | 9 | 2 |
| D3 People, skills and leadership | 5 | 5 | 4 |
| D4 Engineering workflow and agentic SDLC | 5 | 7 | 3 |
| D5 Platform, data and architecture | 6 | 6 | 2 |
| D6 Quality, security and reliability | 4 | 6 | 2 |
| D7 Measurement and value realisation | 4 | 4 | 1 |
| D8 Adoption and change management | 4 | 4 | 3 |
| D9 Commercial and customer readiness | 4 | 4 | 0 |
