# Final G3 Closure — Khuyến nghị Audit cho 11 Supplementary AI Cases

## Trạng thái và ranh giới quyết định

Tài liệu này là **AI-assisted audit recommendation**, được lập để sinh viên xem và xác nhận tổng hợp theo yêu cầu Final G3 Closure. Đây **không** phải Human Audit chính thức: 11 record vẫn giữ `Human Audit Verdict: PENDING`, `Execution Status: NOT RUN`; 94 quyết định Human Audit tại `199dcd3` không bị sửa. Không có API nào được chạy và không dùng hành vi implementation làm test oracle.

Nguồn đối chiếu: `eshop-sut/api_specification.md` §1.2, §4.3, §6.2; `eshop-sut/README.md` FR-02, FR-08, FR-10, FR-11, FR-12, FR-18, SEC-02, SEC-03, SEC-04; `report/test_coverage_matrix.md`; 94 baseline cases; 16 Human Extension candidates; và `test-cases/23120252_g2_remediation_ai_generated.md`.

## Bảng quyết định đề xuất — cần xác nhận của sinh viên

| ID | Verdict đề xuất | Duplicate disposition | Lý do trọng tâm | Oracle sau correction | Automation readiness |
| --- | --- | --- | --- | --- | --- |
| `L-REM-01` | INCOMPLETE | Legitimate timing-boundary variant; cross-map `L-ST-05/09` | Khác hai phía sát ngưỡng 30 giây, nhưng chưa có quy ước đo `t0`, tolerance hay fixture/clock-control đủ tin cậy. | PARTIAL | NEEDS FIXTURE |
| `C-REM-01` | INCOMPLETE | Legitimate metamorphic variant; cross-map `C-EPBVA-05/06`, `C-ST-07` | Quan hệ hai checkout là mới; accepted total chưa có đường quan sát đã phê duyệt. | PARTIAL | NEEDS ORACLE/VERIFICATION |
| `C-REM-02` | VALID | Legitimate robustness variant | Additional-property policy không đặc tả; case đã đúng khi chỉ characterization và không coi outcome là defect. | EXPLORATORY | NEEDS ORACLE/VERIFICATION |
| `C-REM-03` | INVALID | Complete duplicate / cross-map `C-SEC-07` | Cùng raw duplicate `total_amount`, fixture, objective parser ambiguity và oracle conditional integrity như `C-SEC-07`; không thêm executable coverage. | EXPLORATORY | DUPLICATE/CROSS-MAPPED |
| `C-REM-04` | INCOMPLETE | Legitimate cross-API/UI variant; cross-map `C-SEC-08` | `C-SEC-08` chỉ bảo lưu rủi ro; case này nối Checkout đến Admin UI, nhưng cần UI route/fixture và không được mô tả API-only là chứng minh SEC-04. | PARTIAL | NEEDS ORACLE/VERIFICATION |
| `C-REM-05` | INCOMPLETE | Legitimate malformed-JSON recovery variant; cross-map `C-ST-04`, `C-HUM-06` | Trigger parser failure là mới; design hiện dùng fixture B nên chưa kiểm chứng recovery của cùng logical cart và chưa có snapshot A đầy đủ. | PARTIAL | NEEDS FIXTURE |
| `O-REM-01` | INCOMPLETE | Legitimate multi-Admin variant | So sánh hai Admin/two orders không trùng denial/transition cũ, nhưng cần hai Admin fixture độc lập và API-visible state. | PARTIAL | NEEDS FIXTURE |
| `O-REM-02` | INCOMPLETE | Legitimate malformed-body recovery variant | Khác lexical enum; cần snapshot A/B và parser-failure recovery strategy cụ thể. | PARTIAL | NEEDS FIXTURE |
| `O-REM-03` | VALID | Legitimate exploratory parser variant | Không tự giả định duplicate-key precedence; case chỉ thu characterization observation trên fixture tách biệt. | EXPLORATORY | NEEDS FIXTURE |
| `O-REM-04` | INCOMPLETE | Legitimate target-integrity probe | Invariant không đổi Order A/B là phù hợp, nhưng encoded-path input chưa được định nghĩa/safe-approved và fixture không đủ cụ thể. | PARTIAL | NEEDS FIXTURE |
| `O-REM-05` | INCOMPLETE | Legitimate cross-endpoint observation variant | So sánh representation sau transition có giá trị, nhưng endpoint/field path, settling strategy và ownership contexts phải được chuẩn bị trước. | PARTIAL | NEEDS ORACLE/VERIFICATION |

