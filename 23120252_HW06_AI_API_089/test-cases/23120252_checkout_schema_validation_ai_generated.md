# G2.2.4 — AI Test Case Generation: Schema Validation cho Checkout

## 1. Phạm vi và nguồn tham chiếu

- **API:** `POST /api/checkout` (Pool B — FR-08).
- **Phạm vi:** chỉ phân tích Schema Validation dựa trên specification. Không chạy API, không dùng implementation hay response thực tế làm oracle, không sửa SUT và không thực hiện Human Audit.
- **S1:** `eshop-sut/api_specification.md`, dòng 110–137: phần Cart & Orders chỉ nêu Bearer header dùng chung, ví dụ request body Checkout (`total_amount`, `shipping_address`) và các endpoint Cart/Order liên quan; không có response của `POST /api/checkout`.
- **S2:** `eshop-sut/README.md`, FR-08, dòng 102–108: Checkout chỉ dành cho user đã đăng nhập, backend tự tính lại total và clear cart sau khi Checkout thành công.
- **S3:** `report/api_specification_analysis.md`, phần Checkout và `AMB-G13-02`: không có status code hay response schema Checkout được đặc tả.
- **S4:** `report/business_rules_security_analysis.md`, `CHK-BR-01`…`CHK-BR-07`, `AMB-G13-01/02/07/08/10`.
- **S5:** `report/test_coverage_matrix.md`, `C-COV-09`: response schema của Checkout chỉ được ghi nhận là coverage gap, không được áp đặt schema.
- **S6:** `test-cases/23120252_checkout_ep_bva_ai_generated.md`, `test-cases/23120252_checkout_state_transition_ai_generated.md` và `test-cases/23120252_checkout_security_ai_generated.md`.

## 2. Bước 1 — Response Contract Analysis

| Hạng mục | Kết quả phân tích | Phân loại | Nguồn tham chiếu |
| --- | --- | --- | --- |
| Successful response structure | Không có ví dụ hay định nghĩa response cho `POST /api/checkout`; không thể suy ra root JSON/object. | UNSPECIFIED | S1, S3, `AMB-G13-02` |
| Error response structure | Không có error body/schema Checkout. | UNSPECIFIED | S1, S3, `AMB-G13-02` |
| Response status codes | Không có HTTP status code thành công hoặc lỗi. | UNSPECIFIED | S1, S3 |
| Response headers / `Content-Type` | Specification chỉ nêu `Authorization: Bearer <token>` cho nhóm Cart & Orders; không nêu response headers hay response `Content-Type`. | UNSPECIFIED | S1 |
| Response fields | Không có field response, gồm cả order ID, total amount hay message, được định nghĩa. | UNSPECIFIED | S1, S3 |
| Data types | Không có data type nào của response được định nghĩa. | UNSPECIFIED | S1 |
| Required / optional / nullable | Không có requiredness hoặc nullable policy cho response. | UNSPECIFIED | S1 |
| Nested objects | Không có nested order/cart object trong response được định nghĩa. | UNSPECIFIED | S1 |
| Additional properties policy | Không có policy về extra response properties. | UNSPECIFIED | S1 |
| Postcondition sau thành công | Cart được clear **sau Checkout thành công**. Đây là business/state postcondition, không phải response-schema field hay status assertion. | SPECIFIED | S2; S4 `CHK-BR-05` |
| `total_amount` | Backend phải tự tính lại total; reject request hay ignore/recalculate giá trị client gửi vẫn chưa rõ. Đây là integrity/semantic constraint, không tạo schema constraint response. | SPECIFIED invariant / AMBIGUOUS request treatment | S2; S4 `CHK-BR-03/04`, `AMB-G13-01` |

Không có example response để phân biệt với formal schema constraint: S1 hoàn toàn không cung cấp response Checkout. Vì vậy không được nâng bất kỳ response field, header, content type hoặc status code nào thành assertion.

## 3. Bước 2 — Schema Constraint Matrix

| Schema Constraint ID | Response category | Field / structure | Expected constraint | Oracle Basis | Specification Reference | Assertion feasibility |
| --- | --- | --- | --- | --- | --- | --- |
| SC-C-01 | Successful response | HTTP status | Không có status code được quy định. | UNSPECIFIED | S1, S3 | Không thể assertion. |
| SC-C-02 | Successful response | Root structure / body | Không có root type, body hay response example được quy định. | UNSPECIFIED | S1, S3 | Không thể assertion. |
| SC-C-03 | Successful response | Fields, type, requiredness, nullable, nested object | Không có field response (kể cả order ID/total) và không có constraint tương ứng. | UNSPECIFIED | S1, S3 | Không thể assertion. |
| SC-C-04 | Error response | Status / body / error fields | Không có error status hoặc error schema. | UNSPECIFIED | S1, S3 | Không thể assertion. |
| SC-C-05 | Response metadata | Headers / `Content-Type` | Không có response-header hay response-content-type requirement. | UNSPECIFIED | S1 | Không thể assertion. |
| SC-C-06 | Response extensibility | Additional properties | Không có extra-property policy. | UNSPECIFIED | S1 | Không thể assertion. |
| SC-C-07 | Semantic postcondition, không phải response schema | Cart sau Checkout thành công | Cart clear sau success; không suy ra status/body hoặc field response. | SPECIFIED, nhưng ngoài Schema Validation | S2; S4 `CHK-BR-05` | Có thể kiểm tra ở State Transition qua phương thức quan sát được duyệt; không phải schema assertion. |

