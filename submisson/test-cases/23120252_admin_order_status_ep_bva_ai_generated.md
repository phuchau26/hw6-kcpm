# G2.3.1 — AI Test Case Generation: Equivalence Partitioning & Boundary Value Analysis cho Admin Update Order Status

## 1. Phạm vi và nguồn tham chiếu

- **API:** `PUT /api/admin/orders/:id/status` (Pool C — FR-18).
- **Kỹ thuật:** Equivalence Partitioning (EP) và Boundary Value Analysis (BVA); chưa thực hiện State Transition, Security Testing hoặc Schema Validation riêng.
- **Giới hạn:** không chạy API, không sửa SUT, không dùng implementation làm oracle, không tạo execution evidence và mọi case vẫn chờ Human Audit.
- **S1:** `eshop-sut/api_specification.md`, dòng 171–182: Admin APIs yêu cầu `Authorization: Bearer <token>` và Admin permission; endpoint/method, body JSON example `{"status":"confirmed"}`; năm status `pending`, `confirmed`, `shipping`, `delivered`, `canceled`.
- **S2:** `eshop-sut/README.md`, FR-10, dòng 141–162: năm trạng thái, các edge hợp lệ, final states, quy tắc lỗi cho invalid transition.
- **S3:** `eshop-sut/README.md`, FR-12, dòng 174–179; FR-18, dòng 218–222; SEC-02/03/04/05, dòng 278–282.
- **S4:** `report/api_specification_analysis.md`, phần Admin Update Order Status.
- **S5:** `report/business_rules_security_analysis.md`, `ORD-BR-01`…`ORD-BR-09`, §3.3, §4.2–§4.3 và `AMB-G13-02/03/04/09/10`.
- **S6:** `report/test_coverage_matrix.md`, `O-COV-01`…`O-COV-11`.

## 2. Bước 1 — Identify Input Domains

| Loại | Input domain | Data type / requiredness / constraint | Oracle basis | Specification reference / limitation |
| --- | --- | --- | --- | --- |
| Direct path | `:id` | Path member tồn tại trong endpoint. Type, requiredness khi route match, syntax, range, positivity và format không được định nghĩa. | SPECIFIED path presence / UNSPECIFIED validation | S1; S5 `ORD-BR-02`, `AMB-G13-03` |
| Contextual data | Order existence | Endpoint nhắm đến order; contract không định nghĩa behaviour khi order không tồn tại. | AMBIGUOUS | S1; S5 `ORD-BR-02` |
| Direct body | `status` | JSON body example có `status`; tập status được liệt kê là năm giá trị. Requiredness, nullability, JSON type, blank handling và extra-property policy không được định nghĩa. | SPECIFIED enum set / AMBIGUOUS–UNSPECIFIED shape | S1; S5 `ORD-BR-03`, `AMB-G13-03` |
| Contextual data | Current order status | Validity của status target phụ thuộc state hiện tại theo FR-10. Đây không phải validation lexical của `status`. | SPECIFIED state rule; một edge `shipping → canceled` AMBIGUOUS | S2; S5 `ORD-BR-04`…`07`, `AMB-G13-04/09` |
| Direct header | `Authorization` | Tất cả Admin API cần `Bearer <token>`; valid JWT và Admin permission cần thiết. JWT syntax/expiry/revocation/error response không định nghĩa. | SPECIFIED precondition / UNSPECIFIED detail | S1, S3; S5 `ORD-BR-01`, `AMB-G13-10` |
| Authorization context | Token role | Token phải mang `role = 'admin'`; valid non-Admin token không đủ quyền. | SPECIFIED | S3; S5 `ORD-BR-01`, SEC-03 |
| Contextual scope | Admin order access | FR-18 cho Admin xem toàn bộ orders, nhưng ownership of update, not-found result và audit/persistence effects không định nghĩa. | AMBIGUOUS / UNSPECIFIED | S3; S5 §4.3 |
| System input | Database processing of `:id`/`status` | Query phải parameterized. Đây là security invariant, không phải input-format/status-code rule. | SPECIFIED invariant | S3 SEC-05; S5 `ORD-BR-09` |

