# Interview Guide

For the AI-native engineering maturity assessment ([Book 02](../books/02-ai-maturity-assessment/README.md)). Each interview runs 45–60 minutes. Sub-capability IDs show what each question informs.

## Ground rules (read out at the start)

> "This is an assessment of how the organisation works, not of you. Notes are not attributed to individuals, and quotes are anonymised. You can skip any question. I may ask to see something, such as a document, dashboard or repository setting, so we can base findings on evidence."

Do not record audio without explicit consent. Don't ask for, or note, client-confidential details beyond what is needed.

## Interview record

| Field | Value |
| --- | --- |
| Interview ID (no names) | e.g. U2-EL-03 |
| Unit | |
| Role group | EX / EL / ENG / SEC / PM / PLT / COM |
| Date / interviewer | |
| Evidence shown (refs) | |
| Key observations by sub-capability | |
| Disagreements with other sources | |

## Opening questions (all groups, 5 minutes)

1. What does your role involve, and how much do you work with engineering teams?
2. In one sentence, how would you describe AI use in engineering here today?
3. What is the biggest opportunity, and the biggest worry?

## Executives and sponsor (EX)

| Question | Informs |
| --- | --- |
| What do you want AI to do for the business in the next 12 months? How would you know it worked? | D1.1, D1.2, D7.4 |
| Who owns AI in engineering? What budget is committed? | D1.3 |
| What are clients or users asking for? Are AI features part of what you sell or build? | D1.4, D9.1 |
| How have you communicated the effect of AI on roles and jobs? | D8.3 |
| Has any AI initiative been evaluated against a baseline? What happened? | D7.4 |
| Which risks would make you stop an AI initiative? | D2.4, D2.5 |
| *(Services firms)* How might AI change your pricing, staffing model or IP position? | D9.4 |

## Engineering leaders: heads, managers, tech leads (EL)

| Question | Informs |
| --- | --- |
| Walk me through how a feature gets from ticket to production. Where does AI help today? | D4.1, D4.3 |
| Show me a recent PR that involved AI. Who reviewed it, and how? | D6.2, D2.4 |
| Which changes would you never let an agent make without senior review? Is that written down or enforced? | D2.4 |
| How long do PRs wait for review? Has that changed with AI? | D4.5 |
| How do you coach your team on AI? Do you use the tools yourself? | D3.3 |
| How do junior engineers learn fundamentals when AI writes routine code? | D3.4 |
| What do you measure about delivery and quality? Can you show me? | D7.1, D7.2 |
| How consistent is AI practice across teams and locations? | D8.4 |
| Who are the go-to people for AI in your area? | D8.2 |

## Engineers (ENG), individual or small groups

| Question | Informs |
| --- | --- |
| Which AI tools do you use, for what, and how often? Any you use that aren't approved? *(Reassure: findings are aggregated.)* | D2.1, D4.1, D8.1 |
| Show me how you'd use an agent on a typical task, and how you check its output. | D3.2, D6.2 |
| Does the repository give the AI enough context? What's missing? | D4.2, D5.5 |
| What data would you never paste into an AI tool? Where did you learn that? | D2.2 |
| What slows you down most: review, CI, environments, unclear specs? | D4.5, D5.1, D6.1 |
| Has AI changed how your team works, or just how fast you type? | D8.1 |
| Do you feel safe raising concerns about AI-generated code or risk? | D8.3 |

## Security, legal and compliance (SEC)

| Question | Informs |
| --- | --- |
| Show me the AI policy and the approved tools. How are new tools approved? | D2.1 |
| What data may go to which AI tools? Is that enforced technically? | D2.2 |
| What do client contracts say about AI tools, code confidentiality and data residency? Is there a register? | D2.3, D9.3 |
| How do you approve agent access to client code or environments? | D2.3, D5.3 |
| Is there a threat model for AI agents (prompt injection, excessive permissions, secrets)? | D6.3 |
| Which external frameworks or regulations are you aligning to? Is there a gap assessment? | D2.5 |

## Product and delivery leads (PM)

| Question | Informs |
| --- | --- |
| How are AI product features chosen and evaluated? | D1.4 |
| Show me a recent ticket or specification. Could an agent implement it, and a reviewer verify it? | D4.2 |
| How do you balance delivery speed with quality and user value? | D1.4, D7.2 |

## Platform and DevOps (PLT)

| Question | Informs |
| --- | --- |
| Show me the path from commit to production. What is self-service? | D5.1 |
| How do people access AI tools: personal accounts or SSO? Where is usage logged? | D5.2, D7.3 |
| Which tool integrations do agents have (e.g. MCP servers)? Who approves them, and what permissions do they have? | D5.3 |
| What delivery metrics can you produce? Show me. | D7.1 |
| How fast is CI feedback? What blocks merges? | D6.1 |

## Commercial and sales (COM), only if D9 applies

| Question | Informs |
| --- | --- |
| What are clients asking about AI in sales, renewals and RFPs? | D9.1 |
| Do you have, or plan, AI-enabled offerings? What stage are they at? | D9.2 |
| How do proposals and contracts describe AI use? | D9.3 |
| How might AI change pricing and staffing models? | D9.4 |

## Closing (all groups, 5 minutes)

1. If you could change one thing about how we use AI, what would it be?
2. Is there anything I should have asked but didn't?
3. Who else should I speak to, or what else should I look at?
