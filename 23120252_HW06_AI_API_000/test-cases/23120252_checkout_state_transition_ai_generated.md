# G2.2.2 — AI Test Case Generation: State Transition Testing cho Checkout

## 1. Phạm vi và nguồn tham chiếu

- **API:** `POST /api/checkout` (Pool B — FR-08).
- **Kỹ thuật:** State Transition Testing; không thực thi API và không tạo evidence.
- **S1:** `eshop-sut/api_specification.md`, dòng 110–137: Cart & Orders có `Authorization: Bearer <token>`; `GET/POST /api/cart`, `POST /api/checkout`, `GET /api/orders/my-orders` được documented.
- **S2:** `eshop-sut/README.md`, FR-07 dòng 82–100: cart/product context; FR-08 dòng 102–108: logged-in checkout, server-derived total, cart clear after success; FR-10 dòng 141–162: five Order states and transitions.
- **S3:** `report/business_rules_security_analysis.md`, `CHK-BR-01`…`CHK-BR-07`, §3.2, `AMB-G13-07/08/10`.
- **S4:** `report/test_coverage_matrix.md`, `C-COV-01`, `C-COV-04`…`C-COV-06`, `C-COV-10`.
- **S5:** `test-cases/23120252_checkout_ep_bva_ai_generated.md`, `C-EPBVA-01`…`C-EPBVA-14`.

## 2. Bước 1 — Identify States

### 2.1 Nhóm trạng thái được specification mô tả

| State group ID | Trạng thái / sự kiện | Căn cứ | Giới hạn |
| --- | --- | --- | --- |
| SYS-C01 | Cart có product data (FR-07 mô tả danh sách sản phẩm và API Cart). | S1, S2 FR-07 | Không có rule nói cart phải non-empty để Checkout. |
| SYS-C02 | Cart được clear sau **successful checkout**. | S2 FR-08; S3 `CHK-BR-05` | Không có response contract xác định cách nhận biết success qua API-only. |
| SYS-C03 | Order có năm state `pending`, `confirmed`, `shipping`, `delivered`, `canceled`. | S2 FR-10 | Checkout không được nói là tạo Order hoặc tạo ở state nào. Không nối Checkout success với `pending`. |

### 2.2 Nút mô hình trừu tượng — không phải specification state riêng

| Model node | Diễn giải | Phân loại |
| --- | --- | --- |
| M-CART-DATA | Cart fixture có ít nhất một product; dùng để thiết kế target checkout. | Model context; non-empty precondition chưa specified. |
| M-CART-EMPTY | Cart observed empty trước/hoặc sau một sequence. | Abstract state; empty-cart Checkout behavior unknown. |
| M-CHK-SUCCESS | Nút hậu sự kiện khi checkout được quan sát/được xác nhận là success. | Abstract success marker; only cart-clear side effect is specified. |
| M-CHK-FAIL | Nút hậu sự kiện khi target request được quan sát là unsuccessful. | Abstract; cart/order rollback/side effects unspecified. |
| M-ORDER-UNKNOWN | Nút sau checkout dùng để quan sát `/api/orders/my-orders`. | Order creation/initial state unspecified. |
| M-RETRY | Nút sequence cho duplicate/repeated checkout request. | Idempotency/duplicate effects unspecified. |

**Đếm trạng thái:** 3 nhóm state có căn cứ specification và 6 model nodes phục vụ test design. `M-CHK-SUCCESS`, `M-CHK-FAIL`, `M-ORDER-UNKNOWN`, `M-RETRY` không phải claim về implementation.

## 3. Bước 2 — State Transition Table

