# Nhật ký prompt AI — HW06

Mỗi interaction AI được phép đều được ghi theo thứ tự thời gian. Prompt không ảnh hưởng trực tiếp đến submission artifact chỉ được ghi tại đây; prompt tạo hoặc thay đổi artifact còn phải có hàng tương ứng trong `AI_Audit_Report.md` và AI-02 working form.

## HW06-I001 — G1.2 API Specification Analysis

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-26, Asia/Ho_Chi_Minh (thời điểm chi tiết không được lưu độc lập).
- **Prompt:** Phân tích specification cho Login, Checkout và Admin Update Order Status; trích dẫn nguồn; phân loại SPECIFIED/AMBIGUOUS/UNSPECIFIED; không dùng implementation, không tạo test case hoặc thực thi API.
- **Kết quả:** Tạo API Contract analysis cho ba endpoint, cập nhật main report; không sửa/chạy SUT.
- **Đường dẫn / review:** `report/api_specification_analysis.md`, `report/main_report.md`; PENDING HUMAN REVIEW.

## HW06-I002 — G1.3 Business Rules & Security Analysis

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-26, Asia/Ho_Chi_Minh (thời điểm chi tiết không được lưu độc lập).
- **Prompt:** Tạo Business Rules Matrix, State Transition Tables, mapping SEC-01 đến SEC-07, risk analysis, ambiguity register; không tạo test case, chạy API, sửa SUT hoặc tạo evidence.
- **Kết quả:** Tạo G1.3 với `LOG-BR-*`, `CHK-BR-*`, `ORD-BR-*`, cập nhật main report và commit/push `00ea44b`.
- **Đường dẫn / review:** `report/business_rules_security_analysis.md`, `report/main_report.md`; PENDING HUMAN REVIEW.

## HW06-I003 — Chuẩn hóa tiếng Việt và cơ chế ghi nhận AI

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-26, Asia/Ho_Chi_Minh.
- **Prompt:** Toàn bộ tài liệu dùng tiếng Việt (giữ thuật ngữ tiếng Anh); chép skill ghi log từ HW5; prompt ảnh hưởng artifact phải vào log và AI-02, prompt không ảnh hưởng artifact chỉ vào log; chú ý trường hợp sinh viên yêu cầu không chép.
- **Kết quả:** Chép skill ghi log thành HW06, tạo AI-02 form sạch/working copy, chuẩn hóa main report tiếng Việt và thay audit log cũ bằng prompt log/audit register. Báo cáo G1.2/G1.3 sẽ được dịch riêng để không trộn bản dịch với cơ chế audit.
- **Đường dẫn / review:** `skills/hw06-ai-session-log/`, `ai/`, `report/main_report.md`; PENDING HUMAN REVIEW.

## HW06-I004 — G1.4 Test Coverage Matrix

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-26, Asia/Ho_Chi_Minh.
- **Prompt:** Kế thừa G1.2/G1.3, xây Test Coverage Matrix cho ba API theo EP/Domain, BVA, State Transition, Security và Schema; allocation tối thiểu 35 test case AI-generated/API; cập nhật report và audit; không sinh test case chi tiết, chạy API, sửa SUT hay tạo evidence.
- **Kết quả:** Tạo Test Coverage Matrix bằng tiếng Việt, 35 test case dự kiến cho từng API (105 tổng), Requirement Coverage Summary, allocation, coverage gaps/oracle limitations và Quality Gate; không tạo test case chi tiết hoặc thực thi API.
- **Đường dẫn / review:** `report/test_coverage_matrix.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I005 — G2.1.1 Login EP & BVA

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-26, Asia/Ho_Chi_Minh.
- **Prompt:** Xác định input domains, equivalence partitions, BVA có căn cứ và sinh khoảng 14 AI-generated test cases chỉ cho `POST /api/login`; không áp password complexity Registration vào Login, không tự đặt response schema/status, không chạy API hoặc Human Audit.
- **Kết quả:** Tạo 9 partitions, BVA-L01 cho ngưỡng 3 failed attempts và 14 test cases `L-EPBVA-01`…`L-EPBVA-14`; mọi case là PENDING Human Audit, không có API execution.
- **Đường dẫn / review:** `test-cases/23120252_login_ep_bva_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I006 — G2.1.2 Login State Transition Testing

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-26, Asia/Ho_Chi_Minh.
- **Prompt:** Xác định Login/account lockout states, State Transition Table và coverage; sinh khoảng 9 AI-generated state-transition test cases cho `POST /api/login`; tránh duplicate G2.1.1; không tự suy diễn counter reset, lockout expiration hay HTTP status chưa đặc tả; không chạy API hoặc Human Audit.
- **Kết quả:** Tạo state model phân biệt trạng thái specification và model-only nodes, 7 transitions, 9 test cases `L-ST-01`…`L-ST-09`, duplicate analysis với 14 EP/BVA cases và oracle limitations. Không có API execution hay evidence.
- **Đường dẫn / review:** `test-cases/23120252_login_state_transition_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I007 — G2.1.3 Login Security Testing

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-27 07:35:37 Asia/Saigon (UTC+07:00).
- **Prompt (nguyên văn):**

> Thực hiện G2.1.3 – AI Test Case Generation: Security Testing.
>
> API mục tiêu: POST /api/login.
>
> Kế thừa toàn bộ kết quả G1 và G2 tại commit `99cf344`.
>
> ### Bước 1 – Security Requirements Identification
>
> - Đọc lại SEC-01 đến SEC-07 và Security Requirements Mapping từ G1.3.
> - Xác định các security requirements thực sự áp dụng cho Login.
> - Phân biệt security requirement chính thức với security risk bổ sung.
> - Ghi rõ nguồn tham chiếu.
>
> ### Bước 2 – Security Risk Analysis
>
> Phân tích các rủi ro liên quan đến:
>
> - SQL Injection.
> - Authentication Bypass.
> - Brute Force và Account Lockout.
> - Account Enumeration.
> - Sensitive Data Exposure.
> - Privilege Escalation.
> - JWT issuance và Token Security.
>
> Chỉ lựa chọn những rủi ro thực sự phù hợp với API Login.
>
> Với mỗi rủi ro, xác định:
>
> - Security Risk ID.
> - Attack scenario.
> - Affected parameter or feature.
> - Expected security property.
> - Related SEC requirement.
> - Oracle basis.
> - Specification reference.
>
> ### Bước 3 – Generate Security Test Cases
>
> Sinh khoảng 8 AI-generated test case mới, có ý nghĩa và không trùng lặp.
>
> Mỗi test case gồm:
>
> - Test Case ID.
> - Coverage ID.
> - Requirement ID.
> - Security Risk ID.
> - Testing Technique.
> - Priority.
> - Objective.
> - Preconditions.
> - Request Headers.
> - Request Body.
> - Execution Steps.
> - Expected Result.
> - Expected Security Property.
> - Oracle Basis.
> - Specification Reference.
> - Test Isolation Strategy.
> - Generated by: AI.
> - Human Audit Verdict: PENDING.
>
> Không mặc định mọi request độc hại đều phải trả về HTTP 400 hoặc 403 nếu specification không quy định.
>
> Đối với các security properties có căn cứ rõ ràng, ưu tiên kiểm tra tính bảo mật thực tế thay vì chỉ kiểm tra HTTP status code.
>
> ### Bước 4 – Duplicate Analysis
>
> Đối chiếu với:
>
> - 14 test case EP & BVA.
> - 9 test case State Transition.
>
> Đặc biệt tránh sinh lại các trường hợp invalid credentials và account lockout đã được bao phủ.
>
> Cho phép mapping một test case tới nhiều kỹ thuật nhưng chỉ tính một lần vào tổng số lượng.
>
> ### Bước 5 – Documentation
>
> - Lưu bảng Security Risk Analysis.
> - Lưu nguyên bản AI-generated security test cases.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Giữ nguyên các oracle limitations đã phát hiện.
>
> ### Ràng buộc
>
> - Chỉ thực hiện Security Testing cho Login.
> - Chỉ thiết kế kiểm thử trong phạm vi EShop SUT được phép kiểm thử.
> - Không chạy API.
> - Không sửa source code SUT.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không tạo evidence giả.
> - Không tạo test case trùng lặp chỉ để đạt số lượng.
> - Không kết luận tồn tại lỗ hổng khi chưa thực thi kiểm thử.
>
> Báo cáo STATUS, số lượng security risks, security requirements coverage, test case IDs, duplicate analysis, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.1.3 và push lên GitHub nếu validation thành công.
>
> Dừng tại G2.1.3.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.1.3 cho `POST /api/login` và đã commit/push checkpoint riêng.
>
> - Security Risk Analysis: 8 rủi ro phù hợp với Login (`L-SR-01`…`L-SR-08`).
> - Security requirements coverage: SEC-01 và SEC-05 applicable; SEC-02 ambiguous; SEC-03/06/07 không áp dụng trực tiếp; SEC-04 ambiguous.
> - 8 test case mới: `L-SEC-01`…`L-SEC-08`.
> - Brute-force/lockout và failed-login replay được trace tới test/coverage đã có, không tạo case trùng lặp.
> - Không chạy API, không sửa SUT và không kết luận có lỗ hổng.
>
> Oracle limitations còn giữ: SEC-01 không thể chứng minh bằng API-only test; incoming JWT policy của Login chưa rõ; response/error schema, parser policy, JWT claims/expiry và replay protection chưa được đặc tả.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_login_security_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.1.3 để sinh viên review.

- **Đường dẫn / review:** `test-cases/23120252_login_security_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I008 — G2.1.4 Login Schema Validation

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-27 12:33:05 Asia/Saigon (UTC+07:00).
- **Prompt (nguyên văn):**

> Thực hiện G2.1.4 – AI Test Case Generation: Schema Validation.
>
> API mục tiêu: POST /api/login.
>
> Kế thừa toàn bộ kết quả G1 và G2.1.1–G2.1.3 trên branch master hiện tại.
>
> ### Bước 1 – Response Contract Analysis
>
> Đọc lại API specification và các tài liệu liên quan đến Login.
>
> Xác định:
>
> - Successful response structure.
> - Error response structure.
> - Response headers và content type.
> - Response fields.
> - Data types.
> - Required và optional fields.
> - Nullable fields.
> - Nested objects.
> - Token-related fields.
> - Additional properties policy.
>
> Phân loại từng ràng buộc thành SPECIFIED, AMBIGUOUS hoặc UNSPECIFIED.
>
> Không mặc định mọi field xuất hiện trong example response đều bắt buộc nếu specification không đủ căn cứ.
>
> ### Bước 2 – Schema Definition
>
> Xây dựng JSON Schema hoặc partial schema cho những phần response có đủ căn cứ từ specification.
>
> Với mỗi schema constraint, ghi rõ nguồn tham chiếu.
>
> Không tự đặt:
>
> - Required fields.
> - Data types chưa có căn cứ.
> - additionalProperties: false.
> - JWT claims hoặc expiration.
> - Error response structure chưa được đặc tả.
>
> Nếu chỉ có thể xây dựng partial schema, ghi rõ phạm vi và giới hạn kiểm chứng.
>
> ### Bước 3 – Schema Validation Coverage
>
> Xác định các test conditions liên quan đến:
>
> - Successful response structure.
> - Presence of specified fields.
> - Data type validation.
> - Nested object validation.
> - Error response structure, nếu được đặc tả.
> - Response content type, nếu được đặc tả.
>
> Phân biệt schema validation với semantic validation và security validation.
>
> ### Bước 4 – Generate Test Cases
>
> Sinh khoảng 4 AI-generated test case mới có ý nghĩa, sử dụng ID L-SCH-01 trở đi.
>
> Mỗi test case gồm:
>
> - Test Case ID.
> - Coverage ID.
> - Requirement ID.
> - Schema Constraint ID.
> - Testing Technique.
> - Priority.
> - Objective.
> - Preconditions.
> - Request Headers.
> - Request Body.
> - Execution Steps.
> - Expected Result.
> - Expected Schema Assertions.
> - Oracle Basis.
> - Specification Reference.
> - Test Isolation Strategy.
> - Generated by: AI.
> - Human Audit Verdict: PENDING.
>
> Không tạo test case không có căn cứ hoặc không thể thực thi chỉ để đạt số lượng.
>
> ### Bước 5 – Duplicate Analysis
>
> Đối chiếu với 31 test case Login hiện có:
>
> - 14 EP & BVA.
> - 9 State Transition.
> - 8 Security Testing.
>
> Phân biệt mục tiêu kiểm thử schema với mục tiêu kiểm thử authentication, token security và sensitive data exposure.
>
> Không tính trùng test case. Nếu một test case hiện có có thể bao phủ thêm schema constraint, ghi nhận cross-mapping.
>
> ### Bước 6 – Login Generation Summary
>
> Tổng hợp kết quả AI Test Case Generation cho Login:
>
> - Số lượng test case theo từng kỹ thuật.
> - Tổng số test case duy nhất.
> - Requirement coverage.
> - Business rule coverage.
> - Security requirements coverage.
> - Schema coverage.
> - Uncovered requirements.
> - Oracle limitations.
>
> Chỉ kiểm tra tính đầy đủ về mặt cấu trúc và traceability; chưa thực hiện Human Audit.
>
> ### Bước 7 – Documentation
>
> - Lưu nguyên bản AI-generated schema validation test cases.
> - Lưu schema artifacts nếu phù hợp.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Giữ nguyên các artifacts của những bước trước.
>
> ### Ràng buộc
>
> - Chỉ thực hiện Schema Validation cho Login.
> - Không sinh test case cho Checkout hoặc Admin Order Status.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không chạy API.
> - Không sửa source code SUT.
> - Không tạo evidence giả.
> - Không tự suy diễn specification.
> - Không tạo test case trùng lặp để đạt số lượng.
>
> Báo cáo STATUS, schema constraints, số lượng test case mới, tổng số Login test cases, coverage gaps, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.1.4 và push lên GitHub nếu validation thành công.
>
> Dừng tại G2.1.4 để sinh viên review.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.1.4 cho `POST /api/login` và đã commit/push checkpoint riêng.
>
> - Schema constraints: `SC-L-01` đến `SC-L-03` có căn cứ high-level; `SC-L-04` đến `SC-L-06` là các phạm vi không có assertion.
> - Test case mới: 3 (`L-SCH-01`…`L-SCH-03`), không ép đủ 4 khi error/header/nested schema không có oracle.
> - Tổng Login AI-generated: 34 case duy nhất (14 EP/BVA, 9 State Transition, 8 Security, 3 Schema).
> - Cross-mapping với `L-EPBVA-01`, `L-ST-01`…`L-ST-03` và `L-SEC-07` được ghi nhận, không double count.
> - Không chạy API, không sửa SUT, không tạo evidence và chưa Human Audit.
>
> Coverage gaps / oracle limitations: response root type, required/optional/nullable fields, nested `user`, error schema, response headers/content type, additional-properties policy, JWT claims/expiry/signature/revocation đều chưa được specification định nghĩa.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_login_schema_validation_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.1.4 để sinh viên review.

