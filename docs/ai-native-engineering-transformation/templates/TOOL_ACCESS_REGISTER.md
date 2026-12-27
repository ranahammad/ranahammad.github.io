# Tool and MCP Access Register

One row per tool or MCP server that any agent can use. Review it quarterly. Guidance: [Book 03, chapter 6, section 2](../books/03-agentic-engineering/chapters/06-security-tools-and-approval-gates.md#2-tool-and-mcp-access-governance).

| ID | Tool / server | Purpose | Owner | Source and pinned version | Access (read / write; scopes) | Identity used | Data classes allowed | Client data allowed? (ref) | Workflows using it | Logging location | Approved by / date | Last review | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | Read only | Agent service identity | Internal | No | | | | | Active / Suspended / Retired |

## Rules
- **No row, no access.** Unregistered tools are disabled.
- **Read-only by default.** Write scopes are justified per workflow, in the Access column.
- **No wildcard or "full access" scopes; no personal tokens.**
- **Local servers** are code execution: record the exact launch command in the Source column, and run them sandboxed where possible.
- **Client data** only with a recorded client approval reference.
- Remove access unused for 90 days. *(Planning default; adjust to policy.)*

## Quarterly review record
| Date | Reviewer | Rows reviewed | Changes (suspended / removed / scope reduced) |
| --- | --- | --- | --- |
| | | | |