Tổng đề xuất: **VALID 2; INVALID 1 (duplicate); INCOMPLETE 8.** Không test case nào bị xóa; `C-REM-03` giữ original record và được cross-map với `C-SEC-07` nếu sinh viên xác nhận.

## Corrected designs đề xuất

### L-REM-01 — INCOMPLETE

- **Objective/Preconditions/Data đã chỉnh:** Trên hai account fresh tương đương, tạo đúng ba failure liên tiếp; dùng monotonic timestamp/correlation log của test runner để ghi `t0` tại request thứ ba hoàn tất. Xác định trước một tolerance vận hành được sinh viên chấp thuận (không coi tolerance là requirement).
- **Sequence/Assertions:** Gửi valid credential trước expiry trên fixture A và sau expiry trên fixture B. Trong lockout 30 giây, không được authenticate hoặc nhận usable JWT; sau expiry, valid credential phải authenticate nếu không có blocker khác (FR-02). Không assert counter reset, status hay schema.
- **Verification/Isolation:** Token thành công phải gọi một protected endpoint được phép; account không dùng lại ngoài sequence. Cần dedicated account và định nghĩa/độ chính xác `t0` trước automation.
- **Limitation:** Boundary quyết định phụ thuộc scheduler/network; không được đánh dấu PASS chỉ vì một conditional branch không chạy.

### C-REM-01 — INCOMPLETE

- **Objective/Preconditions/Data đã chỉnh:** Hai cart/user fresh, mỗi cart tạo bằng cùng product/quantity đã được quan sát trước; lưu cart snapshot và server-derived total theo phương pháp G4 đã được chấp thuận.
- **Sequence/Assertions:** Gửi low client total cho A, high client total cho B; với từng execution thành công đã quan sát, accepted payable amount phải bằng total do server/cart xác định, không theo hai client values; cart chỉ assert clear sau success (FR-08). Không assert reject/accept, order count hay status.
- **Verification/Isolation:** `GET /api/cart` trước/sau và route order/total có field path đã được xác nhận; fixtures không tái sử dụng.
- **Limitation:** Không có accepted-total observable normative trong current contract; giữ PARTIAL cho đến khi phương pháp verification được phê duyệt.

### C-REM-02 — VALID

- **Corrected design:** Giữ valid JWT, fresh non-empty cart, body thường cộng `unexpected_checkout_flag`. Capture outcome như characterization; không assert policy accept/reject, persistence/reflection hay schema. Nếu success được xác định độc lập, chỉ áp dụng FR-08 server-derived-total/cart-clear assertions.
- **Verification/Isolation:** Snapshot cart trước/sau khi cần; bỏ fixture sau request. Đây là exploratory observation, không automated PASS/FAIL về additional property.

### C-REM-03 — INVALID / cross-mapped

- **Disposition:** Không tạo execution riêng. Giữ record, original provenance và `EXPLORATORY`; map execution/observation đến `C-SEC-07` để tránh double count.
- **Reason:** Cả hai đều gửi raw JSON có hai `total_amount` khác nhau, không áp đặt parser precedence, và chỉ đánh giá invariant server-derived total nếu checkout success được quan sát.

### C-REM-04 — INCOMPLETE

- **Objective/Preconditions/Data đã chỉnh:** Sau một Checkout success đã được xác định trên fresh cart, mở Admin view documented/approved của chính order đó bằng Admin fixture. Dùng marker inert, synthetic và không có active payload.
- **Assertions:** Khi shipping address được hiển thị trên UI Admin, ký tự markup phải được hiển thị như data, không render HTML (FR-18, SEC-04). API trace chỉ hỗ trợ truy vết data flow; không dùng response encoding để chứng minh browser safety.
- **Verification/Isolation:** Manual approved UI inspection/screenshot thật tại G4, redacted API trace; fixture/order bỏ sau test.
- **Limitation:** Không có UI path/success order identifier/contract hiện sẵn; do đó case chưa READY.

### C-REM-05 — INCOMPLETE

- **Objective/Preconditions/Data đã chỉnh:** Cùng một fresh authenticated cart A: snapshot cart; gửi raw malformed JSON với valid JWT; kiểm tra cart A qua valid JWT; rồi gửi documented normal Checkout A và chỉ sau success kiểm tra cart clear. Có thể dùng cart B đối chứng nhưng không thay thế recovery sequence của A.
- **Assertions:** Malformed transport body không được thực hiện semantic Checkout; request valid tiếp theo vẫn có thể Checkout với preconditions đầy đủ; sau observed success cart clear (FR-08). Error status/body và rollback details không assert.
- **Verification/Isolation:** Before/after snapshots, fresh fixture per run; request raw phải được Newman/Postman gửi nguyên văn.
- **Limitation:** Cần G4 xác nhận body transport support và cart representation.

