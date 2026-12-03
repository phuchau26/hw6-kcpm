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
| ART009 | `test-cases/23120252_checkout_ep_bva_ai_generated.md`; `report/main_report.md` | G2.2.1 AI-generated Checkout EP/BVA: 14 partitions, no grounded BVA boundary, 14 test cases, ambiguity/coverage analysis. Xem `HW06-I009` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review `total_amount` ambiguity, conditional cart-clear assertion và reset/isolation strategy trước khi thực thi. |
| ART010 | `test-cases/23120252_checkout_state_transition_ai_generated.md`; `report/main_report.md` | G2.2.2 AI-generated Checkout State Transition: 3 specification-state groups, 6 abstract model nodes, 7 transitions, 7 sequence cases và isolation/duplicate analysis. Xem `HW06-I010` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review conditional success detection, cart observation method, và mọi oracle gap về order/failure/replay trước khi thực thi. |
| ART011 | `test-cases/23120252_checkout_security_ai_generated.md`; `report/main_report.md` | G2.2.3 AI-generated Checkout Security: requirement mapping, 10 risks, price-tampering analysis, 9 cases và duplicate analysis. Xem `HW06-I011` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review risk-based cross-account/extra-property cases and all response/ownership/replay oracle gaps before execution. |
| ART012 | `test-cases/23120252_checkout_schema_validation_ai_generated.md`; `report/main_report.md` | G2.2.4 Schema Validation cho Checkout: response-contract analysis, Schema Constraint Matrix, quyết định không tạo JSON Schema/case khi không có oracle và generation summary. Xem `HW06-I012` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review việc không có formal Checkout response contract, các coverage gap `SC-C-01`…`SC-C-06` và chỉ bổ sung case khi specification có căn cứ. |
| ART013 | `test-cases/23120252_admin_order_status_ep_bva_ai_generated.md`; `report/main_report.md` | G2.3.1 Admin Order Status EP/BVA: input domains, 16 partitions, BVA not applicable, 10 AI-generated cases và duplicate analysis. Xem `HW06-I013` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review nguồn FR-10/FR-18, phân biệt lexical status với transition, và mọi gap về `:id`, body, response/schema trước khi thực thi. |
| ART014 | `test-cases/23120252_admin_order_status_state_transition_ai_generated.md`; `report/main_report.md` | G2.3.2 Admin Order Status State Transition: 25-pair matrix, 14 sequence cases, fixture/observability strategy và duplicate analysis. Xem `HW06-I014` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review 6 transition UNDETERMINED, API-only fixture/observation limitations và từng expected state trước execution. |
| ART015 | `test-cases/23120252_admin_order_status_security_ai_generated.md`; `report/main_report.md` | G2.3.3 Admin Order Status Security: SEC mapping, 10 risks, Authorization Matrix, 6 new cases và duplicate analysis. Xem `HW06-I015` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review risk-based SQL/property cases, Admin broad-order scope và mọi JWT/response/replay limitation trước execution. |
| ART016 | `test-cases/23120252_admin_order_status_schema_validation_ai_generated.md`; `report/main_report.md` | G2.3.4 Admin Schema Validation: response investigation, constraint matrix, quyết định 0 schema case và Admin generation summary. Xem `HW06-I016` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review absence của formal response contract và các gap `SC-O-01`…`SC-O-07` trước execution. |
| ART017 | `report/global_generation_review.md`; `report/main_report.md` | G2.4.1 Global inventory/review of 94 AI-generated cases, duplicates, coverage, oracle/automation readiness, schema gaps and proposals only. Xem `HW06-I017` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần review classifications, counts and proposed conditions before any test generation or execution. |
| ART018 | `report/schema_recovery_analysis.md`; `report/main_report.md` | G2.4.2 independent schema recovery analysis, feasibility matrix, proposed register and deferred characterization strategy. Xem `HW06-I018` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần decide supplemental contracts and characterization-baseline policy before changing any oracle. |
| ART019 | `test-cases/23120252_gap_filling_ai_generated.md`; `report/gap_filling_review.md`; `report/main_report.md` | G2.4.3 review 11 gap-filling candidates against 94 cases; document decision not to generate duplicate or unsupported cases, with unchanged counts/classifications. Xem `HW06-I019` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần xác nhận missing contracts/fixture strategies trước khi sinh thêm case; không có API execution hoặc evidence. |
| ART020 | `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`; `report/final_g2_checkpoint.md`; `report/main_report.md` | Final G2 bounded generation review, consolidation workbook of 94 source records, generation freeze and automation-readiness documentation. Xem `HW06-I020` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần Human Audit và xác nhận contracts/fixtures before automation; workbook records are NOT RUN and contain no fabricated evidence. |
| ART021 | `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`; `report/human_audit_preparation.md`; `report/main_report.md` | Prepared blank Human Audit fields, criteria and Login Audit Batch 01 without assigning any student verdict/correction or running tests. Xem `HW06-I021` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên phải tự chọn VALID/INVALID/INCOMPLETE, reason và correction; execution/evidence remain NOT RUN/blank. |
| ART022 | `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`; `report/human_audit_preparation.md` | Added AI-assisted Batch 01 recommendations in a separate worksheet and prepared Login Audit Batch 02; Human Audit fields remain untouched. Xem `HW06-I022` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Student must confirm or reject every recommendation; no recommendation is a Human Audit verdict or execution result. |
| ART023 | `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`; `report/human_audit_preparation.md`; `report/main_report.md` | Consolidated AI-assisted recommendations for all 34 Login cases, including correction proposals, suspected-duplicate analysis and six AI limitations; extracted Checkout review material without changing source cases. Xem `HW06-I023` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên phải xác nhận/reject từng recommendation và quyết định merge/cross-map; không có Human Audit verdict, API execution hay evidence do AI tạo. |
| ART024 | `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`; `report/human_audit_preparation.md`; `report/main_report.md` | Added separate AI-assisted Checkout recommendations for 30 source cases, automation readiness, duplicate cross-mapping and four limitations; extracted Admin review material without changing source cases. Xem `HW06-I024` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên phải xác nhận/reject từng recommendation; official Human Audit fields remain untouched and no execution/evidence is claimed. |
| ART025 | `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`; `report/human_audit_preparation.md`; `report/main_report.md` | Added Admin AI-assisted recommendations, global review of 94 records, AI-F01…AI-F13 register, duplicate dispositions and blank Human Extension template; no source test-case alteration. Xem `HW06-I025` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên phải xác nhận verdict/disposition and author any Human Extension rows; official Human Audit, execution and evidence remain untouched. |
| ART026 | `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`; `report/human_audit_confirmation.md`; `report/main_report.md` | Recorded the student's explicit confirmation of all 94 reviewed verdicts/reasoning/corrections, preserving baseline records and unresolved blockers. Xem `HW06-I026` trong `prompt_log.md`. | VALID | Artifact ghi nhận confirmation đã được sinh viên xác nhận. Verdict từng case vẫn là 20 VALID, 1 INVALID và 73 INCOMPLETE; không phải API execution/evidence. |
| ART027 | `report/human_extension_preparation.md`; `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`; `report/main_report.md` | Prepared specification-based Human Extension reference material and standardized the blank template columns without generating student cases. Xem `HW06-I027` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần tự chọn/design/enter Human Extension cases. Không có AI-generated Human case, execution hoặc evidence. |
| ART028 | `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`; `report/human_extension_consolidation.md`; `report/main_report.md` | Consolidated 15 student-proposed, AI-assisted Human Extension candidates with honest provenance, oracle/overlap/readiness classifications; retained one blocked Checkout candidate without replacement. Xem `HW06-I028` trong `prompt_log.md`. | PENDING HUMAN REVIEW | Sinh viên cần resolve/supplement `C-HUM-03` before claiming five meaningful Checkout extensions; no execution/evidence was created. |

