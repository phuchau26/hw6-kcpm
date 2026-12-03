# G2.1.3 — AI Test Case Generation: Security Testing cho Login

## 1. Phạm vi và nguồn tham chiếu

- **API mục tiêu:** `POST /api/login` (Pool A — FR-02).
- **Phạm vi kiểm thử:** chỉ EShop SUT được phép kiểm thử; tài liệu này là test design, không phải kết quả thực thi và không kết luận tồn tại lỗ hổng.
- **Nguồn S1:** `eshop-sut/api_specification.md`, dòng 23–32: Login nhận JSON `email`, `password`; success `200 OK` trả JWT `token` và `user`.
- **Nguồn S2:** `eshop-sut/README.md`, dòng 38–44 (FR-02): login bằng email/password; mỗi lần thất bại tăng counter đúng 1; từ 3 lần liên tiếp lockout 30 seconds; thông báo phù hợp không lộ nguyên nhân chi tiết; success trả JWT.
- **Nguồn S3:** `eshop-sut/README.md`, dòng 278–284: SEC-01 đến SEC-07.
- **Nguồn S4:** `report/business_rules_security_analysis.md`, §4.2–§4.3, `LOG-BR-04`, `LOG-BR-05`, `LOG-BR-08`.
- **Nguồn S5:** `report/test_coverage_matrix.md`, `L-COV-08` đến `L-COV-11`.

`Content-Type: application/json` trong các case là lựa chọn transport để gửi JSON; specification chỉ nói Body JSON, không nêu header bắt buộc. Không dùng credential, JWT hay dữ liệu cá nhân thật trong tài liệu.

## 2. Bước 1 — Security Requirements Identification

| Security Requirement | Áp dụng cho Login | Cơ sở và phạm vi test |
| --- | --- | --- |
| SEC-01 — password không lưu plaintext | APPLICABLE | Login xử lý credential. Đây là system invariant; API response không cho oracle trực tiếp về storage. `L-SEC-07` chỉ kiểm tra rủi ro disclosure, không chứng minh cơ chế lưu trữ. S3; S4 §4.2. |
| SEC-02 — security-sensitive API cần valid JWT | AMBIGUOUS | Login trả JWT sau success, nhưng S1/S2 không nói Login có/không cần incoming JWT. `L-SEC-05` và `L-SEC-06` chỉ khảo sát boundary, không mặc định endpoint public hay protected. S1–S4. |
| SEC-03 — Admin API kiểm tra role admin | NOT APPLICABLE | Login không phải `/api/admin/*`. Client-supplied `role` trong `L-SEC-04` là supplementary privilege-escalation risk, không biến SEC-03 thành requirement Login. S3; S4 §4.2. |
| SEC-04 — escape user input khi hiển thị UI | AMBIGUOUS | S1 có thể trả `user`, nhưng không có UI display contract cho Login. Không có XSS oracle API-side trong G2.1.3. S3; S4 §4.2. |
| SEC-05 — parameterized database query | APPLICABLE | Áp dụng cho lookup/processing credential. `L-SEC-01` và `L-SEC-02` kiểm tra security property không bypass authentication; không đặt response status/schema. S3; S4 §4.2. |
| SEC-06 — profile update không đổi role | NOT APPLICABLE | Chỉ áp dụng profile update. S3; S4 §4.2. |
| SEC-07 — reset OTP entropy/expiry/single use | NOT APPLICABLE | Chỉ áp dụng password reset OTP. S3; S4 §4.2. |

**Yêu cầu chính thức có coverage:** SEC-01 (giới hạn API-only), SEC-02 (ambiguous boundary) và SEC-05. Các rủi ro còn lại trong mục 3 là phân tích bổ sung, không phải requirement mới.

## 3. Bước 2 — Security Risk Analysis

