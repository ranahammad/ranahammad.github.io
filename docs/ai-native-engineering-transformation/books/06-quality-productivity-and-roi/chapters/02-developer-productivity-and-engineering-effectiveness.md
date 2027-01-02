# Chapter 2: Developer Productivity and Engineering Effectiveness

> **Evidence classes:** the five SPACE dimensions and the advice to measure several of them, including perception, are **E1** ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)). The three developer experience dimensions (feedback loops, cognitive load, flow state) are **E1** ([R7](../../../resources/RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023)). The gap between perceived and measured speed comes from one randomised trial in a narrow setting (**E1 method**, [C-04](../../../resources/CLAIM_REGISTER.md)); perceptions of productivity and trust come from surveys (**E2**, self-report; [C-06](../../../resources/CLAIM_REGISTER.md), [C-15](../../../resources/CLAIM_REGISTER.md)). How AI shifts the work (section 3) is **E3**, built on [Book 03](../../03-agentic-engineering/README.md). The starter survey items (section 5.2) are **E5, author-proposed and not a validated instrument.** The thresholds in this chapter are **assumptions to calibrate, not benchmarks.**
>
> Covers planned topics 2 (developer productivity) and 3 (engineering effectiveness).

## Executive summary

"Are our developers more productive with AI?" is the question sponsors ask first, and the one that is easiest to answer badly. This chapter answers it at the level where the evidence holds up: the team, measured across several dimensions, with perception and system data side by side.

- **Productivity is not one number.** SPACE describes five dimensions: satisfaction and well-being, performance, activity, communication and collaboration, and efficiency and flow. Measure at least three, including at least one perceptual measure ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)).
- **AI moves effort; it does not only remove it.** With agents, less time goes into writing code and more into specifying, reviewing and verifying it ([Book 03, chapter 1, §4](../../03-agentic-engineering/chapters/01-from-traditional-to-agentic-sdlc.md#4-what-actually-shifts-the-constraint)). A measure that sees only authoring will overstate the gain.
- **Ask developers, and check what they say.** Surveys are essential for developer experience ([R7](../../../resources/RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023)), but perceived speed can diverge sharply from measured speed ([C-04](../../../resources/CLAIM_REGISTER.md)). When the two disagree, investigate before reporting either.
- **Engineering effectiveness is the team's result over time,** not any individual's output. It shows up in the flow of work through review and delivery, and in the delivery and quality layers of the scorecard.

## 1. Objectives

After this chapter, a team can:

1. describe productivity across SPACE dimensions and choose measures for at least three;
2. identify where AI shifts effort in its own workflow, and measure the new costs as well as the savings;
3. run a short, anonymous developer experience survey and use the results;
4. measure the flow of work through review, at team level;
5. reconcile survey results with system data before reporting either.

## 2. What "productivity" means in this playbook

Developer productivity here is **a team's ability to deliver valuable, working software sustainably**. It is judged on several dimensions at once, over time, against the team's own baseline.

SPACE sets out five myths that this definition avoids ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)):

| Myth (SPACE) | What it means for AI measurement |
| --- | --- |
| Productivity is all about developer activity | More generated code, prompts or PRs is not more productivity |
| Productivity is only about individual performance | Agent work moves effort between people (author to reviewer); only the team view captures both |
| One productivity metric can tell us everything | A single "AI uplift" figure hides the trade-offs |
| Productivity measures are useful only for managers | Teams use the same data to fix their own bottlenecks |
| Productivity is only about engineering systems and developer tools | Policy, review norms and trust shape results as much as the tools do |

SPACE also notes that "metrics shape behavior" ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)). Choose measures you would be content to see a team optimise for.

## 3. How AI shifts the work