| Transition ID | Current State | Event / Action | Guard Condition | Next State | Expected Side Effects | Observable Result | Classification | Oracle Basis | Specification Reference |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-ST-T01 | M-CART-DATA | Checkout success | Logged-in user; success observed | SYS-C02 / M-CART-EMPTY | Cart clear. | `GET /api/cart` can be used to observe, response schema absent. | Valid | SPECIFIED conditional postcondition | S1, S2 FR-08; S3 `CHK-BR-05` |
| C-ST-T02 | M-CART-DATA | Checkout request | Logged-in user | M-ORDER-UNKNOWN | Order creation/initial state not defined. | `GET /api/orders/my-orders` exists, but no expected new order/state. | Undetermined | UNSPECIFIED | S1, S2 FR-10; S3 `CHK-BR-07`; `AMB-G13-08` |
| C-ST-T03 | M-CART-EMPTY | Checkout request | Logged-in user | Undetermined | No side effect specified. | Status/body/order/cart effects unspecified. | Undetermined | UNSPECIFIED | S2 FR-08; S3 `CHK-BR-07`; S4 `C-COV-06` |
| C-ST-T04 | M-CART-DATA | Unsuccessful checkout | Failure observed | M-CHK-FAIL | Cart retention/rollback, order/inventory effects unknown. | No failure contract. | Undetermined | UNSPECIFIED | S3 §3.2; `AMB-G13-07/08` |
| C-ST-T05 | M-CHK-SUCCESS / M-CART-EMPTY | Same checkout request again | Prior success observed | M-RETRY | Idempotency/duplicate order and empty-cart effect unknown. | No replay contract. | Undetermined | UNSPECIFIED | S3 §3.2; S4 `C-COV-10` |
| C-ST-T06 | Any cart | Checkout without valid authenticated user | Missing/invalid required Bearer token | Undetermined | Cart side effect not specified. | Action is not permitted; response not defined. | Invalid action / Undetermined result | SPECIFIED precondition / UNSPECIFIED result | S1, S2 FR-08; S3 `CHK-BR-01` |
| C-ST-T07 | M-CART-DATA | Checkout with client total mismatch | Authenticated controlled cart | M-CHK-SUCCESS or M-CHK-FAIL unknown | Accepted total must not be client-controlled if success; reject vs ignore/recalculate unknown. | No status/order side-effect contract. | Undetermined | SPECIFIED integrity / AMBIGUOUS handling | S1, S2 FR-08; S3 `CHK-BR-03/04`; `AMB-G13-01` |

## 4. Bước 3 — State Transition Coverage

| Sequence goal | Technique class | Coverage / transition | Definitive assertion |
| --- | --- | --- | --- |
| Checkout from controlled cart then cart postcondition | Requirement-based | `C-ST-T01`, `C-ST-01` | Cart clear **if success** is observed. |
| Observe potential Order after checkout | Exploratory | `C-ST-T02`, `C-ST-02` | No order creation or initial state assertion. |
| Checkout empty cart | Exploratory | `C-ST-T03`, `C-ST-03` | No outcome assertion. |
| Retry after failed checkout | Exploratory | `C-ST-T04`, `C-ST-04` | No rollback/retry outcome assertion. |
| Repeat after successful checkout | Risk-based / exploratory | `C-ST-T05`, `C-ST-05` | No idempotency/duplicate-order assertion. |
| Missing token state impact | Requirement-based / exploratory | `C-ST-T06`, `C-ST-06` | Checkout action not permitted; state/result details unknown. |
| Total mismatch partial-side-effect observation | Requirement-based / exploratory | `C-ST-T07`, `C-ST-07` | Only server-derived total if success; no request-treatment result. |

## 5. Bước 4 — AI-generated Test Cases

**Quy ước setup/verification:** `POST /api/cart` và `GET /api/cart` là setup/verification APIs documented in S1; `GET /api/orders/my-orders` chỉ dùng để observe, không tạo order oracle. Setup requests không phải target request. Không giả định cleanup endpoint; mỗi case có fresh user/cart fixture hoặc sequence nội bộ chủ đích.

