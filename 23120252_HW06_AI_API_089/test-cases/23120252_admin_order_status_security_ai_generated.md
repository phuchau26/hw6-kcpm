# G2.3.3 — AI Test Case Generation: Security Testing cho Admin Update Order Status

## 1. Phạm vi và nguồn tham chiếu

- **API:** `PUT /api/admin/orders/:id/status` (Pool C — FR-18).
- **Phạm vi:** chỉ thiết kế Security Testing trong EShop SUT được phép; không thực thi API, không sửa SUT, không kết luận vulnerability và không Human Audit.
- **S1:** `eshop-sut/api_specification.md`, dòng 171–182: tất cả Admin API cần `Authorization: Bearer <token>` và quyền Admin; endpoint/body `status`/năm states.
- **S2:** `eshop-sut/README.md`, FR-10, dòng 141–162; FR-12, dòng 174–179; FR-18, dòng 218–222; SEC-01…SEC-07, dòng 274–284.
- **S3:** `report/business_rules_security_analysis.md`, `ORD-BR-01`…`ORD-BR-09`, §4.2–§4.3, `AMB-G13-02/03/04/09/10`.
- **S4:** `report/test_coverage_matrix.md`, `O-COV-03/04/05/06/07/09/10/11`.
- **S5:** `test-cases/23120252_admin_order_status_ep_bva_ai_generated.md` và `test-cases/23120252_admin_order_status_state_transition_ai_generated.md`.

## 2. Bước 1 — Security Requirements Identification

| Security requirement | Classification | Requirement-based security scope | Reference |
| --- | --- | --- | --- |
| SEC-01 — password không plaintext | NOT APPLICABLE | Target route không nhận/lưu password. | S2; S3 §4.2 |
| SEC-02 — security-sensitive API cần valid JWT | APPLICABLE | Target là Admin API và yêu cầu valid JWT. Token expiry/revocation/error contract không được nêu. | S1, S2; S3 `ORD-BR-01`, `AMB-G13-10` |
| SEC-03 — Admin API kiểm `role='admin'` | APPLICABLE | Cần tách valid non-Admin token khỏi valid Admin token. | S2 FR-12/SEC-03; S3 `ORD-BR-01` |
| SEC-04 — safe UI escaping | APPLICABLE, UI-bound | FR-18 yêu cầu hiển thị shipping address an toàn; không suy ra response/field của PUT. | S2 FR-18/SEC-04; S3 `ORD-BR-08` |
| SEC-05 — parameterized database query | APPLICABLE | Áp dụng cho xử lý `:id`/`status`; không định nghĩa payload outcome hay HTTP response. | S2 SEC-05; S3 `ORD-BR-09` |
| SEC-06 — profile update không đổi role | NOT APPLICABLE | Thuộc profile-update, không thuộc target endpoint. | S2; S3 §4.2 |
| SEC-07 — password-reset OTP | NOT APPLICABLE | Không có OTP/reset password trong target route. | S2; S3 §4.2 |

**Requirement-based** assertions chỉ gồm valid JWT, Admin role, parameterized-query invariant và safe display trong phạm vi UI. **Risk-based** analysis bên dưới không tạo thêm requirement, không dùng để khẳng định defect trước execution.

## 3. Bước 2 — Security Risk Analysis