- **Đường dẫn / review:** `test-cases/23120252_login_schema_validation_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I009 — G2.2.1 Checkout EP & BVA

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-27 12:41:28 Asia/Saigon (UTC+07:00).
- **Prompt (nguyên văn):**

> Thực hiện G2.2.1 – AI Test Case Generation: Equivalence Partitioning & Boundary Value Analysis.
>
> API mục tiêu: POST /api/checkout (Pool B – FR-08).
>
> Kế thừa toàn bộ kết quả G1 và các quy trình đã thiết lập trong G2.1.
>
> ### Bước 1 – Identify Input Domains
>
> Đọc lại API Specification, Business Rules Matrix và Test Coverage Matrix của Checkout.
>
> Xác định:
>
> - Request body parameters.
> - Request headers.
> - Data type và requiredness.
> - Validation constraints.
> - Các dữ liệu nghiệp vụ phụ thuộc từ cart, product và user nếu có liên quan.
> - Specification references.
> - Những constraints chưa được đặc tả.
>
> Phân biệt direct input với contextual input và preconditions.
>
> ### Bước 2 – Equivalence Partitioning
>
> Phân chia miền dữ liệu của từng tham số và các điều kiện dữ liệu nghiệp vụ phù hợp.
>
> Với mỗi partition, cung cấp:
>
> - Partition ID.
> - Parameter / Data Domain.
> - Partition Description.
> - Valid / Invalid / Undetermined.
> - Representative Value.
> - Oracle Basis.
> - Specification Reference.
>
> Giải thích cơ sở của từng partition.
>
> Ưu tiên cô lập từng biến đầu vào khi thiết kế invalid partition.
>
> ### Bước 3 – Boundary Value Analysis
>
> Xác định những ranh giới thực sự tồn tại trong specification.
>
> Với mỗi boundary, cung cấp:
>
> - Boundary ID.
> - Related Parameter / Business Rule.
> - Constraint.
> - Boundary Values.
> - Expected Behavior.
> - Specification Reference.
>
> Chỉ sử dụng BVA khi có constraint định lượng hoặc ranh giới có căn cứ.
>
> Không tự đặt giới hạn độ dài, số tiền, số lượng sản phẩm hoặc các constraint khác nếu specification không quy định.
>
> ### Bước 4 – Handle Specification Ambiguities
>
> Đặc biệt chú ý mâu thuẫn liên quan đến total_amount giữa API specification và FR-08.
>
> - Phân biệt reject request với ignore/recalculate.
> - Không mặc định một trong hai hành vi là bắt buộc khi specification chưa đủ rõ.
> - Không tự đặt HTTP status code hoặc response schema.
> - Không kết luận lỗi nghiệp vụ nếu chưa có test oracle phù hợp.
>
> Giữ nguyên Ambiguity Register từ G1.
>
> ### Bước 5 – Generate Test Cases
>
> Sinh khoảng 14 AI-generated test cases có ý nghĩa, sử dụng ID C-EPBVA-01 trở đi.
>
> Mỗi test case gồm:
>
> - Test Case ID.
> - Coverage ID.
> - Requirement ID.
> - Business Rule ID.
> - Testing Technique.
> - Partition ID / Boundary ID.
> - Priority.
> - Objective.
> - Preconditions.
> - Test Data.
> - Request Headers.
> - Request Body.
> - Execution Steps.
> - Expected Result.
> - Expected Side Effects, nếu có căn cứ.
> - Oracle Basis.
> - Specification Reference.
> - Test Data Reset / Isolation Strategy.
> - Generated by: AI.
> - Human Audit Verdict: PENDING.
>
> Đặc biệt chú ý Checkout có thể làm thay đổi dữ liệu hệ thống. Cần thiết kế preconditions và test isolation để các test case không ảnh hưởng lẫn nhau.
>
> ### Bước 6 – Coverage & Duplicate Analysis
>
> - Mapping test cases với Coverage Matrix.
> - Kiểm tra coverage của từng input domain.
> - Không sinh test case trùng lặp để đạt số lượng.
> - Ghi nhận những trường hợp giao thoa với State Transition và Security để tránh double count ở các bước sau.
> - Ghi rõ coverage gaps và oracle limitations.
>
> ### Bước 7 – Documentation
>
> - Lưu bảng Equivalence Partitioning và Boundary Value Analysis.
> - Lưu nguyên bản AI-generated test cases.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Tuân thủ cấu trúc tài liệu và ID conventions hiện tại.
>
> ### Ràng buộc
>
> - Chỉ thực hiện EP & BVA cho Checkout.
> - Không sửa các test case Login đã sinh.
> - Không thực hiện State Transition, Security hoặc Schema Validation riêng ở bước này.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không chạy API.
> - Không sửa SUT.
> - Không tạo evidence giả.
> - Không biến assumption thành specification requirement.
>
> Báo cáo STATUS, số lượng partitions, boundaries, test case IDs, coverage gaps, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.2.1 và push lên GitHub nếu validation thành công.
>
> Dừng tại G2.2.1 để sinh viên review.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.2.1 cho `POST /api/checkout` và đã commit/push checkpoint riêng.
>
> - Partitions: 14 (`C-EP-H01`…`C-EP-C02`).
> - BVA boundaries: 0; specification không có ràng buộc định lượng/biên đủ căn cứ.
> - Test cases mới: 14 (`C-EPBVA-01`…`C-EPBVA-14`).
> - `total_amount` luôn giữ `AMBIGUOUS`: expected oracle chỉ là accepted total phải server-derived khi success; reject và ignore/recalculate không bị suy diễn.
> - Case có khả năng thành công dùng fresh user/cart fixture; cart clear chỉ được assert nếu checkout success.
> - Không chạy API, không sửa SUT, không tạo evidence và chưa Human Audit.
>
> Coverage gaps / oracle limitations: formal body schema, address validation, total type/range/requiredness, token/error response contract, non-empty-cart rule, order/inventory/coupon/failure effects, response schema/header, ownership và replay/idempotency.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_checkout_ep_bva_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.2.1 để sinh viên review.

- **Đường dẫn / review:** `test-cases/23120252_checkout_ep_bva_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I010 — G2.2.2 Checkout State Transition Testing

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-27 12:51:24 Asia/Saigon (UTC+07:00).
- **Prompt (nguyên văn):**

> Thực hiện G2.2.2 – AI Test Case Generation: State Transition Testing.
>
> API mục tiêu: POST /api/checkout (Pool B – FR-08).
>
> Kế thừa toàn bộ kết quả G1 và G2.2.1 trên branch master hiện tại.
>
> ### Bước 1 – Identify States
>
> Đọc lại API Specification, FR-07, FR-08, FR-10, Business Rules Matrix và Test Coverage Matrix.
>
> Xác định các trạng thái liên quan đến:
>
> - Shopping cart trước Checkout.
> - Checkout thành công.
> - Checkout thất bại.
> - Order creation.
> - Shopping cart sau Checkout.
> - Checkout request được gửi lại.
> - Các trạng thái nghiệp vụ phụ thuộc khác nếu có căn cứ.
>
> Phân biệt trạng thái được specification định nghĩa với trạng thái trừu tượng phục vụ mô hình kiểm thử.
>
> ### Bước 2 – State Transition Table
>
> Xây dựng bảng chuyển trạng thái gồm:
>
> - Transition ID.
> - Current State.
> - Event / Action.
> - Guard Condition.
> - Next State.
> - Expected Side Effects.
> - Observable Result.
> - Valid / Invalid / Undetermined.
> - Oracle Basis.
> - Specification Reference.
>
> Không tự quyết định order initial status, empty-cart behavior, failure side effects hoặc replay behavior khi specification chưa đủ rõ.
>
> ### Bước 3 – State Transition Coverage
>
> Phân tích các test sequences liên quan đến:
>
> - Checkout từ cart có dữ liệu hợp lệ.
> - Cart state sau successful checkout.
> - Order state sau successful checkout.
> - Checkout từ cart rỗng.
> - Checkout lần thứ hai sau successful checkout.
> - Retry sau failed checkout.
> - Data integrity và partial side effects khi Checkout thất bại.
>
> Phân biệt requirement-based testing với risk-based và exploratory testing.
>
> Chỉ xác định definitive expected result khi có đủ test oracle.
>
> ### Bước 4 – Generate Test Cases
>
> Sinh khoảng 7 AI-generated test case mới có ý nghĩa, sử dụng ID C-ST-01 trở đi.
>
> Mỗi test case gồm:
>
> - Test Case ID.
> - Coverage ID.
> - Requirement ID.
> - Business Rule ID.
> - Transition ID.
> - Testing Technique.
> - Priority.
> - Objective.
> - Preconditions.
> - Initial State.
> - Test Data.
> - Request Sequence.
> - Expected Result after each request.
> - Expected Final State.
> - Expected Side Effects.
> - Observable Verification Method.
> - Oracle Basis.
> - Specification Reference.
> - Test Data Reset / Isolation Strategy.
> - Generated by: AI.
> - Human Audit Verdict: PENDING.
>
> Ưu tiên kiểm chứng trạng thái thông qua các API quan sát được đặc tả. Nếu không thể xác minh bằng API-only testing, ghi rõ limitation và phương pháp xác minh cần thiết.
>
> Không sử dụng database hoặc implementation hiện tại để tự đặt expected behavior.
>
> ### Bước 5 – Test Isolation
>
> Thiết kế chiến lược cô lập test data:
>
> - Fresh user/cart fixtures khi phù hợp.
> - Không phụ thuộc vào thứ tự thực thi giữa các test case độc lập.
> - Không tái sử dụng cart đã bị làm rỗng ngoài các test sequence có chủ đích.
> - Phân biệt setup requests, target requests và verification requests.
> - Không giả định các API setup hoặc cleanup chưa được đặc tả.
>
> ### Bước 6 – Duplicate Analysis
>
> Đối chiếu với 14 test case Checkout từ G2.2.1.
>
> - Không sinh lại các test case có cùng preconditions, actions và expected results.
> - Cross-map các test case hiện có nếu chúng đã bao phủ transition tương ứng.
> - Ghi nhận các trường hợp giao thoa với Security Testing và Schema Validation.
> - Chỉ tính mỗi test case một lần.
>
> ### Bước 7 – Documentation
>
> - Lưu State Transition Table.
> - Lưu nguyên bản AI-generated test cases.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Giữ nguyên toàn bộ oracle limitations từ các bước trước.
>
> ### Ràng buộc
>
> - Chỉ thực hiện State Transition Testing cho Checkout.
> - Không sửa test case đã sinh ở các giai đoạn trước.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không chạy API.
> - Không sửa SUT.
> - Không tạo evidence giả.
> - Không tự giả định Checkout có idempotency hoặc atomicity guarantee khi chưa được đặc tả.
> - Không tạo test case trùng lặp chỉ để đạt số lượng.
>
> Báo cáo STATUS, số lượng states, transitions, test case mới, cross-mapping, duplicate analysis, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.2.2 và push GitHub nếu validation thành công.
>
> Dừng tại G2.2.2 để sinh viên review.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.2.2 cho `POST /api/checkout` và đã commit/push checkpoint riêng.
>
> - States: 9 state rows, gồm 3 nhóm có căn cứ specification và 6 model nodes trừu tượng.
> - Transitions: 7 (`C-ST-T01`…`C-ST-T07`).
> - Test cases mới: 7 (`C-ST-01`…`C-ST-07`).
> - Cross-mapping với 14 EP/BVA cases được ghi nhận; không double count hay tạo lại partition test.
> - Postcondition definitive duy nhất: cart clear sau observed successful checkout. Order creation/initial status, failure effects, empty-cart behavior và replay vẫn không có oracle.
> - Không chạy API, không sửa SUT, không tạo evidence và chưa Human Audit.
>
> Oracle limitations: Checkout không có success/error response contract; `GET /api/cart` và `GET /api/orders/my-orders` chưa có response schema; atomicity, rollback, idempotency, order creation/initial state, ownership và accepted-total observability chưa được đặc tả.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_checkout_state_transition_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.2.2 để sinh viên review.

