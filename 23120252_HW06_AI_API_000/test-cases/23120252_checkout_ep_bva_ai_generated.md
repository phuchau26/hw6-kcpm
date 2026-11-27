# G2.2.1 — AI Test Case Generation: EP & BVA cho Checkout

## 1. Phạm vi và nguồn tham chiếu

- **API:** `POST /api/checkout` (Pool B — FR-08).
- **Kỹ thuật:** Equivalence Partitioning (EP) và Boundary Value Analysis (BVA) cho Checkout; không bao gồm State Transition, Security Testing hay Schema Validation riêng.
- **Không thực thi:** đây là AI-generated test design, không có test result/evidence và không kết luận defect.
- **S1:** `eshop-sut/api_specification.md`, dòng 110–137: Cart & Orders yêu cầu `Authorization: Bearer <token>`; Checkout request example có `total_amount`, `shipping_address`.
- **S2:** `eshop-sut/README.md`, dòng 102–108 (FR-08): chỉ logged-in user checkout; backend tính lại total từ cart, không chấp nhận `total_amount` client gửi; cart clear sau checkout success.
- **S3:** `report/api_specification_analysis.md`, §4.1, §6–§7: dependencies/cart, response/input/total ambiguity.
- **S4:** `report/business_rules_security_analysis.md`, `CHK-BR-01`…`CHK-BR-08`, §3.2 và `AMB-G13-01`…`AMB-G13-03`/`07`.
- **S5:** `report/test_coverage_matrix.md`, `C-COV-01`…`C-COV-06`.

## 2. Bước 1 — Identify Input Domains

### 2.1 Direct input, contextual input và preconditions

| Loại | Domain | Dữ liệu / constraint | Trạng thái | Nguồn |
| --- | --- | --- | --- | --- |
| Direct header | `Authorization` | Cart & Orders yêu cầu `Bearer <token>`; valid JWT cần cho security-sensitive API. Format/expiry/error response không formalized. | SPECIFIED requirement / UNSPECIFIED contract detail | S1, S2, S4 `CHK-BR-01`; SEC-02 |
| Direct body | `total_amount` | API example là JSON number; FR-08 yêu cầu server tính total từ cart và không chấp nhận giá trị client gửi. Type, requiredness, nullability và handling omitted/mismatch chưa rõ. | AMBIGUOUS | S1, S2, S4 `CHK-BR-02/03/04`; `AMB-G13-01/03` |
| Direct body | `shipping_address` | API example là JSON string. Type, requiredness, blank/null, length, character set và validation không nêu. | AMBIGUOUS / UNSPECIFIED | S1, S4 `CHK-BR-02`; `AMB-G13-03` |
| Contextual input | Authenticated user | Checkout chỉ cho logged-in user; token được Login cấp. User identity/ownership detail không nêu. | SPECIFIED authentication / AMBIGUOUS ownership | S1, S2, S3, S4 `CHK-BR-01` |
| Contextual input | Cart | `GET/POST /api/cart` là dependency; cart contains documented product object `id`, `name`, `price`, `quantity`. Checkout không nói cart phải non-empty. | SPECIFIED endpoints/body / UNSPECIFIED emptiness | S1, S3, S4 `CHK-BR-07` |
| Contextual input | Product/cart total | Backend-derived payable total phải từ cart; client cannot decide accepted total. Product/price validity and calculation precision are not specified. | SPECIFIED integrity / UNSPECIFIED detail | S2, S4 `CHK-BR-03` |
| Postcondition | Cart after success | Cart clear sau checkout success. Order creation, initial status, inventory/coupon effects và failure rollback không được định nghĩa. | SPECIFIED one side effect / UNSPECIFIED remainder | S2, S4 `CHK-BR-05/07` |

Không có path/query parameter được documented cho endpoint này. `Content-Type: application/json` được dùng trong case như lựa chọn transport để gửi body JSON; không phải header requirement có oracle trong S1/S2.

## 3. Bước 2 — Equivalence Partitioning