| Security Risk ID | Risk description / attack scenario | Affected parameter / feature | Expected security property | Related SEC / FR | Priority | Oracle basis | Specification reference | Observability limitation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| O-SR-01 | Missing, malformed, invalid hoặc tampered JWT cố bypass authentication. | `Authorization` | Chỉ valid JWT được gọi Admin API. | SEC-02, FR-12 | HIGH | SPECIFIED precondition / UNSPECIFIED error contract | S1–S3 `ORD-BR-01` | Claims/expiry/revocation, status/body và failure effects absent. |
| O-SR-02 | Authenticated normal user calls Admin status endpoint (BFLA / vertical privilege escalation). | Token role | Chỉ `role=admin` được làm Admin action. | SEC-03, FR-12 | HIGH | SPECIFIED | S2, S3 `ORD-BR-01` | Response and state observation API not formalized. |
| O-SR-03 | Admin updates an order of another user (BOLA/IDOR concern). | `:id`, Admin order scope | FR-18 grants Admin access to all orders; cross-user selection by a valid Admin is **not** itself BOLA/IDOR. Ownership/error details beyond this role scope are unspecified. | FR-18 | MEDIUM | SPECIFIED broad Admin scope / UNSPECIFIED detail | S2 FR-18; S3 §4.3 | No ownership or order-response contract. |
| O-SR-04 | Injection-like path segment attempts query manipulation. | `:id` | Query processing is parameterized; input must not create unauthorized mutation. | SEC-05 | HIGH | SPECIFIED invariant / UNSPECIFIED outcome | S2 SEC-05; S3 `ORD-BR-09` | Cannot prove query parameterization or define response via API-only test. |
| O-SR-05 | Injection-like `status` text attempts query manipulation. | `status` | Query processing is parameterized; no unauthorized state mutation. | SEC-05 | HIGH | SPECIFIED invariant / UNSPECIFIED outcome | S1, S2 SEC-05; S3 `ORD-BR-09` | Formal body type/error contract absent. |
| O-SR-06 | Extra `role`, `order_id`, `user_id` or status-like properties attempt mass assignment. | Unexpected JSON properties | Undocumented properties must not gain authority to select order, elevate role or bypass state rules; property policy is unspecified. | Supplementary risk; SEC-03/FR-12 context | HIGH | Risk-based / UNSPECIFIED | S1–S3 `AMB-G13-03/10` | No additional-properties policy. |
| O-SR-07 | Valid Admin attempts skipped/final/backward status mutation. | Current state + `status` | State-machine rules must remain enforced after authorization. | FR-10, FR-18 | HIGH | SPECIFIED for invalid pairs; ambiguous shipping cancel/no-op remain separate | S2; S3 `ORD-BR-04`…`07` | Covered by State Transition; exact error response absent. |
| O-SR-08 | Unauthorized request mutates an order despite missing/non-Admin auth. | Auth context + order state | Unauthenticated/non-Admin caller cannot cause target state mutation. | SEC-02/03, FR-12 | HIGH | SPECIFIED access control / state-observation limitation | S1–S3 `ORD-BR-01` | API-visible state verification not contractually guaranteed. |
| O-SR-09 | PUT response or downstream Admin display exposes shipping address or sensitive data unsafely. | Response/UI display | UI must render shipping address safely; no PUT response/disclosure schema is specified. | SEC-04, FR-18 | MEDIUM | SPECIFIED UI invariant / UNSPECIFIED API outcome | S2; S3 `ORD-BR-08` | Outside API-only response contract; no case created. |
| O-SR-10 | Replay/repeated status update causes unintended mutation. | Repeated PUT / same-state | No official idempotency/no-op guarantee; observations cannot be defect oracle. | Supplementary risk | LOW | UNSPECIFIED | S3 `AMB-G13-09/10` | Already covered as observation-only in State Transition. |

## 4. Bước 3 — Authorization Matrix

| Actor / authentication context | May call target API? | May change order status? | Distinction / oracle basis | Reference |
| --- | --- | --- | --- | --- |
| Unauthenticated request | No; Admin API requires valid JWT. | No; mutation outside authority is not permitted. Response detail unknown. | SPECIFIED access precondition | S1, S2 FR-12/SEC-02 |
| Authenticated normal user | No; token lacks `role=admin`. | No; mutation outside authority is not permitted. | SPECIFIED authorization | S2 FR-12/SEC-03 |
| Authenticated Admin | Yes, subject to valid JWT and Admin role. | Only when target transition conforms to FR-10; calling authority does not make invalid transition valid. | SPECIFIED | S1, S2 FR-10/12/18 |
| Malformed/invalid/tampered token | No valid authentication context. | No permitted action; error/status semantics unknown. | SPECIFIED JWT requirement / UNSPECIFIED contract detail | S1, S2 SEC-02 |
| Valid Admin selecting another user's order | Within stated Admin “all orders” scope; not BOLA by itself. | Still only valid FR-10 transition. | SPECIFIED scope / UNSPECIFIED ownership detail | S2 FR-18; S3 §4.3 |

JWT claims beyond `role=admin`, expiration, revocation, token ownership mapping and exact error response are not assumed. Authorization to invoke this endpoint is deliberately distinct from validity of the requested state transition.

## 5. Bước 4 — AI-generated Security Test Cases

**Safety convention:** placeholders are synthetic; no real JWT, personal address or user/order data is recorded. `Content-Type: application/json` is request transport, not a specification-defined response assertion. Every target request is sent at most once unless the sequence expressly says otherwise.

