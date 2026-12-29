# Approval Check Examples (fictional)

Change records for [`approval_check.py`](../approval_check.py) ([Book 03, chapter 6, section 3](../../books/03-agentic-engineering/chapters/06-security-tools-and-approval-gates.md#3-human-approval-gates)). All names and changes are fictional.

| File | Scenario | Expected |
| --- | --- | --- |
| `change-medium-pass.json` | Agent-authored, medium risk, approved by an independent engineer | PASS (exit 0) |
| `change-medium-fail-self-approval.json` | The same change, approved only by the person who delegated it | FAIL (exit 1) |
| `change-high-fail-agent-author.json` | Agent-authored change to `src/auth/`, declared medium | FAIL (exit 1): computed High, under-declared, agent author, missing approvals |
| `worked-example-slice5-medium-pass.json` | Worked example ([chapter 8, §7](../../books/03-agentic-engineering/chapters/08-evaluating-agents-and-worked-example.md#7-worked-end-to-end-example-fictional)), slice 5: agent-authored scheduling and retry logic, independent reviewer | PASS (exit 0), Medium |
| `worked-example-slice1-high-pass.json` | Worked example, slice 1: human-authored migration touching confidential data, two independent approvals incl. a tech lead | PASS (exit 0), High |
| `policy.json` | Example policy: sensitive paths, security-sensitive paths and senior roles | Pass it with `--policy` |

```bash
python3 docs/ai-native-engineering-transformation/tools/approval_check.py \
  docs/ai-native-engineering-transformation/tools/examples/change-medium-pass.json
```

A record must contain exactly the keys documented at the top of `approval_check.py`. An unknown, missing or malformed field gives exit 2 (INVALID) and nothing is evaluated.

## Evaluation gate examples (fictional)

Results files for [`eval_gate.py`](../eval_gate.py) ([Book 03, chapter 8, section 5](../../books/03-agentic-engineering/chapters/08-evaluating-agents-and-worked-example.md#5-the-evaluation-gate)).

| File | Scenario | Expected |
| --- | --- | --- |
| `eval-results-pass.json` | Regression suite of 6 tasks, gate pass^3 ≥ 0.8; one task with a failed trial whose transcript was reviewed; two capability tasks (reported only) | PASS (exit 0), mean pass^3 = 0.900 |
| `eval-results-fail.json` | The same suite after an agent upgrade: two regression tasks degrade, and one failed task's transcripts were not reviewed | FAIL (exit 1), mean pass^3 = 0.683 |

```bash
python3 docs/ai-native-engineering-transformation/tools/eval_gate.py \
  docs/ai-native-engineering-transformation/tools/examples/eval-results-pass.json
```

The six-task suite is deliberately small so that the example is readable. It is not a recommended size (see chapter 8, section 3).
