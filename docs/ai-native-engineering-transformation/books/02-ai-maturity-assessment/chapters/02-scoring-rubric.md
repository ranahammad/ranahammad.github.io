# Chapter 2: Scoring Rubric (L1–L5 Anchors)

> **Evidence class: E5, author-proposed.** The anchors describe *observable* conditions, so two assessors looking at the same evidence should reach the same level. Calibrate them with a pilot assessment before using them commercially.

## How to use the rubric

1. Score each **sub-capability** from 1 to 5 using the anchors of its dimension. The sub-capability list and IDs are in [chapter 1](01-assessment-model.md#4-dimensions-and-sub-capabilities).
2. A level is reached only when **all** of its conditions are observed. If a unit meets most of L3 but one condition is missing, score L2 and record the gap.
3. Levels are cumulative: L4 assumes L3 is in place.
4. Record the evidence ids (from the evidence log), confidence and data quality for each score ([chapter 1, section 5](01-assessment-model.md#5-scoring-rules)).
5. Do not average across dimensions. Present the heatmap.

The level names follow the [framework maturity model](../../../TRANSFORMATION_FRAMEWORK.md#5-the-five-level-maturity-model): L1 Traditional / ad hoc, L2 Experimentation, L3 AI-assisted, L4 Agentic, L5 AI-native.

## D1 Strategy and value alignment

| Level | Observable anchors |
| --- | --- |
| L1 | No stated position on AI in engineering. AI is not on the leadership agenda. No identified opportunities. |
| L2 | Leadership mentions AI, but there is no written stance. A few opportunities exist as ideas. Spending is on ad hoc licences with no named owner. |
| L3 | A written AI stance is communicated to all engineers. A named executive sponsor. A prioritised opportunity list with expected value. Funded pilots. |
| L4 | The opportunity portfolio is reviewed at least quarterly against measured results. AI investment is a budget line. Product AI use cases are evaluated against user outcomes. |
| L5 | AI is integral to business strategy and the product and service portfolio. Investment decisions use outcome evidence from the organisation's own pilots and production use. The strategy is revisited as capabilities change. |

## D2 Governance, risk, privacy and client constraints

| Level | Observable anchors |
| --- | --- |
| L1 | No AI policy. No approved tools. Engineers use personal or free tools with company or client code (shadow AI). |
| L2 | A draft policy or informal guidance exists. Some tools are licensed, but there is no catalogue or request process. Data rules are not AI-specific. Client constraints are unknown. |
| L3 | A published AI acceptable-use policy and approved tool catalogue with a request process. Data classification states what may go to which tools. Enterprise terms cover retention and training use. A register of client AI constraints exists for active clients. |
| L4 | Autonomy-by-risk rules are enforced technically (branch protection, code owners, required reviewers). A named accountable human exists for every AI-produced change. Client approval is recorded before agents touch client code, data or environments. A gap assessment against an external framework is done. |
| L5 | Governance is continuous: policy is reviewed against incidents and audits. Agent actions are auditable end to end. Alignment with chosen frameworks (e.g. ISO/IEC 42001, NIST AI RMF) is maintained, and certified where required. Client transparency is built into contracts. |

## D3 People, skills and leadership

| Level | Observable anchors |
| --- | --- |
| L1 | No AI training. Skills depend on individual curiosity. Leaders do not use AI tools. |
| L2 | Optional or one-off training. A few enthusiasts. Managers are aware of AI but do not coach on it. |
| L3 | AI literacy training is completed by most staff. Engineers routinely use AI tools with basic verification habits. Some leaders use the tools themselves. |
| L4 | Structured learning paths for agentic engineering. Most engineers can delegate multi-step tasks to agents and verify the results. Managers and tech leads coach AI-enabled work. A deliberate plan exists for how junior engineers develop. |
| L5 | Roles, career ladders and performance expectations reflect AI-enabled work. A continuous learning system exists (academy, certification or equivalent). The talent pipeline is monitored and healthy. |

## D4 Engineering workflow and agentic SDLC

| Level | Observable anchors |
| --- | --- |
| L1 | No AI in the SDLC. Large, infrequent changes. Version control is not used for all code or configuration. |
| L2 | Individuals use AI for coding help. No shared practices. Repositories have no agent instructions. |
| L3 | AI is used in several SDLC stages (e.g. coding, tests, documentation). Shared prompting and verification guidance exists. Code, configuration and infrastructure are in version control. Changes are small and frequent in most teams. |
| L4 | Agent-ready repositories (instruction files, documented build and test commands, headless tests) in the main codebases. Agents run defined workflows (e.g. ticket to PR, review, test generation) with defined human approval points. Specifications are written to be agent-implementable and verifiable. Review wait time is measured and managed. |
| L5 | Workflows across the SDLC are designed for human-agent collaboration from the outset. Multiple coordinated agent workflows run, with evaluation. Agent instructions and specifications are maintained as versioned assets. The flow bottlenecks have moved to decision-making, not mechanics. |

## D5 Platform, data and architecture

| Level | Observable anchors |
| --- | --- |
| L1 | Manual build and deployment. No central control of AI tool access. Internal knowledge is scattered and unreliable. |
| L2 | Partial CI/CD. AI tools are accessed with individual accounts. No integration governance. Data is siloed. |
| L3 | Self-service build, test and deploy for most teams. AI tools use company identity (SSO), with central usage visibility. Internal documentation is findable. Architecture allows most components to be tested in isolation. |
| L4 | A quality internal platform with a dedicated owner. Governed tool integrations (e.g. reviewed MCP servers with least-privilege permissions). AI tools can access internal knowledge under access controls. A model gateway or equivalent provides logging and cost control. |
| L5 | Vendor-neutral architecture lets models and tools be swapped. The data ecosystem is unified and high quality. Platform capabilities for agents (sandboxes, evaluation, observability) are standard and self-service. |

## D6 Quality, security and reliability

| Level | Observable anchors |
| --- | --- |
| L1 | Few automated tests. No consistent code review. Security scanning is absent. |
| L2 | Tests and review exist but are inconsistent. AI-generated code is treated like any other code, with no extra controls. No agent threat model. |
| L3 | Automated tests and quality checks run on every PR and block merges on failure in main repositories. Security scans (SAST, dependency, secrets) run on all changes. Blameless incident reviews take place. |
| L4 | AI review runs on every PR, with risk-based human review. An agent threat model exists and is applied (prompt injection, excessive permissions, secret exposure). Change-related incidents are tracked against AI-assisted work. |
| L5 | Quality gates are continuously tuned on escaped-defect and incident data. Agent behaviour is evaluated regularly. Security review of agent workflows and tool integrations is routine. Reliability holds or improves as throughput rises. |

## D7 Measurement and value realisation

| Level | Observable anchors |
| --- | --- |
| L1 | No delivery or quality metrics. AI value is anecdotal. |
| L2 | Some activity metrics (e.g. licence counts, story points). AI usage counts are reported as success. |
| L3 | A baseline exists for at least three DORA delivery metrics plus escaped defects. A developer experience survey is run. AI usage and cost are visible by team. |
| L4 | Pilots are evaluated against baselines or comparison groups, and the results are documented, failures included. Usage, outcome and cost metrics are reported separately. Cost per successful outcome is tracked for key workflows. |
| L5 | An outcome dashboard is reviewed monthly by leadership and drives investment decisions. Measurement methods are periodically reviewed for gaming and bias. Value is demonstrated at portfolio level. |

## D8 Adoption and change management

| Level | Observable anchors |
| --- | --- |
| L1 | No adoption effort. Use is invisible or discouraged. |
| L2 | Enthusiast-driven adoption. Uneven use. No champions. Fears about roles are not addressed. |
| L3 | Most engineers use sanctioned tools weekly. Named champions exist. Leadership has communicated intent and the effect on roles. Engineers report feeling safe to raise AI concerns. |
| L4 | Most teams have changed at least one workflow because of AI, not just tool use. An active community of practice spans locations. Shared standards reduce variance between teams. |
| L5 | AI-native practice is simply "how we work": embedded in onboarding, rituals and planning. Improvements spread laterally without central push. |

## D9 Commercial and customer readiness

*Score only where the organisation sells engineering services or AI-enabled offerings. Otherwise mark N/A with a reason.*

| Level | Observable anchors |
| --- | --- |
| L1 | No view of client demand for AI. AI is absent from proposals and contracts. |
| L2 | Anecdotal client questions. Ideas for offerings, nothing defined. Contracts are silent on AI. |
| L3 | Client AI demand is captured systematically (e.g. CRM, RFP analysis). At least one AI-enabled offering is defined. Proposals describe AI use in delivery. |
| L4 | Offerings are piloted with clients, with success measures. Contracts address AI use, IP and confidentiality. The effect of AI on pricing and staffing has been analysed. |
| L5 | AI-enabled offerings are sold and delivered repeatably, with case evidence (where clients permit). Commercial models reflect outcome value as well as effort. |
