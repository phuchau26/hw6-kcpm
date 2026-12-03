# G2.3.2 — AI Test Case Generation: State Transition Testing cho Admin Update Order Status

## 1. Phạm vi và nguồn tham chiếu

- **API:** `PUT /api/admin/orders/:id/status` (Pool C — FR-18).
- **Phạm vi:** State Transition Testing cho status order. Không chạy API, không sửa SUT, không suy diễn từ implementation và không thực hiện Human Audit.
- **S1:** `eshop-sut/api_specification.md`, dòng 171–182: tất cả Admin APIs yêu cầu `Authorization: Bearer <token>` và quyền Admin; endpoint/body `status`; năm giá trị status.
- **S2:** `eshop-sut/README.md`, FR-10, dòng 141–162: state diagram, final-state rule, shipping cancellation constraint và invalid transition error principle.
- **S3:** `eshop-sut/README.md`, FR-12, dòng 174–179; FR-18, dòng 218–222; FR-20, dòng 233–236.
- **S4:** `report/business_rules_security_analysis.md`, `ORD-BR-01`…`ORD-BR-09`, §3.3, `AMB-G13-02/03/04/09/10`.
- **S5:** `report/test_coverage_matrix.md`, `O-COV-05`…`O-COV-10`.
- **S6:** `test-cases/23120252_admin_order_status_ep_bva_ai_generated.md`, đặc biệt `O-EPBVA-01` và §6 Coverage/Duplicate Analysis.

## 2. Bước 1 — Identify States

| Hạng mục | Kết quả | Oracle basis | Reference / limitation |
| --- | --- | --- | --- |
| Toàn bộ states | `pending`, `confirmed`, `shipping`, `delivered`, `canceled`. | SPECIFIED | S1, S2 |
| Initial state | Không được nêu cho order được tạo mới; không suy ra từ Checkout hay implementation. | UNSPECIFIED | S1, S2; S4 `AMB-G13-03` |
| Intermediate states | `pending`, `confirmed`, `shipping` có outgoing edge trong FR-10, nhưng không phải bằng chứng về initial state. | SPECIFIED graph structure | S2 |
| Terminal states | `delivered`, `canceled`; không được chuyển sang trạng thái **khác**. | SPECIFIED | S2; S4 `ORD-BR-05` |
| Valid Admin edges | `pending→confirmed`, `pending→canceled`, `confirmed→shipping`, `confirmed→canceled`, `shipping→delivered`. | SPECIFIED | S2; S4 `ORD-BR-04` |
| Cancellation | User/Admin may cancel from `pending` and `confirmed`. Khi `shipping`, User không được tự hủy, chỉ Admin được thao tác; diagram không vẽ `shipping→canceled`, nên endpoint Admin chưa có definitive transition oracle. | SPECIFIED cho hai edge đầu; AMBIGUOUS cho `shipping→canceled` | S2, S3 FR-20; S4 `ORD-BR-04/07`, `AMB-G13-04` |
| Same-state request | FR-10 mô tả state change, không quy định no-op update/replay (`pending→pending`, v.v.). | UNDETERMINED | S4 `ORD-BR-06`, `AMB-G13-09/10` |
| Actor/guard | Target API yêu cầu valid JWT và `role=admin`; chỉ assessment của Admin endpoint được thiết kế. | SPECIFIED | S1, S3; S4 `ORD-BR-01` |
| Non-state effects | Persistence history, audit log, inventory/refund, notification, idempotency và response schema/status không được định nghĩa. | UNSPECIFIED | S1–S4 |

## 3. Bước 2 — State Transition Matrix (25 source-target pairs)

**Legend:** `A` = Admin (target endpoint); valid JWT + `role=admin` là guard chung. “State unchanged” ở row INVALID là invariant logic: vì transition không được phép, order không được chuyển sang target; HTTP status/body không được suy ra.

