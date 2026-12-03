# HW06 — API Testing

**Mã bài tập:** HW06-AI

**Sinh viên:** Nguyễn Phúc Hậu — 23120252

**Môn học:** Kiểm thử phần mềm

**Trạng thái:** TODO — chỉ có bộ khung báo cáo

## 1. Phạm vi bài tập và môi trường

### 1.1 API được chọn

Sinh viên đã chính thức chọn các Backend API sau:

| Pool / yêu cầu | API |
| --- | --- |
| Pool A — FR-02 | `POST /api/login` |
| Pool B — FR-08 | `POST /api/checkout` |
| Pool C — FR-18 | `PUT /api/admin/orders/:id/status` |

### 1.2 G1.2 — Phân tích API Specification

Phân tích API Contract chỉ dựa trên specification nằm tại [api_specification_analysis.md](api_specification_analysis.md). Tài liệu phân biệt rõ SPECIFIED, AMBIGUOUS và UNSPECIFIED; không suy ra expected behavior từ implementation hiện tại của SUT.

### 1.3 G1.3 — Phân tích Business Rules và Security

Business Rules Matrix, State Transition Tables, Security Requirements Mapping và Specification Ambiguity Register nằm tại [business_rules_security_analysis.md](business_rules_security_analysis.md). Tài liệu kế thừa G1.2 và giữ nguyên mọi điểm chưa rõ để sinh viên review.

Hai bước phân tích này chưa tạo test case, chưa thực thi API, chưa tạo test data, test result hoặc evidence.

### 1.4 G1.4 — Test Coverage Matrix

Test Coverage Matrix, Requirement Coverage Summary, allocation 105 AI-generated test cases dự kiến và các oracle limitations nằm tại [test_coverage_matrix.md](test_coverage_matrix.md). Đây là Test Conditions, không phải test case chi tiết.

### 1.5 G2.1.1 — AI Test Case Generation: EP & BVA cho Login

Phân tích input domains, equivalence partitions, boundary values và 14 AI-generated Login test cases nằm tại [../test-cases/23120252_login_ep_bva_ai_generated.md](../test-cases/23120252_login_ep_bva_ai_generated.md). Tất cả giữ `Human Audit Verdict: PENDING`.

### 1.6 G2.1.2 — AI Test Case Generation: State Transition Testing cho Login

Phân tích Login/account lockout state model, State Transition Table, duplicate analysis với G2.1.1 và 9 AI-generated sequence test cases nằm tại [../test-cases/23120252_login_state_transition_ai_generated.md](../test-cases/23120252_login_state_transition_ai_generated.md). Các oracle về reset counter, request trong lockout và sau lockout expiration được giữ `AMBIGUOUS`/`UNSPECIFIED`; toàn bộ vẫn `Human Audit Verdict: PENDING`.

### 1.7 G2.1.3 — AI Test Case Generation: Security Testing cho Login

Security Requirements Identification, Security Risk Analysis, duplicate analysis với G2.1.1/G2.1.2 và 8 AI-generated security test cases nằm tại [../test-cases/23120252_login_security_ai_generated.md](../test-cases/23120252_login_security_ai_generated.md). SEC-01/SEC-05 được mapping, SEC-02 giữ `AMBIGUOUS`; không có API execution hay kết luận lỗ hổng. Tất cả vẫn `Human Audit Verdict: PENDING`.

### 1.8 G2.1.4 — AI Test Case Generation: Schema Validation cho Login

Response Contract Analysis, partial JSON Schema, coverage/duplicate analysis và 3 AI-generated schema test cases nằm tại [../test-cases/23120252_login_schema_validation_ai_generated.md](../test-cases/23120252_login_schema_validation_ai_generated.md). Specification chỉ hỗ trợ `200 OK`, JWT `token` và user information ở mức high-level; error schema, content type, nested user schema và JWT claims giữ `UNSPECIFIED`. Tất cả vẫn `Human Audit Verdict: PENDING`.

### 1.9 G2.2.1 — AI Test Case Generation: EP & BVA cho Checkout