- **Đường dẫn / review:** `test-cases/23120252_checkout_state_transition_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I011 — G2.2.3 Checkout Security Testing

- **Công cụ / thời gian:** OpenAI Codex; 2026-11-27 13:04:01 Asia/Saigon (UTC+07:00).
- **Prompt (nguyên văn):**

> Thực hiện G2.2.3 – AI Test Case Generation: Security Testing.
>
> API mục tiêu: POST /api/checkout (Pool B – FR-08).
>
> Kế thừa toàn bộ kết quả G1, G2.2.1 và G2.2.2 trên branch master hiện tại.
>
> ### Bước 1 – Security Requirements Identification
>
> - Đọc lại SEC-01 đến SEC-07.
> - Đối chiếu Security Requirements Mapping từ G1.3.
> - Xác định security requirements áp dụng trực tiếp, không áp dụng hoặc còn ambiguous đối với Checkout.
> - Phân biệt requirement-based security testing với risk-based security testing.
> - Ghi rõ specification references.
>
> ### Bước 2 – Security Risk Analysis
>
> Phân tích mức độ phù hợp của các rủi ro:
>
> - Authentication bypass.
> - Missing, malformed, invalid hoặc tampered JWT.
> - Authorization bypass và IDOR.
> - Price tampering thông qua total_amount.
> - Mass assignment và unexpected request properties.
> - SQL injection và các input injection phù hợp.
> - Replay request.
> - Duplicate order creation.
> - Business logic bypass.
> - Sensitive data exposure.
> - Cross-account data isolation.
>
> Không giả định API có user_id, cart_id hoặc các tham số khác nếu contract không định nghĩa. Nếu khảo sát field ngoài contract, phân loại rõ là risk-based testing.
>
> Với mỗi rủi ro, cung cấp:
>
> - Security Risk ID.
> - Risk description.
> - Affected parameter or feature.
> - Attack scenario.
> - Expected security property.
> - Related SEC requirement.
> - Oracle basis.
> - Specification reference.
> - Priority.
> - Observability limitation.
>
> ### Bước 3 – Price Tampering Analysis
>
> Phân tích riêng mâu thuẫn total_amount giữa API specification và FR-08.
>
> Thiết kế oracle dựa trên security invariant: giá trị đơn hàng được chấp nhận phải có nguồn gốc từ tính toán phía server, nếu checkout thành công.
>
> Không mặc định server phải reject hoặc ignore/recalculate khi specification chưa đủ rõ.
>
> Phân biệt:
>
> - Giá trị client gửi.
> - Giá trị server-derived.
> - Giá trị đơn hàng thực tế.
> - Phương pháp quan sát và xác minh các giá trị.
>
> Nếu không thể quan sát accepted total qua API contract hiện tại, ghi rõ oracle limitation và phương pháp xác minh bổ sung cần thiết.
>
> ### Bước 4 – Generate Test Cases
>
> Sinh khoảng 10 AI-generated security test cases mới có ý nghĩa, sử dụng ID C-SEC-01 trở đi.
>
> Mỗi test case gồm:
>
> - Test Case ID.
> - Coverage ID.
> - Requirement ID.
> - Business Rule ID.
> - Security Risk ID.
> - Testing Technique.
> - Priority.
> - Objective.
> - Preconditions.
> - Test Data.
> - Request Headers.
> - Request Body.
> - Execution Steps.
> - Expected Result.
> - Expected Security Property.
> - Expected Side Effects, nếu có căn cứ.
> - Observable Verification Method.
> - Oracle Basis.
> - Specification Reference.
> - Test Data Reset / Isolation Strategy.
> - Generated by: AI.
> - Human Audit Verdict: PENDING.
>
> Đối với kiểm thử cross-account, thiết kế fixture người dùng độc lập và chỉ sử dụng tài khoản kiểm thử trong EShop SUT.
>
> Không mặc định mọi request không hợp lệ phải trả về HTTP 400, 401 hoặc 403 nếu specification không đủ căn cứ.
>
> ### Bước 5 – Duplicate Analysis
>
> Đối chiếu với 21 Checkout test cases hiện có:
>
> - 14 EP & BVA.
> - 7 State Transition.
>
> Đặc biệt kiểm tra các trường hợp giao thoa:
>
> - Missing hoặc invalid authentication.
> - total_amount manipulation.
> - Empty cart.
> - Replay sau successful checkout.
> - Failed checkout và retry.
>
> Nếu test case hiện có đã bao phủ cùng mục tiêu kiểm thử, thực hiện cross-mapping thay vì tạo case mới.
>
> Không double count test case.
>
> ### Bước 6 – Oracle Limitations
>
> Giữ nguyên các ambiguity đã phát hiện.
>
> Không giả định:
>
> - Idempotency guarantee.
> - Atomicity hoặc rollback guarantee.
> - JWT claims, expiry hoặc revocation policy.
> - Formal error response schema.
> - Order ownership semantics chưa được đặc tả.
> - Unexpected-property rejection policy.
> - Response status code chưa có căn cứ.
>
> Phân biệt exploratory observations với executable assertions có definitive test oracle.
>
> ### Bước 7 – Documentation
>
> - Lưu Security Risk Analysis.
> - Lưu nguyên bản AI-generated security test cases.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Tuân thủ ID conventions và cấu trúc workspace hiện tại.
>
> ### Ràng buộc
>
> - Chỉ thực hiện Security Testing cho Checkout.
> - Không sửa test case đã sinh trước đó.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không chạy API.
> - Không sửa SUT.
> - Không tạo evidence giả.
> - Không kết luận có lỗ hổng khi chưa thực thi kiểm thử.
> - Không tạo test case trùng lặp chỉ để đạt số lượng.
> - Chỉ thiết kế kiểm thử trong phạm vi EShop SUT được phép kiểm thử.
>
> Báo cáo STATUS, security requirements mapping, security risks, test case IDs, số lượng test case mới, duplicate analysis, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.2.3 và push GitHub nếu validation thành công.
>
> Dừng tại G2.2.3 để sinh viên review.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.2.3 cho `POST /api/checkout` và đã commit/push checkpoint riêng.
>
> - Security requirements: SEC-02 và SEC-05 applicable; SEC-04 ambiguous; SEC-01/03/06/07 not applicable.
> - Security risks: 10 (`C-SR-01`…`C-SR-10`).
> - Test case mới: 9 (`C-SEC-01`…`C-SEC-09`); không ép đủ 10 vì price-tampering và replay đã có cùng target sequence tại G2.2.1/G2.2.2.
> - Cross-mapping ghi rõ missing/malformed authentication, total manipulation, empty cart, failed retry và replay; không double count.
> - Price oracle giữ invariant server-derived total nếu success; reject vs ignore/recalculate và accepted-total observability vẫn `AMBIGUOUS`.
> - Không chạy API, không sửa SUT, không tạo evidence và chưa Human Audit.
>
> Oracle limitations: JWT policy/error contract, ownership/IDOR, extra-property/duplicate-key handling, response schema/status, idempotency/atomicity/rollback, order creation/state, sensitive-data policy và accepted-total observation chưa được specification định nghĩa đầy đủ.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_checkout_security_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.2.3 để sinh viên review.

- **Đường dẫn / review:** `test-cases/23120252_checkout_security_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I012

- **Thời điểm:** 2026-11-27 13:13:01 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G2.2.4 — AI Test Case Generation: Schema Validation cho `POST /api/checkout`.
- **Prompt người dùng (nguyên văn):**

> Thực hiện G2.2.4 – AI Test Case Generation: Schema Validation.
>
> API mục tiêu: POST /api/checkout (Pool B – FR-08).
>
> Kế thừa toàn bộ kết quả G1 và G2.2.1–G2.2.3 trên branch master hiện tại.
>
> ### Bước 1 – Response Contract Analysis
>
> Đọc lại API specification, SRS, FR-08 và các tài liệu liên quan.
>
> Xác định các ràng buộc về:
>
> - Successful response structure.
> - Error response structure.
> - Response status codes.
> - Response headers và content type.
> - Response fields.
> - Data types.
> - Required, optional và nullable fields.
> - Nested objects.
> - Additional properties policy.
>
> Phân loại từng constraint thành SPECIFIED, AMBIGUOUS hoặc UNSPECIFIED.
>
> Phân biệt example response với formal schema constraints.
>
> ### Bước 2 – Schema Constraint Matrix
>
> Với mỗi constraint, cung cấp:
>
> - Schema Constraint ID.
> - Response category.
> - Field / Structure.
> - Expected constraint.
> - Oracle Basis.
> - Specification Reference.
> - Assertion feasibility.
>
> Phân biệt:
>
> - Constraints có thể kiểm chứng trực tiếp.
> - Constraints chỉ có căn cứ high-level.
> - Constraints không đủ căn cứ để assertion.
>
> ### Bước 3 – Schema Definition
>
> Xây dựng JSON Schema hoặc partial schema nếu specification cung cấp đủ thông tin.
>
> Không tự giả định:
>
> - Response root type.
> - Required fields.
> - Order ID hoặc total amount fields.
> - Data types.
> - Nested order objects.
> - Error response schema.
> - additionalProperties policy.
> - Content-Type.
> - Exact HTTP status codes.
>
> Nếu không đủ căn cứ để xây dựng JSON Schema có ý nghĩa, ghi nhận limitation thay vì tạo schema hình thức.
>
> ### Bước 4 – Generate Test Cases
>
> Sinh khoảng 4 AI-generated schema validation test cases nếu có đủ căn cứ, sử dụng ID C-SCH-01 trở đi.
>
> Mỗi test case gồm:
>
> - Test Case ID.
> - Coverage ID.
> - Requirement ID.
> - Schema Constraint ID.
> - Testing Technique.
> - Priority.
> - Objective.
> - Preconditions.
> - Test Data.
> - Request Headers.
> - Request Body.
> - Execution Steps.
> - Expected Result.
> - Expected Schema Assertions.
> - Oracle Basis.
> - Specification Reference.
> - Test Data Reset / Isolation Strategy.
> - Generated by: AI.
> - Human Audit Verdict: PENDING.
>
> Không tạo test case thiếu oracle chỉ để đạt số lượng.
>
> Nếu không thể tạo test case mới có ý nghĩa, báo cáo số lượng thực tế và giải thích lý do.
>
> ### Bước 5 – Duplicate Analysis
>
> Đối chiếu với 30 Checkout test cases hiện có:
>
> - 14 EP & BVA.
> - 7 State Transition.
> - 9 Security Testing.
>
> Phân biệt schema validation với:
>
> - Semantic validation.
> - Authentication và authorization.
> - Price integrity.
> - Business rule validation.
> - State transition assertions.
>
> Nếu test case hiện có đã bao phủ schema constraint tương ứng, thực hiện cross-mapping thay vì double count.
>
> ### Bước 6 – Checkout Generation Summary
>
> Tổng hợp toàn bộ AI-generated test cases của Checkout:
>
> - Số lượng test case theo từng kỹ thuật.
> - Tổng số test case duy nhất.
> - Requirement coverage.
> - Business rule coverage.
> - Security requirements coverage.
> - State transition coverage.
> - Schema coverage.
> - Uncovered requirements.
> - Oracle limitations.
> - Test case count gap so với mục tiêu 35.
>
> Chưa thực hiện Human Audit.
>
> ### Bước 7 – Documentation
>
> - Lưu Schema Constraint Matrix.
> - Lưu nguyên bản AI-generated schema validation test cases.
> - Lưu schema artifacts nếu có đủ căn cứ.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Giữ nguyên artifacts của các bước trước.
>
> ### Ràng buộc
>
> - Chỉ thực hiện Schema Validation cho Checkout.
> - Không sửa test cases đã sinh ở các bước trước.
> - Không sinh test case cho Admin Order Status.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không chạy API.
> - Không sửa SUT.
> - Không tạo evidence giả.
> - Không sử dụng implementation hoặc response thực tế làm specification.
> - Không tạo test case trùng lặp hoặc assertion không có căn cứ để đạt số lượng.
>
> Báo cáo STATUS, schema constraints, số lượng test case mới, tổng số Checkout test cases, coverage gaps, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.2.4 và push GitHub nếu validation thành công.
>
> Dừng tại G2.2.4 để sinh viên review.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.2.4 cho `POST /api/checkout`; checkpoint nội dung đã commit/push: `d8cc051`.
>
> - Schema constraints: `SC-C-01`…`SC-C-06` đều không có executable response-schema oracle; `SC-C-07` là cart-clear postcondition, thuộc State Transition chứ không phải schema.
> - JSON Schema / partial schema: không tạo, vì specification không định nghĩa response root, status, fields, types, requiredness, headers hoặc error schema.
> - Test case mới: 0. Không tạo `C-SCH-*` thiếu căn cứ.
> - Tổng Checkout: 30 test case duy nhất (`14 EP/BVA + 7 State + 9 Security + 0 Schema`), còn gap 5 so với mục tiêu 35.
> - Không chạy API, không sửa SUT, không tạo evidence và chưa Human Audit.
>
> Coverage gaps / oracle limitations: response status/body/schema/headers/content type; order ID/total fields; error contract; additional-properties policy; total reject-vs-ignore/recalculate; order state/empty-cart/failure/replay/idempotency/atomicity; JWT error contract và ownership semantics.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_checkout_schema_validation_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.2.4 để sinh viên review.

- **Đường dẫn / review:** `test-cases/23120252_checkout_schema_validation_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I013

- **Thời điểm:** 2026-11-27 14:17:31 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G2.3.1 — AI Test Case Generation: EP & BVA cho `PUT /api/admin/orders/:id/status`.
- **Prompt người dùng (nguyên văn):**

> Thực hiện G2.3.1 – AI Test Case Generation: Equivalence Partitioning & Boundary Value Analysis.
>
> API mục tiêu: PUT /api/admin/orders/:id/status (Pool C – FR-18).
>
> Kế thừa toàn bộ kết quả G1 và quy trình G2 đã thiết lập, bao gồm checkpoint `d8cc051`.
>
> ### Bước 1 – Identify Input Domains
>
> Đọc lại API Specification, FR-10, FR-18, Business Rules Matrix, Security Requirements Mapping và Test Coverage Matrix.
>
> Phân tích toàn bộ input domains:
>
> - Path parameter `:id`.
> - Request body và status field.
> - Request headers.
> - Authentication và authorization context.
> - Sự tồn tại của order.
> - Current order status.
> - Các contextual inputs có liên quan.
>
> Xác định data type, requiredness, constraints, specification references và oracle limitations.
>
> ### Bước 2 – Equivalence Partitioning
>
> Xây dựng bảng equivalence partitions gồm:
>
> - Partition ID.
> - Parameter / Data Domain.
> - Partition Description.
> - Valid / Invalid / Undetermined.
> - Representative Value.
> - Oracle Basis.
> - Specification Reference.
>
> Đặc biệt phân tích:
>
> - Order ID tồn tại và không tồn tại.
> - Order ID sai định dạng hoặc kiểu dữ liệu, nếu có căn cứ.
> - Status thuộc và không thuộc tập trạng thái được đặc tả.
> - Status bị thiếu, null, rỗng hoặc sai kiểu dữ liệu.
> - Các input domains khác phù hợp với contract.
>
> Không tự giả định `:id` phải là positive integer nếu specification không quy định.
>
> Phân biệt invalid status value với invalid state transition.
>
> ### Bước 3 – Boundary Value Analysis
>
> Xác định các ranh giới thực sự tồn tại trong specification.
>
> Với mỗi boundary, cung cấp:
>
> - Boundary ID.
> - Parameter.
> - Constraint.
> - Boundary Values.
> - Expected Behavior.
> - Specification Reference.
>
> Không áp dụng BVA cho enum trạng thái chỉ vì các trạng thái có thứ tự nghiệp vụ.
>
> Không tự đặt min/max cho order ID hoặc độ dài status.
>
> Nếu không có boundary đủ căn cứ, báo cáo BVA not applicable và giải thích lý do.
>
> ### Bước 4 – Generate Test Cases
>
> Sinh khoảng 10 AI-generated test cases có ý nghĩa, sử dụng ID O-EPBVA-01 trở đi.
>
> Mỗi test case gồm:
>
> - Test Case ID.
> - Coverage ID.
> - Requirement ID.
> - Business Rule ID.
> - Testing Technique.
> - Partition ID / Boundary ID.
> - Priority.
> - Objective.
> - Preconditions.
> - Test Data.
> - Request Headers.
> - Path Parameters.
> - Request Body.
> - Execution Steps.
> - Expected Result.
> - Expected Side Effects.
> - Oracle Basis.
> - Specification Reference.
> - Observable Verification Method.
> - Test Data Reset / Isolation Strategy.
> - Generated by: AI.
> - Human Audit Verdict: PENDING.
>
> Ưu tiên cô lập từng input domain. Với test case có khả năng cập nhật thành công, sử dụng order fixture có trạng thái ban đầu phù hợp.
>
> Không tự đặt HTTP status codes, response schema hoặc validation constraints chưa được đặc tả.
>
> ### Bước 5 – Coverage & Duplicate Analysis
>
> - Mapping test cases với Test Coverage Matrix.
> - Kiểm tra coverage của mọi input domain.
> - Ghi nhận các trường hợp giao thoa với State Transition và Security Testing.
> - Không tạo test case trùng lặp.
> - Không tính các setup requests thành test case độc lập của target API.
>
> ### Bước 6 – Documentation
>
> - Lưu bảng Equivalence Partitioning và Boundary Value Analysis.
> - Lưu nguyên bản AI-generated test cases.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Giữ nguyên oracle limitations từ G1.
> - Tuân thủ cấu trúc workspace và ID conventions hiện tại.
>
> ### Ràng buộc
>
> - Chỉ thực hiện EP & BVA cho Admin Update Order Status.
> - Chưa thực hiện State Transition, Security Testing hoặc Schema Validation riêng.
> - Không sửa test case Login và Checkout.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không chạy API.
> - Không sửa SUT.
> - Không tạo evidence giả.
> - Không tự suy diễn specification.
> - Không tạo test case trùng lặp chỉ để đạt số lượng.
>
> Báo cáo STATUS, số lượng partitions, boundaries, test case IDs, coverage gaps, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.3.1 và push GitHub nếu validation thành công.
>
> Dừng tại G2.3.1 để sinh viên review.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.3.1 cho `PUT /api/admin/orders/:id/status`. Commit nội dung G2.3.1: `aa4a33b`.
>
> - Partitions: 16 (`O-EP-I01`…`O-EP-C03`), bao phủ `:id`, status, Authorization/Admin role, order existence và current state context.
> - BVA: 0 boundary hợp lệ; specification không có type/range cho `:id`, length/nullability cho `status`, và enum không phải numeric boundary.
> - Test case mới: 10 (`O-EPBVA-01`…`O-EPBVA-10`).
> - Phân tách rõ: `archived`/empty string là lexical status ngoài enum; `pending → shipping` là invalid transition để G2.3.2; `shipping → canceled` vẫn AMBIGUOUS.
> - Không chạy API, không sửa SUT, không tạo evidence và chưa Human Audit.
>
> Coverage gaps / oracle limitations: `:id` type/format/range/not-found; body requiredness/type/nullability/extra properties; response status/schema/headers; JWT error semantics; failure side effects; same-state/replay; `shipping → canceled`; persistence/audit/inventory effects.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_admin_order_status_ep_bva_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.3.1 để sinh viên review.

- **Đường dẫn / review:** `test-cases/23120252_admin_order_status_ep_bva_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I014

