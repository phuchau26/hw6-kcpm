# G2.1.4 — AI Test Case Generation: Schema Validation cho Login

## 1. Phạm vi và nguồn tham chiếu

- **API:** `POST /api/login` (Pool A — FR-02).
- **Phạm vi:** response schema của Login; không chạy API, không sửa SUT, không tạo evidence hay Human Audit.
- **S1:** `eshop-sut/api_specification.md`, dòng 23–32: endpoint Login, request JSON, successful response `200 OK` trả JWT `token` và thông tin `user`.
- **S2:** `eshop-sut/README.md`, dòng 38–44 (FR-02): successful authentication trả JWT token; các request authenticated tiếp theo dùng `Authorization: Bearer <token>`.
- **S3:** `report/api_specification_analysis.md`, phần Login response contract.
- **S4:** `report/business_rules_security_analysis.md`, `LOG-BR-04` đến `LOG-BR-06`.
- **S5:** `report/test_coverage_matrix.md`, `L-COV-07` và `L-COV-08`.

Các placeholder `{{valid_email}}` và `{{valid_password}}` đại diện account test do sinh viên kiểm soát; không phải credential thật. `Content-Type: application/json` là lựa chọn transport để gửi request JSON, không phải response-header requirement được specification xác nhận.

## 2. Bước 1 — Response Contract Analysis

| Thành phần response | Ràng buộc được phân tích | Phân loại | Căn cứ / giới hạn |
| --- | --- | --- | --- |
| Success status | Successful login có `200 OK`. | SPECIFIED | S1; S4 `LOG-BR-05`. Đây là response semantics, không phải JSON Schema assertion. |
| Success structure | Success trả JWT `token` và thông tin `user`. | SPECIFIED ở mức high-level; AMBIGUOUS ở mức formal object schema | S1, S2, S4 `LOG-BR-05`. Không có response example hoặc formal schema. |
| `token` | Giá trị là JWT token/string. | SPECIFIED ở mức high-level | S1 gọi là chuỗi JWT `token`; S2 gọi JWT token. Format compact JWT, signature, claims, expiry và nullable/required formal không nêu. |
| `user` | Có thông tin `user` khi success. | SPECIFIED ở mức high-level | S1, S4 `LOG-BR-05`; không định nghĩa object/scalar, fields, data types, requiredness, nullability hoặc nested objects. |
| Root type | JSON object/envelope chứa `token` và `user`. | AMBIGUOUS | Response diễn đạt bằng field names nhưng không có formal JSON Schema hoặc example response. Không ép `type: object` trong partial schema. |
| Error response | Failure/lockout message phải phù hợp và không lộ nguyên nhân chi tiết. | SPECIFIED message principle / UNSPECIFIED schema | S2; S4 `LOG-BR-04`. Không có status, body shape, field, type hay nullable rule. |
| Response headers / content type | Header `Content-Type`, charset hoặc caching/security header. | UNSPECIFIED | S1/S2 không nêu. |
| Required / optional / nullable | Requiredness/optionality/nullability của mọi success-response member. | UNSPECIFIED | Không có formal schema. Không suy diễn field xuất hiện trong diễn đạt thành JSON Schema `required`. |
| Nested objects | Cấu trúc, fields, data types trong `user`. | UNSPECIFIED | S1 chỉ nói user information. |
| Additional properties | Chấp nhận/cấm field ngoài `token`/`user`. | UNSPECIFIED | Không có policy; không đặt `additionalProperties: false`. |

## 3. Bước 2 — Partial Schema Definition

### 3.1 Schema constraints và traceability

| Schema Constraint ID | Partial constraint | Phân loại | Nguồn |
| --- | --- | --- | --- |
| SC-L-01 | Khi authentication success, response semantics là `200 OK` và có biểu diễn JWT `token` cùng thông tin `user`. | SPECIFIED high-level | S1; S2; S4 `LOG-BR-05`. |
| SC-L-02 | Nếu `token` được biểu diễn là JSON member theo S1, value phải là JSON string mang JWT token. | SPECIFIED high-level / AMBIGUOUS formal member schema | S1, S2. |
| SC-L-03 | Nếu `user` được biểu diễn là JSON member theo S1, success response có thông tin `user`; không assert type hoặc nested fields. | SPECIFIED high-level / AMBIGUOUS formal member schema | S1; S4 `LOG-BR-05`. |
| SC-L-04 | Error response không có JSON Schema assertion. | UNSPECIFIED | S1; S2; S4 `LOG-BR-04`. |
| SC-L-05 | Response content type/header không có assertion. | UNSPECIFIED | S1, S2. |
| SC-L-06 | Required/nullable/additional-properties/nested-object/JWT-claims không có assertion. | UNSPECIFIED | S1, S2, S4 `LOG-BR-05`. |

