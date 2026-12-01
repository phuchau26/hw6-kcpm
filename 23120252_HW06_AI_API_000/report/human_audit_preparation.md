# G3.1 — Human Audit Preparation

## 1. Workspace đã chuẩn bị

Workbook [23120252_HW06_Test_Case_Consolidation.xlsx](../test-cases/23120252_HW06_Test_Case_Consolidation.xlsx) giữ nguyên original source record và original expected result của 94 AI-generated test cases. Ba worksheet API đã bổ sung các cột trống `Corrected Expected Result`, `Corrected Oracle Classification` và `Review Status`; các cột `Human Audit Verdict`, `Human Audit Reason`, `Human Correction` không được AI điền.

`Execution Status` vẫn là `NOT RUN`; `Actual Result`, `Evidence Reference` và `Bug ID` trống. `Human Audit Verdict` là quyết định của sinh viên (`VALID`, `INVALID`, `INCOMPLETE`), không phải Oracle Classification hay Execution Status.

## 2. Audit criteria

| Khía cạnh | Tiêu chí sinh viên kiểm tra |
| --- | --- |
| Specification correctness | Expected result có căn cứ API Specification, SRS/FR/SEC hoặc nêu rõ ambiguity. |
| Testing technique correctness | EP/BVA/State/Security/Schema phù hợp condition, không thêm boundary/transition không có căn cứ. |
| Requirement traceability | Requirement/business rule/coverage ID khớp objective. |
| Input, precondition, steps | Input hợp mục tiêu; fixture/token/state/timing rõ ràng; setup-target-verification tách biệt. |
| Expected result & assertion feasibility | Chỉ assertion có căn cứ mới dùng pass/fail; exploratory chỉ là observation. |
| Isolation & duplicates | Fixture không rò trạng thái; case có giá trị mới ngoài representative value đơn thuần. |

Tiêu chí đầy đủ nằm tại worksheet `Human Audit Criteria`. Không criterion nào là evidence của API execution.

## 3. Login Audit Batch 01

Worksheet `Login Audit Batch 01` chứa `L-EPBVA-01`…`L-EPBVA-07` cùng original information và cột review trống. Chi tiết để sinh viên đọc trực tiếp cũng được trình bày trong phản hồi G3.1; sources: `api_specification.md` dòng 23–32 và `README.md` dòng 38–44.

## 4. G3.2 — AI-assisted recommendations cho Batch 01

Worksheet `AI Login Recommendations` tách riêng đề xuất AI khỏi các cột Human Audit. `L-EPBVA-01` được đề xuất `VALID`; `L-EPBVA-02`…`L-EPBVA-07` được đề xuất `INCOMPLETE`, tất cả đều là **PENDING STUDENT CONFIRMATION**, không phải Human Audit verdict.

Correction đề xuất cho 02…07 là assertion security-invariant một phần: credential không hợp lệ/không đầy đủ không được dẫn đến successful authentication hoặc cấp usable JWT/access token. Đây không phải assertion rằng API bắt buộc validate format/type/requiredness tại server, cũng không đặt HTTP status/error schema. Verification cần quan sát token/session được cấp hay không và dùng account fixture cô lập.

## 5. Login Audit Batch 02

Worksheet `Login Audit Batch 02` chứa `L-EPBVA-08`…`L-EPBVA-14`; các cột Human Audit và correction vẫn trống/PENDING. Căn cứ chung là API Specification dòng 23–32, FR-02 dòng 38–44 và SEC-02 (`README.md` dòng 279) về valid JWT cho protected API.

## 6. G3.2 — Final Login AI-assisted Audit Recommendations

Worksheet `AI Login Recommendations` hiện có đủ 34 Login case với các cột đề xuất riêng: `Proposed Verdict`, `Reasoning`, `Proposed Correction`, `Corrected Expected Result`, `Suggested Oracle Classification`, `Duplicate Reference` và `Student Confirmation Status`. Đây là khuyến nghị AI, toàn bộ có trạng thái `PENDING STUDENT CONFIRMATION`; không cột nào thay thế `Human Audit Verdict`, `Human Audit Reason` hoặc `Human Correction` của sinh viên.

Đề xuất là 4 `VALID` (`L-EPBVA-01`, `L-SEC-01`, `L-SEC-03`, `L-SEC-05`), 2 `INVALID – suspected duplicate` (`L-ST-09`, `L-SCH-01`) và 28 `INCOMPLETE`. Các expected-result correction giữ invariant có căn cứ từ FR-02/SEC: credential invalid/không đầy đủ hoặc account đang lockout không được successful authentication hay cấp usable authentication token; không tự đặt HTTP status/error schema hoặc counter-reset semantics. Với hết lockout, recommendation sử dụng mốc `t0 + 30 giây` kèm timing tolerance được ghi nhận, và chỉ áp dụng khi fixture không có điều kiện cản trở khác.