- **Thời điểm:** 2026-11-30 13:36:59 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G2.3.2 — AI Test Case Generation: State Transition Testing cho `PUT /api/admin/orders/:id/status`.
- **Prompt người dùng (nguyên văn):**

> Thực hiện G2.3.2 – AI Test Case Generation: State Transition Testing.
>
> API mục tiêu: PUT /api/admin/orders/:id/status (Pool C – FR-18).
>
> Kế thừa toàn bộ kết quả G1 và G2.3.1 tại commit `aa4a33b`.
>
> ### Bước 1 – Identify States
>
> Đọc lại API Specification, FR-10, FR-18, Business Rules Matrix và Test Coverage Matrix.
>
> Xác định:
>
> - Toàn bộ order states được specification định nghĩa.
> - Initial state.
> - Intermediate states.
> - Terminal states.
> - Các điều kiện chuyển trạng thái.
> - Cancellation rules.
> - Những hành vi chưa được đặc tả.
>
> Không tự suy diễn initial state hoặc terminal-state semantics nếu tài liệu không đủ căn cứ.
>
> ### Bước 2 – State Transition Matrix
>
> Xây dựng ma trận đầy đủ giữa các trạng thái nguồn và trạng thái đích, bao gồm:
>
> - pending
> - confirmed
> - shipping
> - delivered
> - canceled
>
> Xem xét toàn bộ 25 cặp source-target, kể cả same-state updates.
>
> Với mỗi cặp, phân loại:
>
> - VALID.
> - INVALID.
> - UNDETERMINED.
>
> Ghi rõ:
>
> - Transition ID.
> - Source state.
> - Target state.
> - Actor.
> - Guard condition.
> - Classification.
> - Oracle basis.
> - Specification reference.
>
> Đặc biệt phân biệt cancellation rules của User và Admin.
>
> Không tự kết luận shipping → canceled hoặc same-state update khi specification chưa đủ rõ.
>
> ### Bước 3 – State Transition Coverage
>
> Phân tích các nhóm kiểm thử:
>
> - Valid forward transitions.
> - Invalid forward transitions.
> - Skipped states.
> - Backward transitions.
> - Cancellation transitions.
> - Terminal-state transitions.
> - Same-state updates.
> - Complete valid order lifecycle.
> - Sequential invalid updates.
> - Replay hoặc repeated status updates.
>
> Xác định coverage của từng nhóm và giải thích cách chọn test sequences.
>
> Không sử dụng các giả định về idempotency, inventory restoration hoặc audit logging làm definitive oracle.
>
> ### Bước 4 – Generate Test Cases
>
> Sinh khoảng 14 AI-generated test cases mới có ý nghĩa, sử dụng ID `O-ST-01` trở đi.
>
> Mỗi test case gồm:
>
> - Test Case ID.
> - Coverage ID.
> - Requirement ID.
> - Business Rule ID.
> - Transition ID.
> - Testing Technique.
> - Priority.
> - Objective.
> - Preconditions.
> - Initial Order State.
> - Test Data.
> - Request Sequence.
> - Expected Result after each request.
> - Expected Final State.
> - Expected Side Effects.
> - Observable Verification Method.
> - Oracle Basis.
> - Specification Reference.
> - Test Data Reset / Isolation Strategy.
> - Generated by: AI.
> - Human Audit Verdict: PENDING.
>
> Đối với invalid transitions, xác minh trạng thái đơn hàng không bị thay đổi nếu có đủ căn cứ nghiệp vụ.
>
> Không chỉ dựa vào HTTP status code để xác định một transition thành công hoặc thất bại.
>
> ### Bước 5 – State Observability & Fixture Strategy
>
> - Xác định các API có thể dùng để quan sát trạng thái đơn hàng.
> - Phân biệt setup requests, target requests và verification requests.
> - Sử dụng fresh order fixtures cho các test case độc lập.
> - Chỉ tái sử dụng order trong các test sequence có chủ đích.
> - Không giả định tồn tại API setup hoặc cleanup chưa được đặc tả.
> - Ghi rõ những trạng thái không thể chuẩn bị hoặc quan sát bằng API-only testing.
>
> ### Bước 6 – Duplicate & Coverage Analysis
>
> Đối chiếu với 10 test case EP/BVA tại G2.3.1.
>
> - Không sinh lại lexical invalid-status cases.
> - Cross-map các test case hiện có nếu đã bao phủ transition tương ứng.
> - Không double count.
> - Lập bảng mapping từ 25 cặp transition tới test case IDs.
> - Chỉ rõ các transition chưa được kiểm thử và lý do.
> - Phân biệt transition coverage được thiết kế với coverage đã thực thi.
>
> ### Bước 7 – Documentation
>
> - Lưu State Transition Matrix.
> - Lưu nguyên bản AI-generated test cases.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Giữ nguyên oracle limitations từ G1.
> - Tuân thủ cấu trúc workspace và ID conventions hiện tại.
>
> ### Ràng buộc
>
> - Chỉ thực hiện State Transition Testing cho Admin Update Order Status.
> - Không sửa các AI-generated test cases trước đó.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không chạy API.
> - Không sửa SUT.
> - Không tạo evidence giả.
> - Không tự suy diễn specification.
> - Không tạo test case trùng lặp chỉ để đạt số lượng.
>
> Báo cáo STATUS, số lượng states, transition pairs, số lượng VALID/INVALID/UNDETERMINED, test case IDs, transition coverage, duplicate analysis, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.3.2 và push GitHub nếu validation thành công.
>
> Dừng tại G2.3.2 để sinh viên review.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.3.2 cho `PUT /api/admin/orders/:id/status`. Commit nội dung G2.3.2: `4743fbf`.
>
> - States: 5 (`pending`, `confirmed`, `shipping`, `delivered`, `canceled`); initial state vẫn UNSPECIFIED; terminal states là `delivered` và `canceled`.
> - Transition pairs: 25, gồm 5 VALID, 14 INVALID và 6 UNDETERMINED.
> - Test case mới: 14 (`O-ST-01`…`O-ST-14`).
> - Designed transition coverage: đủ 25 pairs; chưa có execution coverage hay evidence.
> - Duplicate analysis: lexical invalid-status và auth/role cases của G2.3.1 chỉ được cross-map, không sinh lại.
> - Không chạy API, không sửa SUT, không tạo evidence và chưa Human Audit.
>
> Oracle limitations: initial state và fixture setup/cleanup; API-only state observability; response status/schema; no-op/replay/idempotency; `shipping → canceled`; exact error message; audit/inventory/refund/notification effects.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_admin_order_status_state_transition_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.3.2 để sinh viên review.

- **Đường dẫn / review:** `test-cases/23120252_admin_order_status_state_transition_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I015

- **Thời điểm:** 2026-11-30 13:41:40 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G2.3.3 — AI Test Case Generation: Security Testing cho `PUT /api/admin/orders/:id/status`.
- **Prompt người dùng (nguyên văn):**

> Thực hiện G2.3.3 – AI Test Case Generation: Security Testing.
>
> API mục tiêu: PUT /api/admin/orders/:id/status (Pool C – FR-18).
>
> Kế thừa toàn bộ kết quả G1 và G2.3.1–G2.3.2 tại commit `4743fbf`.
>
> ### Bước 1 – Security Requirements Identification
>
> - Đọc lại SEC-01 đến SEC-07, FR-10, FR-12, FR-18 và Security Requirements Mapping từ G1.3.
> - Xác định các security requirements applicable, not applicable hoặc ambiguous đối với API mục tiêu.
> - Phân biệt requirement-based security testing với risk-based security testing.
> - Ghi rõ specification references.
>
> ### Bước 2 – Security Risk Analysis
>
> Phân tích mức độ phù hợp của các rủi ro:
>
> - Authentication bypass.
> - Missing, invalid, malformed hoặc tampered JWT.
> - Broken Function Level Authorization (BFLA).
> - Vertical privilege escalation.
> - Broken Object Level Authorization (BOLA/IDOR).
> - SQL injection thông qua path parameter và request body.
> - Mass assignment và unexpected properties.
> - Business logic bypass.
> - Unauthorized order state mutation.
> - Sensitive data exposure.
> - Replay và repeated status update.
>
> Không mặc định mọi rủi ro đều áp dụng cho API này.
>
> Đặc biệt, không kết luận Admin cập nhật đơn hàng của người dùng khác là IDOR nếu specification cho phép Admin quản lý các đơn hàng đó.
>
> Với mỗi rủi ro, cung cấp:
>
> - Security Risk ID.
> - Risk Description.
> - Affected Parameter / Feature.
> - Attack Scenario.
> - Expected Security Property.
> - Related SEC / FR Requirement.
> - Priority.
> - Oracle Basis.
> - Specification Reference.
> - Observability Limitation.
>
> ### Bước 3 – Authorization Matrix
>
> Xây dựng Authorization Matrix cho các actor và authentication contexts có liên quan:
>
> - Unauthenticated request.
> - Authenticated normal user.
> - Authenticated admin.
> - Invalid authentication context.
> - Các trường hợp khác nếu specification có căn cứ.
>
> Phân tích quyền thực hiện target API và quyền thay đổi trạng thái đơn hàng.
>
> Phân biệt quyền gọi API với tính hợp lệ của state transition.
>
> Không suy diễn JWT claims, token expiration, revocation hoặc ownership policy chưa được đặc tả.
>
> ### Bước 4 – Generate Test Cases
>
> Sinh khoảng 7 AI-generated security test cases mới có ý nghĩa, sử dụng ID O-SEC-01 trở đi.
>
> Mỗi test case gồm:
>
> - Test Case ID.
> - Coverage ID.
> - Requirement ID.
> - Business Rule ID.
> - Security Risk ID.
> - Testing Technique.
> - Priority.
> - Objective.
> - Preconditions.
> - Actor / Authentication Context.
> - Initial Order State.
> - Test Data.
> - Request Headers.
> - Path Parameters.
> - Request Body.
> - Execution Steps.
> - Expected Result.
> - Expected Security Property.
> - Expected Final State.
> - Observable Verification Method.
> - Oracle Basis.
> - Specification Reference.
> - Test Data Reset / Isolation Strategy.
> - Generated by: AI.
> - Human Audit Verdict: PENDING.
>
> Đối với request trái phép, không chỉ kiểm tra response mà còn xem xét liệu trạng thái đơn hàng có bị thay đổi ngoài quyền được phép hay không.
>
> Không tự đặt exact HTTP status code hoặc error response schema chưa được đặc tả.
>
> ### Bước 5 – Duplicate Analysis
>
> Đối chiếu với 24 Admin Order Status test cases hiện có:
>
> - 10 EP/BVA cases.
> - 14 State Transition cases.
>
> Đặc biệt tránh sinh lại:
>
> - Missing authentication.
> - Invalid authentication.
> - Normal-user authorization.
> - Invalid lexical status.
> - Invalid state transitions.
> - Same-state update.
> - Replay và repeated updates.
>
> Nếu test case hiện có đã bao phủ cùng security property, thực hiện cross-mapping thay vì sinh lại.
>
> Không double count test case.
>
> ### Bước 6 – Oracle Limitations
>
> Giữ nguyên các ambiguity đã phát hiện, bao gồm:
>
> - shipping → canceled.
> - Same-state update semantics.
> - JWT error contract.
> - Order ID format và type.
> - Unexpected-property handling.
> - Response status/schema.
> - Failure side effects.
> - Replay/idempotency.
> - Audit, inventory, refund và notification effects.
>
> Phân biệt executable assertions có đủ căn cứ với exploratory observations.
>
> ### Bước 7 – Documentation
>
> - Lưu Security Risk Analysis.
> - Lưu Authorization Matrix.
> - Lưu nguyên bản AI-generated security test cases.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Tuân thủ cấu trúc workspace và ID conventions hiện tại.
>
> ### Ràng buộc
>
> - Chỉ thực hiện Security Testing cho Admin Update Order Status.
> - Chỉ thiết kế kiểm thử trong phạm vi EShop SUT được phép kiểm thử.
> - Không sửa test case đã sinh ở các bước trước.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không chạy API.
> - Không sửa SUT.
> - Không tạo evidence giả.
> - Không kết luận tồn tại lỗ hổng khi chưa thực thi kiểm thử.
> - Không tạo test case trùng lặp chỉ để đạt số lượng.
>
> Báo cáo STATUS, security requirements coverage, security risks, authorization matrix, test case IDs, số lượng test case mới, duplicate analysis, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.3.3 và push GitHub nếu validation thành công.
>
> Dừng tại G2.3.3 để sinh viên review.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.3.3 cho `PUT /api/admin/orders/:id/status`. Commit nội dung G2.3.3: `1e79445`.
>
> - Security requirements: SEC-02, SEC-03, SEC-05 APPLICABLE; SEC-04 áp dụng cho UI display; SEC-01/06/07 NOT APPLICABLE.
> - Security risks: 10 (`O-SR-01`…`O-SR-10`).
> - Authorization Matrix: phân biệt unauthenticated, normal user, Admin, invalid token và valid Admin cross-user scope.
> - Test case mới: 6 (`O-SEC-01`…`O-SEC-06`); không ép đủ 7 vì missing-auth, normal-user, invalid-transition và replay đã được cross-map từ G2.3.1/G2.3.2.
> - FR-18 cho phép Admin quản lý toàn bộ orders; không gán valid Admin cross-user update là BOLA/IDOR.
> - Không chạy API, không sửa SUT, không tạo evidence và chưa Human Audit.
>
> Oracle limitations: JWT error/expiry/revocation; `:id` format; extra-property policy; response status/schema; `shipping → canceled`; same-state/replay/idempotency; failure side effects; UI-only safe-display requirement; audit/inventory/refund/notification.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_admin_order_status_security_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.3.3 để sinh viên review.

- **Đường dẫn / review:** `test-cases/23120252_admin_order_status_security_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I016

- **Thời điểm:** 2026-11-30 13:48:48 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G2.3.4 — AI Test Case Generation: Schema Validation cho `PUT /api/admin/orders/:id/status`.
- **Prompt người dùng (nguyên văn):**