| Partition ID | Parameter / data domain | Partition description | Valid / Invalid / Undetermined | Representative value | Oracle basis | Specification reference |
| --- | --- | --- | --- | --- | --- | --- |
| C-EP-H01 | `Authorization` | Bearer token hợp lệ của user logged-in. | Valid precondition | `Bearer {{valid_jwt}}` | SPECIFIED auth precondition; response unknown | S1, S2, `CHK-BR-01` |
| C-EP-H02 | `Authorization` | Header bị bỏ qua. | Invalid action / response undetermined | *(omitted)* | SPECIFIED no-checkout-without-login; no status/schema | S1, S2, `CHK-BR-01`, `C-COV-01` |
| C-EP-H03 | `Authorization` | Bearer token malformed/invalid placeholder. | Invalid action / response undetermined | `Bearer not-a-jwt` | SPECIFIED valid JWT requirement; detail unknown | S1, S4 SEC-02, `C-COV-01` |
| C-EP-T01 | `total_amount` | Number trong body bằng total được tính trước từ controlled cart. | Undetermined request treatment | `200000` | Client value cannot decide accepted total; equal value does not resolve reject vs ignore | S1, S2, `CHK-BR-03/04` |
| C-EP-T02 | `total_amount` | Field omitted. | Undetermined | *(omitted)* | Requiredness/shape unresolved | S1, `CHK-BR-02/04`, `AMB-G13-03` |
| C-EP-T03 | `total_amount` | Number nhỏ hơn/lớn hơn cart-derived total. | Undetermined request treatment | `1`; `999999` | Must distinguish reject vs ignore/recalculate; no chosen oracle | S1, S2, `AMB-G13-01` |
| C-EP-T04 | `total_amount` | Zero hoặc negative number. | Undetermined | `0`; `-1` | No monetary range/minimum defined | S1, `CHK-BR-02`, `AMB-G13-03` |
| C-EP-T05 | `total_amount` | `null` hoặc non-number JSON value. | Undetermined | `null`; `"200000"` | Type/nullability undefined | S1, `CHK-BR-02`, `AMB-G13-03` |
| C-EP-S01 | `shipping_address` | Non-empty ordinary string. | Undetermined request treatment | `"<địa_chỉ_test>"` | Example only; no validation contract | S1, `CHK-BR-02` |
| C-EP-S02 | `shipping_address` | Field omitted hoặc blank string. | Undetermined | *(omitted)*; `""` | Requiredness/blank rule undefined | S1, `CHK-BR-02`, `AMB-G13-03` |
| C-EP-S03 | `shipping_address` | `null` hoặc non-string. | Undetermined | `null`; `123` | Type/nullability undefined | S1, `CHK-BR-02`, `AMB-G13-03` |
| C-EP-S04 | `shipping_address` | String chứa special characters hoặc rất dài. | Undetermined | `"<địa_chỉ_test_đặc_biệt>"` | No character/length limit; not an injection oracle | S1, `CHK-BR-02`, `C-COV-03` |
| C-EP-C01 | Contextual cart | Controlled cart has at least one documented product object and server-derived total. | Suitable context, not documented checkout necessity | One item `{id,name,price,quantity}` | Server-derived-total invariant; non-empty requirement not stated | S1, S2, `CHK-BR-03/07` |
| C-EP-C02 | Contextual cart | Cart empty at checkout time. | Undetermined | Empty cart | Empty-cart outcome not specified | S2, `CHK-BR-07`, `C-COV-06` |

**Cơ sở phân vùng:** mỗi partition thay đổi một direct input hoặc contextual condition trong khi các dữ liệu còn lại giữ controlled khi khả thi. “Invalid action” chỉ áp dụng cho missing/invalid authentication; không suy ra HTTP status hoặc error schema. Những partition `Undetermined` không được đổi thành valid/invalid chỉ vì API example dùng giá trị khác.

## 4. Bước 3 — Boundary Value Analysis

