# Chapter 5: Sample Assessment Report (Fictional)

> **This example is entirely fictional.** "ExampleCo" and its units, scores and findings are invented to show how the templates fit together. They describe no real organisation and must not be cited as evidence of anything.
>
> The heatmap below is copied from the committed output [`examples/exampleco-heatmap.md`](../examples/exampleco-heatmap.md). That output comes from [`tools/score_assessment.py`](../../../tools/score_assessment.py) run on the fictional workbook [`examples/exampleco-workbook.csv`](../examples/exampleco-workbook.csv) and evidence log [`examples/exampleco-evidence-log.csv`](../examples/exampleco-evidence-log.csv), and a test checks that the scorer reproduces it exactly.

## Executive summary

ExampleCo has made a promising start on AI-assisted engineering. Product engineering and the platform team use sanctioned tools in several SDLC stages, and the platform team runs a quality self-service platform. **The governance foundations are not ready for agentic work.** No register of client AI constraints exists anywhere, and data rules for AI use are incomplete. Both are critical sub-capabilities, so they **block certain pilots in every unit**. In client delivery, review and accountability rules are not enforced either, which blocks any agent that changes code there. The claim that AI review runs on every PR in product engineering could not be verified.

**Recommended:** fix the governance gates now (client constraints register, AI data rules, enforced review rules in client delivery), establish a delivery baseline, and run two low-risk pilots in product engineering on internal code only. Allow no agent access to client code until the D2.3 gate is cleared.

## Heatmap

| Dimension | Product engineering | Client delivery | Platform team |
| --- | --- | --- | --- |
| D1 Strategy and value alignment | 🟨 L3 · min L3 · M | 🟧 L2 · min L2 · M | 🟨 L3 · min L3 · M |
| D2 Governance, risk, privacy and client constraints | 🟧 L2 · min L1 · M ⚠ ⛔ | 🟧 L2 · min L1 · M ⚠ ⛔ | 🟧 L2 · min L1 · M ⚠ ⛔ |
| D3 People, skills and leadership | 🟨 L3 · min L3 · M | 🟧 L2 · min L1 · M ⚠ | 🟨 L3 · min L3 · M |
| D4 Engineering workflow and agentic SDLC | 🟨 L3 · min L2 · M | 🟧 L2 · min L2 · M | 🟨 L3 · min L3 · M |
| D5 Platform, data and architecture | 🟨 L3 · min L3 · M | 🟧 L2 · min L2 · M | 🟩 L4 · min L4 · M |
| D6 Quality, security and reliability | 🟧 L2 · min L3 · L ❗ | 🟨 L3 · min L3 · M | 🟨 L3 · min L3 · M |
| D7 Measurement and value realisation | 🟧 L2 · min L2 · M | 🟧 L2 · min L2 · L | 🟨 L3 · min L3 · M |
| D8 Adoption and change management | 🟨 L3 · min L3 · M | 🟧 L2 · min L2 · M | 🟨 L3 · min L3 · M |
| D9 Commercial and customer readiness | N/A | 🟧 L2 · min L2 · M | N/A |

Key: level (median, rounded down) · **minimum** sub-capability level · confidence (H/M/L) · ⚠ weak link · ❗ capped at L2 because a score of 3 or more lacks artefact or telemetry evidence · ⛔ pilot gate blocked. Levels are descriptive: none authorises agent autonomy.

**Profile in words (no average):** L3 in strategy, workflow and adoption for two of three units; L2 in governance everywhere, with critical gates blocked; client delivery at L2 in most dimensions.

## Pilot gates

| Unit | Blocked gate | Blocks |
| --- | --- | --- |
| All units | D2.3 client constraints (L1) | Any agent access to client code, data, systems or environments |
| All units | D2.2 AI data rules (L2) | Pilots involving confidential, client or personal data |
| Client delivery, platform team | D2.4 accountability and review rules (L2) | Any agent that can open, change or merge code |

Product engineering has enforced review rules (D2.4 at L3, backed by repository settings), so code-changing pilots *on internal, non-confidential code* are eligible there.

## Key findings

### 1. D2 Governance: client constraints and data rules block agentic pilots (D2.3 = L1, D2.2 = L2)

- **Observed:** no constraints register. In a sample of six client contracts, four were silent on AI use and two restricted external tools. AI-specific data classification rules are incomplete.
- **Why it matters:** agents connected to client code without approval create contractual and trust risk. These are pilot gates: the D2 median (L2) understates the problem, which the minimum (L1) and the ⛔ mark show.
- **Priority:** **Now.** Risk 3, foundational.

### 2. D6 Quality: AI review "on every PR" is unverified in product engineering

- **Self-reported:** leaders described AI review on every PR (would be L4 for D6.2).
- **Evidence:** self-assessment only, not yet checked against repository settings. The score lacks objective evidence, so the dimension is capped at L2 (❗). The minimum shows L3, because the cap comes from evidence, not from a low score.
- **Action:** verify the review-bot configuration and branch protection, then rescore.

### 3. D7 Measurement: client delivery cannot see its own delivery performance

- **Observed:** client-owned systems hold the delivery metrics. Only PR timing data is accessible.
- **Treatment:** scored on interviews (L2, low confidence). The missing data is recorded as data quality "None", **not penalised**.
- **Action:** agree a measurement approach with one or two pilot clients. Meanwhile, use proxies ExampleCo can access itself, such as PR cycle time.

### 4. D3 People: no plan for junior engineers in client delivery (D3.4 = L1)

Survey item E-S15 scored low, and no development plan exists. This is a long-term talent risk as agents absorb routine work.

## Self-assessment vs evidence

| Sub-capability | Self-reported | Evidence shows | Implication |
| --- | --- | --- | --- |
| D6.2 AI review | Every PR, all repos | Not yet verified | Capped until checked |
| D4.2 Agent-ready repos | "Most repos" | 2 of 11 repositories have agent instruction files | Quick win |

## Priorities (extract)

| Category | Gap | Action |
| --- | --- | --- |
| Now | D2.3 client constraints (all units) | Build register; review contracts; approval process |
| Now | D2.2 AI data rules (all units) | Define which data may go to which tools |
| Now | D2.4 review rules (client delivery, platform team) | Enforce branch protection and named reviewers |
| Now | D7.1 delivery baseline (all units) | Agree metrics and sources; capture baseline |
| Quick win | D4.2 agent-ready repos (product engineering) | Add instruction files and headless test commands to pilot repositories |
| Plan | D5.1 platform for client delivery | Assess platform needs per client toolchain |

## Proposed pilots (gate-checked)

| Pilot | Unit | Addresses | Hypothesis | Gates checked | Client approval |
| --- | --- | --- | --- | --- | --- |
| P-01 AI review + risk-based human review | Product engineering | D6.2, D4.5 | Median time to first review falls without a rise in change fail rate | D2.4 L3 ✓ · D6.3 L3 ✓ · internal code only (D2.2 gate respected) | Not needed: internal product |
| P-02 Agent-ready repositories + test generation | Product engineering | D4.2, D6.1 | Test coverage of changed code rises; review rework does not increase | D2.4 L3 ✓ · D6.3 L3 ✓ · internal, non-confidential code only | Not needed |

No pilot is proposed in client delivery until its D2.3 and D2.4 gates are cleared.

## Decision requested

Approve the "Now" items, pilots P-01 and P-02 in product engineering, and a day-30 gate review.