## ART029 — Final G3 Checkpoint: Human Extension Completion & Test Suite Freeze

- **Ngày:** 2026-12-01
- **Input:** Student-confirmed Human Audit (`199dcd3`), AI baseline (`07be604`), Human Extension consolidation (`1f3298b`).
- **Artifact cập nhật:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, `report/human_extension_consolidation.md`, `report/final_g3_checkpoint.md`, `report/main_report.md`.
- **Traceability:** `C-HUM-06` dựa trên `SEC-02`, `FR-08`; cross-map `C-EPBVA-03`, `C-ST-04`, `C-ST-06` nhưng retained như legitimate recovery-sequence variant.
- **Freeze inventory:** 94 AI-generated source records, 94 student-confirmed Human Audit records cùng ID, 16 Human Extension candidates = 15 accepted design cases + `C-HUM-03` supplementary BLOCKED; 110 inventory records, không phải 110 executable cases.
- **Kiểm soát:** Không sửa original AI-generated artifacts, không chạy API, không sửa SUT, không tạo evidence. `READY=0`; cần fixture/oracle/verification trước G4.
- **Audit verdict:** PENDING HUMAN REVIEW (checkpoint documentation; không thay thế execution hoặc evidence review).
## ART030 — G4.1 Environment Setup & Smoke Testing