Input-domain analysis, 14 equivalence partitions, BVA analysis không có boundary hợp lệ, 14 AI-generated Checkout cases và coverage/duplicate analysis nằm tại [../test-cases/23120252_checkout_ep_bva_ai_generated.md](../test-cases/23120252_checkout_ep_bva_ai_generated.md). `total_amount` reject hay ignore/recalculate giữ `AMBIGUOUS`; không có API execution và toàn bộ vẫn `Human Audit Verdict: PENDING`.

### 1.10 G2.2.2 — AI Test Case Generation: State Transition Testing cho Checkout

Checkout state model, 7 transition entries, 7 AI-generated sequence test cases, isolation strategy và duplicate analysis nằm tại [../test-cases/23120252_checkout_state_transition_ai_generated.md](../test-cases/23120252_checkout_state_transition_ai_generated.md). Chỉ cart clear sau observed successful checkout là postcondition có oracle; order creation/initial status, failure effects và replay giữ `UNSPECIFIED`. Toàn bộ vẫn `Human Audit Verdict: PENDING`.

### 1.11 G2.2.3 — AI Test Case Generation: Security Testing cho Checkout

Security Requirements Mapping, 10 security risks, price-tampering analysis, 9 AI-generated security cases và duplicate analysis nằm tại [../test-cases/23120252_checkout_security_ai_generated.md](../test-cases/23120252_checkout_security_ai_generated.md). SEC-02/05 áp dụng, SEC-04 giữ `AMBIGUOUS`; price tampering/replay được cross-map để không duplicate test case. Toàn bộ vẫn `Human Audit Verdict: PENDING`.

### 1.12 G2.2.4 — AI Test Case Generation: Schema Validation cho Checkout

Response Contract Analysis, Schema Constraint Matrix, duplicate analysis và Checkout Generation Summary nằm tại [../test-cases/23120252_checkout_schema_validation_ai_generated.md](../test-cases/23120252_checkout_schema_validation_ai_generated.md). Specification không định nghĩa Checkout response structure, status, headers, content type hay response fields; vì vậy không tạo JSON Schema hình thức và không sinh `C-SCH-*` test case thiếu oracle. Tổng Checkout vẫn 30 test case; chênh 5 so với allocation 35 được giữ là coverage gap, không được lấp bằng assertion tự suy diễn. Toàn bộ vẫn `Human Audit Verdict: PENDING`.

### 1.13 G2.3.1 — AI Test Case Generation: EP & BVA cho Admin Update Order Status

Input-domain analysis, 16 equivalence partitions, BVA not applicable và 10 AI-generated test cases cho `PUT /api/admin/orders/:id/status` nằm tại [../test-cases/23120252_admin_order_status_ep_bva_ai_generated.md](../test-cases/23120252_admin_order_status_ep_bva_ai_generated.md). Phân tích tách status ngoài enum khỏi invalid state transition; `:id` không bị giả định là positive integer. Không có boundary có căn cứ specification. Mọi status/schema/error handling chưa đặc tả, `shipping → canceled` và same-state/replay vẫn được giữ cho các bước sau; toàn bộ vẫn `Human Audit Verdict: PENDING`.

### 1.14 G2.3.2 — AI Test Case Generation: State Transition Testing cho Admin Update Order Status

State identification, đầy đủ ma trận 25 source-target pairs, 14 AI-generated sequence test cases, fixture/observability strategy và duplicate analysis nằm tại [../test-cases/23120252_admin_order_status_state_transition_ai_generated.md](../test-cases/23120252_admin_order_status_state_transition_ai_generated.md). Ma trận có 5 `VALID`, 14 `INVALID` và 6 `UNDETERMINED`; không suy diễn initial state, same-state/replay hay `shipping → canceled`. Tất cả 25 pairs có designed coverage, chưa có execution coverage; toàn bộ vẫn `Human Audit Verdict: PENDING`.

### 1.15 G2.3.3 — AI Test Case Generation: Security Testing cho Admin Update Order Status

Security Requirements Identification, 10 security risks, Authorization Matrix, 6 AI-generated security test cases và duplicate analysis nằm tại [../test-cases/23120252_admin_order_status_security_ai_generated.md](../test-cases/23120252_admin_order_status_security_ai_generated.md). SEC-02/03/05 áp dụng trực tiếp, SEC-04 chỉ áp dụng cho Admin UI display; Admin quản lý đơn của user khác theo FR-18 không bị gán là IDOR. Missing authentication, normal-user authorization, invalid transitions và replay được cross-map để không duplicate; toàn bộ vẫn `Human Audit Verdict: PENDING`.

