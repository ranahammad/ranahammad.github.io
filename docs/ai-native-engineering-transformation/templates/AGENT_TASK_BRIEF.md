# Agent Task Brief Template

One brief per agent task; one task fits one reviewable PR. Guidance: [Book 03, chapter 5](../books/03-agentic-engineering/chapters/05-build-test-and-review.md#3-code-generation-working-rules).

```markdown
## Task
<One or two sentences: the outcome, not the steps.>

## Context
- Spec / ticket: <link>  ·  Acceptance criteria covered: <AC ids>
- Relevant files: <paths>
- Out of scope: <paths or behaviours not to touch>

## Risk
- Factors: impact <low|medium|high> · data <public|internal|confidential|restricted>
  · reversibility <easy|hard|irreversible> · exposure <none|internal_users|external>
- Declared class: <low|medium>   (High and Restricted are not delegated to agents)
- Client systems involved: <no | yes, approval ref: ...>

## Constraints
- Follow AGENTS.md; no new dependencies; no changes to public interfaces unless stated
- Tests: <what must be covered, including edge cases>

## Steps expected
1. Propose a short plan (files, approach, tests) and wait for approval
2. Implement with tests; run the full test suite and lint
3. Report: what changed, how it was verified, anything uncertain

## Done when
- [ ] Acceptance criteria <ids> met
- [ ] Tests fail without the change and pass with it
- [ ] Diff limited to this task
```

Delegated by: <name> · Date: <YYYY-MM-DD>
