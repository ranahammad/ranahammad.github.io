# Chapter 5: Build, Test and Review with Agents

> **Evidence classes:** the workflows and checkpoints are **E3, recommended**. They come from the author's practitioner experience (public summary: [R19](../../../resources/RESEARCH_LIBRARY.md#r19-public-case-study-making-engineering-teams-ai-native)). The risk that faster output raises instability is grounded in DORA 2025 survey findings (**E2**, correlational; [claim register C-03](../../../resources/CLAIM_REGISTER.md)).
>
> Covers planned topics 14 (code generation), 15 (testing and validation) and 16 (code review), plus the practical workflows for feature development, bug resolution, refactoring, test generation, code review and documentation. Incident investigation is in [chapter 7](07-cicd-deployment-monitoring-and-failure-handling.md#6-incident-investigation-workflow).

## Executive summary

When agents write code, the constraint moves from *writing* to *verifying*. DORA's 2025 research associates higher AI adoption with higher throughput **and** higher instability ([C-03](../../../resources/CLAIM_REGISTER.md)). The workflows in this chapter are designed to keep the throughput and contain the instability. Every task starts from a clear brief, produces a small diff with tests, passes automated gates and AI review, and reaches a human whose required level of approval depends on the change's risk ([chapter 6](06-security-tools-and-approval-gates.md#3-human-approval-gates)).

## 1. Objectives

1. Give every team one shared lifecycle for agent-produced changes, with explicit human checkpoints.
2. Provide six ready-to-use workflows, each with done criteria.
3. Make testing and review effective at agent speed, without turning reviewers into a bottleneck.

## 2. The lifecycle of an agent-produced change

```mermaid
flowchart LR
    A[Task brief<br/>human] --> B[Plan<br/>agent proposes]
    B --> C{Plan OK?<br/>human}
    C -->|no| A
    C -->|yes| D[Implement + tests<br/>agent, small diff]
    D --> E[Self-check<br/>run tests, lint, read diff]
    E --> F[Pull request<br/>disclosure + evidence]
    F --> G[Automated gates<br/>tests, security scans]
    G --> H[AI review<br/>first pass]
    H --> I{Human approval<br/>by risk class}
    I -->|changes requested| D
    I -->|approved| J[Merge + deploy<br/>chapter 7]
```

*How to read it:* humans decide **what** (brief), **whether the approach is right** (plan check) and **whether it ships** (approval). The agent does the mechanical work between those points. Automated gates and AI review come *before* human review, so people spend their time on judgement rather than on finding typos.

| Checkpoint | Who | Purpose | Skip allowed? |
| --- | --- | --- | --- |
| Task brief | Engineer or product owner | Clear outcome, scope, acceptance criteria, risk class | No |
| Plan check | Delegating engineer | Catch a wrong approach before code is written | For Low-risk, well-specified tasks only |
| Self-check | Agent, then delegating engineer | Tests pass; diff read; conventions followed | No |
| Automated gates | CI | Tests, lint, type checks, SAST, dependency and secret scanning | No |
| AI review | Review tool | First-pass findings for the human reviewer | Advisory; not a replacement for human approval |
| Human approval | Named reviewer(s), per [risk class](06-security-tools-and-approval-gates.md#3-human-approval-gates) | Accountability | No |

## 3. Code generation: working rules

1. **Brief first.** Use the [agent task brief](../../../templates/AGENT_TASK_BRIEF.md). An agent given a vague task produces a plausible but wrong change.
2. **Ask for a plan before code** on anything beyond a trivial change. Reviewing a ten-line plan is cheaper than reviewing a 400-line diff.
3. **Constrain the scope.** Name the files or modules in scope and those out of scope. The [instruction file](03-context-repositories-and-standards.md#3-the-agent-instruction-file) carries the standing boundaries.
4. **One concern per PR.** If the agent touched unrelated code, split it or revert it.
5. **Stop and rethink after two failed attempts.** Repeated retries usually mean the task or the context is wrong, not that the agent needs another go.

## 4. Testing and validation

Tests are the contract that lets people trust agent output. They are also easy to get wrong.

### 4.1 What good looks like

- **Tests fail without the change.** For a bug fix, write or generate the failing test first, then the fix.
- **Tests express intended behaviour**, taken from the acceptance criteria, not from whatever the code currently does.
- **Edge cases and error paths are covered**, not just the happy path.
- **Tests run headlessly and fast**, so the agent can run them in its loop.

### 4.2 Pitfalls of generated tests

| Pitfall | What it looks like | Countermeasure |
| --- | --- | --- |
| Snapshot of current behaviour | Tests assert whatever the code does today, including bugs | Derive assertions from the acceptance criteria; review them like production code |
| Tautological tests | The test re-implements the logic it checks | Reviewers check that each test could fail |
| Over-mocking | Everything is mocked; nothing real is exercised | Agree a mocking policy; prefer real collaborators at module boundaries |
| Coverage theatre | Coverage rises, defects don't fall | Track escaped defects and change fail rate, not coverage alone; check that tests can fail ([Book 06, chapter 3, §5](../../06-quality-productivity-and-roi/chapters/03-delivery-quality-testing-technical-debt-and-reliability.md#5-testing-effectiveness)) |
| Deleted or weakened tests | The agent "fixes" a failing test by changing the assertion | CI flags removed or changed assertions for explicit reviewer attention |

## 5. Code review at agent speed

| Practice | Why |
| --- | --- |
| **AI review on every PR as a first pass** | Catches routine issues so human review can focus on design, correctness and risk |
| **Human review is risk-based** ([chapter 6](06-security-tools-and-approval-gates.md#3-human-approval-gates)) | Review effort goes where the risk is |
| **PR size limits** | Large AI-generated PRs are split before review. Review quality falls with size. |
| **Disclosure and evidence in the PR** ([checklist](../../../templates/AI_PR_CHECKLIST.md)) | The reviewer knows what was generated and how it was verified |
| **Reviewers check intent, not just syntax** | Does it do what the brief asked, and nothing else? |
| **Watch review wait time** | If review is the bottleneck, add reviewers or reduce agent throughput; don't lower the bar (Book 02 D4.5) |

What the human reviewer focuses on:

1. Does the change match the brief and acceptance criteria?
2. Is anything changed that shouldn't be: unrelated files, removed tests, weakened checks, new dependencies?
3. Are the tests meaningful (section 4)?
4. Security and data handling, especially in sensitive paths.
5. Is it maintainable by people who didn't write it?

## 6. Practical workflows

Each workflow follows the lifecycle in section 2. Only the differences are listed.

### 6.1 Feature development

| Step | Who | Detail |
| --- | --- | --- |
| 1 | Product owner + engineer | Write or confirm the [feature spec](../../../templates/FEATURE_SPEC.md) with acceptance criteria. Classify risk. |
| 2 | Engineer | Write the agent task brief: one slice of the spec that fits one PR |
| 3 | Agent | Propose a plan: files, approach, tests |
| 4 | Engineer | Approve or correct the plan |
| 5 | Agent | Implement with tests; run the self-check |
| 6 | Engineer | Read the diff, run it, fill in the PR checklist |
| 7 | CI + AI review → human reviewer(s) | Approve per risk class |

**Done when:** the acceptance criteria for the slice are met, tests pass, and the PR is approved per its risk class.

### 6.2 Bug resolution

| Step | Detail |
| --- | --- |
| 1 | Reproduce the bug. Write a **failing test** (engineer, or the agent with the engineer checking that it fails for the right reason). |
| 2 | Agent: find the root cause and propose the fix. Ask for the explanation, not just the patch. |
| 3 | Engineer: check that the explanation matches the evidence |
| 4 | Agent: implement the smallest fix; the failing test now passes; the full suite passes |
| 5 | Review per risk class. Production incidents also follow [chapter 7](07-cicd-deployment-monitoring-and-failure-handling.md#6-incident-investigation-workflow). |

**Done when:** the regression test fails before the fix and passes after it, and the root cause is recorded in the PR.

### 6.3 Refactoring

| Step | Detail |
| --- | --- |
| 1 | Confirm the safety net: tests cover the behaviour being refactored. If not, add characterisation tests first, as a separate PR. |
| 2 | State the invariant: "no behaviour change", and how it will be shown |
| 3 | Agent: refactor in small, separately reviewable steps |
| 4 | The test suite passes unchanged at every step. **Any test change in a pure refactor is a red flag.** |

**Done when:** behaviour is unchanged (same tests, unchanged), and the structural goal is met.

### 6.4 Test generation

| Step | Detail |
| --- | --- |
| 1 | Choose the target from risk and defect history, not from coverage gaps alone |
| 2 | Brief the agent with the intended behaviour and the edge cases |
| 3 | Agent: generate tests. The engineer checks that each test can fail, e.g. by breaking the code locally or using mutation testing where available. |
| 4 | Review like production code; reject snapshot and tautological tests |

**Done when:** the new tests exercise the intended behaviour and would catch a realistic defect.

### 6.5 Code review (the agent as reviewer)

| Step | Detail |
| --- | --- |
| 1 | The AI review runs automatically on every PR. Its findings are **advisory**. |
| 2 | The author addresses the findings or explains why they don't apply |
| 3 | The human reviewer reads the AI findings, then reviews with the focus list in section 5 |
| 4 | Track false positives. Tune or replace the review tool if its noise drowns out its signal. |

**Done when:** the human approval required for the risk class is recorded. An AI review never counts as an approval.

### 6.6 Documentation

| Step | Detail |
| --- | --- |
| 1 | Agent drafts docs from code, ADRs and the spec: READMEs, API docs, runbooks |
| 2 | Engineer checks every command, example and claim against reality |
| 3 | Low risk unless the docs are customer-facing or security-relevant |

**Done when:** a person who did not write it can follow it successfully.

## 7. Responsibilities

| Role | In this chapter's workflows |
| --- | --- |
| Product manager | Owns the spec and acceptance criteria; accepts the outcome |
| Engineering manager | Sets review capacity and PR-size norms; watches review wait time and rework |
| Architect | Reviews plans that cross module boundaries; owns architecture notes |
| Developer | Writes briefs, checks plans, verifies output, owns the PR |
| AI agent | Plans, implements, tests, self-checks within its permissions; never approves |
| Test engineer | Sets the test strategy; reviews generated tests; owns flaky-test hygiene |
| Security engineer | Reviews High-risk changes; tunes security scans |
| DevOps engineer | Keeps CI fast and reliable; enforces gates |

## 8. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| More output, more incidents | Risk-based approval; PR size limits; track change fail rate and deployment rework rate |
| Reviewer fatigue | AI first pass; small PRs; review capacity planned like any other capacity |
| Weak generated tests | Section 4 practices; reviewers check that tests can fail |
| Skill erosion in junior engineers | Juniors write briefs, plans and tests themselves and review agent output with a senior, rather than only delegating (see [Book 04](../../04-people-and-leadership/README.md)) |

## 9. KPIs

Measured per team against a baseline ([Book 06](../../06-quality-productivity-and-roi/README.md)): change lead time, review wait time, PR size, change fail rate, deployment rework rate, escaped defects, and the share of AI-assisted PRs needing major rework. **Never** count lines of code generated.

## 10. Checklist

- [ ] Every agent task starts from a written brief with a risk class
- [ ] Plans are checked before code for anything beyond trivial changes
- [ ] PRs are small, with disclosure and verification evidence
- [ ] Automated gates block merges on failure
- [ ] AI review runs on every PR and is treated as advisory
- [ ] Human approval follows the risk class
- [ ] Review wait time and rework are tracked
