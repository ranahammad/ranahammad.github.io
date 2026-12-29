# Agent Incident Review Template

Use this for any incident or near-miss in which an AI agent or agent workflow contributed, for example a defect that reached production, a security finding, an unexpected tool action or data exposure. Run it **blamelessly**: the aim is to fix the system (context, controls, gates), not to blame a person or a tool. Guidance: [Book 03, chapter 7, §6](../books/03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#6-incident-investigation-workflow) (investigation, review triggers and how to route actions) and [chapter 6](../books/03-agentic-engineering/chapters/06-security-tools-and-approval-gates.md#12-security-review-checklist-per-agent-workflow) (security controls).

| Field | Value |
| --- | --- |
| Incident ID / date | |
| Severity | |
| Workflow and agent involved | |
| Change(s) involved (PR, risk class, approval-check result) | |
| Reviewer(s) / facilitator | |
| Data involved (classification; client data?) | |

## 1. What happened
*Timeline: facts only, with timestamps.*

## 2. Impact
*Users, clients, data, cost, time to detect, time to contain.*

## 3. How the agent contributed
- What input did the agent act on? Was any of it untrusted (issue text, web content, logs)?
- Which tools and permissions did it use? Were they in the [tool access register](TOOL_ACCESS_REGISTER.md)?
- Was the risk class correct? Which human checkpoints did the change pass?

## 4. Why the controls didn't stop it
| Control | Expected | What happened | Gap |
| --- | --- | --- | --- |
| Context (instruction file, brief) | | | |
| Permissions and tools | | | |
| Automated gates | | | |
| AI review | | | |
| Human approval | | | |

## 5. Actions
| Action | Type (context / control / gate / evaluation / training / tool) | Owner | Due |
| --- | --- | --- | --- |
| | | | |

- [ ] A regression task reproducing this incident has been added to the workflow's [evaluation set](AGENT_EVALUATION_PLAN.md), or the reason it cannot be is recorded

## 6. Lessons to share
*What other teams should change. Share through the community of practice, anonymised as needed.*
