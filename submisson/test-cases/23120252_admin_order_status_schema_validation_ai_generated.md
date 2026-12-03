# G2.3.4 — AI Test Case Generation: Schema Validation cho Admin Update Order Status

## 1. Phạm vi và tài liệu đã kiểm tra

- **API:** `PUT /api/admin/orders/:id/status` (Pool C — FR-18).
- **Nguồn kiểm tra:** `eshop-sut/api_specification.md` dòng 171–182; `eshop-sut/README.md` FR-10 (141–162), FR-12 (174–179), FR-18 (218–222), SEC-01…07 (274–284); `report/api_specification_analysis.md` §5–§6; `report/business_rules_security_analysis.md` `ORD-BR-01`…`ORD-BR-09`; `report/test_coverage_matrix.md` `O-COV-08`; toàn bộ G2.3.1–G2.3.3.
- **Kết luận điều tra:** API Specification chỉ có route, request example và five status values. Không có response example, common response convention, response headers hay response schema cho endpoint. FR-10 chỉ nêu invalid transition phải trả error với thông báo phù hợp.
- **Giới hạn:** không chạy API, không dùng implementation/response thực tế làm specification, không tạo evidence và không Human Audit.

## 2. Bước 1 — Response Contract Investigation

| Response constraint | Kết quả | Classification | Source |
| --- | --- | --- | --- |
| Success response structure | Không có success body/example/response convention. | UNSPECIFIED | API Spec 171–182; G1.2 §5 |
| Error response structure | FR-10 yêu cầu invalid transition trả error với thông báo phù hợp, nhưng không định nghĩa root/body/message field. | SPECIFIED high-level error principle / UNSPECIFIED structure | README 141–162; G1.2 §5 |
| HTTP status codes | Không có success/error status code. | UNSPECIFIED | API Spec 171–182; `AMB-G13-02` |
| Response root type | Không có object/array/scalar rule. | UNSPECIFIED | API Spec 171–182 |
| Response fields / data types | Không có order, status, message hay field type được định nghĩa. | UNSPECIFIED | API Spec 171–182 |
| Required / optional / nullable | Không có response requiredness/nullability. | UNSPECIFIED | API Spec 171–182 |
| Nested object | Không có order object/field nesting definition. | UNSPECIFIED | API Spec 171–182 |
| Response headers / content type | JSON request example không phải response-header contract. | UNSPECIFIED | API Spec 171–182; G1.2 §5 |
| Additional properties | Không có additional-properties policy. | UNSPECIFIED | API Spec 171–182 |
| Semantic state result | Valid transition changes intended state; invalid transition cannot transition to target. Đây là semantic/state assertion, không tạo response field/schema. | SPECIFIED semantic rule | README 141–162; `ORD-BR-04/05/06` |
| Safe address display | FR-18/SEC-04 là UI display invariant, không phải PUT response schema. | SPECIFIED UI rule / UNSPECIFIED response | README 218–222, 281; `ORD-BR-08` |

Không có response example để tạo “example-derived observation”; cũng không có common API response convention được tài liệu hóa.

## 3. Bước 2 — Schema Constraint Matrix

| Schema Constraint ID | Response Category | Field / Structure | Expected Constraint | Oracle Basis | Specification Reference | Assertion Feasibility |
| --- | --- | --- | --- | --- | --- | --- |
| SC-O-01 | Success | HTTP status | Không có status success được quy định. | UNSPECIFIED | API Spec 179–182 | Không thể assertion. |
| SC-O-02 | Success | Root/body | Không có root type/body/response example. | UNSPECIFIED | API Spec 179–182 | Không thể assertion. |
| SC-O-03 | Success | Fields/types/required/nested/nullable | Không có field response hay constraint. | UNSPECIFIED | API Spec 179–182 | Không thể assertion. |
| SC-O-04 | Error | Error message principle | Invalid transition phải có error với thông báo phù hợp; shape, field, type, wording và status absent. | SPECIFIED high-level / UNSPECIFIED schema | README 162; `ORD-BR-06` | Không thể JSON-schema assertion; only semantic presence principle after approved execution. |
| SC-O-05 | Error | Root/body/status | Không có error response schema/status cho invalid ID/auth/body. | UNSPECIFIED | API Spec 171–182; `AMB-G13-02` | Không thể assertion. |
| SC-O-06 | Metadata | Headers / content type | Không có response metadata constraint. | UNSPECIFIED | API Spec 171–182 | Không thể assertion. |
| SC-O-07 | Extensibility | Additional properties | Không có policy. | UNSPECIFIED | API Spec 171–182 | Không thể assertion. |
| SC-O-08 | Semantic/UI, not schema | State result / safe display | State transition and UI escaping are non-schema constraints. | SPECIFIED outside schema scope | README 141–162, 218–222, 281 | Covered by State/Security, not Schema Validation. |

## 4. Bước 3 — Schema Definition

Không tạo JSON Schema hoặc partial schema artifact. `SC-O-04` là high-level error principle, không cung cấp minimum properties/type/requiredness đủ để validate JSON. Một empty schema hay schema tự đặt `message`, `status`, `order`, `data`, `Content-Type` hoặc `additionalProperties: false` chỉ xác nhận giả định của người viết.

## 5. Bước 4 — AI-generated Schema Validation Test Cases

**Số test case mới: 0.** Không phân bổ `O-SCH-01` vì không có formal schema constraint có executable oracle. `O-COV-08` được ghi nhận là coverage gap, không được biến thành expected response behavior.

## 6. Bước 5 — Duplicate Analysis

| Artifact hiện có | Quan hệ với Schema Validation | Quyết định |
| --- | --- | --- |
| `O-EPBVA-*` | Input/request partitions; không assert response shape. | Không cross-count schema. |
| `O-ST-*` | State change/error principle là semantic transition assertions. | Không cross-count schema. |
| `O-SEC-*` | JWT, authorization, SQL/mass-assignment and UI risks; no response schema oracle. | Không cross-count schema. |

Không test case nào trong 30 case hiện có đã validate formal response schema của endpoint.

## 7. Bước 6 — Admin Generation Summary

| Technique | New cases | Unique cumulative |
| --- | ---: | ---: |
| EP & BVA | 10 | 10 |
| State Transition | 14 | 24 |
| Security Testing | 6 | 30 |
| Schema Validation | 0 | 30 |

| Coverage summary | Trạng thái |
| --- | --- |
| Requirements / BR | Access control, enum/input domains, state machine and SEC-05 risks traced; request/response contract gaps preserved. |
| State coverage | All 25 pairs designed; 5 valid, 14 invalid, 6 undetermined; no execution evidence. |
| Security coverage | SEC-02/03/05 direct; SEC-04 UI-only; risk-based items clearly marked. |
| Schema coverage | No assertable response schema; SC-O-01…SC-O-07 remain documented gaps. |
| Gap vs target 35 | 30 unique cases, gap 5. Không tạo fabricated schema cases để lấp gap. |

## 8. Oracle limitations

Response status/root/body/fields/types/requiredness/nullable/nested objects/headers/content type/additional properties đều không specified. Error-message principle không định nghĩa error schema. Giữ nguyên limitations về `shipping→canceled`, same-state/replay, JWT error contract, order ID, unexpected property, failure side effects, audit/inventory/refund/notification and API-only observability.

## 9. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I016`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART016`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW.
