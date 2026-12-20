# Claim Register

Every quantified or strong factual claim used in the playbook, with its source, method, limits and verification date. **Before quoting a figure in a deck, report or proposal, check it here.** If a claim is not in this register, add it with a source, or don't use it.

Verification status:
- **Verified:** the source page was opened, or its content confirmed through search, on the date shown.
- **Pending:** not yet checked against the primary source.

| ID | Claim (as used in the playbook) | Source | Population / method | Evidence type | Limitations | Used in | Last verified | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-01 | About 90% of survey respondents reported using AI at work (respondents, not an organisation-level adoption rate) | DORA, State of AI-assisted Software Development 2025 ([R1](RESEARCH_LIBRARY.md#r1-dora-state-of-ai-assisted-software-development-2025)) | Nearly 5,000 respondents; survey June–July 2025 | Survey (self-report) | Self-selected sample; adoption ≠ effective use | Executive overview §1 | 2026-12-18 | Verified |
| C-02 | AI acts as an amplifier of existing strengths and weaknesses | DORA 2025 ([R1](RESEARCH_LIBRARY.md#r1-dora-state-of-ai-assisted-software-development-2025)) | As C-01 | Survey; correlational analysis | Correlation, not causation | Overview, framework §2, readout | 2026-12-18 | Verified |
| C-03 | Higher AI adoption is associated with higher throughput and higher instability | DORA 2025 ([R1](RESEARCH_LIBRARY.md#r1-dora-state-of-ai-assisted-software-development-2025)) | As C-01 | Survey; correlational | Correlation; team-level self-report | Overview §1, §4 | 2026-12-18 | Verified |
| C-04 | Experienced developers took 19% longer with early-2025 AI tools, while believing they were about 20% faster | METR RCT, July 2025 ([R3](RESEARCH_LIBRARY.md#r3-metr-randomised-controlled-trial-july-2025)) | 16 experienced open-source developers, 246 tasks, mature repos they knew well | Randomised controlled trial | Small sample; specific setting; early-2025 tools. **Do not generalise to all developers or to current tools.** | Overview §1, readout | 2026-12-18 | Verified |
| C-05 | Newer tools likely give a speed-up, but measurement is now unreliable because of selection effects | METR update, Feb 2026 ([R4](RESEARCH_LIBRARY.md#r4-metr-uplift-update-february-2026)) | Follow-up experiment from Aug 2025 | RCT, with acknowledged selection bias | METR itself calls the estimate unreliable. **Not a definitive claim that AI speeds all developers up.** | Overview §1, Book 06 | 2026-12-18 | Verified |
| C-06 | 84% of developers use or plan to use AI tools; 46% distrust AI accuracy (45.7%), while 33% trust it (32.7%) | Stack Overflow Developer Survey 2025 ([R5](RESEARCH_LIBRARY.md#r5-stack-overflow-developer-survey-2025-ai-section)) | Survey of developers, 2025 | Survey | Self-selected; Stack Overflow audience. A perception survey, not a measure of AI error rates. | Overview §1, executive deck slide 2 | 2026-12-20 | Verified |
| C-07 | The DORA AI Capabilities Model has seven capabilities: Clear and communicated AI stance; Healthy data ecosystems; AI-accessible internal data; Strong version control practices; Working in small batches; User-centric focus; Quality internal platform | DORA survey-questions page ([R20](RESEARCH_LIBRARY.md#r20-dora-ai-capabilities-model-survey-questions)) | Same respondents as C-01 | Survey; statistical model | Correlational; amplification effects vary by outcome | Book 02 ch. 1, ch. 4 | 2026-12-20 | Verified |
| C-08 | DORA delivery metrics: change lead time, deployment frequency, failed deployment recovery time (throughput); change fail rate, deployment rework rate (instability) | DORA metrics guide ([R21](RESEARCH_LIBRARY.md#r21-dora-software-delivery-metrics-guide)) | n/a (definitions) | Definition | Names have changed over time | Framework §10, Book 02, Book 06 | 2026-12-20 | Verified |
| C-09 | EU AI Act high-risk obligations deferred to 2 Dec 2027 (Annex III) and 2 Aug 2028 (Annex I) by the Digital Omnibus | European Parliament Legislative Train; law-firm summaries ([R10](RESEARCH_LIBRARY.md#r10-eu-ai-act-and-the-digital-omnibus-on-ai)) | n/a (legal status) | Legal / secondary summaries | **Not yet verified against the Official Journal text.** Requires counsel. Dates may change. | Overview §2 | 2026-12-18 | **Pending primary-source check** |
| C-10 | MCP was donated to the Agentic AI Foundation (Linux Foundation) in Dec 2025; the 2026-07-28 specification moved to a stateless architecture with hardened authorisation | Linux Foundation and AAIF announcements ([R13](RESEARCH_LIBRARY.md#r13-model-context-protocol-mcp)) | n/a | Primary announcements | MCP is an **evolving specification**, not a stable enterprise standard | Overview §2, framework | 2026-12-18 | Verified |
| C-11 | OWASP published a Top 10 for Agentic Applications on 9 Dec 2025 | OWASP GenAI Security Project ([R11](RESEARCH_LIBRARY.md#r11-owasp-top-10-for-agentic-applications-2026)) | n/a | Primary | Peer-reviewed list, not a standard | Overview §2, Book 03 | 2026-12-18 | Verified |

## Rules

1. Quote a figure with its population and limitation, e.g. "in METR's 2025 study of 16 experienced open-source developers…".
2. Never combine figures from different studies into a single number.
3. Never present vendor-reported or self-reported productivity figures as independent evidence.
4. Re-verify every claim before external publication or a client deliverable, and update the date.
5. Client- or engagement-specific claims belong in private engagement material, not here.
