# Glossary

Terms used consistently across the library. Definitions marked *(this library)* are working definitions for this playbook, not industry-standard definitions.

| Term | Definition |
| --- | --- |
| **AGENTS.md** | A plain-Markdown convention for repository instructions to coding agents, hosted by the Agentic AI Foundation. See [R14](RESEARCH_LIBRARY.md#r14-agentsmd). |
| **Agent** | An LLM that uses tools in a loop to achieve a goal, with some autonomy over its steps. See [R15](RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025). |
| **Agent-ready repository** *(this library)* | A repository that agents can work in safely: instruction file, documented build and test commands, headless tests, review rules, architecture notes. |
| **Agentic AI Foundation (AAIF)** | A directed fund under the Linux Foundation, formed December 2025, that hosts MCP, AGENTS.md and goose. |
| **Agentic engineering** *(this library)* | Agents perform multi-step engineering work inside guardrails while humans specify, review and approve. |
| **AI-assisted engineering** *(this library)* | Individuals use AI tools within an unchanged process. |
| **AI champion** | A practitioner in a team or location who coaches peers, gathers feedback and spreads good practice, usually part-time. |
| **AI-native organisation** *(this library)* | An organisation whose operating model is designed around human-agent collaboration. |
| **AI policy** | The organisation's rules for acceptable AI use: approved tools, data handling, disclosure, accountability. |
| **Autonomy by risk class** *(this library)* | Granting agents different permissions depending on the risk of the change. See the [framework](../TRANSFORMATION_FRAMEWORK.md#9-governance-gates-for-agent-autonomy). |
| **Baseline** | Measurements taken before a change, used to judge its effect. |
| **CAIO** | Chief AI Officer: the executive accountable for AI strategy and governance. |
| **Change failure rate** | The share of deployments that cause a failure needing remediation. A DORA metric. |
| **Context engineering** | Curating and maintaining the information an LLM sees during inference: instructions, tools, documents, memory. See [R15](RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025). |
| **Context rot** | Degrading model recall as the context window fills. |
| **Cost per successful outcome** *(this library)* | Total AI and related cost divided by the number of accepted outcomes, such as merged and accepted changes or resolved incidents. |
| **DORA** | DevOps Research and Assessment: Google Cloud's research programme on software delivery performance. |
| **Enablement hub** *(this library)* | The central team that owns AI engineering standards, tools, training and measurement. |
| **Escaped defect** | A defect found after release rather than before. |
| **Evaluation (evals)** | Systematic tests of model or agent output quality against defined cases and criteria. |
| **Guardrail** | A control that limits agent actions or checks agent output. |
| **Human-in-the-loop (HITL)** | A step where a named human must approve, edit or reject agent output. |
| **Lead time for changes** | Time from code commit to running in production. A DORA metric. |
| **MCP (Model Context Protocol)** | An open protocol for connecting AI applications and agents to tools and data. See [R13](RESEARCH_LIBRARY.md#r13-model-context-protocol-mcp). |
| **Model gateway** | A central service that routes, logs, rate-limits and controls access to model providers. |
| **Pilot** | A time-boxed, measured experiment in a small number of teams. It is allowed to fail. |
| **Quality gate** | An automated or human checkpoint a change must pass. |
| **RAG (retrieval-augmented generation)** | Retrieving relevant documents and adding them to an LLM's context before it generates an answer. |
| **Rework rate** | The share of work that must be redone, such as changes reverted or substantially rewritten soon after merge. |
| **Shadow AI** | Use of AI tools that the organisation has not approved. |
| **SPACE** | A developer productivity framework covering Satisfaction and well-being, Performance, Activity, Communication and collaboration, Efficiency and flow. See [R6](RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021). |
| **Spec-driven development** | Making specifications the central artefact from which agents plan and implement. See [R17](RESEARCH_LIBRARY.md#r17-github-spec-kit-spec-driven-development). |