### 1.16 G2.3.4 — AI Test Case Generation: Schema Validation cho Admin Update Order Status

Response Contract Investigation, Schema Constraint Matrix, duplicate analysis và Admin Generation Summary nằm tại [../test-cases/23120252_admin_order_status_schema_validation_ai_generated.md](../test-cases/23120252_admin_order_status_schema_validation_ai_generated.md). Không có endpoint response example, response convention, HTTP status, response field hay schema constraint đủ căn cứ; vì vậy không tạo JSON Schema và không sinh `O-SCH-*` case. Tổng Admin vẫn 30 cases, còn gap 5 so với allocation 35; gap được giữ minh bạch, không lấp bằng assertion tự suy diễn.

### 1.17 G2.4.1 — Global Coverage & Test Oracle Review

Global inventory xác minh 94 AI-generated test cases, duplicate analysis, requirement/oracle/automation review, schema-gap investigation và proposed gap-filling conditions nằm tại [global_generation_review.md](global_generation_review.md). Review không chỉnh sửa test case gốc, không tạo test case mới và không có execution evidence.

### 1.18 G2.4.2 — Schema Coverage Recovery

Independent contract review, feasibility matrix, proposed-contract register, characterization strategy và recovery opportunities nằm tại [schema_recovery_analysis.md](schema_recovery_analysis.md). Không có OpenAPI/Swagger hay response convention normative; implementation được ghi nhận chỉ là characterization candidate, không được dùng làm test oracle.

### 1.19 G2.4.3 — AI Test Case Gap Filling

Gap-filling review trực tiếp 94 case, đối chiếu 11 candidate, duplicate/oracle verification và inventory sau review nằm tại [gap_filling_review.md](gap_filling_review.md) và [artifact quyết định](../test-cases/23120252_gap_filling_ai_generated.md). Không có case mới được sinh vì mọi candidate đều trùng mục tiêu với case hiện có, thiếu fixture/observability hoặc thiếu specification-based oracle. Tổng vẫn 94; checkpoint có trạng thái `PARTIAL`, không dùng số lượng để thay thế chất lượng oracle.

### 1.20 Final G2 Checkpoint — Consolidation, Generation Freeze & Automation Readiness

Final bounded generation pass, workbook consolidation, readiness, oracle/coverage gaps và generation freeze nằm tại [final_g2_checkpoint.md](final_g2_checkpoint.md). Không có Test Case ID mới sau Decision Table/condition-combination review; 94 source cases được bảo toàn, với cột Human Audit/Correction và execution/evidence riêng trong workbook để G3 không ghi đè original expected result.

### 1.21 G3.1 — Human Audit Preparation

Human Audit workspace, tiêu chí review và Login Audit Batch 01 nằm tại [human_audit_preparation.md](human_audit_preparation.md) và workbook consolidation. Các field verdict/reason/correction vẫn do sinh viên quyết định; không có Human Audit, execution hay evidence do AI thực hiện.

### 1.22 G3.2 — Final Login AI-assisted Audit Recommendations

Đề xuất AI cho đủ 34 Login case, duplicate re-analysis và sáu AI limitations được lưu trong [human_audit_preparation.md](human_audit_preparation.md) và các worksheet `AI Login Recommendations`/`AI Login Limitations` của workbook consolidation. Mọi đề xuất vẫn `PENDING STUDENT CONFIRMATION`, không ghi vào Human Audit Verdict và không phải execution result.

### 1.23 G3.3 — Checkout AI-assisted Audit Recommendations

Đề xuất AI cho 30 Checkout case, cross-mapping duplicate và bốn limitations mới được lưu trong [human_audit_preparation.md](human_audit_preparation.md) và worksheet `AI Checkout Recommendations`/`AI Checkout Limitations`. Human Audit fields vẫn `PENDING`; không có API execution, evidence hoặc thay đổi AI-generated baseline.

### 1.24 G3.4 — Final Admin AI-assisted Audit và Global Consolidation