| Boundary ID | Related parameter / rule | Constraint | Boundary values | Expected behavior | Specification reference |
| --- | --- | --- | --- | --- | --- |
| — | `total_amount` | Không có min/max, precision, sign, monetary range hay accepted client-value rule. | Không có BVA hợp lệ. | Không đặt BVA cho `0`, `1`, min/max hoặc decimal precision. | S1; S2; `CHK-BR-02/04`; `AMB-G13-01/03` |
| — | `shipping_address` | Không có min/max length, requiredness, charset hay blank rule. | Không có BVA hợp lệ. | Không tự tạo address length boundary. | S1; `CHK-BR-02`; `AMB-G13-03` |
| — | Cart/product | Không có minimum item count, quantity, price, stock hoặc non-empty precondition cho Checkout. | Không có BVA hợp lệ. | Cart empty được coverage như contextual partition, không phải numeric boundary. | S1, S2; `CHK-BR-07`; `C-COV-06` |

**Kết quả BVA:** 0 boundary có expected behavior được specification hỗ trợ. `0`, `-1`, giá trị lệch total và cart empty được giữ là EP/exploratory conditions, không được gọi là BVA.

## 5. Bước 4 — Handle Specification Ambiguities

`AMB-G13-01` được bảo toàn trong tất cả case có `total_amount`: API specification đặt field trong request example, còn FR-08 nói backend không chấp nhận giá trị client. Kết quả hợp lệ theo specification hiện có chỉ là **accepted payable total phải server-derived**, không phải một trong hai cách xử lý request sau:

- reject request; hoặc
- nhận JSON member nhưng ignore/recalculate giá trị.

Vì thế các case không đặt HTTP status, response schema, order creation hoặc side effect ngoài “cart clear **nếu** checkout success”.

## 6. Bước 5 — AI-generated Test Cases

**Quy ước:** `{{valid_jwt}}`, `{{test_address}}`, `{{cart_total}}` và cart/product placeholders chỉ được sinh viên chuẩn bị sau Human Audit; không chứa token, địa chỉ hoặc data thật. “Fresh fixture” là user + cart độc lập, không dùng lại sau một checkout có thể success.