**Phân biệt quan trọng:** một `status` ngoài năm giá trị là **invalid lexical value**. Một status nằm trong tập năm giá trị nhưng không có edge từ current state là **invalid state transition**; các transition này được để cho G2.3.2, không bị gọi là input-invalid tại đây.

## 3. Bước 2 — Equivalence Partitioning

| Partition ID | Parameter / data domain | Partition description | Valid / Invalid / Undetermined | Representative value | Oracle basis | Specification reference |
| --- | --- | --- | --- | --- | --- | --- |
| O-EP-I01 | `:id` / existing order | Path value nhận diện một order fixture đang tồn tại. | Suitable context; ID format itself undetermined | `{{existing_order_id}}` | Order entity needed; type/format unknown | S1; S5 `ORD-BR-02` |
| O-EP-I02 | `:id` / non-existing order | Path value không nhận diện order fixture nào. | Undetermined outcome | `{{nonexistent_order_id}}` | Not-found behaviour undefined | S1; S5 `ORD-BR-02`, `AMB-G13-03` |
| O-EP-I03 | `:id` / alternative path syntax | Non-empty path segment không được chứng minh là một valid order ID. | Undetermined | `not-an-id` | Không có type/format/range | S1; S5 `ORD-BR-02`, `AMB-G13-03` |
| O-EP-S01 | `status` | Một string thuộc tập năm status được công bố; fixture được chọn để transition hợp lệ. | Valid lexical value / valid transition context separately controlled | `confirmed` from `pending` | Enum specified; transition separately specified | S1, S2; S5 `ORD-BR-03/04` |
| O-EP-S02 | `status` | String không thuộc tập status công bố. | Invalid lexical value | `archived` | Endpoint explicitly lists status set; response unspecified | S1; S5 `ORD-BR-03` |
| O-EP-S03 | `status` | Member bị bỏ khỏi JSON body. | Undetermined | *(omitted)* | Requiredness undefined | S1; S5 `ORD-BR-03`, `AMB-G13-03` |
| O-EP-S04 | `status` | Member có `null`. | Undetermined | `null` | Nullability undefined | S1; S5 `ORD-BR-03`, `AMB-G13-03` |
| O-EP-S05 | `status` | Empty string. | Invalid lexical value; blank-handling detail unspecified | `""` | Không thuộc năm listed values; formal blank handling absent | S1; S5 `ORD-BR-03` |
| O-EP-S06 | `status` | JSON value không phải string. | Undetermined | `123` | Type validation undefined | S1; S5 `ORD-BR-03`, `AMB-G13-03` |
| O-EP-H01 | `Authorization` | Valid JWT của Admin. | Valid precondition | `Bearer {{admin_jwt}}` | Admin authorization required | S1, S3; S5 `ORD-BR-01` |
| O-EP-H02 | `Authorization` | Header bị bỏ qua. | Invalid action / response undetermined | *(omitted)* | Admin API requires valid JWT | S1, S3; SEC-02 |
| O-EP-H03 | `Authorization` | Bearer token malformed/invalid placeholder. | Invalid action / response undetermined | `Bearer not-a-jwt` | Valid JWT requirement; response unspecified | S1, S3; SEC-02, `AMB-G13-10` |
| O-EP-A01 | Authorization context | Valid JWT của user có role khác `admin`. | Invalid action / response undetermined | `Bearer {{non_admin_jwt}}` | `role = admin` required | S3; SEC-03, `ORD-BR-01` |
| O-EP-C01 | Current state | Existing order ở `pending`, target `confirmed`; valid edge. | Valid contextual state | `pending → confirmed` | FR-10 edge | S2; S5 `ORD-BR-04` |
| O-EP-C02 | Current state | Existing order có target status in enum nhưng không có FR-10 edge. | Invalid transition, không phải invalid lexical value | `pending → shipping` | Invalid transition must return appropriate error | S2; S5 `ORD-BR-05/06` |
| O-EP-C03 | Current state | Existing order `shipping`, target `canceled`. | Undetermined transition | `shipping → canceled` | Diagram omits edge; prose only says Admin may act | S2; S5 `ORD-BR-07`, `AMB-G13-04` |