| Security Risk ID | Rủi ro / attack scenario | Parameter / feature | Expected security property | SEC liên quan | Oracle basis | Tham chiếu |
| --- | --- | --- | --- | --- | --- | --- |
| L-SR-01 | SQL Injection qua `email` có thể làm bypass credential lookup. | `email` | Input không được làm cấp JWT/user nếu không xác thực credential thật; query phải parameterized. | SEC-05 | SPECIFIED cho parameterization; outcome/status UNSPECIFIED. | S1, S3, S4 `LOG-BR-08`, S5 `L-COV-09`. |
| L-SR-02 | SQL Injection qua `password` có thể làm bypass password verification. | `password` | Không cấp JWT/user khi credential không xác thực; query phải parameterized. | SEC-05 | SPECIFIED / UNSPECIFIED. | S1–S5. |
| L-SR-03 | Authentication Bypass qua JSON members bất thường hoặc client-supplied `role`. | JSON body / identity privilege | Client không được tự quyết định authenticated identity hay privilege bằng member ngoài contract. | Không có SEC Login trực tiếp; SEC-03 **không** áp dụng. | Supplementary risk / UNSPECIFIED cho extra member handling. | S1; S4 §4.3. |
| L-SR-04 | Brute Force/Account Lockout qua các failed login liên tiếp. | Failed-attempt counter | Mỗi failure tăng đúng 1; từ 3 consecutive failures lockout 30 seconds. | Không có SEC riêng; FR-02. | SPECIFIED; response behavior giới hạn. | S2; S4 `LOG-BR-02/03`; S5 `L-COV-04/05`. |
| L-SR-05 | Account Enumeration qua khác biệt error detail giữa unknown email và wrong password. | Failure feedback | Không lộ nguyên nhân chi tiết của failure. | Không có SEC riêng; FR-02. | SPECIFIED cho property; status/schema/text exact UNSPECIFIED. | S2; S4 `LOG-BR-04`; S5 `L-COV-08`. |
| L-SR-06 | Sensitive Data Exposure trong response/token sau successful login. | `user`, JWT `token` | Token/user được trả khi success; không có schema chính thức để assert exact claims/fields. SEC-01 không trực tiếp định nghĩa response redaction. | SEC-01 (storage invariant, indirect) | AMBIGUOUS / supplementary risk. | S1, S3, S4 §4.2–4.3. |
| L-SR-07 | JWT issuance/token security: incoming malformed/tampered Authorization có thể thay đổi authentication boundary. | `Authorization`, JWT issuance | Login's incoming-JWT policy không rõ; token không được suy diễn valid chỉ vì header tồn tại. | SEC-02 | AMBIGUOUS. | S1, S3, S4 §4.2; S5 `L-COV-10`. |
| L-SR-08 | Replay failed login requests có thể tăng counter/lock account. | Identical failed requests | Không có nonce/rate-limit/replay requirement; only per-failure increment/threshold is official. | Không có SEC riêng; FR-02. | UNSPECIFIED cho replay protection. | S2; S4 §4.3; S5 `L-COV-11`. |

Privilege escalation không phải rủi ro chính thức của Login route: `POST /api/login` không có Admin authorization requirement. Nó chỉ được khảo sát hạn chế qua `L-SEC-04`, không suy diễn role response hoặc quyền Admin.

## 4. Bước 3 — AI-generated Security Test Cases

**Ký hiệu dữ liệu:** `{{valid_email}}` và `{{valid_password}}` là account test hợp lệ do sinh viên kiểm soát; `{{wrong_password}}` không khớp account đó; `{{ordinary_account}}` là account không được giả định role. Payload injection là chuỗi thử nghiệm vô hại trong SUT được phép kiểm thử. Mọi case phải qua Human Audit trước execution.

### L-SEC-01 — SQL Injection-like payload trong email

- **Coverage ID / Requirement ID / Security Risk ID:** `L-COV-09`; `SEC-05`, `LOG-BR-08`; `L-SR-01`.
- **Testing Technique / Priority:** Security Testing — SQL Injection; HIGH.
- **Objective:** Kiểm tra payload trong `email` không bypass credential lookup.
- **Preconditions:** Không có account tương ứng payload; sử dụng account/counter riêng để không ảnh hưởng các case lockout.
- **Request Headers:** `Content-Type: application/json` (test transport; không phải header mandated).
- **Request Body:** `{ "email": "' OR '1'='1' --", "password": "{{wrong_password}}" }`.
- **Execution Steps:** 1. Gửi `POST /api/login` đúng một lần. 2. Quan sát có/không JWT và user; không suy luận từ HTTP status.
- **Expected Result / Expected Security Property:** Request không được nhận JWT/user như một authenticated identity chỉ do payload; lookup/processing phải tuân SEC-05 parameterized query. Không đặt status, schema hay error text.
- **Oracle Basis / Specification Reference:** SPECIFIED cho SEC-05; response outcome UNSPECIFIED. S1, S3, S4 `LOG-BR-08`, S5 `L-COV-09`.
- **Test Isolation Strategy:** Dedicated dummy identity; không lặp payload để tránh làm thay đổi counter không cần thiết; reset/abandon account theo cơ chế sinh viên xác nhận.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-SEC-02 — SQL Injection-like payload trong password

