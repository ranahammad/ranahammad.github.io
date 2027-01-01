# Research Library

Verified sources that the playbook relies on. Each entry records what the source is, why it matters, how the playbook uses it, and when it was last checked.

**Last verification:** 18 December 2026 for R1–R19; 20 December 2026 for R20–R21; 27 December 2026 for R22; 28 December 2026 for R16, R17, R23 and R24; 29 December 2026 for R25–R28; 30 December 2026 for R1 (announcement), R4, R6, R7 and R21; 1 January 2027 for R21 (definitions) and R29–R33.

**What "verified" means here:** the page was opened, or its content was confirmed through search results, on the date shown. It does **not** mean a full audit of every claim in each source, and **legal interpretations have not been reviewed by counsel.** A formal link-by-link and legal audit is pending; it will be recorded in `reviews/RESEARCH_VALIDATION.md` at the final quality gate. Quantified claims are tracked in the [Claim register](CLAIM_REGISTER.md).

## Evidence classes

Every claim in the playbook belongs to one of these classes. Documents label the class wherever it is not obvious.

| Class | Meaning | Example |
| --- | --- | --- |
| **E1 Established** | Widely adopted practice or published standard with a stable body of evidence | DORA delivery metrics, ISO/IEC 42001, NIST AI RMF |
| **E2 Emerging** | Practice in growing use with early evidence, still changing | Agentic coding workflows, MCP-based tool integration, spec-driven development |
| **E3 Recommended** | The author's recommended approach, built on E1 and E2 sources | Pilot-before-scale gates, human sign-off for sensitive changes |
| **E4 Experimental** | Ideas worth testing, with little or no evidence yet | Fully autonomous ticket-to-merge for non-trivial changes |
| **E5 Author-proposed** | Frameworks created for this playbook. They are not industry standards. | The five-level maturity model, the eight pillars, the transformation lifecycle |

## Core research on AI and software delivery

### R1. DORA: State of AI-assisted Software Development (2025)

- **URL:** <https://dora.dev/research/2025/dora-report/> (report page, re-checked 21 Dec 2026); <https://dora.dev/dora-report-2025/> (full PDF: <https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf>)
- **What it is:** Google Cloud's DORA research programme. The 2025 survey covered nearly 5,000 technology professionals and was conducted June–July 2025.
- **Key findings used here:**
  - AI acts as an amplifier: it strengthens what already works in an organisation and makes existing dysfunction worse.
  - AI adoption among respondents reached about 90%.
  - AI adoption now correlates with higher delivery throughput, but also with higher delivery instability.
  - Trust in AI-generated output remains limited. The announcement (<https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report>, 23 Sep 2025, checked 30 Dec 2026) reports that more than 80% of respondents believe AI has increased their productivity, and 30% report little or no trust in AI-generated code ([C-15](CLAIM_REGISTER.md)).
  - The report introduces the DORA AI Capabilities Model: seven foundational capabilities. They include a clear AI policy or stance, a healthy data ecosystem and a user-centric focus. See the report for the full list and definitions.
- **Why it matters:** This is the strongest large-sample evidence that tools alone do not produce results. It is the main justification for treating AI adoption as organisational transformation rather than tool rollout.
- **Used in:** Executive overview, framework principles, Book 02 (assessment), Book 06 chapters 1–3.
- **Evidence class:** E1 for the metrics; E2 for the AI findings, which are survey-based and correlational.
- **Last checked:** 18 Dec 2026.

### R2. DORA AI Capabilities Model (companion report, December 2025)