### C-ST-01 — Cart clear sau checkout success đã quan sát

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `C-COV-05`; FR-08; `CHK-BR-01/05`; `C-ST-T01`.
- **Testing Technique / Priority:** State Transition Testing; HIGH.
- **Objective:** Kiểm chứng postcondition duy nhất được đặc tả của successful checkout.
- **Preconditions / Initial State / Test Data:** Fresh authenticated user with `M-CART-DATA`; product cart fixture tạo qua documented Cart API; `{{cart_total}}` server-derived; synthetic address.
- **Request Sequence:** Setup: prepare cart. Target: `POST /api/checkout` with valid Bearer and normal body. Verification: `GET /api/cart` using same valid bearer after target only when target success is identified in approved execution.
- **Expected Result after each request:** Setup result schema unspecified. Target success response status/schema unspecified. Verification after observed success must show cart cleared; no assertion order/inventory/coupon.
- **Expected Final State / Side Effects:** `SYS-C02` / M-CART-EMPTY; cart clear. Other effects unknown.
- **Observable Verification Method:** `GET /api/cart` is documented, but its response representation must be Human-Audit-confirmed before asserting empty cart API-side.
- **Oracle Basis / Reference:** SPECIFIED conditional postcondition; S1, S2 FR-08, S3 `CHK-BR-05`, S4 `C-COV-05`.
- **Reset / Isolation:** Do not reuse this user/cart; create fresh fixture per run. No cleanup is assumed.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-ST-02 — Observe Order state sau checkout

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `C-COV-05`; FR-08/FR-10; `CHK-BR-07`; `C-ST-T02`.
- **Testing Technique / Priority:** State Transition Testing / exploratory; MEDIUM.
- **Objective:** Tách FR-10 Order State Machine khỏi suy đoán rằng Checkout tạo order `pending`.
- **Preconditions / Initial State / Test Data:** Fresh authenticated `M-CART-DATA` fixture; normal body and valid bearer.
- **Request Sequence:** Setup cart; target Checkout; if target success is observed, verification `GET /api/orders/my-orders` with same bearer.
- **Expected Result after each request:** Không assert checkout response; history endpoint can be observed but specification has no order creation/initial state/schema oracle. Không assert `pending`.
- **Expected Final State / Side Effects:** `M-ORDER-UNKNOWN`; only cart clear conditionally follows success.
- **Observable Verification Method:** Documented `GET /api/orders/my-orders`; capture no result/evidence at design stage.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S2 FR-10, S3 `CHK-BR-07`, `AMB-G13-08`.
- **Reset / Isolation:** Fresh fixture; do not use an observed order as setup for Order-State tests without a later approved setup procedure.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-ST-03 — Checkout từ empty cart

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `C-COV-06`; `CHK-BR-07`; `C-ST-T03`.
- **Testing Technique / Priority:** State Transition Testing / exploratory; MEDIUM.
- **Objective:** Observe empty-cart transition without converting non-empty cart into precondition.
- **Preconditions / Initial State / Test Data:** Fresh authenticated user whose cart is observed empty through approved setup; `M-CART-EMPTY`; ordinary body placeholders.
- **Request Sequence:** Target `POST /api/checkout` once; optional verification `GET /api/cart` and `GET /api/orders/my-orders` only to observe.
- **Expected Result after each request:** Empty-cart outcome, status/schema, order creation and cart effect are not specified. No pass/fail besides preserving limitation.
- **Expected Final State / Side Effects:** Undetermined.
- **Observable Verification Method:** Documented cart/order endpoints are observation channels only; their schemas are not specified.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S2 FR-08, S3 `CHK-BR-07`, S4 `C-COV-06`.
- **Reset / Isolation:** Dedicated empty-cart user; do not use same user in success/replay sequences.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-ST-04 — Retry sau checkout observed unsuccessful

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `C-COV-06`; `CHK-BR-07`; `C-ST-T04`.
- **Testing Technique / Priority:** State Transition Testing / exploratory; MEDIUM.
- **Objective:** Design retry sequence without asserting failure atomicity or retry result.
- **Preconditions / Initial State / Test Data:** Fresh `M-CART-DATA` fixture; first target request must be recorded as unsuccessful by an execution criterion later approved by student (specification gives no failure contract).
- **Request Sequence:** (1) Target checkout intended to be unsuccessful using a selected reviewed invalid condition. (2) Verification `GET /api/cart` optional. (3) Retry checkout with ordinary body only if cart state is observed and student approves continuation.
- **Expected Result after each request:** Cart/order/inventory rollback after (1) is unspecified. Retry semantics/outcome after (3) unspecified; do not assert a fresh cart, retained cart, status, or order.
- **Expected Final State / Side Effects:** `M-CHK-FAIL`, then undetermined retry state.
- **Observable Verification Method:** `GET /api/cart` and order history are observation endpoints, not oracles for failure effects.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S3 §3.2, `CHK-BR-07`, `AMB-G13-07/08`.
- **Reset / Isolation:** Never share this fixture with other cases; abandon/reprovision because cleanup and rollback are not specified.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-ST-05 — Repeat Checkout sau success

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `C-COV-10`, `C-COV-05`; `CHK-BR-05/07`; `C-ST-T05`.
- **Testing Technique / Priority:** State Transition Testing / risk-based exploratory; LOW.
- **Objective:** Cover repeated target request after a successful checkout without inferring idempotency.
- **Preconditions / Initial State / Test Data:** Fresh `M-CART-DATA` fixture; first checkout success has been observed and cart-clear verification performed in same sequence.
- **Request Sequence:** (1) Target checkout with normal body. (2) Verify cart when success observed. (3) Send identical target checkout request once more. (4) Optionally observe cart/order history.
- **Expected Result after each request:** After observed success, cart must be clear. Second request status, duplicate order effect, empty-cart treatment and idempotency are unspecified.
- **Expected Final State / Side Effects:** `M-RETRY`; only first-success cart clear is specified.
- **Observable Verification Method:** `GET /api/cart` / `GET /api/orders/my-orders` observational only for second request.
- **Oracle Basis / Reference:** SPECIFIED first postcondition / UNSPECIFIED replay; S1, S2 FR-08, S3 `CHK-BR-05/07`, S4 `C-COV-10`.
- **Reset / Isolation:** Single dedicated sequence; never reuse resulting cart/user for any independent case.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-ST-06 — Missing authentication và state observation

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `C-COV-01`; FR-08, SEC-02; `CHK-BR-01`; `C-ST-T06`.
- **Testing Technique / Priority:** State Transition Testing / requirement-based exploratory; HIGH.
- **Objective:** Observe Checkout attempt without logged-in precondition while separating API permission from unstated cart mutation.
- **Preconditions / Initial State / Test Data:** Dedicated cart fixture associated with a known test user; initial cart snapshot obtained only through that user's permitted context before target request.
- **Request Sequence:** (1) Target `POST /api/checkout` without Authorization. (2) Under subsequently approved authorized observation, retrieve cart state; do not infer a required no-mutation outcome.
- **Expected Result after each request:** Unauthenticated checkout is not allowed by FR-08. Target status/body and cart mutation are unspecified; post-target cart observation is exploratory only.
- **Expected Final State / Side Effects:** Undetermined.
- **Observable Verification Method:** Documented cart API, used only after student-approved authentication/setup; no database inspection.
- **Oracle Basis / Reference:** SPECIFIED invalid action / UNSPECIFIED state result; S1, S2 FR-08, S3 `CHK-BR-01`.
- **Reset / Isolation:** Dedicated fixture; do not reuse after target because failure effects are unknown.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-ST-07 — Total mismatch và partial-side-effect observation

