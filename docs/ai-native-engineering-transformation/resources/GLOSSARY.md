# Glossary

Terms used consistently across the library. Definitions marked *(this library)* are working definitions for this playbook, not industry-standard definitions.

| Term | Definition |
| --- | --- |
| **Agent** | An LLM that uses tools in a loop to achieve a goal, with some autonomy over its steps. See [R15](RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025). |
| **Agent-ready repository** *(this library)* | A repository that agents can work in safely: instruction file, documented build and test commands, headless tests, review rules, architecture notes. |
| **Agentic AI Foundation (AAIF)** | A directed fund under the Linux Foundation, formed December 2025, that hosts MCP, AGENTS.md and goose. |
| **Agentic engineering** *(this library)* | Agents perform multi-step engineering work inside guardrails while humans specify, review and approve. |
| **AGENTS.md** | A plain-Markdown convention for repository instructions to coding agents, hosted by the Agentic AI Foundation. See [R14](RESEARCH_LIBRARY.md#r14-agentsmd). |
| **AI champion** | A practitioner in a team or location who coaches peers, gathers feedback and spreads good practice, usually part-time. |
| **AI policy** | The organisation's rules for acceptable AI use: approved tools, data handling, disclosure, accountability. |
| **AI-assisted engineering** *(this library)* | Individuals use AI tools within an unchanged process. |
| **AI-native organisation** *(this library)* | An organisation whose operating model is designed around human-agent collaboration. |
| **Autonomy by risk class** *(this library)* | Granting agents different permissions depending on the risk of the change. See the [framework](../TRANSFORMATION_FRAMEWORK.md#9-governance-gates-for-agent-autonomy). |
| **Autonomy ladder** *(this library)* | Rungs A0–A4 describing how much one workflow is delegated to agents: none, suggest, draft, propose, triggered. No rung lets an agent merge or deploy. See [Book 03, chapter 1](../books/03-agentic-engineering/chapters/01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow). |
| **Baseline** | Measurements taken before a change, used to judge its effect. |
| **CAIO** | Chief AI Officer: the executive accountable for AI strategy and governance. |
| **Canary (canarying)** | "A partial and time-limited deployment of a change in a service and its evaluation", comparing the canary population with a control before the rollout proceeds. See [R25](RESEARCH_LIBRARY.md#r25-canarying-releases-google-the-site-reliability-workbook-chapter-16) and [Book 03, chapter 7](../books/03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#32-progressive-delivery). |
| **Capability evaluation** | An evaluation suite asking what an agent can do that it could not before; expected to start at a low pass rate. See [R27](RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026). |
| **Change fail rate** | The share of deployments that need immediate intervention, such as a rollback or hotfix. A DORA instability metric. |
| **Change lead time** | Time from a change being committed to version control to running in production. A DORA throughput metric. Formerly "lead time for changes". |
| **Context engineering** | Curating and maintaining the information an LLM sees during inference: instructions, tools, documents, memory. See [R15](RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025). |
| **Context rot** | Degrading model recall as the context window fills. |
| **Cost per successful outcome** *(this library)* | Total AI and related cost divided by the number of accepted outcomes, such as merged and accepted changes or resolved incidents. |
| **Deployment rework rate** | The share of deployments that are unplanned and happen because of a production incident. A DORA instability metric. |
| **Design note** *(this library)* | A short, versioned decision record: context, options, decision, consequences. See [Book 03, chapter 4](../books/03-agentic-engineering/chapters/04-spec-driven-planning-requirements-and-design.md#52-design-note-lightweight-decision-record). |
| **Developer experience (DevEx)** | How developers experience their work, framed around three dimensions: feedback loops, cognitive load and flow state. See [R7](RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023) and [Book 06, chapter 2](../books/06-quality-productivity-and-roi/chapters/02-developer-productivity-and-engineering-effectiveness.md#31-through-the-devex-lens). |
| **DORA** | DevOps Research and Assessment: Google Cloud's research programme on software delivery performance. |
| **Enablement hub** *(this library)* | The central team that owns AI engineering standards, tools, training and measurement. |
| **Error budget** | The amount of unreliability a service may spend in a window: 100% minus its SLO. An error budget policy, agreed in advance, says what happens when it runs out. See [R29](RESEARCH_LIBRARY.md#r29-implementing-slos-google-the-site-reliability-workbook-chapter-2) and [Book 06, chapter 3, §7](../books/06-quality-productivity-and-roi/chapters/03-delivery-quality-testing-technical-debt-and-reliability.md#7-reliability). |
| **Escaped defect** | A defect found after release rather than before. |
| **Evaluation (evals)** | Systematic tests of model or agent output quality against defined cases and criteria. |
| **Evaluation gate** *(this library)* | A fail-closed decision rule on a workflow's regression suite, run before changing the agent setup or the workflow's rung. See [Book 03, chapter 8](../books/03-agentic-engineering/chapters/08-evaluating-agents-and-worked-example.md#5-the-evaluation-gate) and [`tools/eval_gate.py`](../tools/eval_gate.py). |
| **Failed deployment recovery time** | Time to recover from a deployment that fails and needs immediate intervention. A DORA throughput metric. |
| **Flaky test** | A test that fails and passes on the same code without any change. Its failures cannot be trusted until it is fixed. |
| **Guardrail** | A control that limits agent actions or checks agent output. |
| **Guardrail metric** *(this library)* | A scorecard metric that must not get worse beyond a stated tolerance while an outcome improves, such as change fail rate next to change lead time. Not to be confused with a guardrail on agent actions. See [Book 06, chapter 1](../books/06-quality-productivity-and-roi/chapters/01-measurement-model-adoption-and-pitfalls.md#32-three-roles). |
| **Human-in-the-loop (HITL)** | A step where a named human must approve, edit or reject agent output. |
| **KPI scorecard** *(this library)* | The outcomes, guardrails and leading indicators agreed for one scope, with baseline, current values and the decision they support. See the [template](../templates/KPI_SCORECARD.md) and [`scorecard_check.py`](../tools/scorecard_check.py). |
| **Leading indicator** *(this library)* | A metric that shows whether a change is happening (for example, tool or workflow adoption) but not whether it helped. Never reported as an outcome. See [Book 06, chapter 1](../books/06-quality-productivity-and-roi/chapters/01-measurement-model-adoption-and-pitfalls.md#32-three-roles). |
| **MCP (Model Context Protocol)** | An open protocol for connecting AI applications and agents to tools and data. See [R13](RESEARCH_LIBRARY.md#r13-model-context-protocol-mcp). |
| **Measurement layer** *(this library)* | One of the six layers Book 06 measures: tool adoption, workflow adoption, delivery, quality, experience and value. See [Book 06, chapter 1](../books/06-quality-productivity-and-roi/chapters/01-measurement-model-adoption-and-pitfalls.md#31-six-layers). |
| **Model gateway** | A central service that routes, logs, rate-limits and controls access to model providers. |
| **Multi-agent system** | Several LLM agents working on one goal, usually a lead agent delegating to sub-agents. See [Book 03, chapter 2](../books/03-agentic-engineering/chapters/02-agent-architectures-and-orchestration.md#4-single-agent-or-multiple-agents). |
| **Mutation testing** | Making small deliberate changes (mutants) to code and checking whether the tests detect them. The *mutation score* is the share of mutants detected. See [R31](RESEARCH_LIBRARY.md#r31-does-mutation-testing-improve-testing-practices-google-icse-2021). |
| **pass@k** | The likelihood that at least one of k trials of a task succeeds. See [R27](RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026). |
| **pass^k** | The probability that all k trials of a task succeed; the stricter metric, suited to unattended runs. See [R27](RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026). |
| **Pilot** | A time-boxed, measured experiment in a small number of teams. It is allowed to fail. |
| **Quality gate** | An automated or human checkpoint a change must pass. |
| **RAG (retrieval-augmented generation)** | Retrieving relevant documents and adding them to an LLM's context before it generates an answer. |
| **Regression evaluation** | An evaluation suite asking whether an agent still handles tasks it handled before; expected to stay near 100%. Every agent incident should add a task. See [R27](RESEARCH_LIBRARY.md#r27-demystifying-evals-for-ai-agents-anthropic-2026). |
| **Rework rate** *(this library)* | Distinct from DORA's deployment rework rate. The share of work that must be redone, such as changes reverted or substantially rewritten soon after merge. |
| **Service level indicator (SLI)** | A measure of the service provided, best expressed as good events divided by valid events (for example, successful requests divided by all requests). See [R29](RESEARCH_LIBRARY.md#r29-implementing-slos-google-the-site-reliability-workbook-chapter-2). |
| **Service level objective (SLO)** | A target for an SLI over a window, such as 99.9% of requests succeeding over 28 days (illustrative). See [R29](RESEARCH_LIBRARY.md#r29-implementing-slos-google-the-site-reliability-workbook-chapter-2). |
| **Shadow AI** | Use of AI tools that the organisation has not approved. |
| **SPACE** | A developer productivity framework covering Satisfaction and well-being, Performance, Activity, Communication and collaboration, Efficiency and flow. See [R6](RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021). |
| **Spec-driven development** | Making specifications the central artefact from which agents plan and implement. See [R17](RESEARCH_LIBRARY.md#r17-github-spec-kit-spec-driven-development). |
| **Technical debt** | The future cost of shortcuts or deferred work in code, design or dependencies, paid as slower or riskier change later. See [R32](RESEARCH_LIBRARY.md#r32-dora-capability-code-maintainability). |
