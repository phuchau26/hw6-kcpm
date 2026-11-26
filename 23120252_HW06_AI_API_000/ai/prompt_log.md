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