### 3.2 JSON Schema partial (non-authoritative)

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "POST /api/login successful response — partial assertions",
  "$comment": "This is not a complete contract. The specification documents a JWT token and user information but does not provide a formal response envelope, requiredness, user schema, nullable rules, response headers, JWT claims, or additional-properties policy.",
  "properties": {
    "token": {
      "type": "string",
      "$comment": "SC-L-02: high-level JWT token; compact-JWT syntax and claims are not asserted."
    },
    "user": {
      "$comment": "SC-L-03: user information exists at high level; no type, properties, requiredness, or nested schema is asserted."
    }
  }
}
```

Schema trên cố ý **không** đặt root `type`, `required`, `additionalProperties`, `nullable`, `format`, JWT claims/expiry, hay error schema. Vì vậy nó chỉ hỗ trợ assertions có căn cứ ở `SC-L-02`; `SC-L-01` và `SC-L-03` cần được kiểm tra ở mức response semantic/high-level record sau Human Audit.

## 4. Bước 3 — Schema Validation Coverage

| Coverage ID | Condition | Loại kiểm thử | Oracle basis | Quyết định |
| --- | --- | --- | --- | --- |
| L-COV-07 / SC-L-01 | Successful authentication: `200 OK`, JWT token và user information ở mức được mô tả. | Schema-adjacent response structure | SPECIFIED high-level | `L-SCH-01`. |
| L-COV-07 / SC-L-02 | `token` có JSON-string representation khi response dùng member `token`; không validate compact syntax/claims. | Partial schema validation | SPECIFIED / AMBIGUOUS | `L-SCH-02`. |
| L-COV-07 / SC-L-03 | Có user information ở success response; không validate type/nested fields. | Partial schema validation | SPECIFIED / AMBIGUOUS | `L-SCH-03`. |
| L-COV-08 / SC-L-04 | Error/lockout response schema. | Schema coverage gap | UNSPECIFIED | Không sinh case: không có assertion thực thi được. |
| SC-L-05 | Response `Content-Type`/headers. | Schema coverage gap | UNSPECIFIED | Không sinh case. |
| SC-L-06 | Requiredness, nullable, nested user, additional properties, JWT claims/expiry. | Schema coverage gap | UNSPECIFIED | Không sinh case. |

**Phân biệt phạm vi:** schema validation kiểm tra shape/type/presence có nguồn. Nó không kiểm tra việc credentials có hợp lệ, counter/lockout (EP/BVA/State Transition), SQL injection/JWT handling/sensitive exposure (Security Testing), hoặc ý nghĩa nghiệp vụ của user/token ngoài specification.

## 5. Bước 4 — AI-generated Schema Validation Test Cases

Chỉ sinh **3** case mới thay vì cố đủ 4: specification có ba assertion success-response có căn cứ. Các gap error/header/nested schema không bị biến thành test case không có oracle.

### L-SCH-01 — High-level successful response record

- **Coverage ID / Requirement ID / Schema Constraint ID:** `L-COV-07`; `LOG-BR-05`; `SC-L-01`.
- **Testing Technique / Priority:** Schema Validation (high-level response structure); HIGH.
- **Objective:** Xác nhận success response theo phần contract được đặc tả, không áp đặt formal envelope schema.
- **Preconditions:** Account test hợp lệ, available và không locked.
- **Request Headers:** `Content-Type: application/json` (test transport; request header không được specification mandate).
- **Request Body:** `{ "email": "{{valid_email}}", "password": "{{valid_password}}" }`.
- **Execution Steps:** 1. Gửi `POST /api/login`. 2. Chỉ khi response success, kiểm tra status `200 OK` cùng sự hiện diện ở mức mô tả của JWT token và user information. 3. Không validate unknown fields.
- **Expected Result:** Successful login trả `200 OK`, JWT `token` và thông tin `user` theo S1/S2.
- **Expected Schema Assertions:** Không assert root type, `required`, user schema, nullable, additional properties, headers hay claims; chỉ record SC-L-01 high-level.
- **Oracle Basis / Specification Reference:** SPECIFIED high-level; S1, S2, S4 `LOG-BR-05`, S5 `L-COV-07`.
- **Test Isolation Strategy:** Account riêng, không lưu JWT trong test artifact; discard/revoke session theo quy trình sinh viên xác nhận.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-SCH-02 — Partial assertion cho token JSON string

- **Coverage ID / Requirement ID / Schema Constraint ID:** `L-COV-07`; `LOG-BR-05/06`; `SC-L-02`.
- **Testing Technique / Priority:** Partial JSON Schema Validation; HIGH.
- **Objective:** Kiểm tra constraint hẹp duy nhất có thể machine-assert cho `token` mà không suy diễn JWT claims.
- **Preconditions:** Account test hợp lệ, available và không locked.
- **Request Headers:** `Content-Type: application/json` (test transport).
- **Request Body:** `{ "email": "{{valid_email}}", "password": "{{valid_password}}" }`.
- **Execution Steps:** 1. Gửi request. 2. Khi `200 OK`, áp dụng partial schema ở §3.2 lên representation response. 3. Nếu `token` member được nhận diện theo response representation, assert JSON type `string`; không parse/verify claims, expiry hoặc signature.
- **Expected Result:** Response success có JWT `token`; representation JSON member `token`, nếu có theo S1, có type string. Không gán expected content type/root schema.
- **Expected Schema Assertions:** `properties.token.type = string`; không có `required`, `pattern`, `format`, `contentEncoding`, JWT claim hoặc `additionalProperties` assertion.
- **Oracle Basis / Specification Reference:** SPECIFIED high-level / AMBIGUOUS formal schema; S1, S2, S4 `LOG-BR-05/06`.
- **Test Isolation Strategy:** Dedicated account; redact/discard token ngay khi kiểm tra cục bộ; không đưa token vào log/evidence.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-SCH-03 — High-level user information boundary

- **Coverage ID / Requirement ID / Schema Constraint ID:** `L-COV-07`; `LOG-BR-05`; `SC-L-03`.
- **Testing Technique / Priority:** Partial Schema Validation / response-structure boundary; MEDIUM.
- **Objective:** Xác nhận user information được trả ở success response mà không suy diễn user là object hay có field cụ thể.
- **Preconditions:** Account test hợp lệ, available và không locked.
- **Request Headers:** `Content-Type: application/json` (test transport).
- **Request Body:** `{ "email": "{{valid_email}}", "password": "{{valid_password}}" }`.
- **Execution Steps:** 1. Gửi request. 2. Khi `200 OK`, xác nhận response có user information theo representation documented. 3. Không assert `id`, `email`, `role`, nested object, nullability, hoặc field set.
- **Expected Result:** Successful response có thông tin `user` ở mức được S1 mô tả.
- **Expected Schema Assertions:** Presence/high-level representation của `user` only; không có `type`, `required`, `properties`, `items` hay `additionalProperties` assertion.
- **Oracle Basis / Specification Reference:** SPECIFIED high-level / AMBIGUOUS formal schema; S1, S4 `LOG-BR-05`, S5 `L-COV-07`.
- **Test Isolation Strategy:** Dedicated account; không ghi user data thật vào artifact; chỉ lưu assertion pass/fail sau khi Human Audit cho phép execution.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

## 6. Bước 5 — Duplicate Analysis

| Existing artifact | Mục tiêu cũ | Cross-mapping / quyết định G2.1.4 |
| --- | --- | --- |
| `L-EPBVA-01` | Authentication với credentials hợp lệ; `200 OK`, token/user ở mức high-level. | Cross-map `SC-L-01`; không tính lại. `L-SCH-01` giữ mục tiêu response-contract traceability, không tạo authentication partition mới. |
| `L-ST-01`…`L-ST-03` | Successful login từ các failed-counter states. | Không sinh lại state sequence. `L-SCH-02/03` không kiểm tra reset counter, lockout hoặc transition. |
| `L-SEC-07` | Sensitive data exposure trong success response/JWT. | Không sinh lại security test. `L-SCH-02/03` chỉ validate partial shape/presence; không inspect claims hoặc disclosure. |
| Các EP/BVA invalid input và State Transition lockout cases | Request/error behavior. | Không sinh error-schema case vì specification không có error schema. |

Ba `L-SCH-*` là case mới duy nhất; mỗi case được tính một lần dù `L-SCH-01` cross-map với test success đã có.

## 7. Bước 6 — Login Generation Summary

| Kỹ thuật / artifact | Test case IDs | Số case duy nhất |
| --- | --- | ---: |
| EP & BVA | `L-EPBVA-01`…`L-EPBVA-14` | 14 |
| State Transition | `L-ST-01`…`L-ST-09` | 9 |
| Security Testing | `L-SEC-01`…`L-SEC-08` | 8 |
| Schema Validation | `L-SCH-01`…`L-SCH-03` | 3 |
| **Tổng Login AI-generated** | Không double count cross-mapping | **34** |

| Coverage area | Tình trạng traceability |
| --- | --- |
| FR-02 / Login flow | Có EP/BVA, State Transition, Security và Schema mappings; authentication response success tại `LOG-BR-05` được cross-map. |
| Business rules | `LOG-BR-01`…`LOG-BR-08` đều được xem xét; `LOG-BR-07` vẫn không có definitive oracle. |
| Security requirements | SEC-01/05 applicable; SEC-02 ambiguous; SEC-03/06/07 not applicable; SEC-04 ambiguous. Không có API-only proof cho SEC-01. |
| Schema coverage | Chỉ `SC-L-01`…`SC-L-03` có căn cứ high-level; no formal schema contract. |
| Uncovered requirements / gaps | Error schema, response headers/content type, formal root type, required/optional/nullable, nested `user`, additional properties, JWT claims/expiry/signature/revocation. |

## 8. Oracle limitations cần Human Audit

1. Specification không có complete response example hoặc JSON Schema cho Login.
2. `token`/`user` được nêu high-level, nhưng requiredness và root/envelope representation chưa formalized.
3. `user` type, nested fields, nullability và additional-properties policy không được định nghĩa.
4. Error/lockout status code, body schema và response headers/content type không được định nghĩa.
5. JWT compact format, claims, expiry, signature, algorithm, revocation và validation details không có specification oracle.
6. Tổng Login là 34, không ép đủ 35 bằng một error/header/schema test không có căn cứ.

## 9. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I008`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART008`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW cho toàn bộ phân tích, partial schema và test cases.