`SC-C-07` được giữ để tránh bỏ sót FR-08, nhưng không được đếm là schema coverage hay dùng để suy diễn response contract.

## 4. Bước 3 — Schema Definition

Không tạo JSON Schema, partial JSON Schema hay schema artifact cho Checkout.

Lý do: mọi phần tối thiểu để JSON Schema có ý nghĩa — response root type, properties, requiredness, data type, nullable policy và additional-properties policy — đều `UNSPECIFIED` theo S1/S3. Một schema rỗng hoặc schema tự đặt field/status sẽ chỉ xác nhận giả định của người viết, không xác nhận API contract. Error response cũng không có căn cứ để mô hình hóa.

## 5. Bước 4 — AI-generated Schema Validation Test Cases

**Số test case mới: 0.** Không phân bổ `C-SCH-01` trở đi ở bước này vì không có schema constraint response nào có executable oracle. Việc tạo bốn test case chỉ để đáp ứng con số sẽ vi phạm yêu cầu không tạo assertion thiếu căn cứ.

`C-COV-09` vẫn được trace tới limitation này: condition đó ghi nhận absence của contract, không biến absence thành expected response behavior.

## 6. Bước 5 — Duplicate Analysis và cross-mapping

| Artifact hiện có | Quan hệ với Schema Validation | Quyết định |
| --- | --- | --- |
| 14 case `C-EPBVA-*` | Kiểm tra input/request và business precondition, không assert response shape. | Không cross-count thành schema case. |
| `C-ST-01` và các `C-ST-*` | Cart clear sau success là state/postcondition (`SC-C-07`), không phải response schema. | Giữ tại State Transition; không tạo duplicate. |
| `C-SEC-09` | Quan sát exposure response là security risk exploratory; không có disclosure/schema oracle. | Không chuyển thành schema case hay double count. |
| `C-SEC-01`…`C-SEC-08` | Authentication, integrity, injection, ownership và parser risks không định nghĩa response shape. | Không cross-count thành schema case. |

Do đó tổng Checkout test case duy nhất vẫn là 30. Không có test case cũ nào có thể được ghi nhận là đã validate một schema constraint formal của Checkout.

## 7. Bước 6 — Checkout Generation Summary

| Kỹ thuật | Artifact | Test case mới ở giai đoạn | Số test case duy nhất lũy kế |
| --- | --- | ---: | ---: |
| Equivalence Partitioning & BVA | `23120252_checkout_ep_bva_ai_generated.md` | 14 | 14 |
| State Transition Testing | `23120252_checkout_state_transition_ai_generated.md` | 7 | 21 |
| Security Testing | `23120252_checkout_security_ai_generated.md` | 9 | 30 |
| Schema Validation | Tài liệu này | 0 | 30 |

| Hạng mục coverage | Trạng thái |
| --- | --- |
| FR-08 / business rules | Input, authentication precondition, server-derived total invariant và conditional cart-clear postcondition đã được trace. Requiredness/types, empty-cart handling, failure effects, order creation và initial state vẫn có limitation. |
| Security requirements | SEC-02 và SEC-05 có test design; SEC-04 giữ AMBIGUOUS. Các risk-based case không được nâng thành formal response contract. |
| State transitions | Có sequence cho success/empty/retry/replay, nhưng chỉ cart clear sau observed success có definitive postcondition. |
| Schema coverage | Không có formal response schema constraint để assert; `SC-C-01`…`SC-C-06` là documented gaps. |
| Mục tiêu 35 test case | Hiện có 30, còn thiếu 5 so với allocation G1.4. Gap không phải lý do để tạo fabricated case; chỉ được bổ sung sau khi có test condition/oracle có căn cứ. |

## 8. Coverage gaps và oracle limitations

1. Không có success/error response structure, status code, header, content type, field, data type, requiredness, nullable, nested-object hoặc additional-properties rule cho Checkout.
2. Không thể xây JSON Schema hay thực hiện response-schema assertion mà không tự suy diễn specification.
3. Không được dùng cart clear để suy ra status code, response body hay order object; đây chỉ là conditional state postcondition.
4. `total_amount` vẫn có mâu thuẫn reject với ignore/recalculate; accepted total không observable qua Checkout response contract.
5. Order creation/initial state, empty-cart behavior, failed-checkout side effects, replay/idempotency/atomicity, JWT error contract và ownership semantics vẫn thiếu oracle.
6. Mọi Human Audit và API execution vẫn `PENDING`; tài liệu này không phải evidence thực thi.

## 9. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I012`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART012`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW.
