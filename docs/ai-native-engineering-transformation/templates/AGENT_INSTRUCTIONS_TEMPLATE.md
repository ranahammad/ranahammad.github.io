# Agent Instructions Template

Copy this into a file at the repository root, for example `AGENTS.md` ([R14](../resources/RESEARCH_LIBRARY.md#r14-agentsmd)) or your tool's equivalent. Keep it to one or two screens. Guidance: [Book 03, chapter 3](../books/03-agentic-engineering/chapters/03-context-repositories-and-standards.md#3-the-agent-instruction-file).

> **Never put secrets, personal data or client-confidential text in this file.**

---

```markdown
# <Repository name>: instructions for AI agents

Owner: <tech lead name> · Last reviewed: <YYYY-MM-DD>

## What this is
<One paragraph: what the service does, language and version, main frameworks, how it is deployed.>

## Commands (all run headlessly)
- Install: `<command>`
- Test, all: `<command>`
- Test, one file: `<command> <path>`
- Lint and format: `<command>`
- Type check: `<command>`

## Conventions
- <Error handling pattern>
- <Logging pattern; never log personal data or secrets>
- <Naming; where tests live; test style>

## Boundaries
- Never edit: <generated code paths>, <vendored code>, `.github/workflows/`
- Ask before: adding a dependency, changing a public API, changing database schema
- Never: commit secrets, disable or weaken tests or checks, push to protected branches

## Sensitive paths (changes here are High risk; humans author them, agents analyse only)
- <src/auth/>
- <src/payments/>
- <migrations/>
- <infra/>

## Definition of done
- [ ] Tests added or updated for changed behaviour, and the full suite passes
- [ ] Lint and type checks pass
- [ ] The diff contains only changes for this task
- [ ] The PR description uses the AI-assisted PR checklist

## More context
- Architecture: <docs/architecture/README.md>
- Decisions: <docs/adr/>
```
