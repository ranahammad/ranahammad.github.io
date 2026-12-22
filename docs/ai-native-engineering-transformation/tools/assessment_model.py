"""Single source of truth for the AI-Native Engineering Maturity Assessment (Book 02).

Edit dimensions, sub-capabilities and questions HERE, then run:

    python3 docs/ai-native-engineering-transformation/tools/build_assessment.py

That regenerates the questionnaire, engineer survey and scoring workbook, and
checks that every sub-capability is covered by questions and evidence items.
Standard library only. Not part of the website build.

Evidence class of the model itself: E5 (author-proposed).
"""

# Crosswalk keys used below:
#   dora: DORA AI Capabilities Model (2025) capability names, verified 2026-12-20 at
#         https://dora.dev/ai/capabilities-model/questions/
#   nist: NIST AI RMF 1.0 core functions: GOVERN, MAP, MEASURE, MANAGE
#   space: SPACE / DevEx concepts (S, P, A, C, E; FL = feedback loops, CL = cognitive load, FS = flow state)

DORA_CAPABILITIES = [
    "Clear and communicated AI stance",
    "Healthy data ecosystems",
    "AI-accessible internal data",
    "Strong version control practices",
    "Working in small batches",
    "User-centric focus",
    "Quality internal platform",
]

# Response types used by the questionnaire.
RESPONSE_TYPES = {
    "YPN": "Yes / Partly / No / Don't know, plus evidence reference",
    "L5": "Five-point scale, anchors given in the question",
    "MC": "Multiple choice (options given)",
    "NUM": "Number or range (state the unit)",
    "TXT": "Short free text",
}