> Thực hiện G2.3.4 – AI Test Case Generation: Schema Validation.
>
> API mục tiêu: PUT /api/admin/orders/:id/status (Pool C – FR-18).
>
> Kế thừa toàn bộ kết quả G1 và G2.3.1–G2.3.3 tại commit `1e79445`.
>
> ### Bước 1 – Response Contract Investigation
>
> Đọc lại toàn bộ tài liệu đặc tả liên quan:
>
> - API Specification.
> - SRS.
> - FR-10, FR-12 và FR-18.
> - SEC-01 đến SEC-07.
> - Response examples.
> - Common API response conventions, nếu có.
> - Business Rules Matrix.
> - Test Coverage Matrix.
>
> Không chỉ tìm formal JSON Schema mà còn kiểm tra các response constraints được mô tả bằng văn bản hoặc ví dụ.
>
> Xác định:
>
> - Success/error response structure.
> - HTTP status codes.
> - Response root type.
> - Response fields và data types.
> - Required/optional/nullable fields.
> - Nested objects.
> - Response headers và content type.
> - Additional properties policy.
>
> Phân loại từng constraint thành SPECIFIED, AMBIGUOUS hoặc UNSPECIFIED.
>
> ### Bước 2 – Schema Constraint Matrix
>
> Xây dựng bảng gồm Schema Constraint ID, Response Category, Field / Structure, Expected Constraint, Oracle Basis, Specification Reference, Assertion Feasibility; phân biệt formal schema constraint, high-level response contract, example-derived observation và unspecified constraint.
>
> ### Bước 3 – Schema Definition
>
> Xây dựng JSON Schema hoặc partial schema nếu có đủ căn cứ. Không tự đặt exact HTTP status codes, response root type, required fields, field data types, nested order object, error response schema, additionalProperties policy hoặc Content-Type. Nếu không đủ căn cứ để xây dựng schema có ý nghĩa, ghi nhận limitation và giải thích rõ những tài liệu đã được kiểm tra.
>
> ### Bước 4 – Generate Test Cases
>
> Sinh khoảng 4 AI-generated schema validation test cases nếu có đủ căn cứ, sử dụng ID O-SCH-01 trở đi. Mỗi test case gồm Test Case ID, Coverage ID, Requirement ID, Schema Constraint ID, Testing Technique, Priority, Objective, Preconditions, Actor / Authentication Context, Initial Order State, Test Data, Request Headers, Path Parameters, Request Body, Execution Steps, Expected Result, Expected Schema Assertions, Oracle Basis, Specification Reference, Test Data Reset / Isolation Strategy, Generated by: AI, Human Audit Verdict: PENDING.
>
> Không tạo test case thiếu căn cứ chỉ để đạt số lượng.
>
> ### Bước 5 – Duplicate Analysis
>
> Đối chiếu với 30 Admin Order Status test cases hiện có: 10 EP/BVA, 14 State Transition, 6 Security Testing. Phân biệt schema validation với semantic validation, authorization và state transition assertions. Nếu test case hiện có đã bao phủ cùng schema constraint, thực hiện cross-mapping thay vì double count.
>
> ### Bước 6 – Admin Generation Summary
>
> Tổng hợp số lượng test case theo kỹ thuật, tổng unique, requirement/business-rule/security/state/schema coverage, uncovered requirements, oracle limitations và count gap so với mục tiêu 35. Không thực hiện Human Audit.
>
> ### Bước 7 – Documentation
>
> - Lưu Schema Constraint Matrix.
> - Lưu nguyên bản AI-generated schema validation test cases.
> - Lưu schema artifacts nếu có đủ căn cứ.
> - Cập nhật main report, prompt log, AI Audit Report và AI-02 working form.
> - Giữ nguyên toàn bộ artifacts của các bước trước.
>
> ### Ràng buộc
>
> - Chỉ thực hiện Schema Validation cho Admin Order Status.
> - Không sửa các test case đã sinh trước đó.
> - Không Human Audit hoặc Human Extension thay sinh viên.
> - Không chạy API.
> - Không sửa SUT.
> - Không tạo evidence giả.
> - Không sử dụng implementation hiện tại làm specification.
> - Không tạo test case trùng lặp hoặc thiếu oracle để đạt số lượng.
>
> Báo cáo STATUS, schema constraints, số lượng test case mới, tổng số Admin Order Status test cases, coverage gaps, oracle limitations và danh sách file thay đổi.
>
> Commit riêng G2.3.4 và push GitHub nếu validation thành công.
>
> Dừng tại G2.3.4. Không tự động thực hiện G2.4.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.3.4 cho `PUT /api/admin/orders/:id/status`. Commit nội dung G2.3.4: `3ece89e`.
>
> - Schema constraints: 8 (`SC-O-01`…`SC-O-08`); `SC-O-04` chỉ là high-level error principle, không đủ để JSON-schema assertion.
> - JSON Schema / partial schema: không tạo, do không có response example, convention, root type, status code, fields, types, requiredness, headers hoặc error structure.
> - Test case mới: 0; không tạo `O-SCH-*` thiếu oracle.
> - Tổng Admin Order Status: 30 unique cases (`10 EP/BVA + 14 State + 6 Security + 0 Schema`), còn gap 5 so với mục tiêu 35.
> - Không chạy API, không sửa SUT, không tạo evidence và chưa Human Audit.
>
> Coverage gaps / oracle limitations: success/error status/body/schema; response headers/content type; field/nested/nullable/additional-properties rules; JWT error contract; `shipping → canceled`; same-state/replay; failure/audit/inventory/refund/notification effects; API-only observability.
>
> Files đã tạo/chỉnh sửa:
>
> - `test-cases/23120252_admin_order_status_schema_validation_ai_generated.md`
> - `report/main_report.md`
> - `ai/prompt_log.md`
> - `ai/AI_Audit_Report.md`
> - `ai/AI-02_AI_Audit_Report_Working.docx`
>
> Dừng tại G2.3.4. Không tự động thực hiện G2.4.

- **Đường dẫn / review:** `test-cases/23120252_admin_order_status_schema_validation_ai_generated.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I017

- **Thời điểm:** 2026-11-30 13:53:00 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G2.4.1 — Global Coverage & Test Oracle Review cho HW06 API Testing.
- **Prompt người dùng:** Thực hiện G2.4.1 kế thừa `3ece89e`: kiểm kê trực tiếp 94 test cases (Login 34, Checkout 30, Admin 30); duplicate/requirement/oracle/automation/schema-gap review; chỉ đề xuất gap-filling 1/5/5 case, không sinh/sửa test case, chạy API, sửa SUT hay Human Audit; cập nhật report/audit, commit/push và dừng tại G2.4.1.
- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.4.1. Commit nội dung: `82f95ca`.
>
> - Verified inventory: 94 unique cases — Login 34, Checkout 30, Admin 30.
> - Oracle classification: 29 DEFINITIVE, 33 PARTIAL, 24 EXPLORATORY, 8 BLOCKED.
> - Không có duplicate hoàn toàn; các overlap được cross-map là legitimate variants.
> - Coverage gaps chính: response contract Checkout/Admin, Checkout total/failure/replay, Admin fixture/state ambiguity, JWT lifecycle và API-only observability.
> - Chỉ đề xuất điều kiện gap-fill 1/5/5; không sinh test case mới, không chạy API, không sửa SUT và chưa Human Audit.
>
> Files: `report/global_generation_review.md`, `report/main_report.md`, `ai/prompt_log.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`.
>
> Dừng tại G2.4.1 để sinh viên review.

- **Review:** PENDING HUMAN REVIEW.

## HW06-I023

- **Thời điểm:** 2026-12-01 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G3.2 — Final Login AI-assisted Audit Recommendations và chuẩn bị review Checkout.
- **Prompt người dùng (tóm tắt có căn cứ):** Tổng hợp đề xuất AI-assisted cho 34 Login case (4 VALID, 2 INVALID–suspected duplicate, 28 INCOMPLETE), đề xuất correction theo FR-02/SEC, phân tích ba cặp duplicate, cập nhật worksheet recommendations cùng sáu AI limitations, rồi trích xuất trực tiếp đủ 30 Checkout test case. Không chạy API, sửa SUT/baseline, tạo evidence hay điền Human Audit chính thức.
- **Kết quả / phản hồi cuối:** Updated worksheet `AI Login Recommendations` for all 34 Login records, added `AI Login Limitations`, documented the proposals/re-analysis, and presented direct source-based Checkout review records for `C-EPBVA-01`…`14`, `C-ST-01`…`07`, and `C-SEC-01`…`09`. All proposals remain `PENDING STUDENT CONFIRMATION`; official Human Audit/execution/evidence fields are untouched. No API was run and no SUT or AI-generated source artifact was changed.
- **Đường dẫn / review:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/human_audit_preparation.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I026

- **Thời điểm:** 2026-12-01 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G3.5 — Human Audit Confirmation.
- **Prompt người dùng (tóm tắt có căn cứ):** Sinh viên xác nhận toàn bộ 94 AI-assisted recommendations tại `1a5144a`, gồm verdict/reasoning/correction: Login 4 VALID/1 INVALID/29 INCOMPLETE; Checkout 3/0/27; Admin 13/0/17. Xác nhận `L-SCH-01` duplicate coverage với `L-EPBVA-01`; yêu cầu ghi Human Audit fields, đồng bộ tài liệu, giữ blockers, commit/push, không execution/SUT/evidence/Human Extension.
- **Kết quả / phản hồi cuối:** Recorded the student's 94 explicit decisions in the workbook, including corrected expected result, verification method, oracle class and duplicate disposition. `L-SCH-01` is retained and cross-mapped; no source AI-generated Markdown artifact changed. Added G3.5 confirmation summary/report and ART026. Execution stays NOT RUN with no evidence; blockers remain. Validation, commit and push are reported in the final response.
- **Đường dẫn / review:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/human_audit_confirmation.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; student-confirmed decisions recorded; no execution evidence.

## HW06-I027

- **Thời điểm:** 2026-12-01 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G3.6.1 — Human Extension Preparation.
- **Prompt người dùng (tóm tắt có căn cứ):** Phân tích coverage gaps của 94 AI-generated cases/corrections, cung cấp reference material và guiding questions cho ba API, chuẩn hóa blank Human Extension Template; không tạo 15 case, không đổi Human Audit/baseline, không execution/SUT/evidence. Dừng để sinh viên tự thiết kế.
- **Kết quả / phản hồi cuối:** Added reference material covering concurrency, timing, condition combinations, multi-account interactions, state/data integrity, authentication/authorization and recovery gaps. Standardized the 15-row blank template to required fields; no Human Extension case, execution result or evidence was created. ART027 remains PENDING HUMAN REVIEW.
- **Đường dẫn / review:** `report/human_extension_preparation.md`, `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I028

- **Thời điểm:** 2026-12-01 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G3.6.2 — Human Extension Consolidation.
- **Prompt người dùng (tóm tắt có căn cứ):** Consolidate 15 candidates do sinh viên đề xuất với AI-assisted discussion/critique; đối chiếu 94 baseline/corrections, classify oracle/overlap/provenance/readiness, add X-Student-Id rule, preserve baselines and Human Audit, commit/push if validation succeeds. Không chạy API/SUT/evidence hoặc tạo replacement case.
- **Kết quả / phản hồi cuối:** Consolidated all 15 student-proposed, AI-assisted candidates in the workbook. Login and Admin each have five meaningful candidates; Checkout has four plus retained blocked `C-HUM-03`, because no controlled failure mechanism or normative rollback oracle exists. Therefore status is PARTIAL; no replacement was generated. No execution/evidence or baseline modification occurred. Commit/push and validation are reported in the final response.
- **Đường dẫn / review:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/human_extension_consolidation.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I025

- **Thời điểm:** 2026-12-01 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G3.4 — Final Admin AI-assisted Audit & Global Audit Consolidation.
- **Prompt người dùng (tóm tắt có căn cứ):** Tạo Admin AI-assisted recommendations (13 VALID, 17 INCOMPLETE), correction/duplicate review, global consolidation 94 record, AI-F11…AI-F13 và Human Extension Template trống; validate freeze baseline, giữ Human Audit PENDING, xóa script tạm; commit/push artifacts sau validation. Không chạy API/sửa SUT/baseline/tạo evidence.
- **Kết quả / phản hồi cuối:** Added separate Admin recommendations, Global Audit Review, Global AI Limitations and blank Human Extension Template. Re-analysis keeps `L-SCH-01` as suspected complete duplicate and reclassifies `L-ST-09` as a legitimate time-guard variant, so recommendation counts move from 20/2/72 to 20/1/73 (VALID/INVALID/INCOMPLETE). Baseline test-case artifacts remain unchanged; all official Human Audit values remain PENDING. Validation, commit and push are reported in the final response.
- **Đường dẫn / review:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/human_audit_preparation.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I019

- **Thời điểm:** 2026-11-30 14:16:24 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G2.4.3 — AI Test Case Gap Filling cho HW06 API Testing.
- **Prompt người dùng (nguyên văn):**

> tiếp tục

- **Ngữ cảnh yêu cầu kế thừa:** G2.4.3 yêu cầu review trực tiếp 94 test cases và 11 gap-filling conditions từ G2.4.1/G2.4.2; chỉ sinh case mới có ý nghĩa, không trùng lặp và có specification-based oracle; cập nhật inventory, coverage summary, main report, AI Audit và AI-02; commit/push; dừng tại G2.4.3.
- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PARTIAL
>
> Đã hoàn tất G2.4.3 và push commit nội dung `48923da` lên `master`.
>
> Không có Test Case ID mới: rà soát 11 candidate cho thấy chúng hoặc trùng mục tiêu/sequence với 94 case hiện có, hoặc thiếu specification-based oracle, response contract, fixture hay API-only observability. Không tạo case chỉ để đạt 35/API.
>
> Số lượng giữ nguyên: Login 34, Checkout 30, Admin Update Order Status 30 — tổng 94. Oracle classification cũng giữ nguyên: 29 DEFINITIVE, 33 PARTIAL, 24 EXPLORATORY, 8 BLOCKED.
>
> Các blocker chính: reset/expiry Login; accepted total, failure/replay/ownership và response contract Checkout; fixture state, `shipping → canceled`, same-state/replay và response contract Admin.
>
> Files: `test-cases/23120252_gap_filling_ai_generated.md`, `report/gap_filling_review.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`.
>
> Không chạy API, không sửa SUT, không tạo evidence, không Human Audit/Human Extension. Dừng tại G2.4.3.

