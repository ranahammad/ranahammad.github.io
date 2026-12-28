# Approval Check Examples (fictional)

Change records for [`approval_check.py`](../approval_check.py) ([Book 03, chapter 6, section 3](../../books/03-agentic-engineering/chapters/06-security-tools-and-approval-gates.md#3-human-approval-gates)). All names and changes are fictional.

| File | Scenario | Expected |
| --- | --- | --- |
| `change-medium-pass.json` | Agent-authored, medium risk, approved by an independent engineer | PASS (exit 0) |
| `change-medium-fail-self-approval.json` | The same change, approved only by the person who delegated it | FAIL (exit 1) |
| `change-high-fail-agent-author.json` | Agent-authored change to `src/auth/`, declared medium | FAIL (exit 1): computed High, under-declared, agent author, missing approvals |
| `policy.json` | Example policy: sensitive paths, security-sensitive paths and senior roles | Pass it with `--policy` |

```bash
python3 docs/ai-native-engineering-transformation/tools/approval_check.py \
  docs/ai-native-engineering-transformation/tools/examples/change-medium-pass.json
```

A record must contain exactly the keys documented at the top of `approval_check.py`. An unknown, missing or malformed field gives exit 2 (INVALID) and nothing is evaluated.