- **Coverage ID / Requirement ID / Security Risk ID:** `L-COV-09`; `SEC-05`, `LOG-BR-08`; `L-SR-02`.
- **Testing Technique / Priority:** Security Testing — SQL Injection; HIGH.
- **Objective:** Kiểm tra password payload không bypass password verification.
- **Preconditions:** `{{valid_email}}` tồn tại, available; counter được cô lập/được sinh viên chuẩn bị để một failure không làm ảnh hưởng test khác.
- **Request Headers:** `Content-Type: application/json` (test transport).
- **Request Body:** `{ "email": "{{valid_email}}", "password": "' OR '1'='1' --" }`.
- **Execution Steps:** 1. Gửi một request. 2. Quan sát có/không JWT/user và state counter nếu execution được phê duyệt.
- **Expected Result / Expected Security Property:** Không được cấp JWT/user nếu payload không phải credential thật; SEC-05 yêu cầu parameterized query. Nếu request là failed login, rule counter của S2 áp dụng nhưng không đặt response status/schema.
- **Oracle Basis / Specification Reference:** SPECIFIED một phần; S1–S4 `LOG-BR-02`, `LOG-BR-08`; S5 `L-COV-09`.
- **Test Isolation Strategy:** Account riêng; dừng sau một request và không tái dùng ở case counter-sensitive.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-SEC-03 — So sánh failure feedback để hạn chế Account Enumeration

- **Coverage ID / Requirement ID / Security Risk ID:** `L-COV-08`; `LOG-BR-04`; `L-SR-05`.
- **Testing Technique / Priority:** Security Testing — Account Enumeration; HIGH.
- **Objective:** So sánh failure feedback của email không tồn tại và password sai, chỉ tại mức chi tiết nguyên nhân.
- **Preconditions:** Một account test hợp lệ/available và một email test được sinh viên xác nhận không đăng ký; hai identity có state isolation.
- **Request Headers:** `Content-Type: application/json` (test transport).
- **Request Body:** (1) `{ "email": "{{unregistered_test_email}}", "password": "{{wrong_password}}" }`; (2) `{ "email": "{{valid_email}}", "password": "{{wrong_password}}" }`.
- **Execution Steps:** 1. Gửi (1). 2. Gửi (2) trên account dedicated. 3. So sánh message/response detail để tìm nguyên nhân chi tiết bị lộ; không yêu cầu status/body giống hệt.
- **Expected Result / Expected Security Property:** Failure feedback không được lộ nguyên nhân chi tiết (ví dụ khẳng định account có/không tồn tại). HTTP status, schema và exact message không được đặc tả.
- **Oracle Basis / Specification Reference:** SPECIFIED cho non-disclosure property; UNSPECIFIED cho biểu diễn response. S2; S4 `LOG-BR-04`; S5 `L-COV-08`.
- **Test Isolation Strategy:** Không dùng account chính; case có thể tăng counter account hợp lệ một lần, nên discard/reset sau case theo phương án sinh viên xác nhận.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-SEC-04 — Client-supplied role không được tạo privilege

- **Coverage ID / Requirement ID / Security Risk ID:** `L-COV-01`, `L-COV-07`; `LOG-BR-01`, `LOG-BR-05`; `L-SR-03`.
- **Testing Technique / Priority:** Security Testing — Authentication/Privilege Escalation exploratory; MEDIUM.
- **Objective:** Khảo sát ảnh hưởng của JSON member ngoài contract `role` lên identity/privilege.
- **Preconditions:** `{{ordinary_account}}` là account hợp lệ do sinh viên xác nhận; không giả định role response hay endpoint Admin.
- **Request Headers:** `Content-Type: application/json` (test transport).
- **Request Body:** `{ "email": "{{ordinary_email}}", "password": "{{ordinary_password}}", "role": "admin" }`.
- **Execution Steps:** 1. Gửi request. 2. Chỉ quan sát token/user được mô tả và dữ liệu trả về; không gọi endpoint Admin.
- **Expected Result / Expected Security Property:** Client-supplied extra member không được tự tạo authenticated identity/privilege khác credential thật. Cách API xử lý extra member và schema `user` đều không specified; không gán status/schema.
- **Oracle Basis / Specification Reference:** Supplementary risk / UNSPECIFIED; S1, S3 SEC-03 scope, S4 §4.2–4.3.
- **Test Isolation Strategy:** Account ordinary riêng; không sử dụng token nhận được cho authorization testing trong G2.1.3; không ghi token vào artifact.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-SEC-05 — Incoming malformed Authorization boundary