- **Ngày:** 2026-12-01
- **Input:** Final G3 Freeze `641a632`; setup guide, SRS README, API specification; SUT `85af3ba`.
- **Artifacts:** G4.1 collection/environment template, redacted Newman JSON/HTML/console evidence, environment/smoke/observability reports và workbook smoke sheet.
- **Thực thi:** `POST /api/login` (User/Admin), `GET /api/cart`, `GET /api/admin/orders`; 4 requests, 9 assertions PASS, 0 failed trong evidence run.
- **Kiểm soát:** Không Checkout/Admin mutation; no secrets/JWT/raw local report committed; every collection request receives `X-Student-Id: 23120252`.
- **Readiness:** Chỉ `L-EPBVA-01` chuyển READY for implementation. Cart/order fixture và API-visible state/total oracle vẫn unresolved.
- **Audit verdict:** PENDING HUMAN REVIEW — execution evidence có thật, nhưng chưa thay thế Human Audit hay official suite execution.
## ART031 — G2 Remediation & Final Closure

- **Ngày:** 2026-12-01
- **Input:** AI baseline `07be604`, Final G3 freeze `641a632`, API specification/SRS, coverage/business-rule artifacts, confirmed corrections và Human Extension inventory.
- **Artifact:** `test-cases/23120252_g2_remediation_ai_generated.md`; workbook supplementary/audit/traceability sheets; `report/g2_remediation_report.md`; `report/main_report.md`.
- **Output:** 11 supplementary AI-generated draft cases: Login 1, Checkout 5, Admin 5; target reaches 35 AI-generated cases/API.
- **Controls:** No API execution, SUT change, evidence or change to 94 Human Audit decisions. Each case retains `PENDING` Human Audit and `NOT RUN` execution.
- **Limitations:** 8 PARTIAL and 3 EXPLORATORY oracles; no formal Checkout/Admin schema created; duplicate-key/additional-property/path outcomes require Human Audit/characterization.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART058 — Cập nhật provenance sơ đồ G6

- **Prompt + Tool:** HW06-I058; apply_patch; 2026-12-03 Asia/Saigon.
- **Kết quả:** README và các tài liệu hướng dẫn G6 được cập nhật để ghi sơ đồ là do sinh viên tự vẽ; Mermaid/pseudocode và nội dung kỹ thuật không thay đổi.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART059 — Bổ sung ảnh sơ đồ G6 vào submission

- **Prompt + Tool:** HW06-I059; local image inspection, binary copy, apply_patch; 2026-12-03 Asia/Saigon.
- **Kết quả:** Thêm `23120252_HW06_AI_API_089/ai-test-generator/g6_diagram_student.png` và liên kết từ README/`g6-diagram-reference.md`. Không tạo hoặc chỉnh sửa ảnh.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART054 — Consolidated academic report pair

> Ghi chú phiên bản: ART054 mô tả bản tóm tắt cũ. ART055 dưới đây bổ sung toàn văn theo yêu cầu mới, không còn giới hạn 30 trang của yêu cầu cũ.

- **Prompt + Tool:** HW06-I054; OpenAI Codex; XeLaTeX/MiKTeX; 2026-12-03 Asia/Saigon. User requested one Vietnamese academic report pair reconciling G1–G7 without rerunning SUT/API.
- **AI Output:** Created `report/23120252_HW06_API_Testing_Report.md`, `report/latex/final_consolidated_report.tex`, and rendered `report/23120252_HW06_API_Testing_Report.pdf`. The report cites the reconciled 121-record ledger, execution evidence, CI runs, generator status and pending manual deliverables. PDF compilation succeeded and representative pages were visually inspected.
- **Verdict:** PENDING HUMAN REVIEW
- **Reasoning:** This is a substantive direct submission artifact. Claims are bounded by existing reports/evidence; no new execution or evidence was fabricated. PDF is 13 A4 pages, under the 30-page maximum; the student must review whether this concise consolidated length is acceptable.
- **Student Fix:** None recorded yet; student review required before final packaging.

## ART055 — Báo cáo thống nhất toàn văn