- **Đường dẫn / review:** `test-cases/23120252_gap_filling_ai_generated.md`, `report/gap_filling_review.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I020

- **Thời điểm:** 2026-11-30 14:48:27 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** Final G2 Checkpoint — Test Case Consolidation, Generation Freeze & Automation Readiness.
- **Prompt người dùng (nguyên văn):**

> Thực hiện Final G2 Checkpoint – Test Case Consolidation, Generation Freeze & Automation Readiness cho HW06. Kế thừa `349da3e`, thực hiện đúng một bounded generation pass bằng Decision Table/Condition Combination/interaction/multi-step sequence; hướng tới 35/API nhưng không duplicate hay suy diễn. Consolidate 94 case vào Excel với Summary, Login, Checkout, Admin Order Status, Requirement Traceability và Oracle & Automation Readiness; giữ Human Audit/Execution/Evidence PENDING hoặc NOT RUN. Đánh giá automation cho mọi case, đặc biệt 24 EXPLORATORY và 8 BLOCKED; đóng băng generation, kiểm tra IDs/Excel/Markdown, cập nhật report/audit/AI-02, commit/push và dừng trước G3.

- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PARTIAL
>
> Đã hoàn tất Final G2 Checkpoint và push freeze commit `07be604` lên `master`.
>
> - Final bounded generation pass: không có Test Case ID mới. Decision Table/condition-combination cho cả ba API chỉ cho ra combination đã được 94 case bao phủ hoặc không có oracle/fixture/contract độc lập; không tạo biến thể để đạt số lượng.
> - Workbook Excel: `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx` — đã kiểm tra đủ 6 worksheet và 94 record: Login 34, Checkout 30, Admin 30.
> - Oracle baseline giữ nguyên: 29 DEFINITIVE, 33 PARTIAL, 24 EXPLORATORY, 8 BLOCKED. Tất cả Human Audit là PENDING; Execution Status là NOT RUN; không có Actual Result, Evidence hay Bug ID tự điền.
> - Generation freeze: `07be604`; baseline trước checkpoint: `349da3e`. G3 phải dùng cột Human Correction riêng, không ghi đè source artifact/original expected result.
> - Blocker chính: Login reset/expiry/lockout; Checkout accepted total, failure/replay/ownership và response contract; Admin fixture state, `shipping → canceled`, same-state/replay và response contract.
>
> Files: `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/final_g2_checkpoint.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`.
>
> Không chạy API, không sửa SUT, không tạo evidence, không Human Audit/Human Extension và không bắt đầu G3.

- **Đường dẫn / review:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/final_g2_checkpoint.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I021

- **Thời điểm:** 2026-11-30 15:25:40 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G3.1 — Human Audit Preparation.
- **Prompt người dùng (nguyên văn):** Chuẩn bị Human Audit workspace trên workbook hiện có, bảo toàn AI baseline, bổ sung field verdict/reason/correction/corrected expected result/oracle/review status nhưng không điền Human Audit; định nghĩa tiêu chí audit; hiển thị trực tiếp đầy đủ `L-EPBVA-01`…`L-EPBVA-07` cùng specification citation; cập nhật AI Audit Log và dừng.
- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS — chỉ là chuẩn bị Human Audit, chưa có Human Audit hoặc API execution.
>
> Workbook đã thêm field corrected/review trống, worksheet `Human Audit Criteria` và `Login Audit Batch 01` (7 case). Baseline AI-generated và original expected result được giữ nguyên; Human Audit Verdict là PENDING, Execution Status là NOT RUN. Đã hiển thị trực tiếp bảy case Login kèm API Specification dòng 23–32 và FR-02 dòng 38–44, không tự gán verdict/correction.

- **Đường dẫn / review:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/human_audit_preparation.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I024

- **Thời điểm:** 2026-12-01 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G3.3 — Checkout AI-assisted Audit Recommendations và chuẩn bị review Admin.
- **Prompt người dùng (tóm tắt có căn cứ):** Lưu đề xuất AI-assisted cho 30 Checkout case (3 VALID, 27 INCOMPLETE), correction/duplicate analysis, worksheet recommendation + automation readiness + AI-F07…AI-F10, rồi trích xuất trực tiếp đủ 30 Admin test case. Không Human Audit chính thức, API execution, SUT/baseline change hoặc evidence.
- **Kết quả / phản hồi cuối:** Added separate `AI Checkout Recommendations` and `AI Checkout Limitations` worksheets; official Human Audit values remain PENDING. Documented cross-mapping, automation blockers and the four limitations, then provided direct source-based Admin review records for `O-EPBVA-01`…`10`, `O-ST-01`…`14`, `O-SEC-01`…`06`. No API ran, no SUT/source case was changed, and no evidence was created.
- **Đường dẫn / review:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/human_audit_preparation.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I022

- **Thời điểm:** 2026-11-30 15:29:45 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G3.2 — Login Human Audit, AI-assisted recommendations and Batch 02 preparation.
- **Prompt người dùng (nguyên văn):** G3.1 được phê duyệt về mặt chuẩn bị workspace. Tiếp tục G3.2 – Login Human Audit. Ghi nhận AI-assisted review đề xuất Batch 01: `L-EPBVA-01` VALID; `L-EPBVA-02`…`07` INCOMPLETE. Bổ sung authentication-security invariant, không exact status/schema, verification/isolation; lưu là recommendation chưa phải Human Audit; giữ baseline và trích xuất trực tiếp Batch 02 `L-EPBVA-08`…`14`; không chạy API/SUT/evidence.
- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS — đã chuẩn bị recommendation và Batch 02; chưa ghi Human Audit verdict chính thức hoặc chạy API.
>
> `AI Login Recommendations` tách riêng đề xuất: `L-EPBVA-01` VALID (proposal), `L-EPBVA-02`…`07` INCOMPLETE (proposal), toàn bộ PENDING STUDENT CONFIRMATION. Không thay Human Audit fields. Correction đề xuất kiểm tra invariant: credential invalid/incomplete không successful authentication và không cấp usable token; không đặt HTTP status/schema/API-side validation.
>
> Workbook có `Login Audit Batch 02` với bảy case `L-EPBVA-08`…`14`; nội dung case và căn cứ FR-02/API Specification được hiển thị trực tiếp trong phản hồi. Không chạy API, không sửa SUT, không evidence giả.

- **Đường dẫn / review:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/human_audit_preparation.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`; PENDING HUMAN REVIEW.

## HW06-I018

- **Thời điểm:** 2026-11-30 13:57:26 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex
- **Phạm vi:** G2.4.2 — Schema Coverage Recovery.
- **Prompt người dùng:** Rà soát độc lập toàn bộ specification/docs/OpenAPI nếu có; lập feasibility matrix NORMATIVE/PARTIAL/PROPOSED/UNAVAILABLE, proposed contract register, characterization strategy, recovery opportunities và recommended strategy. Không sửa/generate test case, chạy API, sửa SUT, dùng implementation làm normative specification, nâng oracle hoặc thực hiện G2.4 tiếp theo.
- **Kết quả / phản hồi cuối (nguyên văn):**

> STATUS: PASS
>
> Đã hoàn tất G2.4.2. Commit nội dung: `d5261f7`.
>
> - Không có OpenAPI/Swagger hay common response convention normative trong EShop.
> - Login giữ 3 high-level/partial schema cases; Checkout và Admin vẫn không có response-schema constraint executable.
> - Response shapes từ implementation chỉ được ghi nhận là characterization candidates, không phải specification hay definitive oracle.
> - Không thay đổi 94 test cases, không sinh 11 gap-filling cases, không nâng oracle classification và không chạy API.
> - Đã nêu supplemental-contract decisions, characterization process G4 và recovery opportunities; tất cả cần student/instructor review.
>
> Files: `report/schema_recovery_analysis.md`, `report/main_report.md`, `ai/prompt_log.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`.
>
> Dừng tại G2.4.2.

- **Review:** PENDING HUMAN REVIEW.

## I029 — Final G3 Checkpoint: Human Extension Completion & Test Suite Freeze

- **Thời điểm:** 2026-12-01
- **Yêu cầu:** Bổ sung `C-HUM-06`, hoàn tất Human Extension, freeze G3, đồng bộ workbook/tài liệu và chuẩn bị kế hoạch G4 Postman/Newman; không chạy API hoặc sửa SUT.
- **Nguồn quyết định:** Sinh viên xác nhận invariant recovery Checkout theo `SEC-02`, `FR-08` và yêu cầu giữ `C-HUM-03` là supplementary candidate BLOCKED.
- **Xử lý AI:** Đối chiếu `C-HUM-06` với `C-EPBVA-03`, `C-ST-04`, `C-ST-06`; cập nhật Human Extension Template và tạo snapshot `Final G3 Freeze` 110 inventory records; lập kế hoạch G4 ở mức tài liệu.
- **Kết quả:** `C-HUM-06` là legitimate recovery-sequence variant với oracle PARTIAL; Human Extension đạt 15 accepted design cases (5/API) và 1 blocked supplementary candidate. Không có execution/evidence.
- **Giới hạn:** Không suy diễn HTTP status, schema, idempotency, rollback/atomicity hay API-visible representation chưa được đặc tả.
## I030 — G4.1 Environment Setup & Smoke Testing

- **Thời điểm:** 2026-12-01
- **Yêu cầu:** Khảo sát environment, khởi động EShop SUT theo tài liệu, tạo Postman/Newman infrastructure, chạy smoke thực tế, ghi evidence redacted và cập nhật readiness.
- **Xử lý:** Đọc setup guide/SRS/API spec; cài backend dependencies; chạy `node server.js`; chạy Newman collection gồm Login User, Cart protected, Login Admin, Admin orders.
- **Kết quả:** SUT `85af3ba`, `http://localhost:3000`; evidence-capture run 4 requests / 9 PASS / 0 fail. Không chạy Checkout/Admin mutation. `L-EPBVA-01` được đánh dấu READY for implementation.
- **Bảo mật:** Header `X-Student-Id: 23120252` đặt collection-level; JWT, credential và raw report bị redaction/xóa trước commit. Observed response không được coi là normative schema.
## I031 — G2 Remediation & Final Closure

- **Thời điểm:** 2026-12-01 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Bổ sung 1 Login, 5 Checkout, 5 Admin supplementary AI-generated cases; giữ 94 baseline/Human Audit/Extension; chuẩn bị targeted audit và đạt 35 AI-generated/API; không chạy API hoặc sửa SUT.
- **Kết quả:** Tạo 11 draft cases `L-REM-01`, `C-REM-01…05`, `O-REM-01…05`, all PENDING/NOT RUN; workbook có Supplementary AI Cases, G2 Remediation Audit và Traceability; AI-generated count đạt 35/35/35.
- **Giới hạn:** 8 PARTIAL, 3 EXPLORATORY; không có normative Checkout/Admin schema mới, không có evidence/execution, và `C-HUM-03` vẫn BLOCKED.
- **Affected paths:** supplementary artifact, workbook, G2 remediation/main reports, AI audit records. **Human review:** PENDING for 11 new cases.

## I032 — Final G3 Closure: Supplementary Audit Recommendations

- **Thời điểm:** 2026-12-01 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Review 11 supplementary AI-generated cases; đề xuất verdict/correction, xử lý overlap, hiển thị bảng cho sinh viên xác nhận; không giả lập student confirmation, không chạy official suite hoặc sửa SUT.
- **Xử lý AI:** Đối chiếu từng case với API specification/SRS, baseline 94 cases và Human Extension candidates; lập một bảng recommendation cùng corrected design và G4 backlog.
- **Kết quả:** Đề xuất `VALID=2`, `INVALID=1` (complete duplicate `C-REM-03` ↔ `C-SEC-07`), `INCOMPLETE=8`. Mọi Human Audit field của 11 case vẫn `PENDING`; 94 confirmation cũ không thay đổi.
- **Affected paths:** `report/supplementary_audit_recommendations.md`. **Human review:** cần xác nhận tổng hợp của sinh viên trước Freeze V2/commit/push.

## I033 — Final G3 Closure: Student-confirmed Supplementary Audit & Freeze V2

- **Thời điểm:** 2026-12-01 (Asia/Saigon, UTC+07:00)
- **Yêu cầu / quyết định của sinh viên:** Xác nhận toàn bộ 11 supplementary audit recommendations: `VALID` `C-REM-02`, `O-REM-03`; `INVALID` `C-REM-03`; `INCOMPLETE` tám case còn lại. Giữ `C-REM-03`, cross-map `C-SEC-07`, không double-count; hoàn tất Freeze V2, validation, commit/push; dừng trước G4.2.
- **Xử lý AI:** Ghi Human Audit confirmation/correction/disposition vào workbook và reports; tạo Freeze V2/G4 backlog; bảo toàn 94 baseline audit decisions, V1 freeze, G4.1 smoke và source artifacts.
- **Kết quả:** 105 AI-generated cases (35/API), 105/105 Human Audit confirmed, 15 accepted Human Extension, 1 BLOCKED supplementary candidate, 121 inventory records. Không có official API-suite execution, SUT change hay evidence mới.
- **Affected paths:** workbook consolidation; Final G3 Closure V2, Human Audit/G2 remediation/final checkpoint/main reports; audit records. **Human review:** student confirmation đã được cung cấp trực tiếp.

## I034 — Complete G4: Core Automation & Execution (partial)

- **Thời điểm:** 2026-12-01 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Triển khai/execute G4.2–G4.7, evidence, bugs, workbook/report sync, commit/push; không sửa SUT hoặc tạo evidence giả.
- **Kết quả thực tế:** Reset fixture bằng documented seed; Newman core collection chạy 9 requests, 9 assertions, 5 PASS/4 FAIL. Header Student ID verified 9/9. Confirmed FR-08 total/cart-clear, FR-12/SEC-03 authorization và FR-10 terminal-state deviations. Không thể hoàn tất 121-record suite hoặc GitHub Issues do fixture scope và invalid GitHub CLI token.
- **Affected paths:** G4 collection/template/README/redacted reports; G4 execution/bug-draft/main report. **Human review:** PENDING HUMAN REVIEW.

## I035 — G4 Final Completion: Targeted execution and reconciliation

- **Thời điểm:** 2026-12-01 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Hoàn tất tối đa G4: fixture, feasible API execution, evidence, reconciliation 121 records, bug reporting, workbook/report/audit update, commit/push; không sửa SUT hoặc tạo evidence giả.
- **Xử lý AI:** Dùng documented reset/seed và isolated runtime fixtures; chạy targeted HTTP runner bao gồm login invalid/lockout/timing/concurrency, checkout unauthorized/tampering/cart state/concurrency, Admin authorization/state/parser probes. Giữ raw result redacted; không lưu secret/JWT.
- **Kết quả:** 47 request thật, 25 check groups, 19 PASS/6 FAIL/1 exploratory. Reproduce 4 bug core và xác định thêm FR-02 lockout deviation. Reconcile 121 records with explicit non-PASS dispositions; GitHub Issues chưa tạo vì `gh auth status` trả token invalid.
- **Affected paths:** `test-execution/g4/scripts/run_targeted_regression.js`, targeted evidence, G4 final report, workbook, main/audit records. **Human review:** PENDING HUMAN REVIEW.

## I036 — G4 Final Execution Recovery & Closure

- **Thời điểm:** 2026-12-01 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Hoàn thành tối đa G4 tồn đọng, lập queue 77 records, mở rộng Newman, đối soát traceability PASS/FAIL, issue/screenshot/manual actions và closure không fake evidence.
- **Kết quả:** Rà soát phát hiện số inventory PASS/FAIL trước đó là cross-map từ check groups, không đủ bằng chứng cho verdict theo từng Test Case ID. Đã tạo recovery report và single manual-actions checklist; raw evidence/confirmed defects được giữ. G4 tiếp tục PARTIAL vì 121-row per-record ledger/Newman-compatible implementation đầy đủ chưa tồn tại và GitHub token invalid.
- **Affected paths:** G4 recovery/manual reports, main report, AI audit records. **Human review:** PENDING HUMAN REVIEW.

## I037 — G4.3 Complete Login API Implementation & Execution

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Implement/execute Login scope only, Newman suite, fixtures/timing/concurrency, per-ID ledger/evidence, no SUT change.
- **Kết quả:** Implemented Login collection and ran 15 requests/17 passing assertions; generated redacted JSON/HTML/console and a 40-record ledger. Only directly evidenced IDs are PASS; combined prior state/timing evidence was not used to inflate per-case completion.
- **Affected paths:** Login collection/generator/evidence/ledger/report and audit records. **Human review:** PENDING HUMAN REVIEW.