- **Coverage ID / Requirement ID / Business Rule ID / Transition ID:** `C-COV-04`, `C-COV-05`; FR-08; `CHK-BR-03/04/05`; `C-ST-T07`.
- **Testing Technique / Priority:** State Transition Testing / exploratory; HIGH.
- **Objective:** Follow a mismatched-client-total request through possible post-state without deciding reject versus ignore/recalculate.
- **Preconditions / Initial State / Test Data:** Fresh authenticated `M-CART-DATA` fixture with server-derived total `{{cart_total}}`; body supplies a distinct `{{mismatched_total}}`.
- **Request Sequence:** (1) Target Checkout with mismatch. (2) If success is observed, check accepted total through an approved observable mechanism if one exists and retrieve cart. (3) Otherwise, do not assert retained/cleared cart or retry.
- **Expected Result after each request:** If success, accepted payable total must be server-derived and cart must clear. Request reject/ignore/recalculate, status/schema, failure side effects and order state are unspecified.
- **Expected Final State / Side Effects:** `M-CHK-SUCCESS` or `M-CHK-FAIL` unknown; cart clear only in observed-success branch.
- **Observable Verification Method:** `GET /api/cart` for conditional postcondition; Checkout response/schema does not define an accepted-total field, so total verification may require a later student-approved observable source and is otherwise a limitation.
- **Oracle Basis / Reference:** SPECIFIED integrity conditional on success / AMBIGUOUS handling; S1, S2 FR-08, S3 `CHK-BR-03/04/05`, `AMB-G13-01`.
- **Reset / Isolation:** Dedicated fixture; no reuse regardless of response because side effects unknown.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