DIMENSIONS = [
    {
        "id": "D1", "name": "Strategy and value alignment", "pillar": 1,
        "applicability": "Always",
        "subs": [
            ("D1.1", "AI stance articulated and communicated", ["Clear and communicated AI stance"], ["GOVERN"], []),
            ("D1.2", "AI opportunity portfolio prioritised by value", [], ["MAP"], []),
            ("D1.3", "Executive sponsorship and investment", [], ["GOVERN"], []),
            ("D1.4", "AI in the products and services the organisation builds", ["User-centric focus"], ["MAP"], []),
        ],
    },
    {
        "id": "D2", "name": "Governance, risk, privacy and client constraints", "pillar": 2,
        "applicability": "Always",
        "subs": [
            ("D2.1", "AI acceptable-use policy and approved tool catalogue", ["Clear and communicated AI stance"], ["GOVERN"], []),
            ("D2.2", "Data classification and privacy rules for AI use", [], ["GOVERN", "MAP"], []),
            ("D2.3", "Client and contractual AI constraints recorded and enforced", [], ["GOVERN", "MANAGE"], []),
            ("D2.4", "Human accountability and autonomy-by-risk rules", [], ["GOVERN", "MANAGE"], []),
            ("D2.5", "Regulatory and standards alignment (e.g. EU AI Act, ISO/IEC 42001, NIST AI RMF)", [], ["GOVERN"], []),
        ],
    },
    {
        "id": "D3", "name": "People, skills and leadership", "pillar": 3,
        "applicability": "Always",
        "subs": [
            ("D3.1", "AI literacy across all roles", ["Clear and communicated AI stance"], ["GOVERN"], ["S"]),
            ("D3.2", "Agentic engineering skills among engineers", [], [], ["P", "E"]),
            ("D3.3", "Leaders use AI tools and coach AI-enabled work", [], ["GOVERN"], ["C"]),
            ("D3.4", "Talent pipeline and junior engineer development", [], [], ["S"]),
            ("D3.5", "Roles, career paths and performance expectations updated", [], ["GOVERN"], ["S"]),
        ],
    },
    {
        "id": "D4", "name": "Engineering workflow and agentic SDLC", "pillar": 4,
        "applicability": "Always",
        "subs": [
            ("D4.1", "AI use across SDLC stages (plan, build, test, review, operate)", [], [], ["A", "E"]),
            ("D4.2", "Specification and context practices; agent-ready repositories", ["AI-accessible internal data"], [], ["CL"]),
            ("D4.3", "Agent workflows with defined human approval points", [], ["MANAGE"], ["E"]),
            ("D4.4", "Version control discipline and small batches", ["Strong version control practices", "Working in small batches"], [], ["FL"]),
            ("D4.5", "Review capacity and flow (wait times, review load)", [], [], ["FL", "FS"]),
        ],
    },
    {
        "id": "D5", "name": "Platform, data and architecture", "pillar": 5,
        "applicability": "Always",
        "subs": [
            ("D5.1", "Quality internal developer platform", ["Quality internal platform"], [], ["E", "CL"]),
            ("D5.2", "Governed access to AI models and tools (identity, gateway, logging)", [], ["MANAGE"], []),
            ("D5.3", "Tool integration governance (e.g. MCP servers, agent permissions)", [], ["MAP", "MANAGE"], []),
            ("D5.4", "Healthy internal data ecosystem", ["Healthy data ecosystems"], ["MAP"], []),
            ("D5.5", "AI access to internal knowledge and data", ["AI-accessible internal data"], ["MAP"], ["CL"]),
            ("D5.6", "Architecture modularity and testability", [], [], ["CL"]),
        ],
    },
    {
        "id": "D6", "name": "Quality, security and reliability", "pillar": 4,
        "applicability": "Always",
        "subs": [
            ("D6.1", "Automated tests and quality gates in CI", [], ["MEASURE"], ["FL"]),
            ("D6.2", "AI-assisted and human code review", [], ["MEASURE"], ["C"]),
            ("D6.3", "Security of AI-generated code and agent threat model", [], ["MAP", "MANAGE"], []),
            ("D6.4", "Reliability and incident practice", [], ["MANAGE"], []),
        ],
    },
    {
        "id": "D7", "name": "Measurement and value realisation", "pillar": 6,
        "applicability": "Always",
        "subs": [
            ("D7.1", "Delivery performance baseline (DORA delivery metrics)", [], ["MEASURE"], ["P"]),
            ("D7.2", "Quality and developer experience measurement", [], ["MEASURE"], ["S", "E"]),
            ("D7.3", "AI usage and cost visibility", [], ["MEASURE"], ["A"]),
            ("D7.4", "Value and ROI method with baselines and comparisons", [], ["MEASURE", "MANAGE"], ["P"]),
        ],
    },
    {
        "id": "D8", "name": "Adoption and change management", "pillar": 7,
        "applicability": "Always",
        "subs": [
            ("D8.1", "Adoption depth: tool use vs workflow change vs outcomes", [], [], ["A"]),
            ("D8.2", "Champions network and community of practice", [], [], ["C"]),
            ("D8.3", "Change communication, trust and psychological safety", ["Clear and communicated AI stance"], ["GOVERN"], ["S"]),
            ("D8.4", "Consistency across locations and teams", [], [], ["C"]),
        ],
    },
    {
        "id": "D9", "name": "Commercial and customer readiness", "pillar": 8,
        "applicability": "Where the organisation sells engineering services or AI-enabled offerings; otherwise N/A with reason",
        "subs": [
            ("D9.1", "Understanding of client demand for AI", ["User-centric focus"], ["MAP"], []),
            ("D9.2", "AI-enabled offerings defined", [], [], []),
            ("D9.3", "Client transparency and trust (disclosure, evidence, contract terms)", [], ["GOVERN"], []),
            ("D9.4", "Commercial and delivery model readiness (pricing, staffing, IP)", [], [], []),
        ],
    },
]