Admin recommendation, Global Audit Review 94 record, consolidated `AI-F01`…`AI-F13` và Human Extension Template nằm trong workbook consolidation; tóm tắt/mọi thay đổi duplicate disposition tại [human_audit_preparation.md](human_audit_preparation.md). Đây là AI-assisted review, không phải Human Audit, Human Extension, execution hay evidence.

### 1.25 G3.5 — Human Audit Confirmation

Sinh viên đã xác nhận 94 Human Audit decisions: 20 `VALID`, 1 `INVALID` và 73 `INCOMPLETE`. Chi tiết confirmation, correction, duplicate disposition `L-SCH-01` và blockers trước execution nằm tại [human_audit_confirmation.md](human_audit_confirmation.md). Không có execution/evidence; mọi test case gốc được bảo toàn.

### 1.26 G3.6.1 — Human Extension Preparation

Coverage gaps, reference material và câu hỏi định hướng để sinh viên tự thiết kế Human Extension nằm tại [human_extension_preparation.md](human_extension_preparation.md). Template trong workbook chỉ chứa 15 dòng trống (5/API); không có Human test case, execution hay evidence do AI tạo.

### 1.27 G3.6.2 — Human Extension Consolidation

15 candidate do sinh viên đề xuất với AI-assisted discussion/critique đã được consolidated trong workbook, với provenance, oracle, duplicate disposition và automation readiness riêng. Kết quả hiện `PARTIAL`: Login và Admin có 5 candidate có giá trị; Checkout có 4 và `C-HUM-03` giữ `BLOCKED` do thiếu controlled failure/rollback oracle. Chi tiết tại [human_extension_consolidation.md](human_extension_consolidation.md).

## 2. Chọn API và thiết kế kiểm thử

TODO: Hoàn thiện thiết kế kiểm thử sau khi sinh viên review G1.2 và G1.3.

## 3. Sinh test có hỗ trợ AI và human audit

TODO: Ghi nhận test case do AI sinh, human audit VALID / INVALID / INCOMPLETE, hiệu chỉnh và test case do sinh viên bổ sung.

## 4. Thực thi kiểm thử và kết quả

TODO: Chỉ bổ sung execution record thực tế, output Newman/Postman hoặc công cụ tương đương, test summary và bug reference xác thực.

## 5. Tích hợp CI/CD

TODO: Ghi nhận pipeline đã triển khai, các run thực tế, screenshot và link.

## 6. AI-driven API test generator

G6 đã hoàn thành phần kỹ thuật: reusable algorithm/pseudocode, Agent Skill generic, templates và validation design-only trên một EShop excerpt cùng một synthetic REST API. Sơ đồ do sinh viên tự vẽ vẫn `PENDING STUDENT-DRAWN`; không có sơ đồ/video giả. Chi tiết tại [G6 AI Test Generator](g6_ai_test_generator.md) và [G6 Manual Actions](G6_MANUAL_ACTIONS.md).

## 7. Giới hạn và tự đánh giá

TODO.

## 8. AI Critique, AI Audit và tài liệu tham khảo

Các AI interaction được ghi trong [../ai/prompt_log.md](../ai/prompt_log.md) và [../ai/AI_Audit_Report.md](../ai/AI_Audit_Report.md). TODO: hoàn thiện AI Audit Report và AI Critique bắt buộc khi các bước sau được thực hiện.

## 1.28. Final G3 Checkpoint — Human Extension Completion & Test Suite Freeze

G3 hoàn tất ở mức thiết kế/audit freeze: 94 AI-generated records được bảo toàn, cùng 94 Human Audit decisions đã được sinh viên xác nhận (cùng các ID, không double-count). Human Extension có 16 candidates, gồm 15 accepted design cases (5/API) và `C-HUM-03` supplementary BLOCKED. `C-HUM-06` được chấp nhận là recovery-sequence variant theo `SEC-02`, `FR-08`, cross-map với `C-EPBVA-03`, `C-ST-04`, `C-ST-06` nhưng không phải duplicate hoàn toàn.