## 6. Bước 5 — Test Isolation Strategy

| Loại request | Quy tắc cô lập |
| --- | --- |
| Setup | Chỉ dùng documented Login/Cart APIs sau Human Audit; setup tạo fresh user/cart fixture, không dùng shared cart hoặc credential thật. API does not define cleanup, nên không giả định reset endpoint. |
| Target | Một `POST /api/checkout` hoặc sequence nội bộ có chủ đích (`C-ST-04/05`). Không chạy parallel trên cùng user/cart. |
| Verification | Ưu tiên documented `GET /api/cart`, `GET /api/orders/my-orders`; chúng chỉ là observation khi response schema/side effect không được đặc tả. Không dùng database/implementation làm oracle. |
| Disposal | Cart/user potentially affected is never reused by independent case. Reprovision fixture rather than assume cleanup/rollback. |

## 7. Bước 6 — Duplicate Analysis với G2.2.1

| G2.2.1 coverage | Cross-mapping / quyết định |
| --- | --- |
| `C-EPBVA-01` baseline controlled cart | Cross-map `C-ST-T01`; không lặp input partition. `C-ST-01` thêm sequence/conditional cart observation. |
| `C-EPBVA-02/03` missing/malformed Authorization | Cross-map `C-ST-T06`; `C-ST-06` khác ở mục tiêu pre/post state observation, không lặp expected response. |
| `C-EPBVA-04`…`08` total partitions | Cross-map `C-ST-T07`; chỉ `C-ST-07` theo dõi conditional post-state của mismatch. Không lặp EP type/range cases. |
| `C-EPBVA-14` empty cart | Cross-map `C-ST-T03`; `C-ST-03` thêm state/verification limitation, không đặt outcome mới. |
| Address partitions `C-EPBVA-09`…`13` | Không sinh State Transition duplicate; Security Testing sau sẽ cover injection/display risk riêng. |

Mỗi `C-ST-*` chỉ được tính một lần. Các transition replay, ownership, token validation detail và response schema giao thoa Security/Schema Testing nhưng không được tính cho bước này.

## 8. Oracle limitations

1. Checkout success response status/schema và accepted-total representation không được defined.
2. Empty cart, failure rollback/partial effects, retry/replay/idempotency, ownership, order creation and initial Order state are unspecified.
3. `GET /api/cart` and `GET /api/orders/my-orders` are documented but lack response schemas; they require Human Audit before becoming executable assertions.
4. FR-10 defines Order states but not a Checkout-to-Order transition; `pending` is not assumed.
5. No database state or implementation behavior is used as an oracle.

## 9. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I010`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART010`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW for all state model, transitions and test cases.
