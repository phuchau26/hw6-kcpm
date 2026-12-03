# HW06 – API Testing

**Sinh viên:** Nguyễn Phúc Hậu (23120252)  
**Môn học:** Kiểm thử phần mềm  
**SUT:** EShop, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`  
**Base URL thực thi:** `http://localhost:3000`  
**Ngày tổng hợp:** 03/12/2026

## Tóm tắt và trạng thái

Báo cáo này là bản tổng hợp học thuật duy nhất cho HW06. Các tài liệu G1–G7 chi tiết, test case gốc, workbook, log và evidence vẫn được bảo toàn để truy xuất. Báo cáo không thay thế các artifact bắt buộc độc lập như AI Audit, AI Critique, Postman/Newman reports, CI/CD reports và Git log.

**STATUS: PARTIAL – hồ sơ kỹ thuật và evidence thực thi đã được tổng hợp, nhưng student-drawn diagram, student confirmation cuối cho AI Critique, visual PDF review và official ZIP vẫn là deliverables cần hoàn tất trước khi nộp.** Không có claim PASS nào được tạo chỉ từ kế hoạch hoặc từ observed behavior không có oracle.

Các API được chọn chính thức:

| Pool | Requirement | API |
|---|---|---|
| A | FR-02 | `POST /api/login` |
| B | FR-08 | `POST /api/checkout` |
| C | FR-18 | `PUT /api/admin/orders/:id/status` |

## 1. Phạm vi, nguồn và phương pháp

Nguồn normative gồm đề HW06 trong `De/`, API specification, SRS, FR-02/07/08/10/12/18 và SEC-01…SEC-07 trong EShop SUT. Implementation chỉ được dùng để chuẩn bị fixture, quan sát runtime và xác minh defect sau khi có requirement basis; không được dùng thay specification.

Quy trình áp dụng: (1) contract/business/security analysis; (2) coverage matrix; (3) AI generation theo EP/BVA, state transition, security và schema; (4) duplicate/oracle review; (5) Human Audit và Human Extension; (6) Newman/auxiliary execution; (7) CI/CD và evidence reconciliation. Mọi request, kể cả setup và verification, dùng header `X-Student-Id: 23120252`.

Các ambiguity được giữ nguyên xuyên suốt: requiredness và error contract chưa đầy đủ; `total_amount` client gửi so với server-derived; initial order status; `shipping → canceled`; same-state/replay/idempotency; lockout counter reset/expiration; JWT claims/revocation; Checkout/Admin response schema; rollback/atomicity và UI rendering semantics.

## 2. Contract, business rules và security analysis

G1 xác định contract, tham số, precondition/postcondition và traceability trong [API specification analysis](api_specification_analysis.md) và [Business Rules & Security](business_rules_security_analysis.md). Nguyên tắc chính:

| API | Contract/business focus | Security focus |
|---|---|---|
| Login | credential input; failed-attempt/lockout model chỉ definitive ở phần specification nêu rõ | authentication success chỉ với credential hợp lệ; không cấp usable token trái phép; không lộ password |
| Checkout | cart hợp lệ; order creation; total phải có nguồn gốc server nếu checkout được chấp nhận; cart clear là postcondition được kiểm tra khi có observable | JWT authentication, cross-account isolation, price tampering, replay/duplicate order và unauthorized side effect |
| Admin status | `:id`, status enum, allowed state transitions; FR-10/FR-18 state machine | Admin authorization, BFLA/BOLA, tampered JWT, unintended mutation và safe display trong Admin UI |

`SPECIFIED`, `AMBIGUOUS` và `UNSPECIFIED` được giữ tách biệt. Không có OpenAPI/Swagger hoặc formal response schema cho Checkout/Admin; Login chỉ có partial high-level success contract. Vì vậy schema validation không được tạo bằng cách suy diễn từ implementation.

## 3. AI generation, audit và test inventory

Coverage Matrix và các artifact G2 ban đầu tạo 94 AI-generated cases (Login 34, Checkout 30, Admin 30). G2 remediation bổ sung đúng 11 case độc lập (`L-REM-01`, `C-REM-01…05`, `O-REM-01…05`), đạt mục tiêu 35/API. Original baseline, corrected fields và audit history được giữ riêng trong [workbook consolidation](../test-cases/23120252_HW06_Test_Case_Consolidation.xlsx).

Human Audit đã được sinh viên xác nhận cho toàn bộ 105 AI-generated records. Human Extension có 15 accepted design cases (5/API); `C-HUM-03` là supplementary candidate BLOCKED vì thiếu controlled failure/rollback oracle. `C-REM-03` giữ trong history và cross-map với `C-SEC-07`, không double-count.

| Thành phần | Login | Checkout | Admin | Tổng |
|---|---:|---:|---:|---:|
| AI-generated | 35 | 35 | 35 | 105 |
| Accepted Human Extension | 5 | 5 | 5 | 15 |
| BLOCKED supplementary candidate | 0 | 1 | 0 | 1 |
| Inventory records | 40 | 41 | 40 | **121** |