| Transition ID | Source | Target | Actor | Guard condition ngoài guard chung | Classification | Oracle basis | Specification reference |
| --- | --- | --- | --- | --- | --- | --- | --- |
| O-T01 | pending | pending | A | No-op semantics needed | UNDETERMINED | Same-state semantics absent | S2; S4 `AMB-G13-09` |
| O-T02 | pending | confirmed | A | FR-10 confirmation edge | VALID | Explicit edge | S2; S4 `ORD-BR-04` |
| O-T03 | pending | shipping | A | No edge; skips `confirmed` | INVALID | Transition not drawn; invalid transition error principle | S2; S4 `ORD-BR-05/06` |
| O-T04 | pending | delivered | A | No edge; skips states | INVALID | Transition not drawn; invalid transition error principle | S2; S4 `ORD-BR-05/06` |
| O-T05 | pending | canceled | A | Cancellation edge | VALID | Explicit User/Admin cancellation edge | S2, S3; S4 `ORD-BR-04` |
| O-T06 | confirmed | pending | A | No reverse edge | INVALID | Transition not drawn | S2; S4 `ORD-BR-05/06` |
| O-T07 | confirmed | confirmed | A | No-op semantics needed | UNDETERMINED | Same-state semantics absent | S2; S4 `AMB-G13-09` |
| O-T08 | confirmed | shipping | A | FR-10 shipping edge | VALID | Explicit edge | S2; S4 `ORD-BR-04` |
| O-T09 | confirmed | delivered | A | No edge; skips `shipping` | INVALID | Transition not drawn | S2; S4 `ORD-BR-05/06` |
| O-T10 | confirmed | canceled | A | Cancellation edge | VALID | Explicit User/Admin cancellation edge | S2, S3; S4 `ORD-BR-04` |
| O-T11 | shipping | pending | A | No reverse edge | INVALID | Transition not drawn | S2; S4 `ORD-BR-05/06` |
| O-T12 | shipping | confirmed | A | No reverse edge | INVALID | Transition not drawn | S2; S4 `ORD-BR-05/06` |
| O-T13 | shipping | shipping | A | No-op semantics needed | UNDETERMINED | Same-state semantics absent | S2; S4 `AMB-G13-09` |
| O-T14 | shipping | delivered | A | FR-10 completion edge | VALID | Explicit edge | S2; S4 `ORD-BR-04` |
| O-T15 | shipping | canceled | A | Prose reserves shipping cancellation action to Admin; diagram omits edge | UNDETERMINED | Contradictory/incomplete specification | S2; S4 `ORD-BR-07`, `AMB-G13-04` |
| O-T16 | delivered | pending | A | Source is final | INVALID | Final state cannot move to another state | S2; S4 `ORD-BR-05` |
| O-T17 | delivered | confirmed | A | Source is final | INVALID | Final state cannot move to another state | S2; S4 `ORD-BR-05` |
| O-T18 | delivered | shipping | A | Source is final | INVALID | Final state cannot move to another state | S2; S4 `ORD-BR-05` |
| O-T19 | delivered | delivered | A | No-op semantics needed | UNDETERMINED | Final-state wording only bans another state; no same-state rule | S2; S4 `AMB-G13-09` |
| O-T20 | delivered | canceled | A | Source is final | INVALID | Final state cannot move to another state | S2; S4 `ORD-BR-05` |
| O-T21 | canceled | pending | A | Source is final | INVALID | Final state cannot move to another state | S2; S4 `ORD-BR-05` |
| O-T22 | canceled | confirmed | A | Source is final | INVALID | Final state cannot move to another state | S2; S4 `ORD-BR-05` |
| O-T23 | canceled | shipping | A | Source is final | INVALID | Final state cannot move to another state | S2; S4 `ORD-BR-05` |
| O-T24 | canceled | delivered | A | Source is final | INVALID | Final state cannot move to another state | S2; S4 `ORD-BR-05` |
| O-T25 | canceled | canceled | A | No-op semantics needed | UNDETERMINED | Final-state wording only bans another state; no same-state rule | S2; S4 `AMB-G13-09` |