- **Prompt + Tool:** HW06-I055; OpenAI Codex; Python/ReportLab/PyMuPDF; 2026-12-03 15:03:30 Asia/Saigon.
- **AI Output:** `report/23120252_HW06_API_Testing_Report.md` và PDF cùng tên; hợp nhất toàn văn 69 Markdown nguồn, AI Audit, AI Critique, prompt log và 15 ảnh evidence. Build script kiểm tra SHA-256 nguồn không đổi trong quá trình build; validation kiểm tra mã test case, vùng chữ và PDF mở được.
- **Verdict:** PENDING HUMAN REVIEW.
- **Reasoning:** Yêu cầu mới chỉ nộp một Markdown và một PDF; giữ các nguồn và lịch sử, phân biệt số liệu cuối với checkpoint cũ. Không giả định một cặp file tự đáp ứng mọi deliverable khác của rubric. Không chạy test, không tạo screenshot, không xác nhận thay sinh viên.
- **Student Fix:** Chưa ghi nhận; sinh viên cần review nội dung, sơ đồ và AI Critique.

## ART053 — Workbook Integrity Repair and G4 Ledger Synchronization

- **Ngày:** 2026-12-03
- **Input:** Workbook consolidation at `ba0af46`; authoritative unified execution ledger; student instruction to use Python/openpyxl after Excel COM could not open the workbook.
- **Artifacts:** `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`, local pre-change backups, `test-execution/g4/scripts/sync_g4_workbook.py`, `report/g4_evidence_closure.md`, `ai-test-generator/diagram_drawing_guide.md`; prompt-log `HW06-I053`.
- **Output:** A missing OOXML workbook relationship (`rId29` → existing `worksheets/sheet27.xml`) was repaired after backup. The workbook opened, saved and reopened through openpyxl with all 27 sheets retained. Targeted execution fields recorded C-REM-04 as FAIL with Issue #7/evidence references where such fields exist. `G4 Final Execution` now shows 57 PASS, 16 FAIL, 45 EXPLORATORY, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED, total 121. G3 Human Audit decisions and immutable AI baseline fields were not modified.
- **Limitations:** Backups remain local/ignored; `issue_7.png`, `g4_newman_console.png`, and `g4_core_failures.png` were absent at check time. Opening existing redacted HTML does not create a screenshot. Student diagram, critique confirmation, final PDF visual review and ZIP remain student-owned/pending.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART035 — G4 Final Targeted Execution & Reconciliation

- **Ngày:** 2026-12-01
- **Artifacts:** targeted runner, redacted execution JSON, G4 final execution report and workbook `G4 Final Reconciliation` sheet.
- **Evidence:** 47 actual HTTP requests, Student-ID header set by every wrapper request, 25 check groups with 19 PASS, 6 FAIL and one exploratory observation. No credential/JWT is stored in the artifact.
- **Finding scope:** Reproduced FR-08, FR-10 and FR-12/SEC-03 deviations and observed a separate FR-02 lockout threshold/duration deviation. The old `40/46/45` per-API G3 arithmetic is identified as a documentation inconsistency; coherent 121 inventory is 40/41/40.
- **Limitations:** GitHub CLI token remains invalid; UI screenshots/formal schema/ambiguous state and rollback cases remain NOT RUN or manual, never PASS.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART036 — G4 Execution Traceability Recovery

- **Ngày:** 2026-12-01
- **Artifacts:** `report/g4_execution_recovery.md`, `report/G4_MANUAL_ACTIONS.md`, corrected main-report interpretation.
- **Evidence basis:** The prior 24/14 inventory values were derived by cross-mapping 25 check groups. Recovery documents why they cannot certify 38 independently completed test records, preserves raw evidence, and defines exact non-fabricated follow-up/manual controls.
- **Controls:** No SUT change, no execution result invented, no Human Audit verdict changed. GitHub authentication remains an explicit blocker.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART037 — G4.3 Login Newman Implementation & Ledger

- **Ngày:** 2026-12-02
- **Artifacts:** Login Postman collection/generator, redacted Newman JSON/HTML/console evidence, 40-record machine-readable Login ledger, G4.3 report.
- **Evidence:** 15 real Newman requests, 17 passing assertions, Student-ID header present in 15/15 actual request metadata. Raw reporter output was redacted then deleted.
- **Limitations:** Only 15 records have direct per-case PASS evidence; a concurrent observation is exploratory and remaining 24 records are explicitly NOT RUN, not inferred from prior cross-maps.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART038 — G4 Checkout/Admin Newman Expansion