Các artifact thiết kế chính: [Login cases](../test-cases/23120252_login_ep_bva_ai_generated.md), [Checkout cases](../test-cases/23120252_checkout_ep_bva_ai_generated.md), [Admin cases](../test-cases/23120252_admin_order_status_ep_bva_ai_generated.md), [gap/remediation cases](../test-cases/23120252_g2_remediation_ai_generated.md), [final G2 checkpoint](final_g2_checkpoint.md), [Human Audit confirmation](human_audit_confirmation.md) và [Human Extension consolidation](human_extension_consolidation.md).

Các lỗi AI được ghi nhận trong audit: thiếu security/business invariant (AI-F02), conditional assertion gây vacuous pass (AI-F05/F07), thiếu verification method và fixture independence (AI-F03/F11), duplicate detection chưa đủ (AI-F04), nhầm behavioral security với implementation verification (AI-F10), và thiếu unchanged-state/enum invariant (AI-F12).

## 4. Thực thi G4 và unified ledger

G4 chạy trên local EShop commit `85af3ba`. Newman dùng cho collection regression; auxiliary Node runner dùng cho raw-body, timing, concurrency và stateful orchestration khi Newman tuần tự không đủ. Đây là hai lớp evidence khác nhau, không được cộng requests thành test cases.

### 4.1 Execution evidence

Lượt local core mới nhất có **9 requests, 11 assertions, 7 PASS, 4 FAIL, 935 ms**. `verify_ci_evidence.js` xác nhận Student ID header trên cả 9 executions. JSON/HTML redact nằm tại `test-execution/g4/evidence/local-newman-screenshot/20261203-142317/official.{json,html}`; ảnh failure là `test-execution/g4/evidence/screenshots/g4_core_failures.png`. `g4_newman_console.png` hiện cần được phân biệt với ảnh HTML dashboard cũ và chỉ nên coi là console evidence sau khi ảnh đúng được thay thế/xác nhận.

Targeted runner ghi nhận 47 HTTP requests, 25 check groups, 19 PASS, 6 FAIL và 1 exploratory observation. Các check group cross-map nhiều Test Case ID nhưng setup/verification request không được tính là test case.

### 4.2 Defects có evidence

| Bug | Requirement basis | Actual result | Evidence/Issue |
|---|---|---|---|
| BUG-G4-01 | FR-08 | order lưu client `total_amount=1` thay vì server-derived total | Issue #3; targeted redacted JSON |
| BUG-G4-02 | FR-08 | cart còn item sau successful checkout | Issue #4; targeted redacted JSON |
| BUG-G4-03 | FR-12, SEC-03 | normal-user JWT cập nhật Admin order với HTTP 200 | Issue #5 |
| BUG-G4-04 | FR-10 | `canceled → delivered` được chấp nhận | Issue #6 |
| BUG-G4-05 | FR-02 | account bị khóa trước ngưỡng ba lần và còn unavailable sau 31 giây đo được | Issue #1 |
| BUG-G4-06 | SEC-01 | response/runtime làm lộ plaintext password | Issue #2 |
| BUG-G4-07 | FR-18, SEC-04 | Admin UI dùng HTML rendering cho marker shipping address | Issue #7; `c_rem_04_ui_safe_rendering.png` |

BUG-G4-07 chỉ chứng minh unsafe HTML rendering theo evidence UI/source; không tuyên bố đã thực hiện XSS exploit. Các Issue và ảnh được lưu trong `test-execution/g4/evidence/screenshots/`.

### 4.3 Reconciliation

Unified ledger hiện là nguồn số liệu authoritative:

| Disposition | Số record |
|---|---:|
| PASS | 57 |
| FAIL | 16 |
| EXPLORATORY OBSERVATION | 45 |
| DUPLICATE/CROSS-MAPPED | 2 |
| BLOCKED | 1 |
| NOT RUN | 0 |
| **Tổng** | **121** |

`EXPLORATORY` là observation, không phải PASS; `DUPLICATE/CROSS-MAPPED` giữ original IDs và không double-count executable coverage. `C-HUM-03` là BLOCKED. Workbook đã được repair bằng openpyxl, mở lại thành công và giữ 27 worksheets; sheet `G4 Final Execution` đồng bộ với ledger.

## 5. Postman/Newman và CI/CD

Collection dùng environment variables, request chaining, post-response assertions, collection-level pre-request header và JSON/HTML reporters. Core Newman evidence được redacted; không commit password, JWT hoặc secret.

G5 có hai remote runs thật:

