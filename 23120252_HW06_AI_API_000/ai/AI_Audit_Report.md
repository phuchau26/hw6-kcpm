# AI Audit Report — HW06

## Khai báo

Sinh viên sử dụng OpenAI Codex để chuẩn bị workspace, phân tích G1.2/G1.3 và chuẩn hóa tài liệu/audit trail. Mọi artifact do AI hỗ trợ dưới đây là **PENDING HUMAN REVIEW** cho đến khi sinh viên tự đánh giá VALID, INVALID hoặc INCOMPLETE.

## Artifact review register

| Artifact ID | Đường dẫn | AI contribution | Trạng thái review | Lý do / hiệu chỉnh của sinh viên |
| --- | --- | --- | --- | --- |
| ART001 | `report/api_specification_analysis.md`; `report/main_report.md` | Phân tích API Contract G1.2 chỉ dựa trên specification và SRS; không thực thi API. Xem `HW06-I001` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần kiểm tra citations và các điểm AMBIGUOUS/UNSPECIFIED trước khi dùng làm test oracle. |
| ART002 | `report/business_rules_security_analysis.md`; `report/main_report.md` | Phân tích G1.3: Business Rules, State Transition, Security mapping và ambiguity register. Xem `HW06-I002` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần xác nhận các quyết định mở, đặc biệt `total_amount`, `shipping → canceled` và credential Admin. |
| ART003 | `skills/hw06-ai-session-log/`; `ai/`; `report/main_report.md` | Thiết lập cơ chế ghi nhận AI theo HW06, copy AI-02 form sạch và chuyển main report sang tiếng Việt. Xem `HW06-I003` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review quy ước ghi log và bản dịch trước khi áp dụng cho artifact tiếp theo. |
| ART004 | `report/test_coverage_matrix.md`; `report/main_report.md` | Lập G1.4 Test Coverage Matrix, mapping rule/security/parameter, allocation 35 test case dự kiến cho mỗi API và oracle limitations. Xem `HW06-I004` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review phân bổ, condition không trùng lặp và mọi condition AMBIGUOUS/UNSPECIFIED trước G1.5. |
| ART005 | `test-cases/23120252_login_ep_bva_ai_generated.md`; `report/main_report.md` | G2.1.1 AI-generated Login EP/BVA: input domains, partitions, boundary có căn cứ và 14 test cases PENDING. Xem `HW06-I005` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần Human Audit từng test case, đặc biệt mọi oracle AMBIGUOUS/UNSPECIFIED, trước khi thực thi. |
| ART006 | `test-cases/23120252_login_state_transition_ai_generated.md`; `report/main_report.md` | G2.1.2 AI-generated Login State Transition: state model, 7 transitions, 9 sequence test cases và duplicate analysis với G2.1.1. Xem `HW06-I006` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review model-only states và các oracle UNSPECIFIED về reset counter, lockout request và post-expiry trước khi thực thi. |
| ART007 | `test-cases/23120252_login_security_ai_generated.md`; `report/main_report.md` | G2.1.3 AI-generated Login Security: Security Requirements Identification, 8 security risks, 8 test cases và duplicate analysis. Xem `HW06-I007` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review mọi supplementary-risk oracle, đặc biệt incoming JWT, response/token disclosure và injection payload, trước khi thực thi. |
| ART008 | `test-cases/23120252_login_schema_validation_ai_generated.md`; `report/main_report.md` | G2.1.4 AI-generated Login Schema Validation: response-contract analysis, partial schema, 3 grounded test cases, summary và duplicate analysis. Xem `HW06-I008` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review partial-schema boundaries và mọi gap UNSPECIFIED trước execution; không có formal Login response schema để validate đầy đủ. |