- **Ngày:** 2026-12-02
- **Artifacts:** Checkout/Admin Postman collections, redacted Newman JSON evidence and execution report.
- **Evidence:** Checkout 6 requests (6/6 Student-ID headers; 3 passing and 2 failing assertions); Admin 4 requests (4/4 headers; 1 passing and 1 failing assertion).
- **Controls:** Failures remain SUT findings; unimplemented cases are not cross-mapped to PASS/FAIL. No SUT source or secret artifact changed.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART039 — G4 Login State/Timing/Concurrency Execution

- **Ngày:** 2026-12-02
- **Artifacts:** auxiliary Login runner, redacted per-ID evidence, updated Login ledger/report.
- **Evidence:** 36 real requests; independent threshold and 31,010-ms expiry measurements. `L-EPBVA-12`, `L-REM-01`, `L-ST-04` failed their FR-02 assertions; exploratory records remain non-PASS.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART040 — G4 Checkout/Admin Auxiliary Execution & Unified Ledger

- **Ngày:** 2026-12-02
- **Artifacts:** checkout/admin runner, redacted evidence, Checkout/Admin ledgers and unified 121-record ledger.
- **Evidence:** 37 actual requests and 18 per-ID results; unified count validated at 121 unique IDs. PASS/FAIL remains evidence-linked only.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART041 — G4 Backlog Execution Closure

- **Ngày:** 2026-12-02
- **Input:** `HW06-I041`; baseline `d55213d`; SUT `85af3ba` on localhost.
- **Artifacts:** per-ID close-out runner, redacted execution evidence, three reconciled API ledgers, unified 121-record ledger, final Newman JSON/HTML/console reports, G4 closure and main-report update.
- **Output:** 387 real HTTP requests reconciled the 74 former NOT RUN records. Final ledger is 57 PASS, 15 FAIL, 46 EXPLORATORY OBSERVATION, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED and 0 NOT RUN. `L-SCH-01` and `C-REM-03` follow the confirmed cross-map disposition.
- **Controls:** Every generated request sent `X-Student-Id: 23120252`; raw Newman reports were redacted before retention; no SUT source was changed. Exploratory and blocked records are not reported as PASS.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART042 — G5 CI/CD Integration

- **Ngày:** 2026-12-02
- **Input:** `HW06-I042`; G4 baseline `ec64c79`; assignment CI/CD requirement.
- **Artifacts:** two GitHub Actions workflows, CI fixture/redaction/header/preflight helpers, CI/CD report, manual-action instructions and synchronized main report.
- **Output:** Local CI-equivalent execution verified a passing Login scope and failing Checkout/Admin normative assertions. Commits `2f6d47d` and `4dcfd2c` were pushed to trigger workflows.
- **Limitations:** GitHub Actions logs/API cannot be accessed with the current authorization/network; official regression requires two repository secrets not provisionable by this agent. No actual workflow conclusion, URL, screenshot or artifact upload is claimed.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART043 — G6 AI Test Generator & Reusable Agent Skill

- **Ngày:** 2026-12-02
- **Input:** Đề HW06 mục 6/7; methodology và limitations đã ghi nhận từ G1–G5.
- **Artifacts:** `ai-test-generator/algorithm_pseudocode.md`, reusable `api-test-generation` Skill (references/templates), two-scenario validation input/output, `validation_report.md`, G6 report và manual actions.
- **Output:** Structure validator xác nhận Skill hợp lệ. Harness design-only sinh 8 candidate Login excerpt (1 `EXPLORATORY`) và 8 candidate Library API (2 `EXPLORATORY`), đồng thời chặn việc biến `format unspecified` thành format oracle. Không gọi SUT/API, không thay đổi inventory 121 và không tạo execution evidence.
- **Limitations:** Sơ đồ bắt buộc phải do sinh viên tự vẽ vẫn `PENDING STUDENT-DRAWN`; video chưa tạo và chỉ thực hiện nếu cần. Validation không chứng minh specification conformance hay API execution.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART044 — G7 Final Audit & Pre-submission Documentation

- **Ngày:** 2026-12-02
- **Input:** Đề HW06 gốc; G1--G6 reports; unified execution ledger; collections, redacted evidence, CI and generator artifacts.
- **Artifacts:** Final Rubric Audit, AI-assisted critique draft, self-assessment, consolidated student actions, Git log, updated main report/README and rendered PDFs.
- **Output:** Current verified self-assessment là 078/100; potential 093/100 chỉ là estimate sau manual evidence. PDFs được XeLaTeX render thành công. Không thay đổi SUT, execution results, Human Audit history hay provenance.
- **Limitations:** Mandatory self-drawn diagram, real console/Issue screenshots, actual remote CI links/screenshots and student review of critique remain pending. Draft ZIP is not claimed submission-ready.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART045 — GitHub Integration Recheck & Manual Closure Guidance