**Tổng ma trận:** 25 pairs = **5 VALID**, **14 INVALID**, **6 UNDETERMINED**. No expected HTTP status, response schema hay exact error message được gán.

## 4. Bước 3 — State Transition Coverage

| Nhóm coverage | Pairs / sequences được thiết kế | Lý do và giới hạn |
| --- | --- | --- |
| Valid forward transitions | O-T02/O-T05/O-T08/O-T10/O-T14; `O-ST-01`…`O-ST-06` | Có explicit edge. `O-ST-06` kiểm tra lifecycle đầy đủ nhưng không thay thế case isolated cho mỗi edge. |
| Skipped states | O-T03/O-T04/O-T09; `O-ST-07`, `O-ST-08` | Invalid; expected invariant là không chuyển sang target. Không dựa riêng HTTP code. |
| Backward transitions | O-T06/O-T11/O-T12; `O-ST-08`, `O-ST-09` | Invalid; expected invariant là order không đổi state. |
| Cancellation | O-T05/O-T10/O-T15; `O-ST-02`, `O-ST-04`, `O-ST-13` | Pending/confirmed cancellation specified. `shipping→canceled` chỉ exploratory/UNDETERMINED. |
| Terminal-state transitions | O-T16…O-T18/O-T20/O-T21…O-T24; `O-ST-10`, `O-ST-11` | Validates final-state invariant through sequential distinct targets; no audit/inventory implication. |
| Same-state updates | O-T01/O-T07/O-T13/O-T19/O-T25; `O-ST-12`, `O-ST-14` | No-op and repeated request semantics absent; results are observation-only, not defect oracle. |
| Complete lifecycle | `pending→confirmed→shipping→delivered`; `O-ST-06` | No initial-state claim: fixture must already be prepared at `pending`. |
| Sequential invalid updates | `O-ST-07`…`O-ST-11` | Fresh fixture per sequence except deliberate repeated targets in terminal tests. |
| Replay/repeated status | `confirmed→confirmed`; `O-ST-14` | Distinct from a generic same-state matrix sweep because it repeats a previously successful target request; no idempotency oracle. |

## 5. Bước 4 — AI-generated State Transition Test Cases

**Quy ước chung:** `{{admin_jwt}}` và `{{..._order_id}}` là placeholders tổng hợp, không lưu token/ID thật. Every target request dùng `Authorization: Bearer {{admin_jwt}}`, `Content-Type: application/json`, path `:id={{fixture_order_id}}` và body `{ "status": "{{target_status}}" }`, trừ khi sequence nêu khác. Setup/verification requests không tính là target test case.