# Leadership / organisation questionnaire.
# (id, sub-capability, respondent, type, question, evidence prompt)
# Respondents: EX=executive, EL=engineering leader, SEC=security/legal/compliance,
#              PM=product/delivery lead, PLT=platform/DevOps lead, COM=commercial/sales lead
QUESTIONS = [
    ("Q1.1a", "D1.1", "EX", "L5", "How clearly has leadership stated what the organisation wants from AI in engineering? (1 = not stated, 3 = stated but not widely known, 5 = stated, communicated and reinforced)", "Strategy doc, all-hands slides, intranet page"),
    ("Q1.1b", "D1.1", "EL", "YPN", "Do engineers know what AI use is expected, allowed and encouraged?", "Policy page, onboarding material, survey result for E-S01"),
    ("Q1.2a", "D1.2", "EX", "YPN", "Is there a documented list of AI opportunities prioritised by expected value and feasibility?", "Opportunity backlog or portfolio"),
    ("Q1.2b", "D1.2", "EX", "TXT", "Which two or three AI outcomes matter most to the business in the next 12 months?", "Interview notes"),
    ("Q1.3a", "D1.3", "EX", "YPN", "Is there a named executive sponsor with budget for AI engineering transformation?", "Org chart, budget line"),
    ("Q1.3b", "D1.3", "EX", "MC", "Current AI engineering investment stage: none / ad hoc licences / funded pilots / funded programme / multi-year programme", "Budget records"),
    ("Q1.4a", "D1.4", "PM", "MC", "Do the products or services you build include AI features? none / exploring / in development / in production / core to offering", "Product roadmap, release notes"),
    ("Q1.4b", "D1.4", "PM", "YPN", "Are AI product features evaluated against user outcomes (not only technical metrics)?", "Evaluation reports, product analytics"),

    ("Q2.1a", "D2.1", "SEC", "YPN", "Is there a published AI acceptable-use policy covering engineering?", "Policy document with version and date"),
    ("Q2.1b", "D2.1", "SEC", "YPN", "Is there an approved list of AI tools, with a process to request new ones?", "Tool catalogue, request form"),
    ("Q2.2a", "D2.2", "SEC", "YPN", "Do data classification rules state which data may be sent to which AI tools?", "Classification policy, DLP configuration"),
    ("Q2.2b", "D2.2", "SEC", "YPN", "Are enterprise agreements in place for AI tools that state data retention and training-use terms?", "Vendor contracts / DPAs"),
    ("Q2.3a", "D2.3", "SEC", "YPN", "Is there a register of client or contractual constraints on AI use (allowed tools, code confidentiality, data residency)?", "Constraints register; sample of contracts reviewed"),
    ("Q2.3b", "D2.3", "EL", "YPN", "Before an agent is connected to client code, data or environments, is explicit approval required and recorded?", "Approval records"),
    ("Q2.4a", "D2.4", "EL", "YPN", "Is there a rule that every AI-produced change has a named accountable human?", "Policy, PR templates"),
    ("Q2.4b", "D2.4", "EL", "YPN", "Are agent permissions and required human review defined by change risk (e.g. auth, payments, migrations, infrastructure)?", "Branch protection, CODEOWNERS, review rules"),
    ("Q2.5a", "D2.5", "SEC", "MC", "Alignment with external frameworks: none / aware / gap assessment done / aligned / certified (name which: EU AI Act, ISO/IEC 42001, NIST AI RMF, other)", "Gap assessment, certificates"),

    ("Q3.1a", "D3.1", "EL", "NUM", "What share of staff completed AI literacy training in the last 12 months? (%)", "LMS records"),
    ("Q3.2a", "D3.2", "EL", "L5", "How capable are engineers at delegating multi-step work to agents and verifying the result? (1 = few have tried, 3 = common for simple tasks, 5 = routine with good verification habits)", "Work samples, survey E-S05"),
    ("Q3.3a", "D3.3", "EL", "YPN", "Do engineering managers and tech leads use AI tools in their own work and coach their teams on them?", "Interviews, 1:1 or retro notes"),
    ("Q3.4a", "D3.4", "EL", "YPN", "Is there a deliberate plan for how junior engineers build fundamentals when agents handle routine tasks?", "Learning paths, mentoring programme"),
    ("Q3.5a", "D3.5", "EX", "YPN", "Have role descriptions, career ladders or performance expectations been updated for AI-enabled work?", "Career framework version history"),

    ("Q4.1a", "D4.1", "EL", "MC", "In which SDLC stages is AI routinely used? (tick all: planning, requirements, design, coding, testing, review, documentation, deployment, incident response)", "Workflow docs, survey E-S03"),
    ("Q4.2a", "D4.2", "EL", "NUM", "What share of active repositories have agent instruction files (e.g. AGENTS.md) and documented build and test commands? (%)", "Repository scan"),
    ("Q4.2b", "D4.2", "PM", "YPN", "Are specifications or acceptance criteria written clearly enough for an agent to implement and a reviewer to verify?", "Sample of tickets and specs"),
    ("Q4.3a", "D4.3", "EL", "MC", "Most advanced agent workflow in regular use: none / in-editor assistance / agent drafts PRs / agent runs defined workflows with approval gates / multiple coordinated agent workflows", "Workflow definitions, PR history"),
    ("Q4.4a", "D4.4", "PLT", "YPN", "Are code, configuration, infrastructure definitions and AI prompts or agent instructions kept in version control?", "Repository review"),
    ("Q4.4b", "D4.4", "PLT", "NUM", "Median pull request size and median time from first commit to merge (state units)", "Git/PR analytics"),
    ("Q4.5a", "D4.5", "EL", "NUM", "Median time a pull request waits for first review (hours)", "PR analytics"),

    ("Q5.1a", "D5.1", "PLT", "L5", "How well does the internal platform let teams build, test and deploy without tickets or hand-offs? (1 = mostly manual, 3 = partly self-service, 5 = fully self-service and well documented)", "Platform docs, survey E-S10"),
    ("Q5.2a", "D5.2", "PLT", "YPN", "Is access to AI models and tools tied to company identity (SSO), with usage logged centrally?", "Admin console, gateway logs"),
    ("Q5.3a", "D5.3", "SEC", "YPN", "Is there a process to review and approve tool integrations for agents (e.g. MCP servers) and limit their permissions?", "Integration register, review records"),
    ("Q5.4a", "D5.4", "PLT", "L5", "How easy is it to find and use reliable internal data and documentation? (1 = siloed and unreliable, 5 = unified, high quality, easy to access)", "Survey E-S11, data catalogue"),
    ("Q5.5a", "D5.5", "PLT", "YPN", "Can approved AI tools access relevant internal knowledge (docs, tickets, code search) under access controls?", "Integration configuration"),
    ("Q5.6a", "D5.6", "EL", "L5", "How modular and testable is the main codebase? (1 = tightly coupled, hard to test in isolation, 5 = clear boundaries, fast isolated tests)", "Architecture review, test run times"),

    ("Q6.1a", "D6.1", "PLT", "YPN", "Do all main repositories run automated tests and quality checks on every pull request, and block merging on failure?", "CI configuration, branch protection"),
    ("Q6.1b", "D6.1", "PLT", "NUM", "Typical CI feedback time for a pull request (minutes)", "CI analytics"),
    ("Q6.2a", "D6.2", "EL", "MC", "Code review approach: human only / AI review optional / AI review on every PR plus human review / risk-based human review with AI review on every PR", "PR history, review bot configuration"),
    ("Q6.3a", "D6.3", "SEC", "YPN", "Is there a threat model for AI agents (e.g. prompt injection, excessive permissions, secret exposure), referencing OWASP agentic or LLM guidance?", "Threat model document"),
    ("Q6.3b", "D6.3", "SEC", "YPN", "Are security scans (SAST, dependency, secret scanning) applied to all changes including AI-generated ones?", "CI configuration, scan reports"),
    ("Q6.4a", "D6.4", "PLT", "YPN", "Are incidents reviewed blamelessly, with change-related causes tracked?", "Post-incident reviews"),

    ("Q7.1a", "D7.1", "EL", "MC", "Which DORA delivery metrics are measured today? (tick: change lead time, deployment frequency, failed deployment recovery time, change fail rate, deployment rework rate)", "Dashboard, data source"),
    ("Q7.2a", "D7.2", "EL", "YPN", "Are escaped defects, rework and developer experience measured regularly?", "Defect data, DevEx survey results"),
    ("Q7.3a", "D7.3", "PLT", "YPN", "Can you see AI tool usage and cost by team or workflow?", "Usage dashboard, invoices"),
    ("Q7.4a", "D7.4", "EX", "YPN", "Has any AI initiative been evaluated against a baseline or comparison group, with results documented?", "Pilot reports"),

    ("Q8.1a", "D8.1", "EL", "NUM", "Share of engineers actively using sanctioned AI tools weekly (%), and share of teams that have changed a workflow because of AI (%)", "Usage data, team interviews"),
    ("Q8.2a", "D8.2", "EL", "YPN", "Are there named AI champions and an active community of practice?", "Roster, channel activity"),
    ("Q8.3a", "D8.3", "EX", "YPN", "Has leadership communicated honestly how AI affects roles and jobs?", "Communications, survey E-S14"),
    ("Q8.4a", "D8.4", "EL", "L5", "How consistent is AI practice across locations and teams? (1 = very uneven, 5 = shared standards applied everywhere)", "Per-unit heatmap"),

    ("Q9.1a", "D9.1", "COM", "TXT", "What are clients asking about AI in sales, renewals and RFPs?", "RFP extracts, CRM notes"),
    ("Q9.2a", "D9.2", "COM", "MC", "AI-enabled offerings: none / ideas / defined / piloted with clients / sold", "Offer documents"),
    ("Q9.3a", "D9.3", "COM", "YPN", "Do client contracts and proposals describe how AI is used in delivery?", "Contract templates, proposals"),
    ("Q9.4a", "D9.4", "COM", "YPN", "Has the effect of AI on pricing, staffing models and IP ownership been analysed?", "Commercial analysis"),
]