Workbook có worksheet `Final G3 Freeze` với 110 inventory records và các nhãn readiness. Không có record nào `READY`: 13 cần fixture, 72 cần oracle/verification, 22 exploratory, 2 blocked và 1 duplicate/cross-mapped. Đây không phải execution result và không suy ra số executable coverage. Kế hoạch G4 dùng collection Postman/Newman theo setup/target/verification, fixture isolation và mọi request mang `X-Student-Id: 23120252`. Chi tiết xem `report/final_g3_checkpoint.md`.
## 1.29. G4.1 — Environment Setup & Smoke Testing

G4.1 xác nhận môi trường local EShop SUT commit `85af3ba` chạy tại `http://localhost:3000`. Newman `6.2.3` và HTML reporter hoạt động. Infrastructure smoke thực tế dùng documented User/Admin: 4 request, 9 assertions PASS, 0 failed; có Login, protected Cart và Admin orders accessibility, không có Checkout/Admin mutation. Mọi request collection nhận `X-Student-Id: 23120252` bằng collection-level pre-request script.

`L-EPBVA-01` được chuyển **READY for implementation** vì documented credential, runtime JWT và protected Cart flow đã xác minh; không phải official execution PASS. Checkout/Admin target cases vẫn chưa READY vì thiếu fixture/order/cart observability an toàn. Response login/cart/orders thực tế chỉ được ghi dưới dạng observation, không thay thế normative contract. Chi tiết: `report/g4_1_environment_setup.md`, `report/g4_1_smoke_execution.md`, `report/g4_1_observability.md`.
## 1.30. G2 Remediation & Final Closure

G2 remediation bổ sung 11 supplementary AI-generated draft cases, đưa count AI-generated từ 34/30/30 lên **35/35/35** (105 tổng). Original baseline `07be604`, G3 freeze `641a632`, 94 Human Audit confirmed decisions và provenance của 16 Human Extension candidates được giữ nguyên. Các case mới nằm trong artifact riêng, có Human Audit `PENDING` và Execution `NOT RUN`; chúng không được tính là evidence hoặc xác nhận Human Audit.

Coverage mới gồm Login timing boundary, Checkout metamorphic/robustness/recovery/data flow và Admin multi-actor/parser/path/observability. New oracle mix là 8 PARTIAL, 3 EXPLORATORY; Checkout/Admin formal response schema vẫn chưa có, không bị thay thế bởi observed implementation. Worksheet `G2 Remediation Audit` chỉ chứa 11 case mới để sinh viên review. Chi tiết: `report/g2_remediation_report.md` và `test-cases/23120252_g2_remediation_ai_generated.md`.
# Cập nhật Final G3 Closure V2

**STATUS: PASS.** Final G3 Closure đã hoàn tất sau khi sinh viên xác nhận toàn bộ 11 supplementary Human Audit recommendations: 105 AI-generated cases/105 Human Audit confirmed (35/API), 15 accepted Human Extension cases và 1 BLOCKED supplementary candidate. Không chạy official suite, không tạo execution evidence mới và không sửa SUT. Xem [Final G3 Closure V2](final_g3_closure_v2.md) và workbook consolidation để biết duplicate disposition cùng G4 implementation backlog.

# Cập nhật G4 core execution

**STATUS: PARTIAL.** Đã triển khai Newman core regression collection và thực thi thật 9 requests/9 assertions: 5 PASS, 4 FAIL xác minh được theo FR-08, FR-10 và FR-12/SEC-03. Evidence đã redact và bug drafts không có GitHub Issue URL vì CLI authentication không hợp lệ. Xem [G4 execution report](g4_execution_report.md).

# Cập nhật G4 Final Completion

**STATUS: PARTIAL.** Lượt targeted execution bổ sung fixture API độc lập, raw malformed JSON, đo thời gian lockout thực tế và concurrent request. Run ghi nhận 47 HTTP requests/25 check groups (19 PASS, 6 FAIL, 1 exploratory observation), xác nhận thêm lỗi FR-02: lockout xảy ra trước ngưỡng ba lần và không hết sau 31 giây. Bốn defect trước được reproduce. Workbook có `G4 Final Reconciliation`; 121 inventory records được phân loại không double-count, nhưng 77 record vẫn NOT RUN/needs verification/manual do thiếu oracle/fixture/UI. Xem [G4 Final Execution](g4_final_execution.md).

# Cập nhật G4 Execution Recovery