### O-ST-01 — `pending → confirmed`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-05`; FR-10/FR-18; `ORD-BR-01/04`; `O-T02`.
- **Testing Technique / Priority / Objective:** State Transition Testing; HIGH; xác minh Admin confirmation edge.
- **Preconditions / Initial Order State / Test Data:** Fresh observable order fixture đã ở `pending`; valid Admin JWT; `{{pending_order_id}}`.
- **Request Sequence:** Target PUT `status=confirmed`.
- **Expected Result after each request / Final State / Side Effects:** Sau request, order chuyển `pending→confirmed`; final `confirmed`. Không assert status code/body, audit, notification, inventory hay history.
- **Observable Verification / Oracle / Reference:** Human-Audit-approved Admin order observation nếu API-visible; otherwise API-only observability is limited. SPECIFIED; S1–S4 `ORD-BR-01/04`.
- **Reset / Isolation:** Không reuse fixture cần `pending`; dispose/reprovision after request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-02 — `pending → canceled`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-05`; FR-10/FR-18; `ORD-BR-01/04`; `O-T05`.
- **Testing Technique / Priority / Objective:** State Transition Testing; HIGH; kiểm tra cancellation edge cho Admin từ `pending`.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `pending` fixture; valid Admin JWT.
- **Request Sequence:** Target PUT `status=canceled`.
- **Expected Result after each request / Final State / Side Effects:** Sau request, final `canceled`. Không assert refund, inventory restoration, audit/history hay response representation.
- **Observable Verification / Oracle / Reference:** Admin order observation if approved; SPECIFIED; S2–S4 `ORD-BR-04`.
- **Reset / Isolation:** Final fixture discarded; không reuse.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-03 — `confirmed → shipping`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-05`; FR-10/FR-18; `ORD-BR-01/04`; `O-T08`.
- **Testing Technique / Priority / Objective:** State Transition Testing; HIGH; kiểm tra shipping edge.
- **Preconditions / Initial Order State / Test Data:** Fresh observable order fixture ở `confirmed`; valid Admin JWT.
- **Request Sequence:** Target PUT `status=shipping`.
- **Expected Result after each request / Final State / Side Effects:** Order transitions to `shipping`; no HTTP schema/status or shipping side effect is assumed.
- **Observable Verification / Oracle / Reference:** Approved API-visible order-state observation; SPECIFIED; S2–S4 `ORD-BR-04`.
- **Reset / Isolation:** Fixture becomes `shipping`; reserve only for deliberate sequence or discard.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-04 — `confirmed → canceled`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-05`; FR-10/FR-18; `ORD-BR-01/04`; `O-T10`.
- **Testing Technique / Priority / Objective:** State Transition Testing; HIGH; kiểm tra cancellation edge từ `confirmed`.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `confirmed` fixture; valid Admin JWT.
- **Request Sequence:** Target PUT `status=canceled`.
- **Expected Result after each request / Final State / Side Effects:** Order transitions to final `canceled`; non-state effects unspecified.
- **Observable Verification / Oracle / Reference:** Approved Admin observation; SPECIFIED; S2–S4 `ORD-BR-04`.
- **Reset / Isolation:** Final fixture discarded.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-05 — `shipping → delivered`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-05`; FR-10/FR-18; `ORD-BR-01/04/05`; `O-T14`.
- **Testing Technique / Priority / Objective:** State Transition Testing; HIGH; kiểm tra completion edge into final state.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `shipping` fixture; valid Admin JWT.
- **Request Sequence:** Target PUT `status=delivered`.
- **Expected Result after each request / Final State / Side Effects:** Order transitions to final `delivered`; no outgoing mutation, audit/inventory/notification assertion here.
- **Observable Verification / Oracle / Reference:** Approved Admin observation; SPECIFIED; S2–S4 `ORD-BR-04/05`.
- **Reset / Isolation:** Final fixture discarded.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-06 — Complete valid lifecycle

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-05`; FR-10/FR-18; `ORD-BR-01/04/05`; `O-T02`, `O-T08`, `O-T14`.
- **Testing Technique / Priority / Objective:** State Transition Testing — sequence; HIGH; validate contiguous lifecycle without assuming it is order initial state.
- **Preconditions / Initial Order State / Test Data:** One fresh observable fixture prepared at `pending`; valid Admin JWT.
- **Request Sequence:** 1. PUT `confirmed`. 2. PUT `shipping`. 3. PUT `delivered`.
- **Expected Result after each request / Final State / Side Effects:** After 1: `confirmed`; after 2: `shipping`; after 3: `delivered`. No assumption about status codes, initial creation, inventory/audit/notification.
- **Observable Verification / Oracle / Reference:** Observe state after each request only via approved API-visible method; SPECIFIED; S2–S4 `ORD-BR-04/05`.
- **Reset / Isolation:** Intentional sequence uses same fixture only within this case; discard at final `delivered`.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-07 — Skipped transitions from `pending`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-06`; FR-10; `ORD-BR-05/06`; `O-T03`, `O-T04`.
- **Testing Technique / Priority / Objective:** State Transition Testing — sequential invalid; HIGH; cover skip to `shipping` and `delivered`.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `pending` fixture; valid Admin JWT.
- **Request Sequence:** 1. PUT `shipping`. 2. If observation confirms still `pending`, PUT `delivered`; otherwise stop and record unexpected observation for Human Audit.
- **Expected Result after each request / Final State / Side Effects:** Each request is an invalid transition and must yield an appropriate error; expected state remains `pending` if observable. No HTTP status/body wording or side effect assumed.
- **Observable Verification / Oracle / Reference:** State observation rather than HTTP code; SPECIFIED invalid-transition principle; S2, S4 `ORD-BR-05/06`.
- **Reset / Isolation:** One deliberate sequential-invalid fixture; discard after sequence regardless of observation.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-08 — Backward and skipped transitions from `confirmed`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-06`; FR-10; `ORD-BR-05/06`; `O-T06`, `O-T09`.
- **Testing Technique / Priority / Objective:** State Transition Testing — sequential invalid; HIGH; cover reverse `confirmed→pending` and skip `confirmed→delivered`.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `confirmed` fixture; valid Admin JWT.
- **Request Sequence:** 1. PUT `pending`. 2. If still `confirmed`, PUT `delivered`; otherwise stop for Human Audit.
- **Expected Result after each request / Final State / Side Effects:** Both are invalid and must return appropriate error; expected observable final state `confirmed`. HTTP/error schema and non-state effects unspecified.
- **Observable Verification / Oracle / Reference:** Approved state observation; SPECIFIED; S2, S4 `ORD-BR-05/06`.
- **Reset / Isolation:** Dedicated fixture; discard after sequence.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-09 — Backward transitions from `shipping`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-06`; FR-10; `ORD-BR-05/06`; `O-T11`, `O-T12`.
- **Testing Technique / Priority / Objective:** State Transition Testing — sequential invalid; HIGH; cover `shipping→pending` and `shipping→confirmed`.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `shipping` fixture; valid Admin JWT.
- **Request Sequence:** 1. PUT `pending`. 2. If still `shipping`, PUT `confirmed`; otherwise stop for Human Audit.
- **Expected Result after each request / Final State / Side Effects:** Both invalid; appropriate error and, if observable, status remains `shipping`. No response status/body or inventory assumption.
- **Observable Verification / Oracle / Reference:** Approved state observation; SPECIFIED; S2, S4 `ORD-BR-05/06`.
- **Reset / Isolation:** Dedicated fixture; not reused.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-10 — Distinct target transitions from final `delivered`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-06`; FR-10; `ORD-BR-05/06`; `O-T16`, `O-T17`, `O-T18`, `O-T20`.
- **Testing Technique / Priority / Objective:** State Transition Testing — final-state sequence; HIGH; cover all four distinct targets from `delivered`.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `delivered` fixture; valid Admin JWT.
- **Request Sequence:** PUT `pending`, then `confirmed`, then `shipping`, then `canceled`; continue only while observation confirms `delivered`.
- **Expected Result after each request / Final State / Side Effects:** Every distinct-target request is invalid, returns appropriate error, and must not change state from `delivered` if observable. No HTTP/body/audit/refund assertion.
- **Observable Verification / Oracle / Reference:** State observation after each request; SPECIFIED final-state invariant; S2, S4 `ORD-BR-05/06`.
- **Reset / Isolation:** Intentional sequence only; discard fixture after run.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-11 — Distinct target transitions from final `canceled`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-06`; FR-10; `ORD-BR-05/06`; `O-T21`, `O-T22`, `O-T23`, `O-T24`.
- **Testing Technique / Priority / Objective:** State Transition Testing — final-state sequence; HIGH; cover all four distinct targets from `canceled`.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `canceled` fixture; valid Admin JWT.
- **Request Sequence:** PUT `pending`, then `confirmed`, then `shipping`, then `delivered`; continue only while observation confirms `canceled`.
- **Expected Result after each request / Final State / Side Effects:** Every request invalid; appropriate error and no observable move from `canceled`. No HTTP/status/body/refund/stock assertion.
- **Observable Verification / Oracle / Reference:** State observation after each request; SPECIFIED final-state invariant; S2, S4 `ORD-BR-05/06`.
- **Reset / Isolation:** Intentional sequence only; discard fixture.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-12 — Same-state sweep except `confirmed`

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-10`; FR-10; `ORD-BR-06`; `O-T01`, `O-T13`, `O-T19`, `O-T25`.
- **Testing Technique / Priority / Objective:** State Transition Testing — exploratory no-op; LOW; preserve lack of no-op oracle for four states.
- **Preconditions / Initial Order State / Test Data:** Four independent observable fixtures at `pending`, `shipping`, `delivered`, `canceled`; valid Admin JWT.
- **Request Sequence:** On each corresponding fresh fixture, PUT the same current status once.
- **Expected Result after each request / Final State / Side Effects:** No definitive expected acceptance/rejection/final state: same-state semantics are UNDETERMINED. Record observation only; do not label defect or infer idempotency.
- **Observable Verification / Oracle / Reference:** Human-Audit-approved observation only; UNSPECIFIED; S2, S4 `AMB-G13-09/10`.
- **Reset / Isolation:** One fixture per source state; do not reuse for definitive cases.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-13 — Admin `shipping → canceled` ambiguity probe

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-07`; FR-10/FR-18; `ORD-BR-07`; `O-T15`.
- **Testing Technique / Priority / Objective:** State Transition Testing — exploratory; HIGH; capture unresolved Admin shipping-cancellation behaviour.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `shipping` fixture; valid Admin JWT.
- **Request Sequence:** PUT `status=canceled` once.
- **Expected Result after each request / Final State / Side Effects:** No definitive expected final state. Diagram omits edge, while prose says only Admin may operate at shipping; observation must not be called pass/fail or defect before clarification.
- **Observable Verification / Oracle / Reference:** Observation-only via approved API-visible mechanism; AMBIGUOUS; S2–S4 `ORD-BR-07`, `AMB-G13-04`.
- **Reset / Isolation:** Dedicated fixture; do not reuse after target request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-ST-14 — Repeated `confirmed` status update

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `O-COV-10`; FR-10; `ORD-BR-04/06`; `O-T02`, `O-T07`.
- **Testing Technique / Priority / Objective:** State Transition Testing — replay/no-op exploratory; LOW; distinguish a repeat after successful edge from a generic same-state request.
- **Preconditions / Initial Order State / Test Data:** Fresh observable `pending` fixture; valid Admin JWT.
- **Request Sequence:** 1. PUT `confirmed`. 2. If observed `confirmed`, repeat PUT `confirmed`; otherwise stop and record unexpected initial transition observation.
- **Expected Result after each request / Final State / Side Effects:** Request 1 must reach `confirmed`. Request 2 has no specified accept/reject/final-state semantics and no idempotency guarantee. No audit/history/notification assertion.
- **Observable Verification / Oracle / Reference:** Request 1 SPECIFIED; request 2 UNDETERMINED. S2, S4 `ORD-BR-04/06`, `AMB-G13-09/10`.
- **Reset / Isolation:** Deliberate single-fixture sequence; discard afterward.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