| Run | Commit | Kết quả | Thống kê |
|---|---|---|---|
| [46892087410](https://github.com/phuchau26/hw6-kcpm/actions/runs/46892087410) | `ee68069` | PASS demonstration | Login 17/17 assertions pass |
| [46894041552](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552) | `2d2e65a` | FAIL do normative assertions | Login 17/17; Checkout 4/6; Admin 1/2 |

Regression run đã clone SUT pinned revision, reset DB, tạo fixture, chạy đủ ba Newman suites, upload artifact và chỉ fail ở final assertion gate. `verify_ci_evidence.js` kiểm tra độc lập `login.json`, `checkout.json` và `admin.json`; lần lượt 15, 6 và 4 requests đều có `X-Student-Id: 23120252`. CI screenshots nằm tại `test-execution/g5/screenshots/`; artifact đã redact nằm tại `test-execution/g5/evidence/remote-ci/46894041552/`. Chi tiết xem [G5 report](g5_ci_cd_integration.md).

## 6. G6 – AI test generator

G6 đã hoàn thành phần kỹ thuật design-only: [algorithm pseudocode](../ai-test-generator/algorithm_pseudocode.md), [diagram drawing guide](../ai-test-generator/diagram_drawing_guide.md), [reusable Agent Skill](../ai-test-generator/api-test-generation/SKILL.md), templates và hai validation scenarios trong [validation report](../ai-test-generator/validation_report.md). Generator có các quality gate cho traceability, duplicate, oracle, fixture, evidence và Human Audit/Human Extension.

Sơ đồ algorithm do sinh viên tự vẽ vẫn `PENDING STUDENT-DRAWN`; không sử dụng ảnh hoặc diagram giả. Video không phải deliverable bắt buộc đã được tạo. Vị trí dự kiến của sơ đồ sau khi sinh viên hoàn tất: `ai-test-generator/student-drawn-diagram.png` hoặc `.pdf`.

## 7. AI governance và audit trail

Mọi interaction HW06 được ghi trong [prompt log](../ai/prompt_log.md). Artifact changes được ghi trong [AI Audit Report](../ai/AI_Audit_Report.md) và working form [AI-02](../ai/AI-02_AI_Audit_Report_Working.docx). [AI Critique](AI_Critique.md) có 231 từ, nằm trong yêu cầu 200–300 từ, nhưng vẫn cần sinh viên đọc và xác nhận trước khi nộp. Original AI expected result và Human-corrected result được giữ ở các cột riêng trong workbook.

AI được dùng để hỗ trợ phân tích, generation, audit recommendation, automation và documentation; sinh viên chịu trách nhiệm xác nhận requirement, verdict, correction, evidence và final submission.

## 8. Hạn chế, self-assessment và deliverables còn thiếu

Self-assessment hiện tại là **089/100** (estimate, không phải điểm giảng viên): Login 28/30, Checkout 27/30, Admin 27/30, Generator 7/10. Không nâng lên 093 chỉ vì remote CI/Issues đã hoàn thành. Deductions còn lại phản ánh schema contract thiếu, `C-HUM-03` blocked, API-only observability, student diagram và final packaging.

Các mục cần hoàn tất trước khi nộp:

- Sinh viên tự vẽ và thêm algorithm diagram.
- Sinh viên review/xác nhận AI Critique.
- Xác nhận ảnh console Newman đúng là console (không dùng HTML dashboard thay thế) và visual review toàn bộ PDF.
- Đồng bộ PDF sau khi chèn evidence cuối, cập nhật README/FINAL_STUDENT_ACTIONS và kiểm tra sensitive data.
- Tạo, kiểm tra integrity và nộp official ZIP theo naming convention của đề.
- Repo hiện vẫn cần sinh viên tự xác minh visibility/accessibility theo yêu cầu đề; agent không tự đổi private/public.

## 9. Artifact index

| Nhóm | Artifact chính |
|---|---|
| Contract/business/security | `report/api_specification_analysis.md`, `report/business_rules_security_analysis.md`, `report/test_coverage_matrix.md` |
| Test cases/workbook | `test-cases/*.md`, `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx` |
| Execution/evidence | `test-execution/g4/`, `test-execution/g5/`, `test-execution/unified_execution_ledger.json` |
| CI/CD | `report/g5_ci_cd_integration.md`, `.github/workflows/`, `test-execution/g5/` |
| Generator | `ai-test-generator/` |
| Audit | `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md` |
| Independent critique | `report/AI_Critique.md`, `report/23120252_HW06_AI_Critique.pdf` |
| Git traceability | `git_log.txt` |

Các checkpoint report cũ vẫn được giữ để audit trail; báo cáo này là entry point học thuật duy nhất cho nội dung tổng hợp.

## 10. Kết luận

HW06 đã hoàn thành đầy đủ vòng đời thiết kế, audit, execution có kiểm soát, defect reporting, CI/CD và generator design ở mức evidence hiện có. Kết quả quan trọng nhất không phải số lượng test case mà là traceability, phân loại oracle, evidence per record và việc không biến ambiguity thành expected behavior. Hồ sơ hiện **PARTIAL** cho đến khi sinh viên hoàn tất diagram, AI Critique confirmation, visual PDF review và official ZIP; các blocker này được ghi nhận minh bạch và không được che bằng số liệu hoặc evidence giả.
