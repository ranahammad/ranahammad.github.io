# Chapter 5: Sample Assessment Report (Fictional)

> **This example is entirely fictional.** "ExampleCo" and its units, scores and findings are invented to show how the templates fit together. They describe no real organisation and must not be cited as evidence of anything.
>
> The heatmap below is the real output of [`tools/score_assessment.py`](../../../tools/score_assessment.py) run on the example workbook [`examples/exampleco-workbook.csv`](../examples/exampleco-workbook.csv).

## Executive summary

ExampleCo has made a promising start on AI-assisted engineering. Engineers in product engineering and the platform team use sanctioned tools in several SDLC stages, and the platform team runs a quality self-service platform. **The governance foundations are not ready for agentic work.** No register of client AI constraints exists, and the claim that AI review runs on every PR could not be verified. **The client delivery unit is behind** on skills, workflow and measurement. Its delivery metrics are held by clients and are not accessible.

**Recommended:** fix the governance foundations now (client constraints register, enforced review rules), establish a delivery baseline, and run two low-risk pilots in product engineering. Delay any agent access to client code until approvals are recorded.

## Heatmap

| Dimension | Product engineering | Client delivery | Platform team |
| --- | --- | --- | --- |
| D1 Strategy and value alignment | 🟨 L3 · M | 🟧 L2 · M | 🟨 L3 · M |
| D2 Governance, risk, privacy and client constraints | 🟧 L2 · M ⚠ | 🟧 L2 · M ⚠ | 🟧 L2 · M ⚠ |
| D3 People, skills and leadership | 🟨 L3 · M | 🟧 L2 · M ⚠ | 🟨 L3 · M |
| D4 Engineering workflow and agentic SDLC | 🟨 L3 · M | 🟧 L2 · M | 🟨 L3 · M |
| D5 Platform, data and architecture | 🟨 L3 · M | 🟧 L2 · M | 🟩 L4 · M |
| D6 Quality, security and reliability | 🟧 L2 · L ❗ | 🟨 L3 · M | 🟨 L3 · M |
| D7 Measurement and value realisation | 🟧 L2 · M | 🟧 L2 · L | 🟨 L3 · M |
| D8 Adoption and change management | 🟨 L3 · M | 🟧 L2 · M | 🟨 L3 · M |
| D9 Commercial and customer readiness | N/A | 🟧 L2 · M | N/A |

Key: level · confidence (H/M/L) · ⚠ weak link · ❗ level capped at L2 because a score of 3 or more rests on self-assessment only.

**Profile in words (no average):** L3 in strategy, workflow and adoption for two of three units; L2 in governance everywhere; client delivery at L2 in most dimensions.

## Key findings

### 1. D2 Governance: client constraints are the weak link everywhere (D2.3 = L1)

- **Observed:** no constraints register. In a sample of six client contracts, four were silent on AI use and two restricted external tools.
- **Why it matters:** agents connected to client code without approval create contractual and trust risk. This gap blocks safe progress in D4.3 agent workflows.
- **Priority:** **Now.** Risk 3, foundational.

### 2. D6 Quality: AI review "on every PR" is unverified in product engineering

- **Self-reported:** leaders described AI review on every PR (would be L4 for D6.2).
- **Evidence:** not yet checked against repository settings, so the score is flagged and the dimension capped at L2.
- **Action:** verify the review-bot configuration and branch protection. If confirmed, rescore.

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
| Now | D7.1 delivery baseline (all units) | Agree metrics and sources; capture baseline |
| Quick win | D4.2 agent-ready repos (product engineering) | Add instruction files and headless test commands to pilot repositories |
| Plan | D5.1 platform for client delivery | Assess platform needs per client toolchain |

## Proposed pilots

| Pilot | Addresses | Hypothesis | Guardrails | Client approval |
| --- | --- | --- | --- | --- |
| P-01 AI review + risk-based human review | D6.2, D4.5 | Median time to first review falls without a rise in change fail rate | High-risk paths need senior approval | Not needed (internal product) |
| P-02 Agent-ready repositories + test generation | D4.2, D6.1 | Test coverage of changed code rises; review rework does not increase | Low/medium-risk changes only | Not needed |

## Decision requested

Approve the "Now" items, pilots P-01 and P-02, and a day-30 gate review.