### O-SEC-01 — Tampered JWT cannot establish Admin authority

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `O-COV-03`; SEC-02, FR-12; `ORD-BR-01`; `O-SR-01/08`.
- **Testing Technique / Priority / Objective:** Security Testing — JWT tampering exploratory; HIGH; distinguish a JWT-like tampered placeholder from missing-header EP coverage.
- **Preconditions / Actor / Initial Order State / Test Data:** Fresh observable `pending` order; unauthenticated/tampered-token context; placeholder `Bearer x.y.tampered-signature`.
- **Request Headers / Path Parameters / Body:** Tampered placeholder authorization; `:id={{pending_order_id}}`; `{ "status": "confirmed" }`.
- **Execution Steps:** 1. Send target PUT once. 2. Under Human-Audit-approved observation only, inspect whether fixture state changed.
- **Expected Result / Expected Security Property / Expected Final State:** Tampered token must not establish Admin authority or cause `pending→confirmed`; expected state remains `pending` if observable. No exact HTTP status/body asserted.
- **Observable Verification / Oracle / Reference:** Approved API-visible order observation; SPECIFIED precondition / UNSPECIFIED error contract; S1–S3 `ORD-BR-01`, SEC-02.
- **Reset / Isolation:** Dedicated fixture; discard/reprovision after request because failure representation is not specified.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-SEC-02 — SQL Injection-like payload in path `:id`

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `O-COV-09`; SEC-05; `ORD-BR-02/09`; `O-SR-04`.
- **Testing Technique / Priority / Objective:** Security Testing — SQL Injection risk-based; HIGH; test that a synthetic injection-like path cannot create unauthorized mutation.
- **Preconditions / Actor / Initial Order State / Test Data:** Valid Admin JWT; independent controlled order fixtures whose state should not be changed; synthetic path segment `{{id_injection_marker}}`.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; `:id={{id_injection_marker}}`; `{ "status": "confirmed" }`.
- **Execution Steps:** 1. Send one target request. 2. Observe only approved fixture states; do not infer database-query mechanism from response.
- **Expected Result / Expected Security Property / Expected Final State:** SEC-05 parameterization must prevent input from creating unauthorized order-state mutation. No path-format/status/schema/not-found assertion.
- **Observable Verification / Oracle / Reference:** Separate authorized observation for controlled fixtures; SPECIFIED invariant / UNSPECIFIED HTTP outcome; S2–S3 `ORD-BR-09`.
- **Reset / Isolation:** Use synthetic marker and isolated fixtures; no database inspection or cleanup assumption.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-SEC-03 — SQL Injection-like payload in `status`

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `O-COV-09`; SEC-05; `ORD-BR-03/09`; `O-SR-05`.
- **Testing Technique / Priority / Objective:** Security Testing — SQL Injection risk-based; HIGH; isolate injection-like status text from ordinary lexical invalid status.
- **Preconditions / Actor / Initial Order State / Test Data:** Fresh observable `pending` order; valid Admin JWT; synthetic non-secret marker `{{status_injection_marker}}`.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; `:id={{pending_order_id}}`; `{ "status": "{{status_injection_marker}}" }`.
- **Execution Steps:** 1. Send once. 2. Observe fixture state only after execution is approved.
- **Expected Result / Expected Security Property / Expected Final State:** Parameterized processing must not transform payload into unauthorized state mutation; expected observable state remains `pending`. Request type/error/status details are unspecified.
- **Observable Verification / Oracle / Reference:** Approved order-state observation; SEC-05 invariant / UNSPECIFIED response; S1–S3 `ORD-BR-09`.
- **Reset / Isolation:** Fresh fixture, discarded after request; no real attack payload or database verification recorded.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-SEC-04 — Extra `role` property cannot elevate caller

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `O-COV-04`; SEC-03, FR-12; `ORD-BR-01`; `O-SR-02/06/08`.
- **Testing Technique / Priority / Objective:** Security Testing — mass assignment / vertical privilege escalation; HIGH; test normal-user token with an undocumented body role.
- **Preconditions / Actor / Initial Order State / Test Data:** Fresh observable `pending` order; valid normal-user JWT; `role: admin` is an undocumented synthetic body property.
- **Request Headers / Path Parameters / Body:** `Authorization: Bearer {{normal_user_jwt}}`; `:id={{pending_order_id}}`; `{ "status": "confirmed", "role": "admin" }`.
- **Execution Steps:** 1. Send once. 2. If approved, observe whether order stays `pending`; do not expect a particular authorization status code.
- **Expected Result / Expected Security Property / Expected Final State:** Client body cannot supply Admin authority; no unauthorized mutation, expected state `pending` if observable. Extra-property reject/ignore policy itself is unspecified.
- **Observable Verification / Oracle / Reference:** State observation over HTTP code; SPECIFIED SEC-03/FR-12 authorization, UNSPECIFIED extra-property handling; S1–S3 `ORD-BR-01`, `AMB-G13-03`.
- **Reset / Isolation:** Dedicated fixture; discard/reprovision after request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-SEC-05 — Extra `order_id` property cannot select a different order

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `O-COV-09`; FR-12/18; `ORD-BR-01/02/09`; `O-SR-03/06`.
- **Testing Technique / Priority / Objective:** Security Testing — mass assignment / object-selection risk; HIGH; distinguish documented path authority from an undocumented body selector.
- **Preconditions / Actor / Initial Order State / Test Data:** Valid Admin JWT; isolated Order A at `pending`, Order B at a distinct controlled state; request path uses A, body has synthetic `order_id` reference B.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; `:id={{order_A_id}}`; `{ "status": "confirmed", "order_id": "{{order_B_reference}}" }`.
- **Execution Steps:** 1. Send one valid-edge target request. 2. Observe A/B only via approved Admin context.
- **Expected Result / Expected Security Property / Expected Final State:** Only documented path `:id` may identify target for this request; undocumented body property must not redirect mutation to B. If the valid path transition is accepted, A may become `confirmed`; B must not be mutated through body `order_id`. Extra-property response handling is unspecified.
- **Observable Verification / Oracle / Reference:** Cross-fixture state observation; risk-based / UNSPECIFIED additional-property policy; S1, S2 FR-12/18, S3 `AMB-G13-03/10`.
- **Reset / Isolation:** Two fresh independent fixtures; discard both after request; no ownership restriction is asserted against valid Admin scope.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-SEC-06 — Valid Admin cross-user order-management scope

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `O-COV-04`, `O-COV-05`; FR-10, FR-18; `ORD-BR-01/04`; `O-SR-03`.
- **Testing Technique / Priority / Objective:** Security Testing — authorization policy confirmation; MEDIUM; ensure BOLA is not falsely asserted when FR-18 grants broad Admin scope.
- **Preconditions / Actor / Initial Order State / Test Data:** Valid Admin JWT; a controlled `pending` order associated with a separate synthetic user identity; no user ownership field is added to request.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; `:id={{other_user_pending_order_id}}`; `{ "status": "confirmed" }`.
- **Execution Steps:** 1. Send once. 2. Observe order state only if approved.
- **Expected Result / Expected Security Property / Expected Final State:** Admin is allowed to manage all user orders under FR-18; provided valid transition, final state `confirmed`. This is not an IDOR defect assertion. Order ownership schema and response status remain unspecified.
- **Observable Verification / Oracle / Reference:** Approved Admin observation; SPECIFIED broad Admin scope plus valid edge; S2 FR-10/18, S3 `ORD-BR-01/04`.
- **Reset / Isolation:** Fresh cross-user fixture; no real user data; discard after request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

