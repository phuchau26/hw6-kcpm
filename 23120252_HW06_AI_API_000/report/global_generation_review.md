# G2.4.1 — Global Coverage & Test Oracle Review

## 1. Verified Test Case Inventory

Đã đọc trực tiếp 12 artifacts `*_ai_generated.md`. Không sửa test case gốc.

| API | Primary technique / ID range | Count | Coverage / requirements | Oracle & fixture/verification profile |
| --- | --- | ---: | --- | --- |
| Login | EP/BVA `L-EPBVA-01…14` | 14 | `L-COV-01…05`; FR-02; `LOG-BR-01…04` | Definitive/PARTIAL credential-lockout assertions; controlled account; API response/state observations. |
| Login | State `L-ST-01…09` | 9 | `L-COV-04…06`; `LOG-BR-02…07` | Sequence/fresh account; lockout/time and counter-reset blockers. |
| Login | Security `L-SEC-01…08` | 8 | `L-COV-08…11`; SEC-01/02/05 | Fresh account; mostly PARTIAL/EXPLORATORY; no real JWT in artifacts. |
| Login | Schema `L-SCH-01…03` | 3 | `L-COV-07`; `LOG-BR-05/06` | High-level success response; valid account; response inspection. |
| Checkout | EP/BVA `C-EPBVA-01…14` | 14 | `C-COV-01…06`; FR-08; `CHK-BR-01…05/07` | Fresh user/cart; server-total and cart observation conditional on success. |
| Checkout | State `C-ST-01…07` | 7 | `C-COV-05/06/10`; `CHK-BR-05/07` | Fresh cart/order context; API-only setup/verification limited. |
| Checkout | Security `C-SEC-01…09` | 9 | `C-COV-01/03/07…10`; SEC-02/05 | Isolated users/carts; price/ownership/replay partly exploratory. |
| Admin status | EP/BVA `O-EPBVA-01…10` | 10 | `O-COV-01…04`; `ORD-BR-01…03` | Fresh orders; request domain/auth partitioning. |
| Admin status | State `O-ST-01…14` | 14 | `O-COV-05…07/10`; `ORD-BR-04…07` | Fresh order fixtures/sequences; state observation limited. |
| Admin status | Security `O-SEC-01…06` | 6 | `O-COV-03/04/09`; SEC-02/03/05 | Isolated orders/token contexts; injection/property tests. |

**Verified total: 94 unique test cases** (Login 34, Checkout 30, Admin 30). Secondary techniques occur where documented: EP auth cases overlap security; state fixtures use semantic/state assertions; schema Login cases are schema-adjacent high-level response checks. Expected results, verification methods and fixture dependencies remain in the cited source artifact for each ID; no execution coverage exists.

## 2. Duplicate Analysis

| API | Finding | Classification / action |
| --- | --- | --- |
| Login | Valid-login EP, state success and Login schema cases all touch success response. | Legitimate variant / cross-mapping: objectives differ (partition, state, high-level schema); count once each ID. |
| Login | Invalid credentials and lockout sequences overlap authentication failure. | Overlapping coverage, not duplicate: different counter states/sequences. |
| Checkout | Total mismatch EP and price-tampering security share input. | Legitimate variant: EP isolates domain; security tests server-derived integrity. |
| Checkout | Empty/retry/replay occur in State and Security analyses. | Cross-mapped; replay/security did not create duplicate target cases. |
| Admin | `O-EPBVA-01`, `O-ST-01`, `O-ST-06`, `O-ST-14` share `pending→confirmed`. | Legitimate variant: baseline input, isolated transition, lifecycle and replay/no-op. |
| Admin | Missing auth/non-Admin/invalid transition/replay are referenced in Security. | Cross-mapped, not regenerated. |

Không phát hiện duplicate hoàn toàn (cùng objective, precondition, input/sequence và assertion) cần loại bỏ. Đây là designed review, không phải Human Audit verdict.

## 3. Requirement Coverage Summary