**Cơ sở phân vùng:** các domain thay đổi độc lập khi khả thi. Status hợp lệ dùng fixture `pending → confirmed` chỉ để cô lập lexical enum; các edge khác, final states, same-state và `shipping → canceled` được để lại cho State Transition Testing. Các JWT malformed/role cases được ghi nhận để coverage input domain nhưng không thay thế Security Testing chuyên biệt.

## 4. Bước 3 — Boundary Value Analysis

| Boundary ID | Parameter | Constraint | Boundary values | Expected behavior | Specification reference |
| --- | --- | --- | --- | --- | --- |
| — | `:id` | Không có type/range/min/max/positive-integer requirement. | Không có BVA hợp lệ. | Không tự đặt `0`, `1`, `-1`, maximum ID hoặc độ dài path. | S1; S5 `ORD-BR-02`, `AMB-G13-03` |
| — | `status` | Tập năm enum không phải numeric/ordered domain cho BVA. | Không có BVA hợp lệ. | Không suy diễn thứ tự lexical hay dùng first/last enum làm boundary; thứ tự nghiệp vụ thuộc State Transition. | S1, S2; S5 `ORD-BR-03/04` |
| — | Request body / header | Không có length, count, token-size, nullability hoặc content-type limit. | Không có BVA hợp lệ. | Không tự đặt min/max body/header/status length. | S1, S3; `AMB-G13-03/10` |

**Kết quả BVA:** 0 boundary có expected behavior được specification hỗ trợ. `""`, `null`, `123` và `not-an-id` là EP conditions, không phải boundary values.

## 5. Bước 4 — AI-generated Test Cases

**Quy ước fixture:** `{{admin_jwt}}`, `{{non_admin_jwt}}` và `{{..._order_id}}` là placeholder tổng hợp; không ghi token/ID thật. Setup/verification request chỉ là precondition hoặc observation, không được tính là target test case. `Content-Type: application/json` là transport cho JSON body, không phải response/header rule được specification xác nhận.

