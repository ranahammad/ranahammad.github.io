# Chapter 2: Agent Architectures, Orchestration and When *Not* to Use Multiple Agents

> **Evidence classes:** the distinction between workflows and agents, and the five workflow patterns, come from Anthropic's published guidance (**E2**, vendor guidance; [R16](../../../resources/RESEARCH_LIBRARY.md#r16-building-effective-agents-anthropic-2024)). The cost and fit of multi-agent systems are described by two practitioner sources that build them: Anthropic's account of its multi-agent research system ([R23](../../../resources/RESEARCH_LIBRARY.md#r23-how-we-built-our-multi-agent-research-system-anthropic-2025); token figures in [C-12](../../../resources/CLAIM_REGISTER.md)) and Cognition's argument against multi-agent designs ([R24](../../../resources/RESEARCH_LIBRARY.md#r24-dont-build-multi-agents-cognition-2025)). Both are **E2**: vendor engineering accounts, not independent studies. The decision guide and orchestration controls are **E3, recommended**.
>
> Covers planned topics 5 (agent architectures), 6 (multi-agent systems) and 7 (agent orchestration). Tool and MCP integration is in [chapter 6, §2](06-security-tools-and-approval-gates.md#2-tool-and-mcp-access-governance).

## Executive summary

Most engineering teams do not need to design agent architectures: they use coding agents built by vendors. They do need to decide **how agents are arranged around their work**: one agent or several, a fixed workflow or an open-ended loop, a person orchestrating or a program doing it. Those choices drive cost, reviewability and risk more than the choice of model.

The best published guidance points the same way: **start with the simplest arrangement that works and add complexity only when it measurably helps** ([R16](../../../resources/RESEARCH_LIBRARY.md#r16-building-effective-agents-anthropic-2024)). Multi-agent systems can help on broad, parallel, read-heavy work such as research. They cost much more: in Anthropic's own research system, multi-agent runs used about 15 times as many tokens as chat interactions ([C-12](../../../resources/CLAIM_REGISTER.md)). They also fit poorly where agents must share context or depend on each other's decisions, which describes most coding tasks ([R23](../../../resources/RESEARCH_LIBRARY.md#r23-how-we-built-our-multi-agent-research-system-anthropic-2025), [R24](../../../resources/RESEARCH_LIBRARY.md#r24-dont-build-multi-agents-cognition-2025)).

This chapter's default for engineering work is therefore: **one agent per task, one task per branch and PR, a human as the orchestrator**, with parallelism across *independent* tasks rather than inside one task.

## 1. Objectives

After this chapter, a tech lead or platform engineer can:

1. tell a predefined workflow from an agent, and pick the right one for a job;
2. recognise the five common workflow patterns and their engineering uses;
3. decide, with a short guide, whether a task justifies more than one agent;
4. run several agents in parallel safely, with isolation, budgets and stop conditions.

## 2. Building blocks

| Block | What it is | Engineering example | Where governed |
| --- | --- | --- | --- |
| **Model** | The LLM that reasons and writes | Whatever the approved coding tool uses | Book 05 (planned); approved tool list (Book 02 D2.1) |
| **Tools** | Functions the model can call to read or change the world | File edit, shell, test runner, code search, ticket system, MCP servers | [Chapter 6, §2](06-security-tools-and-approval-gates.md#2-tool-and-mcp-access-governance) |
| **Context** | What the model sees: instructions, task, code, results | Instruction file, task brief, retrieved files | [Chapter 3](03-context-repositories-and-standards.md) |
| **Loop** | Call the model, run the tool it asks for, feed back the result, repeat until done | A coding agent iterating until tests pass | Sections 4 and 5 |
| **Stop conditions** | When the loop must end | Tests pass; budget spent; two failed attempts; a boundary reached | Section 5 |

## 3. Workflows versus agents

Anthropic draws a line that is useful for engineering decisions ([R16](../../../resources/RESEARCH_LIBRARY.md#r16-building-effective-agents-anthropic-2024)):

- **Workflows** are systems where LLMs and tools are orchestrated through *predefined code paths*.
- **Agents** are systems where the LLM *dynamically directs its own process and tool use*.

Agentic systems often trade latency and cost for better task performance, so the same source recommends finding the simplest solution possible and increasing complexity only when needed.

### 3.1 The five workflow patterns

Pattern names are from [R16](../../../resources/RESEARCH_LIBRARY.md#r16-building-effective-agents-anthropic-2024). The engineering examples and the "use when" guidance are this playbook's (**E3**).

| Pattern | How it works | Engineering example | Use when |
| --- | --- | --- | --- |
| **Prompt chaining** | Fixed steps in sequence; each step's output feeds the next, with checks between steps | Spec → acceptance criteria → test skeletons | The task splits cleanly into known steps |
| **Routing** | Classify the input, then send it to a specialised path | Triage incoming bug reports by component and severity | Inputs fall into distinct categories that need different handling |
| **Parallelisation** | Run independent subtasks at once, or the same task several times, and combine | Several reviewers each checking one concern (security, tests, conventions) on the same PR | Subtasks are truly independent, or several independent opinions help |
| **Orchestrator-workers** | A central LLM breaks the task down at run time and delegates to workers | Mapping which modules a cross-cutting change will touch | The subtasks cannot be known in advance |
| **Evaluator-optimizer** | One step generates, another evaluates against criteria, in a loop | Draft a change, run the tests and linters, revise until they pass | There are clear, checkable evaluation criteria |

A **coding agent** in a single session is effectively the last pattern with real tools: it writes, runs the tests, reads the result and revises. That is why tests and linters (the evaluator) matter so much ([chapter 5, §4](05-build-test-and-review.md#4-testing-and-validation)).

### 3.2 Choosing between them

| Prefer a **workflow** when | Prefer an **agent** when |
| --- | --- |
| The steps are known and stable | The path depends on what is found along the way |
| Predictability and auditability matter most | Flexibility matters more than predictability |
| The job runs often and must be cheap | The job is occasional and its value justifies extra cost |
| Examples: release notes, dependency update PRs, PR summary | Examples: a bug fix, a feature slice, an incident diagnosis |

For triggered work (autonomy rung A4, [chapter 1, §5](01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow)), prefer a workflow wrapped around an agent: a fixed trigger, a fixed scope and a fixed output (a PR or a report), with the agent only doing the open-ended part.

## 4. Single agent or multiple agents?

### 4.1 What the sources say

| Source | Finding | Limits |
| --- | --- | --- |
| Anthropic, multi-agent research system ([R23](../../../resources/RESEARCH_LIBRARY.md#r23-how-we-built-our-multi-agent-research-system-anthropic-2025)) | Agents used about 4× the tokens of chat interactions, and multi-agent systems about 15× ([C-12](../../../resources/CLAIM_REGISTER.md)). Domains that need all agents to share the same context, or that involve many dependencies between agents, are not a good fit today. Most coding tasks involve fewer truly parallelisable tasks than research. | One vendor's internal system, for research tasks, June 2025. Figures are the vendor's own, not independently measured. |
| Cognition, *Don't Build Multi-Agents* ([R24](../../../resources/RESEARCH_LIBRARY.md#r24-dont-build-multi-agents-cognition-2025)) | Two principles: share context, including full agent traces, not just individual messages; and actions carry implicit decisions, so conflicting decisions carry bad results. The simplest way to follow them is a single-threaded linear agent. | A practitioner argument from a coding-agent vendor, June 2025, not an experiment. |

The two sources disagree on the *conclusion* for research, but agree on the *mechanism*: when parallel agents must make interdependent decisions without seeing each other's full context, their outputs conflict. Code is full of interdependent decisions: names, interfaces, error handling and data shapes.

### 4.2 Decision guide

> **E3, recommended.** Start at the top; the first "no" usually ends the case for multiple agents.

```mermaid
flowchart TD
    A[New task] --> B{Can one agent do it<br/>within its context?}
    B -->|yes| S[Single agent]
    B -->|no| C{Can it be split into<br/>independent tasks?}
    C -->|no| R[Re-plan: smaller slices<br/>chapter 4]
    C -->|yes| D{Do the parts share<br/>decisions or interfaces?}
    D -->|yes| R
    D -->|no| E{Is the extra cost<br/>justified by the value?}
    E -->|no| S2[Single agent, run in sequence]
    E -->|yes| P[Parallel agents,<br/>one task and branch each,<br/>human merges results]
```

*How to read it:* most coding work ends at "single agent" or "re-plan". Parallel agents are justified when the parts are independent (separate modules, separate repositories, separate tickets), the interfaces between them are fixed before work starts, and someone has decided the extra cost is worth it.

### 4.3 Where more than one agent does help in engineering

| Use | Why it works | Control |
| --- | --- | --- |
| **Read-only sub-agents** that search the codebase or documentation and return a short summary | Keeps the main agent's context small (context engineering, [R15](../../../resources/RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025)); no conflicting writes | Read-only tools; summary is returned, not raw output |
| **Independent reviewers** on one PR (security, tests, conventions) | Parallel opinions on the same artefact; no writes | Advisory only; never counts as an approval ([chapter 5, §6.5](05-build-test-and-review.md#65-code-review-the-agent-as-reviewer)) |
| **Parallel agents on independent tickets** | Different tasks, branches and PRs; no shared decisions | One agent, one branch, one PR; normal approval per risk class |
| **Generate, then evaluate** (a second agent or deterministic checks) | The evaluator-optimizer pattern; criteria are explicit | Deterministic checks (tests, linters, the [approval check](../../../tools/approval_check.py)) outrank model judgement |

## 5. Orchestration in practice

In most engineering organisations today, **a person is the orchestrator**: an engineer delegates tasks to one or more agents, checks their plans, and integrates their results. Programmatic orchestration (a system that dispatches tasks to agents) is an option for triggered workflows (rung A4), with the same controls.

### 5.1 Orchestration controls

| Control | Rule | Why |
| --- | --- | --- |
| **Isolation** | Each agent task runs in its own branch and working copy (or sandbox), with its own PR | Parallel agents cannot overwrite each other; each change is reviewable alone |
| **Scope** | The task brief names files in and out of scope ([template](../../../templates/AGENT_TASK_BRIEF.md)) | Limits the blast radius; makes review possible |
| **Budget** | A cap on time, tokens or cost, and on attempts, per task | Loops can run long and expensive without converging |
| **Stop conditions** | Stop on success criteria met, budget spent, two failed attempts, or reaching a boundary (sensitive path, missing permission) | "Stop and rethink after two failed attempts" ([chapter 5, §3](05-build-test-and-review.md#3-code-generation-working-rules)) |
| **Interfaces first** | When parallel tasks touch shared interfaces, a human fixes the interface before work starts | Removes the implicit, conflicting decisions that [R24](../../../resources/RESEARCH_LIBRARY.md#r24-dont-build-multi-agents-cognition-2025) warns about |
| **Traceability** | Keep each agent's plan, tool calls and results with the PR or in logs | Review, incident analysis and evaluation ([chapter 6, §1](06-security-tools-and-approval-gates.md#1-security-threat-model-for-coding-agents)) |
| **Human integration** | A human merges, in an order they choose, each PR approved per its risk class | Agents never approve or merge |
| **Kill switch** | Platform can stop all agent runs and revoke their tokens | Containment during an incident ([chapter 6](06-security-tools-and-approval-gates.md)) |

### 5.2 How many agents can one engineer run?

There is no reliable public benchmark for this, and this playbook does not propose one. The practical limit is **review capacity**, not agent capacity: every parallel task produces a PR that a human must check. Start with one agent per engineer, add a second only when review wait time and rework stay flat, and track both (Book 02 D4.5).

## 6. Anti-patterns

| Anti-pattern | Why it hurts | Instead |
| --- | --- | --- |
| A "team" of role-play agents (architect agent, developer agent, tester agent) on one feature | Each makes implicit decisions the others cannot see; outputs conflict; cost multiplies | One agent per slice; humans hold the roles that decide |
| Splitting one change across parallel agents | Shared names, interfaces and data shapes diverge | Re-plan into independent slices, or run in sequence |
| Agents reviewing and approving each other's work | Removes human accountability | AI review is advisory; humans approve per risk class |
| No budget or stop condition | Long, expensive loops that do not converge | Caps and stop conditions per task (section 5.1) |
| Choosing a complex architecture before trying a single agent | Cost and failure modes without proven benefit | Start simple; add complexity only with measured benefit ([R16](../../../resources/RESEARCH_LIBRARY.md#r16-building-effective-agents-anthropic-2024)) |

## 7. Who does what

| Role | Responsibility |
| --- | --- |
| Developer | Orchestrates their own agent tasks; one task, one branch, one PR; integrates results |
| Tech lead | Fixes shared interfaces before parallel work; approves the use of parallel agents for a workflow |
| Architect | Owns any programmatic orchestration design; documents its patterns and stop conditions |
| Platform / DevOps engineer | Provides isolated working environments, budgets, logging and the kill switch |
| Engineering manager | Matches the number of parallel agent tasks to review capacity |
| Finance or enablement hub | Tracks AI usage cost per workflow (Book 02 D7.3) |

## 8. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Cost growth from multi-agent or long-running loops | Budgets per task; cost per successful outcome tracked per workflow |
| Conflicting changes from parallel agents | Isolation; interfaces first; human integration |
| Untraceable decisions | Keep plans and tool traces with the PR |
| Review overload | Limit parallel tasks by review capacity (section 5.2) |
| Over-engineering the agent setup | Default to a single agent; require evidence before adding agents |

## 9. KPIs

- Cost per successful outcome per workflow (total AI and related cost divided by accepted outcomes; see the [glossary](../../../resources/GLOSSARY.md))
- Share of agent tasks stopped by a budget or stop condition, and why
- Merge conflicts and rework between parallel agent PRs
- Review wait time as the number of parallel agent tasks changes

## 10. Checklist

- [ ] The default is one agent per task, one task per branch and PR
- [ ] Any use of multiple agents passed the decision guide (section 4.2), with the reason recorded
- [ ] Every agent task has a scope, a budget and stop conditions
- [ ] Shared interfaces are fixed by a human before parallel work starts
- [ ] Plans and tool traces are kept with the PR or in logs
- [ ] A human integrates and merges; no agent approves
- [ ] A kill switch exists and has been tested

## 11. References

- [R15](../../../resources/RESEARCH_LIBRARY.md#r15-effective-context-engineering-for-ai-agents-anthropic-2025) Effective context engineering for AI agents (sub-agents, attention budget)
- [R16](../../../resources/RESEARCH_LIBRARY.md#r16-building-effective-agents-anthropic-2024) Building effective agents (workflows versus agents; the five patterns)
- [R23](../../../resources/RESEARCH_LIBRARY.md#r23-how-we-built-our-multi-agent-research-system-anthropic-2025) How we built our multi-agent research system
- [R24](../../../resources/RESEARCH_LIBRARY.md#r24-dont-build-multi-agents-cognition-2025) Don't Build Multi-Agents
- [Chapter 6, §2](06-security-tools-and-approval-gates.md#2-tool-and-mcp-access-governance) Tool and MCP access governance
