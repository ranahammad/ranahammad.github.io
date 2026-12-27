# Feature Specification Template

A specification written clearly enough for an agent to implement and a reviewer to verify. Spec-driven practice: [R17](../resources/RESEARCH_LIBRARY.md#r17-github-spec-kit-spec-driven-development). Guidance: [Book 03, chapter 5](../books/03-agentic-engineering/chapters/05-build-test-and-review.md#61-feature-development).

| Field | Value |
| --- | --- |
| Feature ID and title | |
| Owner (product) | |
| Engineering owner | |
| Status | Draft / Agreed / In delivery / Done |
| Date / version | |

## 1. Problem and outcome
*Who has the problem, what it costs them, and what will be true when it is solved. One paragraph.*

## 2. Scope
| In scope | Out of scope |
| --- | --- |
| | |

## 3. Behaviour
*Describe the behaviour as rules or scenarios.*

| # | Given | When | Then |
| --- | --- | --- | --- |
| B1 | | | |
| B2 | | | |

## 4. Acceptance criteria (each one testable)
- [ ] AC1:
- [ ] AC2:
- [ ] Error and edge cases:

## 5. Non-functional requirements
Performance, security, accessibility, observability, data retention, as relevant.

## 6. Constraints and context
- Modules and files likely affected:
- Interfaces that must not change:
- Data classification: Public / Internal / Confidential / Restricted
- Client systems involved? Y/N. If Y, client approval reference:

## 7. Risk classification ([chapter 6, section 3](../books/03-agentic-engineering/chapters/06-security-tools-and-approval-gates.md#31-classify-the-change))
| Impact | Data sensitivity | Reversibility | External exposure | Sensitive paths? | Class |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## 8. Delivery slices
*Break the feature into slices that each fit one reviewable PR.*

| Slice | Covers ACs | Agent-suitable? (Low/Medium only) |
| --- | --- | --- |
| | | |

## 9. Open questions