### O-EPBVA-01 — Baseline status enum với transition hợp lệ

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-02`, `O-COV-05`; FR-10, FR-18; `ORD-BR-01/03/04`.
- **Testing Technique / Partition ID:** EP; `O-EP-I01`, `O-EP-S01`, `O-EP-H01`, `O-EP-C01`.
- **Priority / Objective:** HIGH; cô lập status `confirmed` thuộc enum với fixture `pending` có edge hợp lệ.
- **Preconditions / Test Data:** Fresh existing order fixture ở `pending`; Admin JWT hợp lệ; `{{pending_order_id}}`.
- **Request Headers / Path Parameters / Body:** `Authorization: Bearer {{admin_jwt}}`; `Content-Type: application/json`; `:id={{pending_order_id}}`; `{ "status": "confirmed" }`.
- **Execution Steps:** 1. Gửi một PUT target. 2. Quan sát status order qua API Admin được duyệt, nếu có, mà không suy diễn response schema.
- **Expected Result / Side Effects:** Status phải chuyển `pending → confirmed`. Không đặt HTTP status/body schema. Persistence, audit trail, notification và inventory effects không được assert.
- **Oracle Basis / Reference:** SPECIFIED; S1, S2, S3; S5 `ORD-BR-01/03/04`.
- **Observable Verification Method:** API Admin order-list/detail có trong S1 chỉ dùng sau khi Human Audit chấp thuận; response schema quan sát không được đặc tả.
- **Test Data Reset / Isolation Strategy:** Fixture riêng; không reuse cho bất kỳ case cần `pending`; bỏ hoặc reprovision sau request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-EPBVA-02 — Status ngoài tập enum

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-02`; FR-18; `ORD-BR-03/06`.
- **Testing Technique / Partition ID:** EP; `O-EP-S02`.
- **Priority / Objective:** HIGH; cô lập invalid lexical status.
- **Preconditions / Test Data:** Fresh existing `pending` order; valid Admin JWT; `{{pending_order_id}}`.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; JSON transport; `:id={{pending_order_id}}`; `{ "status": "archived" }`.
- **Execution Steps:** 1. Gửi PUT một lần. 2. Quan sát order status theo phương thức được duyệt.
- **Expected Result / Side Effects:** Không được chuyển order sang status ngoài năm trạng thái công bố. Status code/body/error wording và no-mutation representation không được đặc tả.
- **Oracle Basis / Reference:** SPECIFIED enum set / UNSPECIFIED response; S1; S5 `ORD-BR-03`, `AMB-G13-02/03`.
- **Observable Verification Method:** Quan sát trạng thái sau request qua Admin API, nếu được Human Audit chấp thuận; không dùng database.
- **Test Data Reset / Isolation Strategy:** Fresh fixture; discard/reprovision sau request vì failure side-effect representation không định nghĩa.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-EPBVA-03 — Missing status member

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-02`; FR-18; `ORD-BR-03`.
- **Testing Technique / Partition ID:** EP; `O-EP-S03`.
- **Priority / Objective:** MEDIUM; cô lập requiredness chưa được đặc tả.
- **Preconditions / Test Data:** Fresh `pending` order and valid Admin JWT.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; JSON transport; `:id={{pending_order_id}}`; `{}`.
- **Execution Steps:** 1. Gửi PUT một lần. 2. Không suy diễn validation status/schema.
- **Expected Result / Side Effects:** Missing-member handling là UNSPECIFIED; không assert accept/reject, HTTP status hoặc mutation outcome.
- **Oracle Basis / Reference:** UNSPECIFIED; S1; S5 `ORD-BR-03`, `AMB-G13-03`.
- **Observable Verification Method:** Chỉ ghi nhận observation sau Human Audit; không có definitive API-only oracle.
- **Test Data Reset / Isolation Strategy:** Fixture độc lập; không tái dùng trước khi trạng thái được xác minh theo quy trình đã duyệt.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-EPBVA-04 — Null status

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-02`; `ORD-BR-03`.
- **Testing Technique / Partition ID:** EP; `O-EP-S04`.
- **Priority / Objective:** MEDIUM; cô lập nullability của `status`.
- **Preconditions / Test Data:** Fresh `pending` order, valid Admin JWT.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; JSON transport; `:id={{pending_order_id}}`; `{ "status": null }`.
- **Execution Steps:** 1. Gửi target request một lần. 2. Không giả định response hay state result.
- **Expected Result / Side Effects:** Nullability/type handling không được định nghĩa; không có HTTP/body/side-effect assertion.
- **Oracle Basis / Reference:** UNSPECIFIED; S1; S5 `ORD-BR-03`, `AMB-G13-03`.
- **Observable Verification Method:** Observation-only sau Human Audit.
- **Test Data Reset / Isolation Strategy:** Fixture riêng, discard/reprovision sau request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-EPBVA-05 — Empty-string status

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-02`; `ORD-BR-03/06`.
- **Testing Technique / Partition ID:** EP; `O-EP-S05`.
- **Priority / Objective:** MEDIUM; tách empty string khỏi status ngoài enum thông thường.
- **Preconditions / Test Data:** Fresh `pending` order, valid Admin JWT.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; JSON transport; `:id={{pending_order_id}}`; `{ "status": "" }`.
- **Execution Steps:** 1. Gửi PUT một lần. 2. Quan sát state nếu được duyệt.
- **Expected Result / Side Effects:** Empty string không phải một trong năm status công bố nên không được trở thành target state. Error detail/status/mutation representation không được đặc tả.
- **Oracle Basis / Reference:** SPECIFIED enum set / UNSPECIFIED response; S1; S5 `ORD-BR-03/06`.
- **Observable Verification Method:** Admin order observation endpoint, không dùng database và không assert response schema.
- **Test Data Reset / Isolation Strategy:** Dedicated order fixture; do not reuse.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-EPBVA-06 — Non-string status

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-02`; `ORD-BR-03`.
- **Testing Technique / Partition ID:** EP; `O-EP-S06`.
- **Priority / Objective:** MEDIUM; cô lập JSON-type ambiguity của `status`.
- **Preconditions / Test Data:** Fresh `pending` order, valid Admin JWT.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; JSON transport; `:id={{pending_order_id}}`; `{ "status": 123 }`.
- **Execution Steps:** 1. Gửi PUT một lần. 2. Chỉ ghi nhận observation nếu được phê duyệt.
- **Expected Result / Side Effects:** JSON type validation không có formal contract; không assert status code, body hay resulting state.
- **Oracle Basis / Reference:** UNSPECIFIED; S1; S5 `ORD-BR-03`, `AMB-G13-03`.
- **Observable Verification Method:** Không có definitive API-only oracle.
- **Test Data Reset / Isolation Strategy:** Fixture độc lập, không dùng lại.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-EPBVA-07 — Order ID không tồn tại

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-01`; FR-18; `ORD-BR-02`.
- **Testing Technique / Partition ID:** EP; `O-EP-I02`.
- **Priority / Objective:** MEDIUM; tách non-existence khỏi path format.
- **Preconditions / Test Data:** Admin JWT hợp lệ; `{{nonexistent_order_id}}` đã được setup xác minh không trỏ tới fixture test; body có `"confirmed"`.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; JSON transport; `:id={{nonexistent_order_id}}`; `{ "status": "confirmed" }`.
- **Execution Steps:** 1. Gửi PUT một lần. 2. Không suy diễn not-found status/body.
- **Expected Result / Side Effects:** Contract không định nghĩa behaviour với absent order, không có expected HTTP result hay side effect definitive.
- **Oracle Basis / Reference:** UNSPECIFIED; S1; S5 `ORD-BR-02`, `AMB-G13-02/03`.
- **Observable Verification Method:** Observation-only; không có database lookup và không tạo order thật chỉ để infer error behavior.
- **Test Data Reset / Isolation Strategy:** Use synthetic non-existing reference from approved test setup; no cleanup target exists.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-EPBVA-08 — Path ID có syntax không được đặc tả

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-01`; `ORD-BR-02`.
- **Testing Technique / Partition ID:** EP; `O-EP-I03`.
- **Priority / Objective:** LOW; kiểm tra format ambiguity mà không mặc định ID là positive integer.
- **Preconditions / Test Data:** Valid Admin JWT; `not-an-id` is synthetic path segment; normal enum status body.
- **Request Headers / Path Parameters / Body:** Valid Admin authorization; JSON transport; `:id=not-an-id`; `{ "status": "confirmed" }`.
- **Execution Steps:** 1. Gửi PUT một lần. 2. Không gọi đây là invalid integer validation.
- **Expected Result / Side Effects:** `:id` type/format/range và response are UNSPECIFIED. Không đặt expected reject/status/schema/mutation.
- **Oracle Basis / Reference:** UNSPECIFIED; S1; S5 `ORD-BR-02`, `AMB-G13-03`.
- **Observable Verification Method:** Observation-only; route matching itself không phải formal oracle.
- **Test Data Reset / Isolation Strategy:** Không có order fixture liên kết; no cleanup assumed.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-EPBVA-09 — Authorization header bị bỏ qua

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-03`; FR-12, SEC-02; `ORD-BR-01`.
- **Testing Technique / Partition ID:** EP; `O-EP-H02`.
- **Priority / Objective:** HIGH; cô lập missing JWT precondition.
- **Preconditions / Test Data:** Fresh `pending` order and ordinary valid-enum body.
- **Request Headers / Path Parameters / Body:** Không có `Authorization`; JSON transport; `:id={{pending_order_id}}`; `{ "status": "confirmed" }`.
- **Execution Steps:** 1. Gửi PUT một lần. 2. Không suy luận state mutation từ error representation.
- **Expected Result / Side Effects:** Admin API requires valid JWT, so unauthenticated action is not permitted. Status/body/error format và state side effects không được định nghĩa.
- **Oracle Basis / Reference:** SPECIFIED precondition / UNSPECIFIED response; S1, S3; S5 `ORD-BR-01`, SEC-02.
- **Observable Verification Method:** Nếu được duyệt, kiểm tra order fixture chưa dùng cho case success khác; không dùng database.
- **Test Data Reset / Isolation Strategy:** Dedicated pending fixture; discard/reprovision due undefined failure side effects.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### O-EPBVA-10 — Valid JWT nhưng không có Admin role

- **Coverage ID / Requirement ID / Business Rule ID:** `O-COV-04`; FR-12, SEC-03; `ORD-BR-01`.
- **Testing Technique / Partition ID:** EP; `O-EP-A01`.
- **Priority / Objective:** HIGH; cô lập authorization khỏi authentication.
- **Preconditions / Test Data:** Fresh `pending` order; valid non-Admin JWT từ approved test user; normal status body.
- **Request Headers / Path Parameters / Body:** `Authorization: Bearer {{non_admin_jwt}}`; JSON transport; `:id={{pending_order_id}}`; `{ "status": "confirmed" }`.
- **Execution Steps:** 1. Gửi target PUT một lần. 2. Không assert an HTTP authorization code.
- **Expected Result / Side Effects:** Token không mang `role = admin` không được phép gọi Admin action. Response/error schema và side-effect representation không specified.
- **Oracle Basis / Reference:** SPECIFIED authorization / UNSPECIFIED response; S3; S5 `ORD-BR-01`, SEC-03.
- **Observable Verification Method:** Sau execution được duyệt, observe order through Admin context only; do not inspect database.
- **Test Data Reset / Isolation Strategy:** Dedicated pending fixture, never reused for valid-transition case.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

## 6. Bước 5 — Coverage và Duplicate Analysis

| Coverage / input domain | Case mapping | Boundary với các bước sau |
| --- | --- | --- |
| `O-COV-01` `:id` | `O-EPBVA-07`, `O-EPBVA-08` | Existence/format outcomes thiếu oracle; SQL injection path payload để G2.3.3. |
| `O-COV-02` `status` | `O-EPBVA-01`…`O-EPBVA-06` | Chỉ cover lexical/request-shape partitions; không cover toàn bộ valid/invalid transitions. |
| `O-COV-03` JWT | `O-EPBVA-09` | Malformed/expired/tampered token sẽ thuộc Security Testing; không double count. |
| `O-COV-04` Admin role | `O-EPBVA-10` | Test authorization precondition; privilege-escalation techniques để G2.3.3. |
| `O-COV-05/06/07/10` state transitions/no-op/replay | Baseline `O-EPBVA-01` chỉ dùng valid contextual fixture. | Dành cho G2.3.2; không tạo duplicate sequence. |
| `O-COV-08` response schema | Không có case. | Dành cho G2.3.4; status/body schema chưa đặc tả. |
| `O-COV-09` SQL injection | Không có case. | Dành cho G2.3.3; SEC-05 là invariant, không phải EP validation format. |

**Kết quả:** 16 partitions, 0 BVA boundary hợp lệ và 10 AI-generated test cases (`O-EPBVA-01`…`O-EPBVA-10`). Setup/verification requests không được đếm là case target độc lập.

## 7. Coverage gaps và oracle limitations

1. Type, syntax, range, positivity, requiredness và not-found behaviour của `:id` không được đặc tả.
2. Requiredness, nullability, JSON type, blank handling và extra-property policy của body `status` không được đặc tả.
3. Response status codes, success/error body schema, headers và content type không được đặc tả.
4. JWT syntax/expiry/revocation/error semantics, token-to-order scope và failure side effects không được đặc tả.
5. `shipping → canceled`, same-state updates and replay/no-op semantics phải chờ State Transition analysis; không suy diễn tại EP/BVA.
6. Persistence/audit/history/notification/inventory effects không phải contract của endpoint này.
7. SEC-05 only guarantees parameterized queries; no input payload response is assumed in this step.

## 8. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I013`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART013`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW cho mọi partition, BVA analysis và test case.