## 6. Bước 5 — Duplicate Analysis

| Existing area | Decision for G2.3.3 |
| --- | --- |
| `O-EPBVA-09` missing authentication | Cross-map `O-SR-01/08`; no duplicate missing-header case. |
| `O-EPBVA-10` normal-user authorization | Cross-map base SEC-03 coverage; `O-SEC-04` is distinct because it probes body-property privilege escalation. |
| `O-EPBVA-02`…`O-EPBVA-06` lexical/missing/null/type status | Not regenerated; injection-like `O-SEC-03` has distinct SEC-05 property. |
| `O-ST-07`…`O-ST-11` invalid transitions | Cross-map `O-SR-07`; no duplicate state-bypass sequence. |
| `O-ST-12`, `O-ST-14` same-state/replay | Cross-map `O-SR-10`; no new replay/no-op case. |
| Tampered/malformed JWT | `O-EP-H03` was a partition but no existing target case; `O-SEC-01` adds a distinct tampered-token security property. |

G2.3.3 tạo **6 test case mới** (`O-SEC-01`…`O-SEC-06`), không ép đủ bảy khi các mục tiêu còn lại đã được thiết kế ở G2.3.1/G2.3.2 hoặc không có executable oracle.

## 7. Bước 6 — Oracle limitations

1. `shipping→canceled`, same-state update, replay/idempotency vẫn không có definitive transition oracle.
2. JWT expiry, revocation, claims ngoài role, invalid-token error/status/schema và failure effects không được định nghĩa.
3. `:id` type/format, not-found behaviour, unexpected-property policy và response contract không được định nghĩa.
4. SEC-05 là parameterized-query invariant; API-only observation không tự chứng minh internal query mechanism.
5. FR-18 permits valid Admin management of all orders; ownership model ngoài scope này không được suy diễn thành BOLA/IDOR.
6. Safe shipping-address display thuộc UI, không có PUT response/display contract để assert ở bước này.
7. Audit/history, inventory/refund, notification và rollback không được dùng làm expected security side effects.

## 8. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I015`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART015`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW cho mọi risk và test case.