[Book 03](../../03-agentic-engineering/chapters/01-from-traditional-to-agentic-sdlc.md#4-what-actually-shifts-the-constraint) argues that agentic engineering moves the constraint from writing code to specifying and verifying it. For measurement, this means some costs fall and others rise:

| Effort that tends to fall | Effort that tends to rise | Measure both with |
| --- | --- | --- |
| Writing routine code and tests | Writing specs and task briefs ([Book 03, chapter 4](../../03-agentic-engineering/chapters/04-spec-driven-planning-requirements-and-design.md)) | Time from ticket ready to first PR, *and* clarification rounds per ticket |
| Searching unfamiliar code | Reviewing more, larger or less familiar changes ([Book 03, chapter 5, §5](../../03-agentic-engineering/chapters/05-build-test-and-review.md#5-code-review-at-agent-speed)) | Review wait time and review load per reviewer, at team level |
| Boilerplate documentation | Verifying agent output and correcting it | Share of agent PRs merged without major rework |
| Waiting for a colleague to explain code | Switching between parallel agent sessions | Interruptions and flow items in the survey |

Which column dominates depends on the team, the codebase and the workflow. That is why this playbook measures teams against their own baseline rather than quoting a general uplift figure.

### 3.1 Through the DevEx lens

DevEx frames developer experience around three dimensions ([R7](../../../resources/RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023)). Each is affected by AI in both directions:

| Dimension (DevEx) | Possible improvement with AI | Possible degradation with AI | Example system measure |
| --- | --- | --- | --- |
| **Feedback loops:** "the speed and quality of responses to actions performed" | Fast answers about code; quick first drafts | More PRs waiting for the same reviewers; CI queues grow with change volume ([Book 03, chapter 7, §2.3](../../03-agentic-engineering/chapters/07-cicd-deployment-monitoring-and-failure-handling.md#23-capacity-more-changes-same-pipeline)) | Median time to first review (Book 02 Q4.5a); CI duration and queue time |
| **Cognitive load:** "the amount of mental processing required for a developer to perform a task" | Less effort on unfamiliar syntax or APIs | Reviewing code nobody on the team wrote; checking output that is plausible but wrong | Review time per changed line is a weak proxy; rely on the survey |
| **Flow state:** being "fully immersed" in the work | Fewer small blockers | Context switching between agent sessions, review requests and prompts | Survey; meeting and interruption load where available |

## 4. A SPACE view for AI adoption

Use at least three dimensions, including at least one perceptual measure ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)). The table offers options for each; a team picks a few, not all.

| Dimension (SPACE) | System measures (team level) | Perceptual measures (survey) | AI-specific caution |
| --- | --- | --- | --- |
| **Satisfaction and well-being** | Voluntary attrition (organisation level only) | Satisfaction with tools and workflows; sustainable pace | A novelty effect can lift early scores; repeat the survey |
| **Performance** | Change fail rate, escaped defects, deployment rework rate ([chapter 1, §3.1](01-measurement-model-adoption-and-pitfalls.md#31-six-layers)) | Confidence in the quality of what was shipped | Outcomes of code, not volume of code |
| **Activity** | PRs merged, deployments | (rarely useful) | **Leading or explanatory only**; never an outcome ([chapter 1, §3.3](01-measurement-model-adoption-and-pitfalls.md#33-excluded-as-standalone-measures)) |
| **Communication and collaboration** | Review turnaround; share of PRs reviewed by someone outside the author's sub-team | Ease of getting help; quality of review discussions | Agents can reduce pairing and knowledge-sharing without anyone noticing |
| **Efficiency and flow** | Change lead time; PR cycle time and its parts (section 7) | Ability to focus; time lost to waiting or interruptions | Faster authoring can be offset by slower review |

## 5. The developer experience survey

### 5.1 Design rules

- **Anonymous, and reported for teams only.** SPACE recommends reporting "only anonymized, aggregate results at the team or group level" ([R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021)). Do not report a group with fewer than five responses. This minimum is this playbook's default, not a SPACE requirement, and it does not guarantee anonymity: it is an **assumption, not a benchmark**. Raise it where team context, free-text answers or breakdowns (by role, location or tenure) could identify individuals.
- **Short and stable.** Ten questions or fewer. Keep the wording identical between runs; a reworded question is a new definition and needs a new baseline ([chapter 1, §5.1](01-measurement-model-adoption-and-pitfalls.md#51-capturing-a-baseline)).
- **Regular.** Run it before the change (the baseline) and then quarterly, or at the end of a pilot.
- **Paired with system data**, so that perception and behaviour can be compared ([R7](../../../resources/RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023)).
- **Followed by action.** Share the results with the team and say what will change. DevEx advises following up on results to avoid survey fatigue ([R7](../../../resources/RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023)).
- **Separate from performance reviews.** Results are never used to evaluate individuals.

### 5.2 Starter items (E5, not validated)

The items below are a starting point written for this playbook. They are **not a validated psychometric instrument**; if your organisation already runs a developer experience survey, keep its items and add only what is missing. Use a 1–5 agreement scale unless noted.

| # | Item | SPACE / DevEx dimension |
| --- | --- | --- |
| X1 | It is easy to deliver my work this month. | Efficiency and flow |
| X2 | I get feedback on my changes (CI, review) quickly enough to stay focused. | Feedback loops |
| X3 | Reviewing changes, including AI-generated ones, takes a reasonable share of my time. | Cognitive load; collaboration |
| X4 | I understand the code our team ships, including code an AI tool helped write. | Cognitive load |
| X5 | I am confident in the quality of what our team shipped this month. | Performance |
| X6 | I trust the output of our AI tools enough to use it, and I know when to check it. | Satisfaction; trust ([C-06](../../../resources/CLAIM_REGISTER.md)) |
| X7 | I can focus for long enough to do my best work. | Flow state |
| X8 | Our team's way of working with AI is sustainable. | Well-being |
| X9 | *(Optional, free text)* What slowed you down most this month? | All |

Report each item's team mean and the number of responses. Use one item (for example X1) or the mean of a fixed set as the scorecard's **experience guardrail**, with the response count as its observations ([chapter 1, §6.1](01-measurement-model-adoption-and-pitfalls.md#61-minimum-content)).

### 5.3 Self-reported time savings

If you ask people how much time AI saves them, treat the answer as a perception, label it as self-reported, and never convert it into cost savings or headcount. METR's 2025 trial is the clearest warning: developers believed they were about 20% faster while measured task time rose by 19% ([C-04](../../../resources/CLAIM_REGISTER.md)). That was one narrow setting with early-2025 tools, so it does not mean your team is slower. It does mean that self-reported savings are not evidence of savings.

## 6. When perception and system data disagree

| Survey says | System data says | Possible explanations | Next step |
| --- | --- | --- | --- |
| Faster | Lead time unchanged | Time saved in authoring is lost in review or waiting; or the perception is wrong | Break down PR cycle time (section 7); ask where time goes |
| Faster | Lead time down, change fail rate up | Speed bought with instability ([C-03](../../../resources/CLAIM_REGISTER.md)) | The guardrail decides; investigate before scaling |
| Slower or harder | Lead time down | Review and verification load rising, borne by a few people | Check review load distribution at team level; consider review capacity |
| Better | Better | Consistent improvement | Check guardrails, record confounders, keep measuring |
| Worse | Worse | The change is not working here, or it is too early | Review at the next gate; consider moving the workflow down a rung ([Book 03, chapter 1, §5](../../03-agentic-engineering/chapters/01-from-traditional-to-agentic-sdlc.md#5-the-autonomy-ladder-per-workflow)) |

Report both views and the explanation the team agrees on. Do not choose whichever view supports the decision already wanted.

## 7. Engineering effectiveness: the flow of work

Engineering effectiveness is how well the team turns intent into delivered, working change. At the delivery-system level it is measured with DORA's metrics (the scorecard's delivery layer). Inside the team, the most useful view for AI adoption is the **flow of a change through review**, because that is where agent output meets human capacity.

| Measure (team level, median per period) | Starts | Ends | Why it matters with AI |
| --- | --- | --- | --- |
| Time to first review | PR opened (or marked ready) | First human review | More agent PRs can queue behind the same reviewers |
| Review duration | First review | Approval | Larger or less familiar changes take longer to review |
| Rework rounds | – | – | Count of review-requested change rounds per PR; a proxy for first-pass quality |
| PR cycle time | PR opened | Merged | The sum of the above; compare with change lead time |
| PR size | – | – | Lines or files changed per PR, as **context only**: small batches are easier to review ([Book 03, chapter 5, §5](../../03-agentic-engineering/chapters/05-build-test-and-review.md#5-code-review-at-agent-speed)) |
| Review load concentration | – | – | Share of reviews done by the busiest reviewers. Report it as a capacity risk for the team, without naming people |

Book 02 asks for review wait time and review load as evidence for D4.5 (review capacity and flow). Use the same definitions here so the assessment baseline becomes the measurement baseline.

## 8. Who does what

| Role | Responsibility |
| --- | --- |
| Engineering manager | Owns the team's survey and flow data; discusses results with the team; never uses them to evaluate individuals |
| Tech lead | Interprets flow data; adjusts review norms and batch sizes |
| Transformation lead | Keeps survey wording and metric definitions stable across teams and periods |
| People / HR partner | Advises on anonymity and survey practice; holds attrition data at organisation level |
| Teams | Answer honestly; propose changes based on results |

## 9. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Self-reported savings are turned into business cases | Label as perception; value claims come only from the value layer, with guardrails ([chapter 1](01-measurement-model-adoption-and-pitfalls.md)) |
| Survey is seen as surveillance | Anonymous; team-level; minimum group size; published purpose |
| Review load quietly concentrates on a few senior engineers | Review load concentration measured at team level; review capacity planned before moving a workflow to A3 or A4 |
| Survey items drift between runs | Versioned wording; re-baseline on change |
| Activity measures creep back in as targets | The scorecard check fails them as outcomes or guardrails |

## 10. KPIs

Per team, against its baseline:

- developer experience guardrail (for example X1) and response count;
- time to first review and PR cycle time;
- rework rounds per PR;
- review load concentration;
- share of agent PRs merged without major rework.

## 11. Checklist

- [ ] At least three SPACE dimensions are measured, including at least one perceptual measure
- [ ] The survey is anonymous, short, stable and reported for teams with at least the minimum number of responses
- [ ] Self-reported time savings are labelled as perceptions and never converted to savings
- [ ] Review wait time, review load and rework are measured, not only authoring speed
- [ ] Disagreements between survey and system data are investigated and reported, not resolved by choosing one
- [ ] No individual-level productivity reporting exists

## 12. References

- [R6](../../../resources/RESEARCH_LIBRARY.md#r6-the-space-of-developer-productivity-2021) The SPACE of Developer Productivity
- [R7](../../../resources/RESEARCH_LIBRARY.md#r7-devex-what-actually-drives-productivity-2023) DevEx: What Actually Drives Productivity
- [R3](../../../resources/RESEARCH_LIBRARY.md#r3-metr-randomised-controlled-trial-july-2025) METR randomised controlled trial (July 2025)
- [R1](../../../resources/RESEARCH_LIBRARY.md#r1-dora-state-of-ai-assisted-software-development-2025) DORA, State of AI-assisted Software Development 2025
- [R5](../../../resources/RESEARCH_LIBRARY.md#r5-stack-overflow-developer-survey-2025-ai-section) Stack Overflow Developer Survey 2025
- [Book 03, chapter 5](../../03-agentic-engineering/chapters/05-build-test-and-review.md) Build, test and review with agents