- **URL:** <https://dora.dev/ai/capabilities-model/>
- **What it is:** A companion guide to R1 with implementation strategies and measurement approaches for the seven capabilities. It is a set of capabilities that amplify AI outcomes, **not a maturity scale**.
- **Why it matters:** It offers an external, research-based checklist to compare the author's maturity model against.
- **Used in:** Book 02 scoring dimensions (to be cross-mapped), Book 08 pilot readiness.
- **Evidence class:** E2.
- **Last checked:** 18 Dec 2026. The exact capability names are taken from [R20](#r20-dora-ai-capabilities-model-survey-questions).

### R3. METR randomised controlled trial (July 2025)

- **URL:** <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>; paper: <https://arxiv.org/abs/2507.09089>
- **What it is:** A randomised controlled trial with 16 experienced open-source developers working on 246 real tasks in mature repositories they knew well.
- **Key finding:** With early-2025 tools (mainly Cursor Pro with Claude 3.5/3.7 Sonnet), tasks took 19% longer when AI was allowed. Developers had expected a 24% speed-up and still believed afterwards that they had been about 20% faster.
- **Limits stated by METR:** The study does not claim to represent all software engineering. It is a snapshot of early-2025 tools in one setting.
- **Why it matters:** Self-reported productivity gains are unreliable. Measurement must use objective delivery and quality data, not developer sentiment alone.
- **Used in:** Executive overview (risks), Book 06 (measurement pitfalls).
- **Evidence class:** E1 for the method; the result applies to a narrow setting.
- **Last checked:** 18 Dec 2026.

### R4. METR uplift update (February 2026)

- **URL:** <https://metr.org/blog/2026-02-24-uplift-update/>
- **What it is:** METR's follow-up experiment, started in August 2025 with newer tools.
- **Key finding:** Results now point towards a speed-up. METR says, however, that selection effects make the estimate unreliable: many developers declined to work without AI. METR considers its estimate likely a lower bound and is redesigning the study.
- **Why it matters:** It shows how hard task-level productivity is to measure once AI use is the norm. It supports measuring at team and delivery-system level instead.
- **Detail checked 30 Dec 2026:** the late-2025 study covered 57 developers, 143 repositories and more than 800 tasks. METR also reports that some developers withheld tasks they did not want to do without AI, so the study is "systematically missing tasks which have high expected uplift from AI". METR plans fixed-task experiments, observational data and time-use studies instead.
- **Used in:** Book 06, chapter 1 (sections 2 and 5.2).
- **Evidence class:** E2.
- **Last checked:** 1 Jan 2027: the five definitions quoted in Book 06, chapter 3 (stored copy, retrieved by the fetch tool on 31 Dec 2026). Pitfalls checked 30 Dec 2026.

### R5. Stack Overflow Developer Survey 2025: AI section

- **URL:** <https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/>; full results: <https://survey.stackoverflow.co/2025/ai>
- **Key findings:** 84% of respondents use or plan to use AI tools. 46% say they do not trust the accuracy of AI output, up from 31% the year before, and only about 3% report high trust.
- **Why it matters:** Adoption has outpaced trust. Transformation programmes must build verification habits and quality gates, not just licences.
- **Used in:** Executive overview, Book 04 (resistance and trust).
- **Evidence class:** E1 survey data; self-selected sample.
- **Last checked:** 18 Dec 2026.

### R6. The SPACE of Developer Productivity (2021)

- **URL:** <https://queue.acm.org/detail.cfm?id=3454124>
- **What it is:** Forsgren, Storey and colleagues, published in ACM Queue and Communications of the ACM. It sets out five dimensions of developer productivity: Satisfaction and well-being, Performance, Activity, Communication and collaboration, Efficiency and flow.
- **Why it matters:** It warns against single metrics. That is why this playbook never uses lines of code or raw AI usage as standalone productivity measures.
- **Key content used (checked 30 Dec 2026):** measure several dimensions, "at least three are recommended", with "at least one of the metrics include perceptual measures such as survey data"; activity metrics "should never be used in isolation either to reward or to penalize developers"; "report only anonymized, aggregate results at the team or group level"; five myths about productivity; "metrics shape behavior".
- **Used in:** Book 06 chapters 1 and 2; [`tools/scorecard_check.py`](../tools/scorecard_check.py).
- **Evidence class:** E1.
- **Last checked:** 30 Dec 2026 (stored copy, retrieval date not shown).

### R7. DevEx: What Actually Drives Productivity (2023)

- **URL:** <https://queue.acm.org/detail.cfm?id=3595878>
- **What it is:** Noda, Storey and Forsgren. It frames developer experience around feedback loops, cognitive load and flow state.
- **Why it matters:** AI changes all three dimensions. Review load in particular can rise sharply.
- **Key content used (checked 30 Dec 2026):** definitions of feedback loops ("the speed and quality of responses to actions performed"), cognitive load ("the amount of mental processing required for a developer to perform a task") and flow state; perceptions and workflows are both needed, since "neither alone can tell the full picture"; surveys are "a crucial tool for measuring DevEx"; follow up on results to avoid survey fatigue.
- **Used in:** Book 06 chapter 2, Book 04.
- **Evidence class:** E1.
- **Last checked:** 30 Dec 2026 (stored copy, retrieval date not shown).

## Governance, risk and regulation

### R8. NIST AI Risk Management Framework (AI RMF 1.0) and Generative AI Profile (NIST AI 600-1)

- **URLs:** <https://www.nist.gov/itl/ai-risk-management-framework>; <https://doi.org/10.6028/NIST.AI.600-1>
- **What it is:** A voluntary US framework organised around four functions: Govern, Map, Measure and Manage. The GenAI Profile (July 2024) adds generative-AI-specific risks and actions.
- **Why it matters:** It gives a vendor-neutral structure for AI governance that is recognised internationally.
- **Used in:** Framework governance pillar, Book 01.
- **Evidence class:** E1.
- **Last checked:** 18 Dec 2026.

### R9. ISO/IEC 42001:2023: AI management system

- **URL:** <https://www.iso.org/standard/42001>
- **What it is:** The first international management-system standard for AI. It specifies requirements for establishing, implementing, maintaining and continually improving an AI management system. Independent certification bodies certify against it; ISO does not certify organisations itself.
- **Why it matters:** For service companies whose clients are regulated, such as finance and insurance, 42001 alignment or certification may become a commercial requirement. *Hypothesis; validate with clients.*
- **Used in:** Book 01, Book 07.
- **Evidence class:** E1.
- **Last checked:** 18 Dec 2026.

### R10. EU AI Act and the Digital Omnibus on AI

- **URLs:** European Parliament Legislative Train: <https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai>; law-firm summaries, for example Orrick (July 2026): <https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes>
- **Status as of December 2026:**
  - The Digital Omnibus defers high-risk AI obligations: 2 December 2027 for stand-alone (Annex III) systems and 2 August 2028 for AI embedded in regulated products (Annex I).
  - The obligation to mark AI-generated content moved to December 2026.
  - Check the current legal text before relying on any date.
- **Why it matters:** AI coding assistants are generally not high-risk systems. European clients, however, especially in finance and insurance, will ask suppliers about AI governance, data handling and transparency.
- **Used in:** Book 01, Book 07.
- **Evidence class:** E1 for the law; dates subject to change.
- **Last checked:** 18 Dec 2026. *Not legal advice.*

### R11. OWASP Top 10 for Agentic Applications (2026)

- **URL:** <https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications/>
- **What it is:** A peer-reviewed list of the most critical security risks for autonomous and agentic AI systems, published 9 December 2025 by the OWASP GenAI Security Project.
- **Why it matters:** It is the baseline threat model for coding agents that act on repositories, CI/CD systems and production tools.
- **Used in:** Book 03 (security reviews), Book 05 (security architecture).
- **Evidence class:** E2.
- **Last checked:** 18 Dec 2026.

### R12. OWASP Top 10 for LLM Applications

- **URL:** <https://genai.owasp.org/llm-top-10/>
- **Why it matters:** It covers prompt injection, sensitive information disclosure and other risks in LLM-powered features.
- **Used in:** Book 05.
- **Evidence class:** E1/E2.
- **Last checked:** 18 Dec 2026 (index page).

## Agentic engineering standards and practices

### R13. Model Context Protocol (MCP)

- **URLs:** Specification: <https://modelcontextprotocol.io/>; move to the Linux Foundation: <https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation>; enterprise update: <https://aaif.io/blog/mcp-graduates-to-enterprise-infrastructure-stateless-architecture-formal-governance-and-security>
- **What it is:** An open protocol for connecting AI applications and agents to tools and data.
  - In December 2025, Anthropic donated MCP to the Agentic AI Foundation (AAIF), a directed fund under the Linux Foundation. Block's goose and OpenAI's AGENTS.md were founding projects alongside it.
  - The 2026-07-28 specification moved to a stateless architecture and hardened authorisation. It requires validation of the OAuth `iss` parameter against mix-up attacks and adds a formal feature lifecycle and deprecation policy.
- **Why it matters:** It is the closest thing to a vendor-neutral integration standard for agents, which is central to tool governance.
- **Used in:** Book 03 (MCP and tool integrations), Book 05.
- **Evidence class:** E2. **MCP is an evolving specification**, with frequent revisions and a formal deprecation policy only since 2026. Don't describe it as a stable enterprise standard without that qualification.
- **Last checked:** 18 Dec 2026.

### R14. AGENTS.md

- **URL:** <https://agents.md/>
- **What it is:** A plain-Markdown convention for repository-level instructions to coding agents, now hosted by the AAIF.
- **Why it matters:** It is a low-cost first step in "repository architecture for agents".
- **Used in:** Book 03.
- **Evidence class:** E2.
- **Last checked:** 18 Dec 2026, via the Linux Foundation announcement.

### R15. Effective context engineering for AI agents (Anthropic, 2025)

- **URL:** <https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents>
- **What it is:** Anthropic treats context as a finite "attention budget". Model recall degrades as context grows ("context rot"). The article covers strategies such as compaction, structured note-taking and sub-agents.
- **Why it matters:** It is the conceptual basis for the context-engineering chapter. Agent output quality depends on curated context, not just model choice.
- **Used in:** Book 03, Book 05.
- **Evidence class:** E2 (vendor guidance).
- **Last checked:** 18 Dec 2026.

### R16. Building effective agents (Anthropic, 2024)

- **URL:** <https://www.anthropic.com/engineering/building-effective-agents>
- **Why it matters:** It distinguishes predefined workflows from autonomous agents and recommends the simplest pattern that works. The playbook uses that principle for agent design.
- **Key content used (verified 28 Dec 2026):** workflows are "systems where LLMs and tools are orchestrated through predefined code paths"; agents are systems where LLMs "dynamically direct their own processes and tool usage". Five workflow patterns: prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer. "Agentic systems often trade latency and cost for better task performance." Three principles: simplicity, transparency (show the agent's planning steps), and a carefully designed agent-computer interface. Published 19 December 2024; the page notes that much of the tooling it describes has since changed.
- **Used in:** Book 03 (chapters 1 and 2), Book 05.
- **Evidence class:** E2.
- **Last checked:** 28 Dec 2026 (page opened; stored copy).

### R17. GitHub Spec Kit: spec-driven development

- **URLs:** <https://github.com/github/spec-kit>; <https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/>
- **What it is:** An open-source toolkit (September 2025) that puts specifications at the centre of agent-driven development. It works with several coding agents, including Copilot, Claude Code and Gemini CLI.
- **Why it matters:** It is a concrete, tool-neutral example of specification-driven development.
- **Phases (verified 28 Dec 2026 on the quick-start guide, <https://github.github.io/spec-kit/quickstart.html>):** constitution, specify, clarify, plan, checklist, tasks, analyze (read-only consistency check), implement, converge (check the code against spec, plan and tasks). Command names may change between releases; Book 03 chapter 4 maps the *phases*, not the command names.
- **Used in:** Book 03 (chapter 4).
- **Evidence class:** E2.
- **Last checked:** 28 Dec 2026 (quick-start guide opened; stored copy).

## Author's own published material

### R18. AI Engineering Playbook (practitioner protocol)

- **URL:** <https://github.com/ranahammad/ai-engineering-playbook> (currently private)
- **What it is:** The author's team-level operating protocol for AI-assisted engineering. It covers agent initialisation with guardrails, diff discipline, large-codebase analysis, safe refactoring, AI test strategy and structured JSON review reports.
- **Relationship to this library:** It is the hands-on "how an engineer works with an agent" layer. This library is the organisational layer above it. Book 03 should link to it rather than repeat it once the repository is published.
- **Last checked:** 18 Dec 2026.

### R19. Public case study: Making engineering teams AI-native

- **URL:** <https://ranahammad.me/work/ai-native-engineering/>
- **Use:** The only approved source for the author's own experience claims. Use only what is already public there. See the confidentiality rules in the [master README](../README.md#confidentiality-rules).
- **Last checked:** 18 Dec 2026.

## Sources added in Milestone 1 (Book 02)

### R20. DORA AI Capabilities Model: survey questions

- **URL:** <https://dora.dev/ai/capabilities-model/questions/>; introduction: <https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model> (23 September 2025)
- **What it is:** the published survey items behind the DORA AI Capabilities Model. It lists the seven capabilities, in order:
  1. Clear and communicated AI stance
  2. Healthy data ecosystems
  3. AI-accessible internal data
  4. Strong version control practices
  5. Working in small batches
  6. User-centric focus
  7. Quality internal platform
- **Why it matters:** this is the authoritative source for the capability names used in the Book 02 crosswalk. The Book 02 engineer survey adapts its themes without reproducing its items.
- **Used in:** Book 02 chapters 1 and 4; the questionnaire.
- **Evidence class:** E2.
- **Last checked:** 20 Dec 2026.

### R21. DORA software delivery metrics guide

- **URL:** <https://dora.dev/guides/dora-metrics/>
- **What it is:** DORA's current definitions of its software delivery metrics. Throughput: change lead time, deployment frequency, failed deployment recovery time. Instability: change fail rate, deployment rework rate.
- **Why it matters:** the names have changed over time. The playbook uses the current names.
- **Pitfalls (checked 30 Dec 2026):** the guide lists seven: setting metrics as a goal; having one metric to rule them all; using industry as a shield against improving; making disparate comparisons ("These metrics are meant to be applied at the application or service level"); having siloed ownership; competing; focusing on measurement at the expense of improvement.
- **Used in:** Framework section 10; Book 02 D7.1; Book 06 chapters 1 and 3; [`tools/scorecard_check.py`](../tools/scorecard_check.py).
- **Evidence class:** E1.
- **Last checked:** 30 Dec 2026 (stored copy, retrieved by the fetch tool on 29 Dec 2026).

## Sources added in Milestone 2 (Book 03)

### R22. MCP security best practices

- **URL:** <https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices>. The page as retrieved refers to the 2025-11-25 authorisation specification; check for a newer revision alongside the 2026-07-28 specification ([R13](#r13-model-context-protocol-mcp)).
- **What it is:** the MCP project's own guidance on attacks and mitigations for MCP implementations: confused deputy (proxy servers with static client IDs), token passthrough (explicitly forbidden), server-side request forgery during OAuth discovery, session hijacking, local server compromise, OAuth authorisation URL validation, stdio proxy escalation, and scope minimisation.
- **Why it matters:** it is the primary source for the tool-connection controls in Book 03, chapter 6, section 2.
- **Used in:** Book 03, chapter 6.
- **Evidence class:** E2 (project guidance for an evolving specification).
- **Last checked:** 27 Dec 2026 (stored copy, retrieved by the fetch tool on 28 Oct 2026).

### R11 update: OWASP Agentic Top 10 category names

The first three categories are confirmed on OWASP's own page (<https://genai.owasp.org/ai-security-initiative/top-10-for-agentic-applications/>, checked 27 Dec 2026): **ASI01 Agent Goal Hijack, ASI02 Tool Misuse and Exploitation, ASI03 Identity and Privilege Abuse.** Book 03 cites only these three by name; the remaining categories should be read from the OWASP document.

## Sources added in Milestone 2, PR B1 (Book 03 chapters 1, 2 and 4)

### R23. How we built our multi-agent research system (Anthropic, 2025)

- **URL:** <https://www.anthropic.com/engineering/multi-agent-research-system>
- **What it is:** Anthropic's engineering account of the multi-agent system behind its research feature (a lead agent delegating to parallel sub-agents). Published 13 June 2025.
- **Key content used:** agents typically use about 4× more tokens than chat interactions, and multi-agent systems about 15× more ([C-12](CLAIM_REGISTER.md)). Domains that require all agents to share the same context, or involve many dependencies between agents, are "not a good fit for multi-agent systems today"; "most coding tasks involve fewer truly parallelizable tasks than research".
- **Not used:** the page's internal-evaluation comparison with a single agent, because it is a vendor's own evaluation on research tasks and does not transfer to coding.
- **Used in:** Book 03, chapter 2.
- **Evidence class:** E2 (vendor engineering account; figures are the vendor's own).
- **Last checked:** 28 Dec 2026 (page opened).

### R24. Don't Build Multi-Agents (Cognition, 2025)

- **URL:** <https://cognition.com/blog/dont-build-multi-agents> (formerly cognition.ai)
- **What it is:** a practitioner argument by Walden Yan (Cognition), published 12 June 2025, against multi-agent architectures for agents that must act reliably over long tasks.
- **Key content used:** two principles: "Share context, and share full agent traces, not just individual messages"; "Actions carry implicit decisions, and conflicting decisions carry bad results". The simplest way to follow both is a single-threaded linear agent.
- **Used in:** Book 03, chapter 2.
- **Evidence class:** E2 (practitioner argument from a coding-agent vendor; not an experiment).
- **Last checked:** 28 Dec 2026 (page opened).

## Sources added in Milestone 2, PR B2 (Book 03 chapters 7 and 8)

### R25. Canarying releases (Google, The Site Reliability Workbook, chapter 16)

- **URL:** <https://sre.google/workbook/canarying-releases/>
- **What it is:** Google SRE guidance on canary deployments. It defines canarying as "a partial and time-limited deployment of a change in a service and its evaluation".
- **Key content used:** keep the canary small and run one at a time; compare canary with control, not the whole service; prefer a small set of user-visible metrics attributable to the change (errors, latency) over noisy ones; roll back or escalate to a person when the canary diverges from the control.
- **Used in:** Book 03, chapter 7.
- **Evidence class:** E1 (established practice, documented by its originators).
- **Last checked:** 29 Dec 2026 (stored copy, retrieved by the fetch tool on 28 Dec 2026).

### R26. Postmortem culture: learning from failure (Google, Site Reliability Engineering, chapter 15)

- **URL:** <https://sre.google/sre-book/postmortem-culture/>
- **What it is:** Google SRE guidance on blameless postmortems.
- **Key content used:** postmortem triggers defined in advance (user-visible impact beyond a threshold, any data loss, on-call intervention such as a rollback, resolution time beyond a threshold, a monitoring failure); a blameless postmortem focuses on contributing causes rather than individuals; every postmortem is reviewed and shared.
- **Used in:** Book 03, chapter 7; the [agent incident review template](../templates/AGENT_INCIDENT_REVIEW.md).
- **Evidence class:** E1.
- **Last checked:** 29 Dec 2026 (stored copy, retrieved by the fetch tool on 28 Dec 2026).

### R27. Demystifying evals for AI agents (Anthropic, 2026)

- **URL:** <https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents>
- **What it is:** Anthropic engineering guidance on evaluating agents, published 9 January 2026.
- **Key content used:** vocabulary (task, trial, grader, transcript, outcome); capability evaluations (expected to start at a low pass rate) versus regression evaluations (expected to stay near 100%); code-based, model-based and human graders and their trade-offs; pass@k (at least one of k trials succeeds) versus pass^k (all k trials succeed); start with "20-50 simple tasks drawn from real failures" ([C-14](CLAIM_REGISTER.md)); read the transcripts.
- **Used in:** Book 03, chapter 8; [`tools/eval_gate.py`](../tools/eval_gate.py).
- **Evidence class:** E2 (vendor engineering guidance).
- **Last checked:** 29 Dec 2026 (stored copy, retrieved by the fetch tool on 28 Dec 2026).

### R28. Why we no longer evaluate SWE-bench Verified (OpenAI, 2026)

- **URL:** <https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/>
- **What it is:** OpenAI's explanation, published 23 February 2026, of why it stopped reporting scores on the SWE-bench Verified coding benchmark.
- **Key content used:** an audit of problems that one of its models did not consistently solve found material issues in test design or problem description in most of them ([C-13](CLAIM_REGISTER.md)); frontier models could reproduce gold patches or problem details for some tasks, a sign of training exposure.
- **Used in:** Book 03, chapter 8 (why public benchmarks are not enough).
- **Evidence class:** E2 (a benchmark user's own audit; it is not independent of a vendor).
- **Last checked:** 29 Dec 2026 (stored copy, retrieved by the fetch tool on 26 Dec 2026).

## Sources added in Milestone 3, PR B1 (Book 06 chapter 3)

### R29. Implementing SLOs (Google, The Site Reliability Workbook, chapter 2)

- **URL:** <https://sre.google/workbook/implementing-slos/>
- **What it is:** Google SRE guidance on service level indicators, objectives and error budgets.
- **Key content used:** an SLI is "an indicator of the level of service that you are providing", best expressed as the number of good events divided by the total number of (valid) events; an SLO is a target for an SLI; "the error budget is 100% minus the SLO"; an error budget policy is written down and agreed in advance by stakeholders (product, development, SRE), and its examples of what to do when the budget is spent include prioritising reliability work and halting some changes until the service is back within its SLO.
- **Used in:** Book 06, chapter 3, section 7.
- **Evidence class:** E1 (established practice, documented by its originators).
- **Last checked:** 1 Jan 2027 (stored copy, retrieved by the fetch tool on 1 Jan 2027).

### R30. Coverage is not strongly correlated with test suite effectiveness (ICSE 2014)

- **URL:** <https://cs.ubc.ca/~rtholmes/papers/icse_2014_inozemtseva.pdf>
- **What it is:** Laura Inozemtseva and Reid Holmes, ICSE 2014 (ACM SIGSOFT Distinguished Paper). A study of five large Java programs (up to 724,000 lines) with 31,000 generated test suites, measuring statement, decision and modified condition coverage against effectiveness measured by mutation testing.
- **Key content used:** once the number of test cases is controlled for, coverage has a low to moderate correlation with effectiveness; stronger forms of coverage give no better insight; coverage is useful for finding under-tested code but "should not be used as a quality target" ([C-16](CLAIM_REGISTER.md)).
- **Used in:** Book 06, chapter 3, section 5.
- **Evidence class:** E1 for the method (peer-reviewed empirical study); the finding is specific to its programs and generated suites.
- **Last checked:** 1 Jan 2027 (stored copy, retrieved by the fetch tool on 1 Jan 2027).

### R31. Does mutation testing improve testing practices? (Google, ICSE 2021)

- **URL:** <https://arxiv.org/abs/2103.07189> (ICSE 2021 paper: <https://2021.icse-conferences.org/details/icse-2021-papers/70/Does-mutation-testing-improve-testing-practices->)
- **What it is:** Goran Petrović, Marko Ivanković, Gordon Fraser and René Just: a longitudinal study of mutation testing at Google, over more than six years and almost 15 million mutants (14,730,562 from 662,584 code changes), involving "tens of thousands of developers".
- **Key content used:** the system mutates only changed code and shows surviving mutants during code review; developers using mutation testing "write more tests, and actively improve their test suites"; mutants are coupled with real faults ([C-18](CLAIM_REGISTER.md)).
- **Used in:** Book 06, chapter 3, section 5.
- **Evidence class:** E2 for transfer to other organisations (one company, its tooling and culture; observational); the study itself is peer-reviewed.
- **Last checked:** 1 Jan 2027 (arXiv page and full text, stored copies).

### R32. DORA capability: code maintainability

- **URL:** <https://dora.dev/capabilities/code-maintainability/>
- **What it is:** DORA's capability guide on code maintainability: the ability to find, reuse and change code across the organisation and to manage dependencies.
- **Key content used:** "As codebases grow, technical debt is a major concern"; suggested measures include the percentage of duplicate and unused code, the percentage of applications not on the latest stable library versions, the number and age of library versions in production, and how often and how long library upgrades take.
- **Used in:** Book 06, chapter 3, section 6.
- **Evidence class:** E1 (part of DORA's research-based capability set).
- **Last checked:** 1 Jan 2027 (stored copy, retrieved by the fetch tool on 31 Dec 2026).

### R33. Speed at the cost of quality (MSR 2026)

- **URL:** <https://arxiv.org/abs/2511.04427> (author copy: <https://cmustrudel.github.io/papers/msr2026he.pdf>)
- **What it is:** Hao He, Courtney Miller, Shyam Agarwal, Christian Kästner and Bogdan Vasilescu, "Speed at the Cost of Quality: How Cursor AI Increases Short-Term Velocity and Long-Term Complexity in Open-Source Projects", MSR 2026 (23rd International Conference on Mining Software Repositories). A difference-in-differences study of 806 GitHub repositories that adopted one AI coding tool and 1,380 propensity-matched repositories that did not.
- **Key content used:** a "statistically significant, large, but transient increase in project-level development velocity", and substantial, persistent increases in static analysis warnings and code complexity, which the authors identify as "major factors driving long-term velocity slowdown" ([C-17](CLAIM_REGISTER.md)).
- **Limitations (stated by the authors):** adoption detected from committed configuration files (intent-to-treat; usage intensity unknown); tool version and model unknown; possible contamination by other AI tools; open-source JavaScript, TypeScript and Python projects only; complexity metrics designed for human-written code.
- **Why it matters:** it is the first independent, method-transparent study in this library on AI and maintainability, and it partly fills a research gap. It is one study of one tool in open source.
- **Used in:** Book 06, chapter 3, sections 4 and 6.
- **Evidence class:** E2 (peer-reviewed observational study; causal design with stated limits; not an RCT).
- **Last checked:** 1 Jan 2027 (arXiv page and author PDF, stored copies).

## Research gaps (to be filled in later phases)

| Gap | Needed for | Plan |
| --- | --- | --- |
| Vendor documentation for each tool in the Book 05 evaluation list | Book 05 tool profiles | Verify each official docs page; record date and capability status |
| Independent evidence on AI code review effectiveness | Books 03 and 06 | Search peer-reviewed and large-telemetry studies, 2025–2026 |
| Evidence on AI and code quality and maintainability, such as churn and duplication | Book 06 | **Partly addressed 1 Jan 2027** via R33 (one open-source study of one tool). Look for further independent studies, especially in enterprise settings; treat vendor telemetry reports with caution |
| Market sizing and pricing for AI transformation services | Book 07 | Not available from reliable public sources yet; treat as hypotheses |
| Case studies of AI transformation at IT-services and outsourcing companies | Books 07 and 08 | Search primary sources only (company engineering blogs, filings) |
| ~~Full names of the DORA AI Capabilities Model's seven capabilities~~ | Book 02 cross-map | **Closed 20 Dec 2026** via R20 |
| Primary-source check of EU AI Act / Digital Omnibus dates (Official Journal) | Book 01 | Before Book 01 is written; flag "requires counsel" |
| Separation of evidence types in every source (survey correlation vs controlled trial vs vendor case study) | All books | Recorded per claim in the Claim register |