## 6. Bước 5 — State Observability và Fixture Strategy

| Loại request / khả năng | Thiết kế và giới hạn |
| --- | --- |
| Setup | Cần order fixtures đã ở các state đầu vào. S1 có `GET /api/admin/orders`, nhưng không đặc tả create-order, response schema hay cách tạo fixture trực tiếp tại Admin API. Không giả định API setup/cleanup nào khác. |
| Target | Mỗi target là `PUT /api/admin/orders/:id/status`; chỉ Admin JWT hợp lệ được dùng khi execution được Human Audit phê duyệt. |
| Verification | `GET /api/admin/orders` là endpoint Admin được liệt kê, nhưng response schema/status-field visibility không được định nghĩa. Có thể dùng như **phương pháp quan sát được duyệt**, không phải asserted schema. Không dùng database/implementation. |
| API-only limitation | Không có API contract nào đảm bảo có thể create/reset/locate order ở từng required source state hoặc verify one exact order status. Những fixture không chuẩn bị/quan sát được qua API-only testing phải ghi PENDING, không tự thay bằng database setup. |
| Isolation | Fresh fixture per independent case; chỉ O-ST-06, O-ST-07…11 và O-ST-14 tái sử dụng fixture trong chính sequence chủ đích. Final/unknown result fixtures bị discard, không dùng làm setup case khác. |