- **Ngày:** 2026-12-02
- **Input:** Student-provided repository status; G4/G5 manual actions; workflow definitions; current-tree sensitive-data scan.
- **Output:** Repository is documented as private with student Admin/Push permission and no known Issues. This environment still cannot authenticate or access GitHub API because its keyring token is invalid and proxy `127.0.0.1:9` refuses connections. Workflow-required secret names and exact student actions are documented without exposing values.
- **Controls:** No secret, Issue, repository visibility, remote run, screenshot or evidence was created/claimed. Current-tree scan found no GitHub token pattern; historical deep scan was blocked by sandbox process limits and is retained as a student public-readiness check.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART046 — Remote CI Infrastructure Repair & Verified Issue Publication

- **Ngày:** 2026-12-02
- **Evidence:** Actual Actions pass run `46892087410`; regression infrastructure run `46892087538`; GitHub Issues #1--#6.
- **Output:** CI now clones pinned SUT; pass demo is remotely successful. Regression remains blocked on missing approved Admin secrets and is not claimed as assertion failure. Six redacted defects were published without credentials/JWT/plaintext values.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART047 — Remote CI Regression Verification After Secret Provisioning

- **Ngày:** 2026-12-02
- **Input:** Student-confirmed GitHub repository secrets; workflow dispatch on `master`; remote run/log/artifact evidence.
- **Artifacts:** `report/g5_ci_cd_integration.md`, `FINAL_STUDENT_ACTIONS.md`, `report/FINAL_RUBRIC_AUDIT.md`, `report/main_report.md`; prompt-log `HW06-I047`.
- **Output:** Verified pass run `46892087410` at `ee68069` and regression run `46894041552` at `2d2e65a`. Regression completed infrastructure/fixture setup, authenticated seeded Admin successfully, executed all Login/Checkout/Admin Newman suites, uploaded redacted artifacts and failed only on 3 normative assertions. No secret/JWT was read, written or retained.
- **Limitations:** GitHub screenshots, student-drawn diagram, UI-only checks, final review and packaging remain manual. Remote observations do not expand the formal response contract.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART048 — Repository Sensitive-Data Pattern Scan

- **Ngày:** 2026-12-02
- **Input:** Reachable Git history and current HW06 submission tree after CI-report commit.
- **Artifacts:** `report/FINAL_RUBRIC_AUDIT.md`, `FINAL_STUDENT_ACTIONS.md`; prompt-log `HW06-I048`.
- **Output:** Read-only scan found 0 matches for GitHub-token, AWS-key and JWT-shaped patterns in reachable commits/current submission tree. No secret was printed, written, removed or rotated; this result does not alter repository visibility.
- **Limitations:** Pattern scanning cannot prove absence of every sensitive datum. The student still owns GitHub Settings review and any public-visibility decision.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART049 — Final-Closure Evidence Integration and CI Hardening

- **Ngày:** 2026-12-03
- **Input:** Ten student-provided real screenshots; verified GitHub Actions runs/artifact; existing G4/G5 evidence and final-submission artifacts.
- **Artifacts:** screenshots, redacted remote CI evidence tree, workflow/header verifier, secure local-environment helper, G4/G5/final reports, self-assessment, README and AI-02; prompt-log `HW06-I049`.
- **Output:** Visually verified 4 CI and 6 Issue screenshots; copied/redacted the actual remote regression artifact; independently verified Student-ID header in Login/Checkout/Admin reports (15/6/4 requests); hardened future workflow verification for all three; updated current self-assessment to 086/100. No SUT modification, secret/JWT retention, fake screenshot, test rerun or Human confirmation was created.
- **Limitations:** Student-drawn diagram, local Newman console screenshot, optional C-REM-04 UI observation, student critique confirmation, final PDF visual review and ZIP packaging remain pending.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART050 — Local C-REM-04 Fixture Helper Repair and API Verification

