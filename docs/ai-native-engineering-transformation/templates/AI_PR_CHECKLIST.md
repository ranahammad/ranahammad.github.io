# AI-Assisted Pull Request Checklist

Paste into the pull request template. The **author**, the human accountable for the change, completes it. Guidance: [Book 03, chapter 5](../books/03-agentic-engineering/chapters/05-build-test-and-review.md#5-code-review-at-agent-speed).

```markdown
### AI assistance
- [ ] No AI assistance
- [ ] AI-assisted: the agent/tool generated <parts>; a human wrote <parts>
- Task brief / delegation: <link>   Delegated by: <name>

### Risk
- Declared class: <low|medium|high|restricted>   Factors: impact · data · reversibility · exposure
  (If the class is restricted, stop: this workflow does not handle it. Escalate to the organisation's restricted-change process.)
- Touches sensitive paths: <no | yes: ...>   Security-sensitive paths: <no | yes: ...> (needs a security approver)
- Client systems: <no | yes, approval ref: ... ; verified against the client's record by: <name>, <date>>

### Verification (by the human author)
- [ ] I read the whole diff and it contains only changes for this task
- [ ] I ran the code and the tests locally or in CI; they pass
- [ ] New or changed behaviour has tests that fail without the change
- [ ] No tests were deleted or weakened (or the reason is explained below)
- [ ] No new dependencies (or each one was checked: exists, approved registry, maintained, licence OK)
- [ ] No secrets, personal data or client-confidential data in code, tests, logs or this description
- [ ] AI review findings addressed or answered

### Notes for reviewers
<What to look at closely; anything uncertain.>
```

**Reviewer reminders:**
- An AI review is advisory and never counts as an approval.
- **Restricted** changes are not eligible for this workflow. If the factors point to restricted (restricted data, or client systems without an approval), do not approve. Escalate the change.
- If client systems are touched, check that a named human verified the client approval against the client's own record. A reference on the PR alone is not enough.
- If security-sensitive paths are touched, at least one approval must come from security.

Approvals required by class: [chapter 6, section 3.2](../books/03-agentic-engineering/chapters/06-security-tools-and-approval-gates.md#32-approval-requirements-per-class).