**STATUS: PARTIAL.** Review traceability phát hiện các số 24 PASS/14 FAIL trước đó là coverage-condition cross-map từ 25 check groups, chưa đủ để là execution verdict độc lập cho 38 inventory records. Báo cáo recovery rút lại cách diễn giải này, giữ nguyên evidence và tách defect-level findings khỏi record-level disposition. G4 chưa thể PASS vì chưa có ledger 121 hàng với từng Test Case ID, run, request, assertion và evidence riêng. Xem [G4 Execution Recovery](g4_execution_recovery.md) và [G4 Manual Actions](G4_MANUAL_ACTIONS.md).
# Cập nhật G4 Closure (2026-12-02)

Đã thực thi và đối soát đủ 121 record: 57 PASS, 15 FAIL, 46 EXPLORATORY OBSERVATION, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED và 0 NOT RUN. Chi tiết evidence và giới hạn ở [G4 Closure](g4_closure_execution.md). Trạng thái tổng thể G4 vẫn PARTIAL vì `C-HUM-03` và các tác vụ manual còn lại.

# Cập nhật G5 CI/CD (2026-12-02)

Đã xác minh hai GitHub Actions runs thật: passing demonstration [46892087410](https://github.com/phuchau26/hw6-kcpm/actions/runs/46892087410) tại commit `ee68069` là **success**; official regression [46894041552](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552) tại `2d2e65a` là **failure do normative assertions**, sau khi tất cả setup/fixture/artifact steps thành công. Admin fixture login trả `200`; Login suite có 17/17 assertions pass, Checkout 4/6 pass và Admin 1/2 pass. Cả ba JSON report đã qua verifier `X-Student-Id: 23120252` (15/6/4 requests). Bốn screenshot Actions và sáu screenshot GitHub Issue thật đã được kiểm tra, cùng artifact CI được redact lần hai và lưu trong submission; xem [G5 CI/CD report](g5_ci_cd_integration.md) và [bug reports](g4_bug_report_drafts.md). Newman console local, diagram do sinh viên tự vẽ và UI-only C-REM-04 vẫn là manual evidence.

# Cập nhật G4 Evidence Closure (2026-12-03)

Local core regression mới nhất có **9 requests, 11 assertions (7 PASS, 4 FAIL), 840 ms** trên hostname `MSI`; JSON đã redact xác minh header `X-Student-Id` trong 9/9 execution. Screenshot console `g4_header_verification.png` và screenshot Admin UI `c_rem_04_ui_safe_rendering.png` đã được kiểm tra trực quan. C-REM-04 tạo order #1 với `<b>HW06-REM-04</b>`; UI render marker như HTML và source dùng `dangerouslySetInnerHTML`, trái FR-18/SEC-04. Finding được ghi là unsafe HTML rendering, **không** suy diễn JavaScript execution/XSS exploit; xem [G4 Evidence Closure](g4_evidence_closure.md) và [Issue #7](https://github.com/phuchau26/hw6-kcpm/issues/7). `g4_core_failures.png` vẫn chưa có trong directory, dù HTML failure-only thật đã có.

# Cập nhật G6 AI Test Generator (2026-12-02)

**STATUS: PARTIAL (technical work COMPLETE).** Đã có algorithm/pseudocode, reusable generic Agent Skill, references/templates và validation design-only với EShop excerpt + synthetic Library API. Sơ đồ bắt buộc do sinh viên tự vẽ chưa tồn tại; không claim video hay execution evidence. Xem [G6 report](g6_ai_test_generator.md).

# Cập nhật G7 Final Audit (2026-12-02)

Audit độc lập đối chiếu đề gốc, G1--G6, ledger và evidence đưa ra **current verified self-assessment 089/100**; potential 093/100 chỉ là estimate sau khi hoàn tất remaining manual deliverables. Xem [Final Rubric Audit](FINAL_RUBRIC_AUDIT.md), [AI Critique](AI_Critique.md), [self-assessment](../SELF_ASSESSMENT_REPORT.md), [Git log](../git_log.txt) và [final student actions](../FINAL_STUDENT_ACTIONS.md). Không claim student-drawn diagram, separate missing failure screenshot, PDF final review hay ZIP final đã tồn tại.
