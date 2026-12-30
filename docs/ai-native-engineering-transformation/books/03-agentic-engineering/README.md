# Book 03: Agentic Engineering and AI-Native SDLC (flagship)

**Purpose:** Explain how engineering organisations redesign software development around AI agents and human-agent collaboration.

**Status:** **Draft complete, v0.7** (29 December 2026). All eight chapters are written and merged: PR A (chapters 3, 5 and 6, six templates, the approval check), PR B1 (chapters 1, 2 and 4) and PR B2 (chapters 7 and 8, the worked end-to-end example, the evaluation plan template and the evaluation gate). PR B2 was merged on Rana's approval before its independent review; that review is pending.

> **Evidence classes:** workflows, standards and approval rules are **E3, recommended**. The autonomy ladder (chapter 1) is **E5, author-proposed**. Workflow patterns and multi-agent trade-offs (chapter 2) and spec-driven development (chapter 4) are **E2, emerging**, from cited vendor and project sources. Canary releases and blameless postmortems (chapter 7) are **E1, established** (Google SRE). Agent evaluation vocabulary (chapter 8) is **E2**; the evaluation gate is **E3, provisional**. The worked example (chapter 8) is **fictional and illustrative**. Rules and standards are the author's design, grounded in cited sources. The risk classification and approval requirements are **provisional** and should be calibrated in real use.

## Executive summary

Agentic engineering moves the constraint from writing code to specifying and verifying it. This book gives teams:
- the repository context agents need;
- one lifecycle for agent-produced changes, with explicit human checkpoints;
- six practical workflows;
- a threat model and tool governance for agents;
- **human approval gates by risk class, enforced by a fail-closed check;**
- how the SDLC changes stage by stage, and an autonomy ladder for moving one workflow at a time;
- a default agent arrangement (one agent per task, a human orchestrating) and a guide for when more agents are justified;
- a spec-driven flow from idea to agent-ready task briefs;
- CI/CD, release and incident rules in which agents never deploy or remediate production;
- **an internal evaluation set per workflow, with a fail-closed evaluation gate;**
- a worked example that follows one fictional feature through every chapter, including an incident.

## Minimum assumptions

Books 01 (strategy and governance) and 05 (platform) are not yet written, so this book does not block on them. It assumes only:
- an AI acceptable-use policy and approved tool list exist (Book 02 D2.1);
- data is classified as public, internal, confidential or restricted (D2.2);
- company identity is used for agents and people (D5.2);
- version control with branch protection is in place (D4.4, D2.4).

These are restated where they matter, in [chapter 6](chapters/06-security-tools-and-approval-gates.md#minimum-assumptions-books-01-and-05-are-not-yet-written).

## Chapters

| # | Chapter | Planned topics covered | Status |
| --- | --- | --- | --- |
| 1 | [From traditional to agentic SDLC](chapters/01-from-traditional-to-agentic-sdlc.md) | 1–4 | ✅ PR B1 |
| 2 | [Agent architectures, orchestration and when *not* to use multiple agents](chapters/02-agent-architectures-and-orchestration.md) | 5–7 | ✅ PR B1 |
| 3 | [Context, repositories and coding standards for agents](chapters/03-context-repositories-and-standards.md) | 9, 24, 26 | ✅ |
| 4 | [Spec-driven planning, requirements and design](chapters/04-spec-driven-planning-requirements-and-design.md) | 10–13 | ✅ PR B1 |
| 5 | [Build, test and review with agents](chapters/05-build-test-and-review.md) | 14–16; workflows for features, bugs, refactoring, tests, review and docs | ✅ |
| 6 | [Security, tool access (MCP) and human approval gates](chapters/06-security-tools-and-approval-gates.md) | 8, 17, 21 | ✅ |
| 7 | [CI/CD, deployment, monitoring and failure handling](chapters/07-cicd-deployment-monitoring-and-failure-handling.md) (includes the incident investigation workflow) | 18–20, 23 | ✅ PR B2 |
| 8 | [Evaluating agents, team playbooks and a worked end-to-end example](chapters/08-evaluating-agents-and-worked-example.md) | 22, 25, 27 | ✅ PR B2 |

## Templates and tools

| Artefact | Purpose |
| --- | --- |
| [Agent instructions template](../../templates/AGENT_INSTRUCTIONS_TEMPLATE.md) | Repository instruction file (e.g. AGENTS.md) |
| [Feature spec](../../templates/FEATURE_SPEC.md) | Spec an agent can implement and a reviewer can verify |
| [Agent task brief](../../templates/AGENT_TASK_BRIEF.md) | One task, one PR |
| [AI-assisted PR checklist](../../templates/AI_PR_CHECKLIST.md) | Disclosure and verification evidence |
| [Tool and MCP access register](../../templates/TOOL_ACCESS_REGISTER.md) | Governance of every agent tool |
| [Agent incident review](../../templates/AGENT_INCIDENT_REVIEW.md) | Blameless review of agent-related incidents |
| [Agent evaluation plan](../../templates/AGENT_EVALUATION_PLAN.md) | Evaluation set and gate for one agent workflow |
| [`tools/approval_check.py`](../../tools/approval_check.py) + [examples](../../tools/examples/README.md) | Fail-closed approval check by risk class (exit 0 pass, 1 fail, 2 invalid) |
| [`tools/eval_gate.py`](../../tools/eval_gate.py) + [examples](../../tools/examples/README.md#evaluation-gate-examples-fictional) | Fail-closed evaluation gate on a workflow's regression suite (exit 0 pass, 1 fail, 2 invalid) |

## Relationship to the AI Engineering Playbook

The author's practitioner protocol ([AI Engineering Playbook](https://github.com/ranahammad/ai-engineering-playbook), currently private) covers an individual engineer's session with an agent in more depth. This book is the team and organisation layer, and references that protocol rather than duplicating it.

## Original planned topic list (for traceability)

1. Evolution of software development
2. Traditional SDLC
3. AI-assisted SDLC
4. Agentic engineering
5. Agent architectures
6. Multi-agent systems
7. Agent orchestration
8. MCP and tool integrations
9. Context engineering
10. Specification-driven development
11. AI-assisted planning
12. Requirements analysis
13. Architecture design
14. Code generation
15. Testing and validation
16. Code review
17. Security reviews
18. CI/CD integration
19. Deployment
20. Monitoring and feedback
21. Human-in-the-loop workflows
22. Agent evaluation
23. Failure handling
24. Repository architecture for agents
25. Engineering playbooks
26. AI coding standards
27. Practical implementation examples

## Standard sections (every book)

Each book will also include: executive summary, objectives, detailed chapters, practical implementation guidance, who does what, how to execute, required resources, recommended tools, practical examples, benefits, risks and mitigation, kpis, checklists, references, further reading, glossary.

## Related

- [Master README](../../README.md)
- [Transformation framework](../../TRANSFORMATION_FRAMEWORK.md)
- [Research library](../../resources/RESEARCH_LIBRARY.md)