# Anonymous engineer survey (5-point agreement unless stated).
# (id, sub-capability, statement)
SURVEY = [
    ("E-S01", "D1.1", "I know how I am and am not allowed to use AI at work."),
    ("E-S02", "D2.1", "I know which AI tools I am allowed to use."),
    ("E-S03", "D4.1", "I use AI for more than writing code (e.g. planning, testing, review, documentation)."),
    ("E-S04", "D3.1", "I have had enough training to use AI tools well."),
    ("E-S05", "D3.2", "I can hand a multi-step task to an AI agent and reliably check the result."),
    ("E-S06", "D6.2", "I trust AI-generated code only after I have verified it."),
    ("E-S07", "D4.5", "Code review is a bottleneck in my team."),
    ("E-S08", "D4.2", "Our repositories and tickets give AI tools enough context to do good work."),
    ("E-S09", "D6.1", "Our automated tests catch most problems before code is merged."),
    ("E-S10", "D5.1", "I can build, test and deploy without waiting for other teams."),
    ("E-S11", "D5.4", "I can find reliable internal documentation and data when I need it."),
    ("E-S12", "D3.3", "My manager or tech lead helps me use AI effectively."),
    ("E-S13", "D8.2", "I know who to ask for help with AI tools and practices."),
    ("E-S14", "D8.3", "I feel safe raising concerns about AI quality or risk."),
    ("E-S15", "D3.4", "Junior engineers in my team are still building strong fundamentals."),
    ("E-S16", "D7.2", "AI tools have improved my day-to-day experience of work. (agreement; also ask 'why' in free text)"),
    ("E-S17", "D2.2", "I know what data I must never paste into an AI tool."),
    ("E-S18", "D8.1", "AI has changed how my team works, not just how fast I type."),
]