Duplicate re-analysis: `L-SCH-01` và `L-EPBVA-01` có overlap gần như hoàn toàn và được đề xuất merge/cross-map. `L-ST-09` và `L-EPBVA-13` cùng kiểm tra lockout nhưng `L-ST-09` có time guard, nên chỉ là suspected overlap chờ sinh viên quyết định. `L-ST-01` và `L-ST-02` là legitimate variants: một case cô lập successful login từ state chuẩn bị, case kia kiểm tra sequence wrong-then-valid; không đề xuất merge.

Sáu AI limitations được ghi tại worksheet `AI Login Limitations`: `AI-F01` excessive oracle conservatism; `AI-F02` missing security/business invariants; `AI-F03` missing verification methods; `AI-F04` incomplete duplicate detection; `AI-F05` conditional assertion false positives; `AI-F06` response validation versus behavioral verification. Không có API execution, evidence hay Human Audit chính thức.

## 7. G3.3 — Checkout AI-assisted Audit Recommendations

Worksheet `AI Checkout Recommendations` giữ 30 recommendation record riêng, với `Proposed Verdict`, reasoning/correction/expected-result do AI đề xuất, oracle, duplicate reference, automation readiness và `PENDING STUDENT CONFIRMATION`. Ba đề xuất `VALID` là `C-EPBVA-05`, `C-EPBVA-06`, `C-ST-03`; 27 case còn lại là `INCOMPLETE`; không có đề xuất `INVALID`. Đây không phải Human Audit chính thức và không thay đổi source case hoặc các cột Human Audit.

Correction tập trung vào success criterion không được rỗng, invariant không Checkout trái phép, server-derived accepted total, cart clear khi success, before/after snapshots và xác định API-visible observation. Không gán status/schema/rollback/inventory/idempotency. `C-ST-04/05` giữ rõ failed/retry/replay limitations; `C-SEC-01` yêu cầu genuine tampering tách malformed token; `C-SEC-02/03/04` bổ sung cross-account/isolation basis; SEC-05/06 không bị diễn dịch là chứng minh internal parameterization.

Các cặp `C-EPBVA-14`/`C-ST-03`, `C-EPBVA-01`/`C-ST-01`, `C-EPBVA-05/06`/`C-ST-07`, và `C-EPBVA-02`/`C-ST-06` là legitimate EP-versus-sequence/assertion variants, không phải complete duplicate; worksheet chỉ cross-map. `AI Checkout Limitations` ghi `AI-F07` vacuous conditional pass, `AI-F08` missing before/after verification, `AI-F09` insufficient cross-account isolation assertions và `AI-F10` behavioral versus implementation-level security verification.

## 8. G3.4 — Final Admin AI-assisted Audit và Global Consolidation

Worksheet `AI Admin Recommendations` có 13 đề xuất `VALID`: `O-EPBVA-01/02/05`, `O-ST-01`…`06`, `O-ST-13`, `O-SEC-03/04/06`; 17 case còn lại là `INCOMPLETE`. Đây là recommendation AI độc lập với Human Audit; tất cả vẫn `PENDING STUDENT CONFIRMATION`. Correction không bổ sung HTTP status, schema, inventory, refund hay notification chưa đặc tả; mọi request thực thi sau này (setup/target/verification) được ghi yêu cầu có `X-Student-Id` theo đề bài.

`O-EPBVA-01` và `O-ST-01` là legitimate variants: EP cô lập enum/baseline, State Transition cô lập transition oracle và observation method. Không case nào bị đánh `INVALID` chỉ do coverage overlap. Re-analysis Login phân loại `L-SCH-01` là suspected complete duplicate với `L-EPBVA-01`, còn `L-ST-09` là legitimate time-guard variant của `L-EPBVA-13`; vì vậy proposed verdict của `L-ST-09` đổi từ `INVALID – suspected duplicate` sang `INCOMPLETE`. Thống kê recommendation trước re-analysis là 20 VALID, 2 INVALID, 72 INCOMPLETE; sau re-analysis là **20 VALID, 1 INVALID, 73 INCOMPLETE**.

Workbook có `Global Audit Review` cho 94 record và `Global AI Limitations` tổng hợp `AI-F01`…`AI-F13`, phân biệt actual design limitation khỏi suspected finding. `Human Extension Template` có năm dòng trống cho mỗi API, chỉ nêu coverage gaps/reference và không tạo case giả mang nhãn Human.

## AI provenance

- Generated by: AI (OpenAI Codex).
- Interaction: `HW06-I021`…`HW06-I025`; audit: `ART021`…`ART025`.
- Human Audit Verdict: PENDING HUMAN REVIEW.