## I038 — Remaining G4 execution mission

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Complete all remaining G4 implementation/execution across three APIs without fake evidence.
- **Kết quả:** Expanded Newman with real Checkout/Admin collections and executed isolated runs. Direct SUT findings were preserved; full 121 per-case closure remains incomplete and is not claimed.
- **Affected paths:** Checkout/Admin collections, redacted evidence, remaining-execution report, audit records. **Human review:** PENDING HUMAN REVIEW.

## I039 — Complete remaining G4 work

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Hoàn thành tối đa G4 với actual automation, per-ID evidence, redaction và truthful disposition.
- **Kết quả:** Chạy thêm Login state/timing/security/concurrency auxiliary run 36 requests; update 40-record ledger bằng per-ID evidence. Không suy diễn các case còn lại từ cross-map.
- **Affected paths:** Login auxiliary runner/evidence/ledger/report and audit records. **Human review:** PENDING HUMAN REVIEW.

## I040 — Finish G4 completely

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Data-driven pipeline, remaining Login/Checkout/Admin execution, unified validated ledger and truthful closure.
- **Kết quả:** Added Checkout/Admin fixture runner and executed 37 real requests; generated API ledgers and a unified ledger of 121 unique IDs. Automated coverage remains incomplete: 74 IDs are explicitly NOT RUN, not claimed complete.
- **Affected paths:** execution runner/evidence/ledgers/unified report and audit records. **Human review:** PENDING HUMAN REVIEW.

## I041 — Close G4: execute all remaining test cases

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Thực thi toàn bộ backlog khả thi từ `d55213d`, đối soát 121 records, giữ duplicate/cross-map, tạo Newman evidence cho ba API và không tạo evidence giả.
- **Kết quả:** Chạy `G4-CLOSE-BACKLOG-001` với 387 HTTP requests thật; 74 record backlog được đối soát theo từng ID. Ledger cuối: 57 PASS, 15 FAIL, 46 EXPLORATORY OBSERVATION, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED, 0 NOT RUN. Chạy Newman final cho Login/Checkout/Admin và lưu JSON/HTML/console đã redact. Không sửa SUT, không lưu credentials/JWT.
- **Affected paths:** `test-execution/g4/scripts/close_remaining_backlog.js`, evidence/ledgers, `report/g4_closure_execution.md`, `report/main_report.md`, audit records. **Human review:** PENDING HUMAN REVIEW.

## I042 — Complete G5 CI/CD integration

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Implement G5 CI/CD, actual passing/failing demonstration, evidence, report, screenshots and push without fabricating Actions results.
- **Kết quả:** Created and pushed a passing-scope CI workflow (`2f6d47d`) and official normative regression workflow (`4dcfd2c`). Local CI-equivalent runs verified Login exit 0, Checkout exit 1 and Admin exit 1 with a real fixture. GitHub Actions run metadata/logs cannot be accessed from this environment; repository secrets for Admin CI cannot be provisioned. No run URL, conclusion, screenshot or uploaded-artifact claim was fabricated.
- **Affected paths:** `.github/workflows/`, `test-execution/ci/`, G5 reports, main report and audit records. **Human review:** PENDING HUMAN REVIEW.

## I043 — Complete G6 AI Test Generator & reusable Agent Skill

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Hoàn thành technical G6: thuật toán/pseudocode, reusable Agent Skill, validation trên EShop excerpt và unseen REST API, tài liệu/audit; không tạo sơ đồ/video giả và không bắt đầu G7.
- **Kết quả:** Tạo `ai-test-generator/` gồm algorithm/pseudocode, guide để sinh viên tự vẽ diagram, reusable generic `api-test-generation` Skill với references/templates, và harness validation. Hai scenario design-only thực tế tạo 8 candidate cho Login excerpt (1 exploratory) và 8 cho Library REST API (2 exploratory); structure validator PASS. Không gọi HTTP, không thêm execution record và không làm thay Human Audit.
- **Affected paths:** `ai-test-generator/`, `report/g6_ai_test_generator.md`, `report/G6_MANUAL_ACTIONS.md`, main report, README và audit records. **Human review:** PENDING HUMAN REVIEW.

## I044 — Complete G7 final audit, report and pre-submission package

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Audit nghiêm ngặt theo đề gốc, hoàn thiện report/PDF/AI Critique/audit/README/git log/self-assessment/manual actions và tạo draft ZIP, không giả lập evidence còn thiếu.
- **Kết quả:** Đã đối chiếu rubric, ledger 121 records, G4--G6 artifacts và PDF source; tạo Final Rubric Audit, AI-assisted critique 231 từ để sinh viên review, self-assessment 078/100, manual action list tập trung, Git log và ba PDFs. Manual screenshot, Issue, remote CI and student-drawn diagram vẫn PENDING; pre-submission ZIP được gắn rõ DRAFT.
- **Affected paths:** final reports, LaTeX/PDF, README, git log, audit records và draft ZIP. **Human review:** PENDING HUMAN REVIEW.

## I045 — Final student assistance: GitHub access, CI, Issues and public-readiness checks

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Yêu cầu:** Tiếp tục closure sau khi sinh viên xác minh repository private/admin/push/no Issues; kiểm tra CLI/network, secrets/CI/Issues, sensitive data và cập nhật manual actions/rubric.
- **Kết quả:** CLI keyring token vẫn invalid và API bị proxy `127.0.0.1:9` chặn, nên không truy xuất/ghi secrets, Issues hay Actions từ sandbox. Đã đọc workflow, xác nhận names/required secrets, scan current tree không thấy token `ghp_`/`github_pat_`, và cập nhật exact external- PowerShell/browser steps. Không claim remote run, Issue hay screenshot.
- **Affected paths:** `FINAL_STUDENT_ACTIONS.md`, `report/FINAL_RUBRIC_AUDIT.md`, audit records. **Human review:** PENDING HUMAN REVIEW.

## I046 — Remote CI repair and verified GitHub bug publication

- **Thời điểm:** 2026-12-02 (Asia/Saigon, UTC+07:00)
- **Kết quả:** GitHub CLI remote access xác nhận repo private/Admin. Remote logs chứng minh initial CI failure là missing SUT checkout; commit `ee68069` clone pinned SUT. Passing demo run `46892087410` SUCCESS. Regression `46892087538` still infrastructure failure because two secrets are empty. Six verified, redacted Issues #1--#6 were published; screenshots remain student action.
- **Affected paths:** CI workflows, G4 bug report, G5/manual actions, audit records. **Human review:** PENDING HUMAN REVIEW.

## I047 — Remote regression execution after repository-secret provisioning

- **Thời điểm:** 2026-12-02 20:42:53 Asia/Saigon (UTC+07:00)
- **Prompt người dùng (đã lược bỏ secret):** Sinh viên xác nhận đã cấu hình `HW06_CI_ADMIN_EMAIL` và `HW06_CI_ADMIN_PASSWORD`; yêu cầu trigger `HW06 CI Official Regression` trên `master`, kiểm tra run/log/artifact thật, xác minh Admin fixture, ba Newman suites, Student-ID header, phân biệt infrastructure với normative assertion failure, cập nhật report/audit/rubric, commit/push và tiếp tục manual deliverables. Ràng buộc: không đọc/in/ghi secrets, không sửa SUT/vô hiệu hóa assertions/Issue trùng lặp và không làm lại G0--G7.
- **Công cụ:** Codex terminal + GitHub CLI; GitHub Actions API/artifact download; không gửi secret đến AI tool.
- **Kết quả / phản hồi cuối:** Triggered regression [46894041552](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552) at `2d2e65a`. All infrastructure steps, fixture creation, seeded Admin login and artifact upload succeeded. All three Newman suites ran: Login 17/17 assertions pass; Checkout 4/6 pass; Admin 1/2 pass. Workflow failure is the final normative assertion gate with `login_exit=0`, `checkout_exit=1`, `admin_exit=1`, not infrastructure. Reports/manual screenshot instructions were updated without secret/JWT values; pending items remain student screenshots, diagram, UI-only checks and final packaging.
- **Affected paths:** `report/g5_ci_cd_integration.md`, `FINAL_STUDENT_ACTIONS.md`, `report/FINAL_RUBRIC_AUDIT.md`, `report/main_report.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`.
- **Human review:** PENDING HUMAN REVIEW; real CI observations do not change Human Audit decisions or formal specification oracles.

## I048 — Follow-up public-readiness token pattern scan

- **Thời điểm:** 2026-12-02 Asia/Saigon (UTC+07:00)
- **Prompt người dùng (ngữ cảnh tiếp tục):** Tiếp tục xử lý các manual deliverables độc lập sau khi CI remote đã được xác minh, không tạo evidence giả hoặc tự chuyển repository sang public.
- **Công cụ:** Codex terminal; read-only Git history/current-tree regex scan.
- **Kết quả / phản hồi cuối:** Đã quét mọi reachable Git commit và submission tree hiện tại; không có match GitHub token, AWS key hay JWT-shaped value. Đây chỉ là pattern scan; repository vẫn private và việc review Settings/đổi visibility thuộc sinh viên.
- **Affected paths:** `report/FINAL_RUBRIC_AUDIT.md`, `FINAL_STUDENT_ACTIONS.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`.
- **Human review:** PENDING HUMAN REVIEW.

## I049 — Final closure: screenshot validation, CI evidence integration and manual guidance

- **Thời điểm:** 2026-12-03 Asia/Saigon (UTC+07:00)
- **Prompt người dùng (tóm tắt, không chứa secret):** Kiểm tra/tích hợp 10 screenshot thật, tải/redact CI artifact, verify header cả ba suite, chuẩn bị lệnh Newman/UI/diagram guidance, hiển thị AI Critique, review security, cập nhật self-assessment và chỉ final-package khi mandatory deliverable đủ.
- **Công cụ:** Codex terminal, GitHub CLI artifact download, local image inspection; no credential/JWT sent to AI.
- **Kết quả / phản hồi cuối:** Ten screenshots are readable and match verified Actions/Issues; remote artifact was copied with second-pass redaction; all three Newman JSON reports passed Student-ID verification (15/6/4). Workflow now verifies all three reports. Reports/self-assessment were synchronized; old plaintext test-password mentions were redacted. A local helper prompts credentials hidden for the student's own Newman screenshot. Final packaging is deferred because required student diagram, local console evidence, critique confirmation and PDF/ZIP review do not yet exist.
- **Affected paths:** CI workflow/helpers, `test-execution/g5/evidence/remote-ci/46894041552/`, screenshots, G4/G5/final reports, self-assessment, README, AI Audit/AI-02.
- **Human review:** PENDING HUMAN REVIEW. No Human Audit or UI result was inferred.

## I050 — Repair and verified creation of local C-REM-04 fixture

- **Thời điểm:** 2026-12-03 13:27:29 Asia/Saigon (UTC+07:00)
- **Prompt người dùng:**

  > Script tạo fixture C-REM-04 bị lỗi sau khi nhập đầy đủ credentials:
  >
  > - SyntaxError: Unexpected token tại JSON.parse().
  > - prepare_c_rem_04_fixture.js:15:9.
  > - create_and_verify_c_rem_04_fixture.ps1:37.
  > - Fixture builder failed; no verification was performed.
  >
  > Hãy:
  >
  > 1. Kiểm tra encoding và nội dung JSON được truyền từ PowerShell sang Node.js, đặc biệt UTF-8 BOM.
  > 2. Sửa PowerShell để ghi UTF-8 không BOM và xử lý BOM khi đọc JSON nếu cần.
  > 3. Kiểm tra serialization bằng synthetic credentials trước khi chạy thật.
  > 4. Bảo đảm không ghi password hoặc JWT vào logs.
  > 5. Chạy lại fixture creation và xác minh order tồn tại bằng Admin API.
  > 6. Cung cấp Order ID và mở đúng trang Admin Orders để tôi chụp ảnh.
  >
  > Không reset database, không sửa SUT, không yêu cầu tôi chạy lại toàn bộ Newman suite.
  >
  > Chỉ yêu cầu tôi nhập credentials lại nếu thực sự cần thiết.

- **Công cụ:** Codex terminal; local PowerShell/Node helper; không in hoặc gửi password/JWT cho AI.
- **Kết quả / phản hồi cuối:** Đã xác nhận file environment cũ có UTF-8 BOM, cập nhật Node để loại BOM khi đọc và PowerShell để ghi UTF-8 không BOM cho file mới; synthetic serialization PASS. Reused ignored local environment nên không yêu cầu nhập lại credential. Khởi động lại chỉ `server.js` (không chạy `database.js`, không reset SQLite), tạo C-REM-04 qua API, rồi Admin Orders API xác minh order ID `1` với marker `<b>HW06-REM-04</b>`. Admin UI local được mở tại `http://127.0.0.1:5174`; UI observation vẫn thuộc sinh viên.
- **Affected paths:** `test-execution/g4/scripts/prepare_c_rem_04_fixture.js`, `test-execution/g4/scripts/create_and_verify_c_rem_04_fixture.ps1`, `test-execution/g4/evidence/local-c-rem-04-fixture.json`.
- **Human review:** PENDING HUMAN REVIEW; chỉ API verification được xác nhận, không suy diễn UI rendering.

## I051 — Corrected no-reset Newman screenshot session

- **Thời điểm:** 2026-12-03 13:36 Asia/Saigon (UTC+07:00)
- **Prompt người dùng (tóm tắt):** Sửa runner screenshot do Newman báo không tìm thấy reporter `cli json htmlextra`; yêu cầu truyền reporter như một argument có dấu phẩy, kiểm tra installation, phân biệt infrastructure/normative failure, chỉ verify/redact/mở browser khi JSON/HTML tồn tại, chạy thật không reset database và giữ terminal mở để chụp hai ảnh.
- **Công cụ:** Codex terminal; local PowerShell/Newman 6.2.3/htmlextra 1.23.1; không in hoặc gửi password/JWT cho AI.
- **Kết quả / phản hồi cuối:** Xác nhận lỗi đầu là infrastructure, chưa chạy HTTP request. Runner truyền đúng `--reporters "cli,json,htmlextra"`, kiểm tra file JSON/HTML trước bước hậu xử lý, và chỉ khởi động `server.js` (không `database.js`). Lượt Newman thật tạo JSON/HTML failure-only đã redact: 9 requests, 11 assertions, 7 PASS, 4 FAIL; verifier xác nhận `X-Student-Id` 9/9. Terminal và HTML report được mở để sinh viên chụp `g4_newman_console.png` và `g4_core_failures.png`.
- **Affected paths:** `test-execution/g4/scripts/run_official_newman_screenshot.ps1`, `test-execution/g4/evidence/local-newman-screenshot/20261203-133600/official.json`, `test-execution/g4/evidence/local-newman-screenshot/20261203-133600/official-failures.html`.
- **Human review:** PENDING HUMAN REVIEW; 4 failed assertions là actual execution observations, không tự kết luận toàn bộ là specification defect.

## I052 — FINAL G4 evidence closure