### C-EPBVA-01 — Baseline với total trùng cart-derived total

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-02`, `C-COV-04`; FR-08; `CHK-BR-01/03/04`.
- **Testing Technique / Partition ID:** EP; `C-EP-H01`, `C-EP-T01`, `C-EP-S01`, `C-EP-C01`.
- **Priority / Objective:** HIGH; thiết lập baseline controlled cart và chứng minh client total bằng cart total không giải quyết ambiguity.
- **Preconditions / Test Data:** Fresh authenticated user; one-item controlled cart, derived total `{{cart_total}}`; address string test.
- **Request Headers / Body:** `Authorization: Bearer {{valid_jwt}}`; `Content-Type: application/json` (transport). Body `{ "total_amount": {{cart_total}}, "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Gửi request một lần. 2. Nếu checkout success, đối chiếu accepted total với server-derived cart total và kiểm tra cart clear.
- **Expected Result / Side Effects:** Backend must not let client value decide accepted total. Không có oracle reject/ignore/status/schema. **Nếu** success thì cart clear; order/inventory effects không assert.
- **Oracle Basis / Reference:** SPECIFIED integrity, AMBIGUOUS request treatment; S1, S2, S4 `CHK-BR-03/04/05`.
- **Reset / Isolation:** Không reuse fixture sau request; tạo cart/user độc lập cho case sau.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-02 — Authorization omitted

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-01`; FR-08, SEC-02; `CHK-BR-01`.
- **Testing Technique / Partition ID:** EP; `C-EP-H02`.
- **Priority / Objective:** HIGH; cô lập absence of authenticated-user precondition.
- **Preconditions / Test Data:** Fresh controlled cart; body giữ normal example values.
- **Request Headers / Body:** Không có `Authorization`; `Content-Type: application/json` (transport). Body `{ "total_amount": {{cart_total}}, "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Gửi một request. 2. Không suy luận state mutation từ response.
- **Expected Result / Side Effects:** Unauthenticated checkout không được FR-08 cho phép; status/body/cart effects không specified.
- **Oracle Basis / Reference:** SPECIFIED invalid action / UNSPECIFIED response; S1, S2, S4 `CHK-BR-01`.
- **Reset / Isolation:** Dedicated cart; inspect/reset only after approved execution because failure mutation is unspecified.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-03 — Malformed Bearer token

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-01`; SEC-02; `CHK-BR-01`.
- **Testing Technique / Partition ID:** EP; `C-EP-H03`.
- **Priority / Objective:** HIGH; cô lập invalid-token condition.
- **Preconditions / Test Data:** Fresh controlled cart; use placeholder non-secret token.
- **Request Headers / Body:** `Authorization: Bearer not-a-jwt`; `Content-Type: application/json`. Normal body with `{{cart_total}}`, `{{test_address}}`.
- **Execution Steps:** 1. Gửi một request. 2. Không parse/assume error response.
- **Expected Result / Side Effects:** Valid JWT is required; status/schema/cart mutation are not specified.
- **Oracle Basis / Reference:** SPECIFIED precondition / UNSPECIFIED detail; S1, S4 `CHK-BR-01`, SEC-02.
- **Reset / Isolation:** Dedicated cart; do not use actual JWT or reuse fixture until state is inspected under approved execution.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-04 — Omit total_amount

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-02`, `C-COV-04`; FR-08; `CHK-BR-02/03/04`.
- **Testing Technique / Partition ID:** EP; `C-EP-T02`.
- **Priority / Objective:** HIGH; isolate missing `total_amount` without changing address/cart/auth.
- **Preconditions / Test Data:** Fresh authenticated user and controlled non-empty cart with known server-derived total.
- **Request Headers / Body:** Valid Authorization; `Content-Type: application/json`. Body `{ "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Gửi request once. 2. If success, inspect only server-derived-total integrity and cart clear.
- **Expected Result / Side Effects:** Requiredness and omitted-field handling are unspecified. Backend total must remain cart-derived if success; no status/schema/reject-or-ignore assertion.
- **Oracle Basis / Reference:** AMBIGUOUS; S1, S2, S4 `CHK-BR-02/03/04`; `AMB-G13-01/03`.
- **Reset / Isolation:** Fresh fixture; do not reuse after possible checkout success.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-05 — Client total thấp hơn cart total

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-02`, `C-COV-04`; FR-08; `CHK-BR-03/04`.
- **Testing Technique / Partition ID:** EP; `C-EP-T03` (lower mismatch).
- **Priority / Objective:** HIGH; cover price-tampering-like lower mismatch as input partition, not Security Testing.
- **Preconditions / Test Data:** Fresh authenticated cart whose server-derived total is `{{cart_total}} > 1`.
- **Request Headers / Body:** Valid Authorization; JSON body `{ "total_amount": 1, "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Gửi request once. 2. If success, compare accepted payable total to server-derived value only.
- **Expected Result / Side Effects:** Client value cannot determine accepted total. Reject vs ignore/recalculate is unresolved; no status/schema/order assertion. Cart clears only if success.
- **Oracle Basis / Reference:** SPECIFIED integrity / AMBIGUOUS handling; S1, S2, S4 `CHK-BR-03/04`; `AMB-G13-01`.
- **Reset / Isolation:** Fresh cart/user; discard fixture after request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-06 — Client total cao hơn cart total

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-02`, `C-COV-04`; FR-08; `CHK-BR-03/04`.
- **Testing Technique / Partition ID:** EP; `C-EP-T03` (higher mismatch).
- **Priority / Objective:** HIGH; cover higher mismatch independently of lower mismatch.
- **Preconditions / Test Data:** Fresh authenticated cart with derived total `{{cart_total}} < 999999`.
- **Request Headers / Body:** Valid Authorization; body `{ "total_amount": 999999, "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Gửi một request. 2. Nếu success, only verify accepted total is server-derived.
- **Expected Result / Side Effects:** Không client total nào được quyết định accepted total; request treatment/status/schema unresolved. Cart clear only if success.
- **Oracle Basis / Reference:** SPECIFIED / AMBIGUOUS; S1, S2, S4 `CHK-BR-03/04`; `AMB-G13-01`.
- **Reset / Isolation:** Fresh fixture, never reuse after request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-07 — Zero total_amount

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-02`; FR-08; `CHK-BR-02/04`.
- **Testing Technique / Partition ID:** EP; `C-EP-T04`.
- **Priority / Objective:** MEDIUM; isolate zero numeric representation without calling it a boundary.
- **Preconditions / Test Data:** Fresh authenticated controlled cart with positive server-derived total; normal address.
- **Request Headers / Body:** Valid Authorization; body `{ "total_amount": 0, "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Gửi request once. 2. Do not infer status or cart behavior from value alone.
- **Expected Result / Side Effects:** No min/range exists for client field; reject/ignore/recalculate is unresolved. Server-derived integrity applies only if success.
- **Oracle Basis / Reference:** UNSPECIFIED / AMBIGUOUS; S1, S2, `CHK-BR-02/03/04`.
- **Reset / Isolation:** Dedicated fixture; abandon/reset after request based on approved observation.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-08 — Non-number total_amount

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-02`; `CHK-BR-02`.
- **Testing Technique / Partition ID:** EP; `C-EP-T05`.
- **Priority / Objective:** MEDIUM; isolate type ambiguity of `total_amount`.
- **Preconditions / Test Data:** Fresh authenticated controlled cart; normal address.
- **Request Headers / Body:** Valid Authorization; body `{ "total_amount": "{{cart_total_as_text}}", "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Gửi một request. 2. Record only after Human Audit-approved execution.
- **Expected Result / Side Effects:** API type/requiredness/nullability are not specified; no expected status/schema or cart mutation. Do not equate string with valid monetary type.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S4 `CHK-BR-02`; `AMB-G13-03`.
- **Reset / Isolation:** Dedicated fixture; no reuse because failure mutation is unspecified.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-09 — shipping_address omitted

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-03`; `CHK-BR-02`.
- **Testing Technique / Partition ID:** EP; `C-EP-S02` (omitted).
- **Priority / Objective:** MEDIUM; isolate address requiredness.
- **Preconditions / Test Data:** Fresh authenticated cart; total body member held at `{{cart_total}}`.
- **Request Headers / Body:** Valid Authorization; body `{ "total_amount": {{cart_total}} }`.
- **Execution Steps:** 1. Gửi request once. 2. Do not assume a validation status/error.
- **Expected Result / Side Effects:** Address requiredness and omitted handling are unspecified; client total ambiguity remains separate. Cart effects only conditionally known on success.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S4 `CHK-BR-02`; `AMB-G13-03`.
- **Reset / Isolation:** Dedicated fixture; inspect/reset only after approved execution.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-10 — Blank shipping_address

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-03`; `CHK-BR-02`.
- **Testing Technique / Partition ID:** EP; `C-EP-S02` (blank).
- **Priority / Objective:** MEDIUM; isolate blank-string handling.
- **Preconditions / Test Data:** Fresh authenticated cart; controlled numeric total member.
- **Request Headers / Body:** Valid Authorization; body `{ "total_amount": {{cart_total}}, "shipping_address": "" }`.
- **Execution Steps:** 1. Gửi request one time. 2. Do not infer success/failure from blank alone.
- **Expected Result / Side Effects:** No blank/address constraint, response contract or failure side effect is specified.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S4 `CHK-BR-02`; `AMB-G13-03`.
- **Reset / Isolation:** Dedicated fresh cart, not reused.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-11 — Null shipping_address

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-03`; `CHK-BR-02`.
- **Testing Technique / Partition ID:** EP; `C-EP-S03`.
- **Priority / Objective:** LOW; isolate address nullability.
- **Preconditions / Test Data:** Fresh authenticated controlled cart.
- **Request Headers / Body:** Valid Authorization; body `{ "total_amount": {{cart_total}}, "shipping_address": null }`.
- **Execution Steps:** 1. Gửi one request. 2. Leave status/schema/result unasserted.
- **Expected Result / Side Effects:** Nullability/type response handling are not specified; no side effect oracle unless success is independently observed.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S4 `CHK-BR-02`; `AMB-G13-03`.
- **Reset / Isolation:** Fresh fixture; do not reuse.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-12 — Non-string shipping_address

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-03`; `CHK-BR-02`.
- **Testing Technique / Partition ID:** EP; `C-EP-S03`.
- **Priority / Objective:** LOW; isolate JSON type handling for address.
- **Preconditions / Test Data:** Fresh authenticated controlled cart.
- **Request Headers / Body:** Valid Authorization; body `{ "total_amount": {{cart_total}}, "shipping_address": 123 }`.
- **Execution Steps:** 1. Gửi one request. 2. Do not derive contract from implementation response.
- **Expected Result / Side Effects:** Address formal type and outcome are not defined; no assumed HTTP status/schema.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S4 `CHK-BR-02`; `AMB-G13-03`.
- **Reset / Isolation:** Dedicated fixture, not reused after request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-13 — Special-character shipping_address

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-03`; `CHK-BR-02`.
- **Testing Technique / Partition ID:** EP; `C-EP-S04`.
- **Priority / Objective:** LOW; document character-set/length absence without treating it as SQL/XSS security test.
- **Preconditions / Test Data:** Fresh authenticated controlled cart; address string placeholder includes Unicode/punctuation but no malicious payload.
- **Request Headers / Body:** Valid Authorization; body `{ "total_amount": {{cart_total}}, "shipping_address": "{{special_character_test_address}}" }`.
- **Execution Steps:** 1. Gửi one request. 2. Observe only after execution approval.
- **Expected Result / Side Effects:** Character/length validation and output encoding are not specified by Checkout contract; no result/status assertion. Cart clear only if success.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S4 `CHK-BR-02`, S5 `C-COV-03`.
- **Reset / Isolation:** Use a synthetic non-personal address; fresh cart fixture.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-EPBVA-14 — Empty cart contextual partition

- **Coverage ID / Requirement ID / Business Rule ID:** `C-COV-06`; `CHK-BR-07`.
- **Testing Technique / Partition ID:** EP (contextual); `C-EP-C02`.
- **Priority / Objective:** MEDIUM; isolate empty-cart context while keeping auth/body ordinary.
- **Preconditions / Test Data:** Authenticated test user whose cart is confirmed empty by approved setup; normal body values.
- **Request Headers / Body:** Valid Authorization; body `{ "total_amount": {{cart_total}}, "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Gửi one request. 2. Do not assert order creation, status, response or cart rollback.
- **Expected Result / Side Effects:** Specification does not say cart must be non-empty or what empty-cart checkout does. No definitive pass/fail result.
- **Oracle Basis / Reference:** UNSPECIFIED; S1, S2, S4 `CHK-BR-07`, S5 `C-COV-06`.
- **Reset / Isolation:** Dedicated empty-cart user; do not use for success-side-effect cases; restore only by student-approved setup.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

## 7. Bước 6 — Coverage & Duplicate Analysis

| Coverage / domain | Case mapping | Ghi chú duplicate / bước sau |
| --- | --- | --- |
| `C-COV-01` Authorization | `C-EPBVA-02`, `C-EPBVA-03` | EP boundary only; không thay thế Security Testing valid/expired/ownership cases. |
| `C-COV-02` `total_amount` | `C-EPBVA-01`, `04`…`08` | Không có BVA; reject vs ignore/recalculate vẫn `AMB-G13-01`. |
| `C-COV-03` `shipping_address` | `C-EPBVA-09`…`13` | Không tạo SQL injection/XSS case; thuộc Security Testing sau. |
| `C-COV-04` total integrity | `C-EPBVA-01`, `04`…`07` | Nếu success, only server-derived-total invariant; Price tampering risk detail để bước Security. |
| `C-COV-05` cart clear | Conditional mapping `C-EPBVA-01`, `04`…`07`, `13` | Side effect chỉ assert khi success; State Transition sẽ thiết kế riêng. |
| `C-COV-06` empty cart | `C-EPBVA-14` | Không giả định reject/error. |

**Coverage gaps / oracle limitations:** body requiredness/type/nullability; `total_amount` reject vs ignore/recalculate; address validation; valid/invalid-token response contract; non-empty cart/order/inventory/coupon/failure rollback; response status/schema; content type; replay/idempotency; ownership. Không có test case nào được tính cho State Transition hoặc Security Testing ở bước sau.

## 8. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I009`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART009`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW cho mọi partition, BVA analysis và test case.