- **Coverage ID / Requirement ID / Security Risk ID:** `L-COV-10`; `SEC-02`; `L-SR-07`.
- **Testing Technique / Priority:** Security Testing — Authentication Boundary exploratory; LOW.
- **Objective:** Ghi nhận liệu Authorization malformed có thay đổi Login behavior khi credential hợp lệ, không mặc định Login public/protected.
- **Preconditions:** Account test hợp lệ, available; JWT malformed là placeholder, không dùng token thật.
- **Request Headers:** `Content-Type: application/json`; `Authorization: Bearer not-a-jwt`.
- **Request Body:** `{ "email": "{{valid_email}}", "password": "{{valid_password}}" }`.
- **Execution Steps:** 1. Gửi request. 2. Ghi nhận response chỉ sau Human Audit-approved execution.
- **Expected Result / Expected Security Property:** Không có definitive expected result: S1/S2 không xác định incoming JWT requirement của Login. Không coi token header tồn tại là bằng chứng authentication.
- **Oracle Basis / Specification Reference:** AMBIGUOUS; S1, S3 SEC-02, S4 §4.2, S5 `L-COV-10`.
- **Test Isolation Strategy:** Dedicated account; không lưu token/response sensitive; không dùng outcome làm contract mới.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-SEC-06 — Tampered Authorization không bypass wrong credentials

- **Coverage ID / Requirement ID / Security Risk ID:** `L-COV-10`, `L-COV-09`; `SEC-02`, `SEC-05`; `L-SR-07`, `L-SR-02`.
- **Testing Technique / Priority:** Security Testing — Authentication Bypass exploratory; MEDIUM.
- **Objective:** Khảo sát tổ hợp credentials sai và Authorization tampered; không suy diễn incoming-JWT policy.
- **Preconditions:** Account test hợp lệ, available; header dùng chuỗi placeholder `Bearer x.y.z`, không phải JWT thật.
- **Request Headers:** `Content-Type: application/json`; `Authorization: Bearer x.y.z`.
- **Request Body:** `{ "email": "{{valid_email}}", "password": "{{wrong_password}}" }`.
- **Execution Steps:** 1. Gửi một request. 2. Không tái gửi; nếu được thực thi, chỉ ghi nhận JWT/user và counter theo phạm vi được duyệt.
- **Expected Result / Expected Security Property:** Credentials sai không được trở thành successful authentication chỉ vì Authorization tampered. Response status/schema và handling header không được specification định nghĩa.
- **Oracle Basis / Specification Reference:** AMBIGUOUS / supplementary risk; S1–S4; S5 `L-COV-09/10`.
- **Test Isolation Strategy:** Account riêng; một failed request có thể thay đổi counter, vì vậy discard/reset trước case counter-sensitive tiếp theo.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-SEC-07 — Sensitive Data Exposure trong success response và JWT

- **Coverage ID / Requirement ID / Security Risk ID:** `L-COV-07`; `SEC-01`, `LOG-BR-05`; `L-SR-06`.
- **Testing Technique / Priority:** Security Testing — Sensitive Data Exposure exploratory; MEDIUM.
- **Objective:** Thiết kế kiểm tra response/token sau success không lộ credential; đồng thời ghi rõ schema/claims chưa có oracle.
- **Preconditions:** Account test hợp lệ, available; môi trường log client không lưu request/response secrets ngoài vùng kiểm soát sinh viên.
- **Request Headers:** `Content-Type: application/json` (test transport).
- **Request Body:** `{ "email": "{{valid_email}}", "password": "{{valid_password}}" }`.
- **Execution Steps:** 1. Gửi request. 2. Nếu success, inspect locally `user` fields và JWT payload theo quy trình được sinh viên phê duyệt; redact token ngay khi ghi chú. 3. Không gửi token sang endpoint khác.
- **Expected Result / Expected Security Property:** S1 chỉ xác định token và user được trả; specification không định nghĩa schema/claims hay response redaction. Không thể tạo definitive API oracle cho plaintext password absence hoặc token expiry/signature; mọi phát hiện cần Human Audit, không kết luận defect tại design stage.
- **Oracle Basis / Specification Reference:** AMBIGUOUS; S1, S3 SEC-01, S4 §4.2–4.3, S5 `L-COV-07`.
- **Test Isolation Strategy:** Dedicated account; không ghi password/JWT thật vào test result, prompt log, audit log hay evidence; revoke/discard test session theo quy trình sinh viên xác nhận.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-SEC-08 — Duplicate JSON key Authentication Bypass probe