- **Thời điểm:** 2026-12-03 Asia/Saigon (UTC+07:00)
- **Prompt người dùng (tóm tắt):** Kiểm tra/integrate local Newman và C-REM-04 screenshots, đối chiếu số liệu 9/11/7/4/840, kết luận safe rendering theo fixture/API/UI/source, cập nhật ledger/workbook/report/Issue khi có căn cứ; đóng G4/G5 trung thực; hướng dẫn sơ đồ tự vẽ; hiển thị AI Critique, cập nhật self-assessment/security và liệt kê deliverable còn thiếu.
- **Công cụ:** Codex terminal, local image inspection, GitHub CLI Issue API; không đưa credential/JWT vào AI/log.
- **Kết quả / phản hồi cuối:** `g4_header_verification.png` và C-REM-04 UI image readable; two requested filename images were absent. Actual local JSON reports 9 requests, 11 assertions, 7 PASS/4 FAIL, 840 ms; header verifier confirms 9/9. C-REM-04 input `<b>HW06-REM-04</b>` rendered as HTML in Admin UI and direct `dangerouslySetInnerHTML` corroborates it; Issue #7 was published under FR-18/SEC-04 without claiming XSS execution. Ledger totals became 57 PASS/16 FAIL/45 exploratory/2 duplicate/1 blocked. Workbook update was not claimed because Excel COM could not open it in this environment; no destructive rewrite was attempted.
- **Affected paths:** G4 evidence/ledger/screenshots/scripts; G4 closure/bug/main/final-action/rubric/self-assessment/README; AI Audit/AI-02/prompt log.
- **Human review:** PENDING HUMAN REVIEW; final submission remains blocked by student-owned diagram, critique confirmation, final PDF visual review/ZIP, and possibly the absent separate core-failure screenshot.

## I053 — Workbook reconciliation and diagram-guide hardening

- **Thời điểm:** 2026-12-03 Asia/Saigon (UTC+07:00)
- **Prompt người dùng (tóm tắt, không chứa secret):** Dùng Python/openpyxl thay Excel COM để backup và đồng bộ workbook theo unified ledger 57/16/45/2/1/121; kiểm tra ảnh `issue_7.png`/Newman console, mở HTML failure report có sẵn, và làm rõ termination/Human Audit/Human Extension trong hướng dẫn sơ đồ. Không chạy lại suite, không tạo evidence giả.
- **Công cụ:** Python 3.12 + `openpyxl` 3.1.5, ZIP/OOXML inspection, local filesystem và browser open; không đọc password/JWT.
- **Kết quả / phản hồi cuối:** Đã tạo backup cục bộ trước ghi; phát hiện `workbook.xml` tham chiếu `rId29` nhưng thiếu relationship tới `sheet27.xml`, rồi phục hồi đúng quan hệ đã tồn tại về mặt worksheet. Workbook mở/lưu/mở lại thành công với 27 sheets; `G4 Final Execution` khớp 57 PASS, 16 FAIL, 45 EXPLORATORY, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED = 121. C-REM-04 được đồng bộ ở các execution fields có tồn tại, không đổi G3 Human Audit/AI baseline. `issue_7.png`, `g4_newman_console.png` và `g4_core_failures.png` chưa tồn tại tại thời điểm kiểm tra; HTML failures thật đã được mở. Hướng dẫn student-drawn diagram đã thêm bounded termination và vị trí Human Audit/Human Extension.
- **Affected paths:** workbook consolidation, `test-execution/g4/scripts/sync_g4_workbook.py`, `report/g4_evidence_closure.md`, `ai-test-generator/diagram_drawing_guide.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`.
- **Human review:** PENDING HUMAN REVIEW. Không có screenshot, critique confirmation, PDF review hoặc ZIP nào bị tự xác nhận.

## HW06-I054 — Consolidate final academic report

- **Thời điểm:** 2026-12-03 14:50:00 Asia/Saigon (UTC+07:00)
- **Công cụ / mô hình:** OpenAI Codex; XeLaTeX/MiKTeX; local filesystem inspection.
- **Prompt người dùng (tóm tắt trung thực; prompt gốc được gửi qua pasted attachment):** Consolidate HW06 thành một báo cáo học thuật chính duy nhất bằng tiếng Việt, đồng bộ số liệu authoritative từ G1–G7, tạo cặp Markdown/PDF dưới 30 trang, giữ nguyên artifacts trung gian và AI/Audit logs, không chạy lại API/SUT và không tạo evidence giả.
- **Kết quả / phản hồi cuối:** Tạo `report/23120252_HW06_API_Testing_Report.md` và LaTeX source `report/latex/final_consolidated_report.tex`; render thành công `report/23120252_HW06_API_Testing_Report.pdf` bằng XeLaTeX (A4, 13 trang, kiểm tra trực quan các trang đại diện). Báo cáo dùng ledger 57/16/45/2/1/0 = 121, 105 AI records, 15 accepted Human Extension và 1 blocked candidate; nêu rõ STATUS PARTIAL và các manual deliverables còn thiếu. Không chạy API, không sửa SUT, không tạo screenshot/evidence mới.
- **Affected paths:** `report/23120252_HW06_API_Testing_Report.md`, `report/latex/final_consolidated_report.tex`, `report/latex/build_final/`, `report/23120252_HW06_API_Testing_Report.pdf`, `ai/prompt_log.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`.
- **Human review:** PENDING HUMAN REVIEW; sinh viên cần xác nhận nội dung báo cáo, AI Critique, diagram và packaging cuối.

## HW06-I055 — Hợp nhất toàn văn Markdown và PDF

- **Thời điểm:** 2026-12-03 15:03:30 Asia/Saigon (UTC+07:00).
- **Công cụ / mô hình:** OpenAI Codex; Python, ReportLab, PyMuPDF. Không có thông tin model ID cụ thể.
- **Prompt người dùng (nguyên văn):**

> thêm toàn bộ cái file md thành 1 báo cáo thống nhất, tôi chỉ đc noop 1 filew pdf và 1 file md

- **Phản hồi cuối (nguyên văn):**

Đã gộp **69 tài liệu Markdown và 15 ảnh evidence** vào một báo cáo đầy đủ, gồm test cases, AI Audit, AI Critique và prompt log.

Hai file để bạn lấy:

- [Báo cáo PDF](D:/HCMUS/KCPM/HW6/23120252_HW06_AI_API_000/report/23120252_HW06_API_Testing_Report.pdf)
- [Báo cáo Markdown](D:/HCMUS/KCPM/HW6/23120252_HW06_AI_API_000/report/23120252_HW06_API_Testing_Report.md)

Các file nguồn vẫn được giữ nguyên. Báo cáo dài vì chứa toàn văn, không chỉ tóm tắt. Việc gộp file không thay thế phần sơ đồ sinh viên tự vẽ và xác nhận AI Critique còn thiếu.

- **Affected paths:** Cặp báo cáo trên; `report/latex/build_complete_report.py`; `report/latex/check_complete_report.py`; `ai/prompt_log.md`; `ai/AI_Audit_Report.md`; `ai/AI-02_AI_Audit_Report_Working.docx`; `.gitignore`.
- **Phạm vi:** Hợp nhất toàn văn 69 nguồn Markdown (loại chính output để tránh tự lặp) và nhúng 15 ảnh hiện có; không chạy API, không thay đổi verdict/test baseline, không tạo execution evidence. Bảng rộng trong PDF được typeset thành bản ghi có nhãn cột; Markdown bảo toàn bảng.
- **Human review:** PENDING HUMAN REVIEW; không tự xác nhận AI Critique hoặc student-drawn diagram.

## HW06-I056 — Biên tập lại báo cáo học thuật chính dưới 29 trang

- **Thời điểm:** 2026-12-03 Asia/Saigon (UTC+07:00).
- **Prompt người dùng (nguyên văn, không chứa secret):**

> Viết lại hoàn toàn báo cáo chính HW06. Bản hiện tại dài 348 trang do ghép nguyên văn tài liệu nguồn, không đáp ứng yêu cầu. Đọc toàn bộ tài liệu nguồn, chọn lọc và tổng hợp nội dung quan trọng theo rubric; viết bằng tiếng Việt, giữ thuật ngữ English; không sao chép toàn văn Markdown, prompt log, checkpoint, raw log hoặc toàn bộ test cases. Tạo báo cáo 22–26 trang, tối đa 29 trang A4, với bìa, mục lục, Chương 1–10, tài liệu tham khảo và danh mục evidence; dùng font Times New Roman 12 pt, giãn dòng 1.15, bảng hàng/cột thực, ảnh có caption. Chỉ tạo cặp `23120252_HW06_API_Testing_Report.md` và `.pdf`, build PDF, kiểm tra trực quan từng trang và không chạy lại tests.

- **Yêu cầu tiếp theo:** `tiếp tục`.
- **Công cụ / mô hình:** OpenAI Codex; Python 3.12, ReportLab, PyMuPDF, openpyxl; kiểm tra ảnh cục bộ; không chạy API/SUT, không tạo evidence mới.
- **Kết quả / phản hồi cuối:** Biên tập lại thành báo cáo chọn lọc 25 trang A4, gồm đúng các chương bắt buộc và số liệu mới nhất từ unified ledger/workbook (57 PASS, 16 FAIL, 45 EXPLORATORY, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED, tổng 121). PDF dùng Times New Roman 12 pt, leading 13.8 pt, bìa không header/footer/số trang, logo giữ tỷ lệ 4.3 cm; bảng được render thành hàng/cột và ảnh minh chứng được caption. Build/check pass: 25 trang, không có overflow/replacement character, 34 case IDs được dẫn chiếu đều tồn tại trong ledger, remote/local statistics được đối chiếu, critique draft 229 từ. Đã xem trực quan đủ 25 trang; ô bảng Admin có chữ `EXPLORATORY` được sửa để không ngắt từ. Tài liệu nguồn, evidence và deliverables độc lập vẫn được giữ riêng trong repository; chưa tự xác nhận diagram, AI Critique hoặc submission ZIP.
- **Artifacts:** `report/23120252_HW06_API_Testing_Report.md`, `report/23120252_HW06_API_Testing_Report.pdf`, `report/latex/build_complete_report.py`, `report/latex/check_complete_report.py`, `report/latex/complete-build/academic-validation.json`, `report/latex/complete-build/academic-content-check.json`, `ai/prompt_log.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`.
- **Human review:** PENDING HUMAN REVIEW; sinh viên cần kiểm tra cặp báo cáo, AI Critique, student-drawn diagram và đóng gói submission theo đề.

## HW06-I057 — Kiểm tra và đóng gói bản nộp

- **Công cụ:** OpenAI Codex.
- **Thời điểm bắt đầu ghi nhận:** 2026-12-03, khoảng 16:16 (giờ Việt Nam).
- **Prompt của sinh viên:** Hiện tại tôi đang thực hiện làm báo cáo, agent trên máy tui làm chưa vừa ý, mục lục chưa chuyên nghiệp phải auto mục lục mới được, ngoài ra logo trường ở trang bìa cần to hơn, bạn check lại nội dung tất cả file trong folder md để tóm tắt những nội dung phải có trong report. File nộp chỉ cần có file report chính nên nội dung phải đủ từ các quá trình làm (bạn làm xong tự đánh giá phải 9+ mới đượqc pass). Ngoài ra, cũng không nên viết dài dòng, kiểm soát độ dài báo cáo dưới 50 trang là được. Sau khi làm xong thì tạo 1 folder khác tên là submisson chứa tất cả những file mà đề yêu cầu, bạn cần đọc lại đề để biết, đối với report mỗi bản chỉ cần có pdf và md của chính nó là được khong cần đem cả dự án latex hay mã nguồn sut vào nhé. Mọi thứ đã ở trên nhánh master, tuy nhiên nếu phát hiện thiếu sót mà không thể làm thì cứ làm những việc có thể, cuối cùng báo lại tôi trong phần kết quả.
- **Output:** Đồng bộ từ master, biên tập Markdown/PDF, tạo mục lục liên kết theo số trang thực, tăng kích thước logo, đối chiếu workbook và ledger, tập hợp artifacts theo §14 và ghi các yêu cầu chưa đạt trong README. Dùng lại ảnh và kết quả có sẵn, giữ 89/100 theo mức bằng chứng hiện tại. Phiên này chưa có xác nhận mới của sinh viên về critique hay sơ đồ.

## HW06-I058 — Xóa nhãn AI-generated khỏi sơ đồ G6

- **Thời điểm:** 2026-12-03 Asia/Saigon (UTC+07:00).
- **Prompt người dùng:** Chỉnh phần nộp `ai-test-generator`, xóa các thông báo dùng AI vì sinh viên tự vẽ sơ đồ.
- **Kết quả:** Cập nhật README, `g6-diagram-reference.md` và `diagram_drawing_guide.md` để ghi provenance sinh viên; giữ nguyên Mermaid/pseudocode và nội dung kỹ thuật của reusable Skill.
- **Human review:** PENDING HUMAN REVIEW.

## HW06-I059 — Bổ sung sơ đồ G6 do sinh viên cung cấp

- **Thời điểm:** 2026-12-03 Asia/Saigon (UTC+07:00).
- **Prompt người dùng:** Thêm `so do g6.png` vào submission `23120252_HW06_AI_API_089` và xóa các thông báo nói sơ đồ được AI tạo.
- **Kết quả:** Đã thêm ảnh vào `23120252_HW06_AI_API_089/ai-test-generator/g6_diagram_student.png`, liên kết từ README và `g6-diagram-reference.md`, đồng thời cập nhật hướng dẫn provenance. Không tạo hoặc chỉnh sửa hình ảnh.
- **Human review:** PENDING HUMAN REVIEW; sinh viên cần kiểm tra ảnh trong ZIP cuối.
- **Human review:** PENDING HUMAN REVIEW; sinh viên cần kiểm tra cặp báo cáo, AI Critique, student-drawn diagram và đóng gói submission theo đề.

## HW06-I060 — Final correction, evidence reconciliation và submission packaging

- **Ngày:** 2026-12-03 Asia-Saigon (UTC+07:00).
- **Prompt người dùng:** Hoàn tất correction/submission closure từ repository hiện tại; đối chiếu authoritative ledger, workbook, bug reports, CI evidence, student-drawn diagram, AI Critique, bảo mật repository và tạo ZIP đúng naming convention; không rerun G0–G7, không tạo evidence giả, không tự xác nhận thay sinh viên.
- **Công cụ:** OpenAI Codex; Python 3.12, openpyxl, PyMuPDF/fitz, XeLaTeX; kiểm tra file cục bộ. Không thực thi API/SUT trong lượt này.
- **Kết quả:** Xác minh ledger 121 records (57 PASS, 16 FAIL, 45 EXPLORATORY OBSERVATION, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED); workbook được đồng bộ sheet `Final Test Results` 121 dòng và `Summary`; biên dịch/kiểm tra main report 22 trang, AI Audit PDF 1 trang và AI Critique PDF 1 trang; đồng bộ artifacts sang submission tree; giữ ảnh G6 do sinh viên cung cấp và các ảnh Newman/Issue đã có.
- **Controls:** Không sửa SUT, không rerun test, không sinh evidence, không đưa credentials/JWT vào gói; AI Critique vẫn là bản nháp chờ sinh viên xác nhận; quyền truy cập public/remote push phải được xác minh bên ngoài sandbox.
- **Human review:** PENDING HUMAN REVIEW; cần kiểm tra lại ZIP cuối, accessibility của repository và xác nhận AI Critique trước khi tuyên bố submission ready.
