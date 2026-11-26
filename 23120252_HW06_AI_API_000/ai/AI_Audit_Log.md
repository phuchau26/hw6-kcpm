# AI Audit Log — HW06

## AI-01 — G1.2 API Specification Analysis

| Field | Record |
| --- | --- |
| AI tool | OpenAI Codex |
| Date | 2026-11-26 (Asia/Ho_Chi_Minh) |
| Task | G1.2 — API Specification Analysis for `POST /api/login`, `POST /api/checkout`, and `PUT /api/admin/orders/:id/status`. |
| Human instruction | Analyse the assignment, API specification, functional/security requirements; cite sources; classify facts as SPECIFIED, AMBIGUOUS, or UNSPECIFIED; do not infer from implementation; do not create test cases or execute APIs. |
| Inputs consulted | `De/2026.HW06.API Testing_En.pdf`; `eshop-sut/api_specification.md`; `eshop-sut/README.md`; `eshop-sut/setup_guide.md`. |
| Output | Created `report/api_specification_analysis.md` and updated `report/main_report.md` with the selected APIs and a link to the analysis. |
| Review required | Student must verify every cited line/reference and resolve the recorded specification gaps before using the analysis to design tests. |

### Prompt record

The student requested: read the complete HW06 brief and relevant EShop API/functional/security documents; verify the three selected endpoints; produce a separately analysed API contract for each; cite each fact by filename and location; distinguish SPECIFIED/AMBIGUOUS/UNSPECIFIED; update Markdown report and AI audit; and stop after G1.2. The student prohibited implementation-derived expected behaviour, test-case generation, API execution, fabricated data/evidence, and SUT source edits.

### AI output summary

The analysis confirmed all three selected method/path pairs from `api_specification.md`. It documented contract facts and omissions separately for login, checkout, and admin order-status update, including the FR-08 `total_amount` contradiction and the unclear Admin cancellation transition from `shipping`. It did not inspect or modify SUT source code and did not execute any API.

## AI-02 — G1.3 Business Rules & Security Analysis

| Field | Record |
| --- | --- |
| AI tool | OpenAI Codex |
| Date | 2026-11-26 (Asia/Ho_Chi_Minh) |
| Task | G1.3 — analyse business rules, state transitions, SEC-01 to SEC-07, supplementary security risks, and inherited ambiguities for the three selected APIs. |
| Human instruction | Inherit G1.2 at commit `51d28f0`; assign traceable rule IDs; do not decide unspecified transitions/contract details; update Markdown and audit log; commit/push only after validation. |
| Inputs consulted | G1.2 analysis; `eshop-sut/api_specification.md`; `eshop-sut/README.md`; `eshop-sut/setup_guide.md`. |
| Output | Created `report/business_rules_security_analysis.md`; updated `report/main_report.md`; appended this audit record. |
| Review required | Student must resolve the ambiguity-register decisions before treating them as test oracles, especially Checkout `total_amount`, `shipping → canceled`, and setup credentials. |

### Prompt record

The student requested a Business Rules Matrix, state-transition tables for login/checkout/order status, a complete SEC-01–SEC-07 mapping for all three selected APIs, risk analysis distinguished from official requirements, an ambiguity register, source citations, and a separate committed/pushed G1.3 result. The student prohibited test generation, API execution, SUT source changes, fabricated evidence, and implementation-derived test oracles.

### AI output summary

The result assigns `LOG-BR-*`, `CHK-BR-*`, and `ORD-BR-*` identifiers; marks transitions VALID, INVALID, AMBIGUOUS, or UNSPECIFIED only where documentation supports that classification; maps every SEC rule to all selected APIs; and retains all unresolved decisions for human review. No implementation code was read or changed, and no API was run.