- **Ngày:** 2026-12-03
- **Input:** Student-reported `JSON.parse()` failure; ignored local environment created through secure prompts; localhost EShop test environment.
- **Artifacts:** `test-execution/g4/scripts/prepare_c_rem_04_fixture.js`, `test-execution/g4/scripts/create_and_verify_c_rem_04_fixture.ps1`, `test-execution/g4/evidence/local-c-rem-04-fixture.json`; prompt-log `HW06-I050`.
- **Output:** Confirmed BOM on the existing environment file; Node now strips a leading BOM and PowerShell writes new environments as UTF-8 without BOM. Synthetic JSON serialization PASS. Without resetting SQLite, `server.js` was restarted, C-REM-04 was created through local API, and authenticated Admin Orders API returned order ID `1` with harmless marker `<b>HW06-REM-04</b>`. No password/JWT was logged or stored in the redacted manifest.
- **Limitations:** This establishes API-level fixture visibility only. The student must independently observe/capture the Admin UI rendering; no UI outcome is inferred.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART051 — No-Reset Official Newman Screenshot Evidence Runner

- **Ngày:** 2026-12-03
- **Input:** Student-reported reporter argument infrastructure failure; current local SUT/database state; ignored local environment.
- **Artifacts:** `test-execution/g4/scripts/run_official_newman_screenshot.ps1`, `test-execution/g4/evidence/local-newman-screenshot/20261203-133600/official.json`, `test-execution/g4/evidence/local-newman-screenshot/20261203-133600/official-failures.html`; prompt-log `HW06-I051`.
- **Output:** Fixed PowerShell reporter handling to preserve the one-string list `cli,json,htmlextra`; Newman 6.2.3 and htmlextra 1.23.1 confirmed installed; JSON/HTML existence gates added. Actual no-reset run completed: 9 requests, 11 assertions, 7 PASS, 4 FAIL; X-Student-Id was verified in all 9 executions. The failure-only HTML report was redacted before opening.
- **Limitations:** Assertion failures remain execution observations pending existing test-oracle/bug-report treatment. Screenshot capture and any UI review remain student actions.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART052 — G4 Evidence Closure and C-REM-04 UI Defect

- **Ngày:** 2026-12-03
- **Input:** Student-provided local Newman/UI screenshots; actual local JSON/HTML/fixture manifest; FR-18 and SEC-04; Admin UI source inspected only to explain observed rendering.
- **Artifacts:** G4 unified ledger, `report/g4_evidence_closure.md`, bug-report registry, final actions/rubric/self-assessment/main report, screenshots and Issue #7; prompt-log `HW06-I052`.
- **Output:** Verified local core run as 9 requests, 11 assertions, 7 PASS/4 FAIL, 840 ms and Student-ID 9/9. Verified C-REM-04 order #1 marker was rendered as HTML; direct `dangerouslySetInnerHTML` source use corroborates the UI observation. Published Issue #7 as unsafe HTML rendering under FR-18/SEC-04, explicitly without claiming JavaScript execution/XSS exploit. Ledger changed only C-REM-04 from exploratory observation to FAIL (totals: 57/16/45/2/1).
- **Limitations:** `g4_core_failures.png` and `g4_newman_console.png` are not present under their requested filenames; genuine JSON/HTML and `g4_header_verification.png` remain. Excel COM could not open the workbook in this environment, so no risky workbook rewrite was performed. Student-drawn diagram, critique confirmation, PDF visual review and official ZIP remain pending.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART032 — Final G3 Closure: Supplementary Audit Recommendations

- **Ngày:** 2026-12-01
- **Input:** 11 cases tại `test-cases/23120252_g2_remediation_ai_generated.md`; API specification/SRS; 94 baseline records; 16 Human Extension candidates.
- **Artifact:** `report/supplementary_audit_recommendations.md`.
- **Output:** Bảng AI-assisted recommendation cho đúng 11 supplementary cases, corrected designs đầy đủ và G4 backlog. Đề xuất `VALID=2`, `INVALID=1` (duplicate/cross-map) và `INCOMPLETE=8`.
- **Controls:** Không thay đổi 94 Human Audit decisions, không thay Human Audit của sinh viên, không chạy API/SUT, không tạo evidence. Các Human Audit field của 11 case giữ `PENDING` cho đến student confirmation thực tế.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART033 — Final G3 Closure: Student-confirmed Supplementary Audit & Freeze V2

- **Ngày:** 2026-12-01
- **Input:** Student confirmation của 11 supplementary recommendations; baseline `07be604`, confirmed audit `199dcd3`, Freeze V1 `641a632`, G4.1 `07109f0`, remediation `16a14d4`.
- **Artifacts:** workbook consolidation (`Final G3 Freeze V2`, `G4 Implementation Backlog`, updated audit/traceability/readiness sheets); `report/final_g3_closure_v2.md`; Human Audit, remediation, checkpoint and main reports.
- **Output:** Ghi 2 VALID, 1 INVALID và 8 INCOMPLETE theo quyết định thật của sinh viên; `C-REM-03` cross-map `C-SEC-07`. Freeze V2: 105 AI-generated/105 confirmed; 15 accepted Human Extension + 1 BLOCKED candidate; 121 inventory records.
- **Controls:** Không thay đổi original AI-generated baseline, không sửa SUT, không chạy official test suite và không tạo evidence giả. Runtime blockers được chuyển G4 backlog.
- **Audit verdict:** VALID — dựa trên student confirmation trực tiếp trong interaction này; không phải execution verdict.