| Area | Status | Basis / limitation |
| --- | --- | --- |
| FR-02 Login | PARTIALLY COVERED | Credential, lockout threshold, success and security conditions designed; reset/expiry/error contract lacks oracle. |
| FR-08 Checkout | PARTIALLY COVERED | Auth, server-total invariant, cart-clear-on-success designed; total handling, empty/failure/replay/order effects lack contract. |
| FR-10/FR-18 Admin | PARTIALLY COVERED | 25 transitions designed (5 valid/14 invalid/6 undetermined); initial state and shipping cancellation unresolved. |
| SEC-01 | NOT TESTABLE WITH CURRENT ORACLE | Storage property cannot be proven API-only. |
| SEC-02/03 | PARTIALLY COVERED | Access assertions designed; JWT lifecycle/error contract missing. |
| SEC-04 | PARTIALLY COVERED | UI-only display rule; no API response schema assertion. |
| SEC-05 | PARTIALLY COVERED | Injection risk cases designed; API-only test cannot prove parameterized implementation. |
| Response schema Checkout/Admin | NOT TESTABLE WITH CURRENT ORACLE | No formal/example/textual response shape. |

All entries are **designed coverage**; executed coverage is **0**.

## 4. Test Oracle Classification and Automation Readiness

| API | DEFINITIVE | PARTIAL | EXPLORATORY | BLOCKED | Automation readiness / main blockers |
| --- | ---: | ---: | ---: | ---: | --- |
| Login (34) | 12 | 14 | 5 | 3 | Postman/Newman feasible for most; needs controlled accounts, counter reset/isolation and 30-second lockout timing. Blocked: reset/expiry/response-schema details. |
| Checkout (30) | 2 | 12 | 13 | 3 | Requires fresh user/cart and approved order/cart observation. Server accepted-total, failure/replay/ownership and response schema block definitive automation. |
| Admin (30) | 15 | 7 | 6 | 2 | Requires fixtures in known source states, valid Admin/non-Admin tokens and order observation. Initial-state setup and response/ownership/no-op ambiguities remain. |
| **Total (94)** | **29** | **33** | **24** | **8** | No scripts created and no API executed. |

Definitions: DEFINITIVE has a complete specification oracle; PARTIAL has at least one definitive assertion but incomplete expected behaviour; EXPLORATORY records observation only; BLOCKED lacks an approved/reproducible fixture, execution or verification path. Classifications are review estimates per case family; individual test artifacts remain authoritative.

## 5. Schema Coverage Gap Investigation

Login has high-level `200 OK`, JWT `token` and `user` information, supporting 3 limited cases. Checkout and Admin have no formal schema, response example, status convention, root type, fields/types, header/content-type or additional-properties policy. Admin’s “appropriate error message” is a high-level semantic principle, not an error JSON schema.

Possible directions requiring student/instructor decision, not applied here: obtain an official OpenAPI/response contract; obtain an authoritative API-spec addendum; or explicitly classify response schema as non-testable. Implementation/observed responses are not normative substitutes.

## 6. Proposed Gap-Filling Conditions — no test cases generated

| API | Remaining count target | Proposed condition (only if oracle/fixture is approved) | Technique |
| --- | ---: | --- | --- |
| Login | 1 | Counter reset after successful login, only if requirement clarification defines it. | State Transition |
| Checkout | 5 | Empty cart, failed checkout side effects, retry/replay, ownership isolation, accepted-total observation after success. | State / Security / exploratory |
| Admin | 5 | Fixture setup/observation for source states; shipping cancellation clarification; same-state/replay clarification; response contract; safe-display UI scope. | State / Schema / Security |

These are opportunities, not generated cases and not hidden assumptions.

## 7. Prioritized issues and blockers

1. **HIGH:** No response contract for Checkout/Admin blocks schema validation and exact error assertions.
2. **HIGH:** Checkout server-total accept/reject/observation ambiguity blocks price oracle completion.
3. **HIGH:** Admin `shipping→canceled`, same-state/replay and fixture-source-state setup require clarification.
4. **MEDIUM:** JWT error/expiry/revocation and API-only state/cart/order observation contracts are absent.
5. **MEDIUM:** SEC-01/SEC-05 cannot be proven through API response alone.

## 8. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I017`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART017`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW.