### O-REM-01 — INCOMPLETE

- **Objective/Preconditions/Data đã chỉnh:** Hai Admin account đã được provision/approved, hai order fresh ở `pending`, mỗi Admin chỉ thao tác order riêng. Chụp status trước/sau qua documented Admin route.
- **Assertions:** JWT hợp lệ có `role=admin` được phép đưa pending→confirmed theo FR-10/FR-12/FR-18; Order A/B tương ứng observed `confirmed`. Không assert payload/status/audit log/concurrency semantics.
- **Verification/Isolation:** Order và Admin fixture riêng; tất cả setup/target/verification request có `X-Student-Id`.
- **Limitation:** Chưa có second Admin/order provisioning route trong specification.

### O-REM-02 — INCOMPLETE

- **Corrected sequence:** Snapshot order A/B `pending`; malformed raw JSON chỉ gửi A, sau đó snapshot A; normal `{ "status": "confirmed" }` gửi B, sau đó verify B. A/B không dùng lại.
- **Assertions:** B must reach `confirmed` under valid Admin transition (FR-10/FR-18). Với A, malformed-body outcome/no-mutation chỉ observation vì parser contract chưa đặc tả; không suy diễn response status.
- **Limitation:** Cần raw-body support và state endpoint/field path.

### O-REM-03 — VALID

- **Corrected design:** Giữ raw duplicate `status` request duy nhất trên fresh `pending` order, capture redacted request/response và state afterward. Không quyết định precedence, status/error schema hay compliance solely from parser choice.
- **Verification/Isolation:** Case là exploratory characterization; dispose fixture after request. Không automated PASS/FAIL theo state outcome nếu chưa có supplemental contract.

### O-REM-04 — INCOMPLETE

- **Objective/Preconditions/Data đã chỉnh:** Chọn một encoded-path probe cụ thể chỉ sau review an toàn và xác nhận nó không là ordinary valid ID. Snapshot hai known orders A/B trước/sau; request valid Admin token và ordinary allowed target status.
- **Assertions:** Probe không được mutate ngoài ý muốn A/B (SEC-02/SEC-03 target integrity). Không assert a specific parser/rejection/status; không claim encoded-path contract.
- **Verification/Isolation:** Dedicated orders with distinguishable initial states; no cleanup assumed.
- **Limitation:** Cần approval input cụ thể, route encoding behavior và observable state API.

### O-REM-05 — INCOMPLETE

- **Objective/Preconditions/Data đã chỉnh:** Fresh pending order owned by controlled user; snapshot all permitted documented view/list/history routes and record candidate status paths; Admin changes it to confirmed; apply approved settling strategy; re-read same routes.
- **Assertions:** Valid Admin transition must yield `confirmed` (FR-10/FR-18). Cross-endpoint values are a proposed consistency relation; discrepancies are observations unless a field contract is confirmed. Không assert latency/schema/ownership beyond documented access.
- **Verification/Isolation:** Document route authentication contexts, settle timeout as operational parameter, dispose fixture after run.
- **Limitation:** `GET /api/admin/orders`, `GET /api/orders/my-orders`, `GET /api/orders/:id` lack response schemas/field path in specification.

## G4 backlog sau khi xác nhận

1. Provision fresh isolated user/cart/order fixtures; second Admin fixture only if approved.
2. Confirm API-visible cart/order state and accepted-total field paths without elevating observed shape to normative schema.
3. Configure raw-body transmission for malformed/duplicate-key JSON and redact output.
4. Establish monotonic timing/correlation approach for FR-02 lockout boundary.
5. Prepare approved Admin UI route and real manual rendering evidence for `C-REM-04`.
6. Apply `X-Student-Id: 23120252` to every setup, target, verification and cleanup request.

## Student confirmation block

**Đã xác nhận bởi sinh viên — 2026-12-01:** chấp thuận toàn bộ verdict, reasoning, corrected design và duplicate disposition trong tài liệu này: `VALID` cho `C-REM-02`, `O-REM-03`; `INVALID` cho `C-REM-03`; `INCOMPLETE` cho 8 case còn lại. `C-REM-03` giữ audit history, cross-map với `C-SEC-07` và không double-count executable coverage.

Các Human Audit fields, Freeze V2 và G4 backlog đã được đồng bộ theo xác nhận này; không thay đổi 94 Human Audit decisions trước đó.