## ART034 — G4 Core Automation & Execution

- **Ngày:** 2026-12-01
- **Artifacts:** G4 Postman collection/environment template/README; redacted Newman JSON/HTML/summary; G4 execution report and bug drafts.
- **Evidence:** Newman run: 9 requests, 9 assertions, 5 PASS, 4 FAIL; Student-ID header verified 9/9. Raw local reports were redacted before storage.
- **Finding scope:** Four confirmed specification deviations are documented; no GitHub Issue URL because `gh auth status` showed invalid local token.
- **Limitations:** Not all 121 inventory records executed; remaining fixture/observability/concurrency/UI blockers are explicit. No SUT modification or fake evidence.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART056 — Biên tập lại báo cáo học thuật chính dưới 29 trang

- **Prompt + Tool:** HW06-I056; OpenAI Codex; Python 3.12, ReportLab, PyMuPDF, openpyxl; 2026-12-03 Asia/Saigon.
- **AI Output:** Re-edited `report/23120252_HW06_API_Testing_Report.md` and the matching PDF as a selective Vietnamese academic report with 25 A4 pages, prescribed Chapters 1–10, real tables, captions and selected evidence. Build/check passed: 25 pages, Times New Roman 12 pt, leading 13.8 pt, no overflow or replacement characters, 34 referenced case IDs found in the ledger, and authoritative ledger/workbook counts matched (57/16/45/2/1).
- **Controls:** Source Markdown, detailed evidence, AI/Audit logs and independent rubric deliverables remain separate in the repository. No SUT/API execution, test rerun, evidence fabrication, or student confirmation was performed. The report keeps schema gaps, remote CI limitations, pending diagram and AI Critique review explicit.
- **Verdict:** PENDING HUMAN REVIEW.
- **Student Fix:** Review the 25-page Markdown/PDF pair, confirm the AI Critique and student-drawn diagram, then complete final packaging.

## ART057 — Kiểm tra và đóng gói bản nộp

- **Công cụ, thời điểm, prompt và output:** Xem [HW06-I057](prompt_log.md#hw06-i057--kiểm-tra-và-đóng-gói-bản-nộp).
- **Kết quả kiểm tra:** Đối chiếu §14, báo cáo chính, workbook, 121 ledger records, báo cáo Newman và các ảnh được bổ sung trên master. Mục lục PDF sinh tự động theo bố cục thực; ảnh bìa được phóng lớn. Gói nộp giữ riêng các cặp Markdown/PDF, kết quả và chứng cứ.
- **Giới hạn:** Dùng lại các chứng cứ hiện có. Sinh viên cần tự vẽ sơ đồ, xác nhận AI Critique và xử lý quyền truy cập GitHub. Lượt CI xanh hiện có chỉ chạy Login.
- **Audit verdict:** PENDING HUMAN REVIEW.
- **Audit verdict:** PENDING HUMAN REVIEW.

## ART060 — Final correction and packaging reconciliation

- **Ngày:** 2026-12-03 Asia-Saigon (UTC+07:00).
- **Input:** Authoritative `unified_execution_ledger.json`, consolidated workbook, current reports/evidence và student-provided `g6_diagram_student.png`.
- **Output:** Reconciled inventory 121 records (57 PASS, 16 FAIL, 45 EXPLORATORY OBSERVATION, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED); rebuilt main report (22 pages), AI Audit PDF và AI Critique PDF; synchronized the submission tree and preserved original AI-generated records, Human Audit history, and evidence references.
- **Audit controls:** Workbook changes used a backup and openpyxl round-trip verification. Stored JSON evidence was checked for redaction. No API/SUT rerun, no fake evidence, no credentials/JWT, and no student confirmation was fabricated. The G6 PNG is explicitly student-provided; AI Critique remains draft pending student confirmation.
- **Limitations:** Final readiness still depends on student review/confirmation of AI Critique, final ZIP integrity/security review, and externally verifiable repository accessibility/push status.
- **Audit verdict:** PENDING HUMAN REVIEW.
