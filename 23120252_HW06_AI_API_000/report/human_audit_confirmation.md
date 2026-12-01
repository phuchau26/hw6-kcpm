# G3.5 — Human Audit Confirmation

## 1. Xác nhận của sinh viên

Sinh viên đã review và xác nhận toàn bộ 94 AI-assisted recommendations trong `Global Audit Review` tại commit `1a5144a`. Các verdict, reasoning và correction AI-assisted được sinh viên chấp thuận và đã được ghi thành Human Audit decision; đây không còn là recommendation PENDING.

| API | VALID | INVALID | INCOMPLETE | Tổng |
| --- | ---: | ---: | ---: | ---: |
| Login | 4 | 1 | 29 | 34 |
| Checkout | 3 | 0 | 27 | 30 |
| Admin Update Order Status | 13 | 0 | 17 | 30 |
| **Tổng** | **20** | **1** | **73** | **94** |

`Review Status` của 94 record là `CONFIRMED BY STUDENT`. `Execution Status` vẫn là `NOT RUN`; không có Actual Result, Evidence Reference hay Bug ID được tạo.

## 2. Duplicate disposition

`L-SCH-01` được sinh viên xác nhận là **duplicate coverage** với `L-EPBVA-01`. Original ID, original expected result và audit history được giữ nguyên. Khi thực thi, case được cross-map/consolidate để không double-count unique executable coverage; đây không biến case thành lỗi kỹ thuật hoặc xóa record lịch sử.

`L-ST-09` được giữ là `INCOMPLETE`, không phải duplicate hoàn toàn, vì có time-guard lockout riêng. `O-EPBVA-01` và `O-ST-01` cũng là legitimate variants: EP cô lập enum/baseline; State Transition cô lập transition assertion và observation method.

## 3. Corrections đã xác nhận

Workbook ghi Human Audit Reason, Human Correction, Corrected Expected Result, Corrected Verification Method, Corrected Oracle Classification, Review Status và Duplicate Disposition cho từng record. Các correction duy trì các nguyên tắc sau:

- Không tự đặt HTTP status, error/response schema, rollback, inventory, refund, notification hoặc idempotency chưa được đặc tả.
- Invalid/incomplete credential, lockout và unauthorized context không được dẫn đến authentication/authorization hoặc mutation trái phép khi có invariant tương ứng.
- Conditional assertion không được bị bỏ qua rồi coi là PASS; cần success criterion và phương pháp quan sát phù hợp.
- Test sequence phải dùng fixture cô lập hoặc reset hợp lệ; setup, target và verification request thực hiện sau này đều cần `X-Student-Id` theo yêu cầu đề bài.

## 4. Blocker còn lại trước execution

1. API-visible method để quan sát Login token/session, Checkout accepted total/cart/order và Admin exact order state cần được xác nhận trong setup G4.
2. Lockout timing tolerance, Checkout order creation/initial state, replay/idempotency, same-state update và `shipping → canceled` vẫn có ambiguity đã được bảo toàn.
3. Một số security case chỉ có behavioral/partial oracle; API-only testing không chứng minh parameterized queries hoặc implementation internals.
4. Fixture create/reset và cross-account isolation strategy cần được chuẩn bị bằng API/documented setup hợp lệ trước execution.

## 5. Giới hạn

G3.5 chỉ xác nhận Human Audit; không chạy API, không sửa SUT, không sinh Human Extension, không tạo evidence và không thay đổi 94 Markdown AI-generated source artifacts.
# Addendum — Final G3 Closure V2 (2026-12-01)

Sinh viên đã xác nhận toàn bộ 11 supplementary Human Audit recommendations. Các verdict chính thức là `VALID`: `C-REM-02`, `O-REM-03`; `INVALID`: `C-REM-03`; `INCOMPLETE`: 8 case còn lại. `C-REM-03` được giữ trong lịch sử, cross-map với `C-SEC-07` và không double-count. Tổng Human Audit confirmed là **105/105**. Corrected designs và G4 blockers xem [Final G3 Closure V2](final_g3_closure_v2.md).