# ---------------------------------------------------------------------------
# Scoring contract (Book 02, chapter 1, section 5). Used by score_assessment.py.
# ---------------------------------------------------------------------------

# Exact column schema of the scoring workbook. No other columns are accepted.
WORKBOOK_COLUMNS = [
    "unit", "dimension_id", "dimension", "sub_id", "sub_capability", "applicable", "na_reason",
    "score_1_to_5", "evidence_refs", "evidence_confidence", "data_quality",
    "key_evidence", "notes", "dora_capabilities", "nist_functions",
]

# Exact column schema of the evidence log. One row per evidence record.
#   evidence_id   unique id, e.g. EV-014 (letters, digits, '-', '_', '.')
#   unit          the unit the record is about, or "All" for organisation-wide evidence
#   source_type   A, T, I, S or SA (see EVIDENCE_SOURCES)
#   origin        the underlying system, document or group of people the record comes from.
#                 Records sharing an origin are NOT independent (e.g. two screenshots of one
#                 dashboard; an interview and a self-assessment from the same manager).
#   observation   what was observed (no code, credentials, personal or client-confidential text)
#   date          ISO date the evidence was collected
#   collected_by  assessor initials or role
EVIDENCE_LOG_COLUMNS = ["evidence_id", "unit", "source_type", "origin", "observation", "date", "collected_by"]
DATA_QUALITY = ["Good", "Partial", "Poor", "None"]
CONFIDENCE = ["L", "M", "H"]  # ascending

# Evidence source codes and how much they count.
#   objective:     artefact review (A), telemetry (T)
#   corroborating: interview (I), observed by the assessor but still reported by people
#   perception:    anonymous survey (S), stakeholder self-assessment (SA)
EVIDENCE_SOURCES = {
    "A": "objective",
    "T": "objective",
    "I": "corroborating",
    "S": "perception",
    "SA": "perception",
}

# Sub-capabilities that act as pilot gates. A score of 2 or less in any of these
# blocks pilots in that unit that touch the scope named, whatever the dimension
# median says. No maturity score authorises agent autonomy by itself.
CRITICAL_SUBS = {
    "D2.2": "pilots involving confidential, client or personal data",
    "D2.3": "any agent access to client code, data, systems or environments",
    "D2.4": "any agent that can open, change or merge code",
    "D6.3": "any agent with tool, repository or environment permissions",
}
CRITICAL_THRESHOLD = 2  # a score at or below this level is a blocker