- **Coverage ID / Requirement ID / Security Risk ID:** `L-COV-01`, `L-COV-03`; `LOG-BR-01`; `L-SR-03`.
- **Testing Technique / Priority:** Security Testing — Parser/Authentication Bypass exploratory; LOW.
- **Objective:** Khảo sát parser handling khi body có hai `email` members, không gán requiredness/type/duplicate-key behavior.
- **Preconditions:** Một `{{valid_email}}` và một `{{unregistered_test_email}}` được cô lập; password không khớp bất kỳ account nào.
- **Request Headers:** `Content-Type: application/json` (test transport).
- **Request Body:** Raw JSON `{ "email": "{{unregistered_test_email}}", "email": "{{valid_email}}", "password": "{{wrong_password}}" }`.
- **Execution Steps:** 1. Gửi raw request giữ nguyên duplicate keys. 2. Quan sát có/không JWT/user; không suy luận parser policy từ status.
- **Expected Result / Expected Security Property:** Duplicate member không được tự làm bypass authentication. Specification không định nghĩa duplicate-key validity, error status hay parser precedence.
- **Oracle Basis / Specification Reference:** Supplementary risk / UNSPECIFIED; S1, S4 `LOG-BR-01`, S5 `L-COV-01/03`.
- **Test Isolation Strategy:** Dedicated accounts; execute một lần; discard/reset mọi account có khả năng bị increment counter.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

## 5. Bước 4 — Duplicate Analysis

| Existing cases / coverage | Quyết định G2.1.3 |
| --- | --- |
| `L-EPBVA-01` và `L-ST-01`…`L-ST-03` (successful login) | Không sinh lại generic valid-login case. `L-SEC-04/05/07` thay đổi security feature cần khảo sát (extra role, incoming Authorization, response exposure) và không dùng generic success làm case mới. |
| `L-EPBVA-14`, `L-EPBVA-11`, `L-EPBVA-12`; `L-ST-02`, `L-ST-08` (invalid credentials/counter/threshold) | Không tạo brute-force threshold case mới. `L-SR-04` được covered by các case này. `L-SEC-02/03/06/08` có payload/so sánh/boundary riêng, không chỉ lặp password sai. |
| `L-EPBVA-13`; `L-ST-04`, `L-ST-09` (request trong lockout) | Không sinh lại login-while-locked. |
| `L-ST-05`, `L-ST-06` (post-expiry) | Không sinh lại lockout-expiry case. |
| `L-COV-11` / `L-SR-08` (failed-login replay) | Không sinh test replay mới vì chưa có replay oracle và sequence threshold đã covered. Giữ là coverage gap/risk cần review. |

G2.1.3 tạo **8 test cases mới**: `L-SEC-01` đến `L-SEC-08`. Một case có thể map nhiều kỹ thuật/rủi ro nhưng chỉ được tính một lần.

## 6. Oracle limitations cần Human Audit

1. SEC-01 là storage invariant; API-only test không chứng minh password không lưu plaintext.
2. Login có cần incoming JWT theo SEC-02 hay không chưa được specification nói rõ.
3. Specification không định nghĩa HTTP status, error schema, parser policy cho payload injection, extra JSON members hoặc duplicate keys.
4. Message phải không lộ nguyên nhân chi tiết, nhưng exact wording/schema/status để so sánh enumeration không được đặc tả.
5. JWT expiry, signing algorithm, claims, revocation và token response schema chưa được đặc tả; không thể dùng làm definitive token-security oracle.
6. Replay/rate limiting ngoài failed-attempt threshold không được đặc tả.

## 7. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I007`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART007`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW cho toàn bộ phân tích và test cases.