## 7. Bước 6 — Duplicate & Coverage Analysis

### 7.1 Đối chiếu G2.3.1

| G2.3.1 case | Quyết định tại G2.3.2 |
| --- | --- |
| `O-EPBVA-01` | Cross-map `O-T02` baseline; `O-ST-01` bổ sung state-specific oracle, O-ST-06/O-ST-14 cover deliberate sequence. Không double count. |
| `O-EPBVA-02`…`O-EPBVA-06` | Lexical/missing/null/type status partitions, không sinh lại trong State Transition. |
| `O-EPBVA-07`…`O-EPBVA-08` | Nonexistent/format `:id`, ngoài state-transition scope. |
| `O-EPBVA-09`…`O-EPBVA-10` | Authentication/authorization input partitions, không sinh lại; mọi State cases lấy Admin auth làm precondition. |

### 7.2 Mapping 25 pairs đến designed test cases

| Source \ Target | pending | confirmed | shipping | delivered | canceled |
| --- | --- | --- | --- | --- |
| pending | O-T01 / O-ST-12 | O-T02 / O-ST-01,06,14 | O-T03 / O-ST-07 | O-T04 / O-ST-07 | O-T05 / O-ST-02 |
| confirmed | O-T06 / O-ST-08 | O-T07 / O-ST-14 | O-T08 / O-ST-03,06 | O-T09 / O-ST-08 | O-T10 / O-ST-04 |
| shipping | O-T11 / O-ST-09 | O-T12 / O-ST-09 | O-T13 / O-ST-12 | O-T14 / O-ST-05,06 | O-T15 / O-ST-13 |
| delivered | O-T16 / O-ST-10 | O-T17 / O-ST-10 | O-T18 / O-ST-10 | O-T19 / O-ST-12 | O-T20 / O-ST-10 |
| canceled | O-T21 / O-ST-11 | O-T22 / O-ST-11 | O-T23 / O-ST-11 | O-T24 / O-ST-11 | O-T25 / O-ST-12 |

Tất cả 25 pairs có **designed coverage**. Đây không phải execution coverage: không có API call, result hay evidence nào được tạo.

### 7.3 Transition chưa có definitive executable oracle

`O-T01`, `O-T07`, `O-T13`, `O-T15`, `O-T19`, `O-T25` là 6 pairs UNDETERMINED: được thiết kế observation-only, không thể quyết định pass/fail bằng specification hiện có. Ngoài ra, mọi pair phụ thuộc fixture state/verification API chưa được contract bảo đảm cũng vẫn cần Human Audit trước execution.

## 8. Oracle limitations

1. Initial order state, order creation/setup/cleanup và response schema/status không được specification định nghĩa.
2. Same-state/no-op/replay/idempotency semantics không được suy diễn từ final-state rule.
3. `shipping→canceled` không có definitive oracle do prose và diagram không hoàn toàn nhất quán.
4. Error “appropriate message” cho invalid transition không quy định status code, wording hay body schema.
5. Audit log, persistence representation, inventory/refund/notification và rollback không phải expected side effects ở đây.
6. `GET /api/admin/orders` được liệt kê nhưng không có response contract; API-only state observability vẫn limited.

## 9. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I014`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART014`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW cho mọi transition và test case.
