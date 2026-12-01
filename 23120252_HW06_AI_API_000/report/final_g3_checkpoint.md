# Final G3 Checkpoint — Human Extension Completion & Test Suite Freeze

## Status và phạm vi freeze

**STATUS: PASS (G3 design/audit freeze; chưa thực thi).** Baseline AI-generated được bảo toàn tại `07be604`; 94 Human Audit decisions được sinh viên xác nhận tại `199dcd3`. Freeze này chỉ hợp nhất thiết kế, correction, traceability và execution readiness; không chạy API, không sửa SUT và không tạo evidence.

| Nhóm record | Số lượng | Ghi chú |
| --- | ---: | --- |
| AI-generated gốc | 94 | Giữ nguyên source artifacts. |
| Human Audit đã xác nhận | 94 | Cùng 94 ID ở trên, không cộng thành 188 test case. |
| Human Extension candidates | 16 | 15 accepted design cases + 1 supplementary BLOCKED (`C-HUM-03`). |
| Tổng record trong Final G3 Freeze | 110 | Là inventory record, **không** đồng nghĩa 110 executable test cases. |

Mục tiêu Human Extension đã đạt: Login 5, Checkout 5 accepted design cases, Admin Order Status 5; `C-HUM-03` được giữ lại minh bạch ở trạng thái BLOCKED.

## C-HUM-06 và duplicate disposition

`C-HUM-06 — Recovery After Unauthorized Checkout` được chấp nhận như một **legitimate recovery-sequence variant**. Case kiểm tra sequence invalid JWT → cart không bị thay đổi trái phép → valid Checkout tiếp theo → cart clear sau successful Checkout quan sát được. Căn cứ: `SEC-02`, `FR-08`.

Nó cross-map với `C-EPBVA-03`, `C-ST-04`, `C-ST-06`, nhưng không phải complete duplicate: `C-EPBVA-03` cô lập malformed token, `C-ST-06` chỉ quan sát unauthenticated state, và `C-ST-04` là retry sau failure không xác định. Oracle của C-HUM-06 là **PARTIAL** vì contract chưa xác định tiêu chí API-visible cho success/cart representation.

`L-SCH-01` vẫn là `DUPLICATE/CROSS-MAPPED` với `L-EPBVA-01`; original ID, baseline và Human Audit history được giữ nguyên. Duplicate disposition độc lập với technical validity.

## Execution readiness snapshot

Worksheet `Final G3 Freeze` áp dụng các nhãn: `READY`, `NEEDS FIXTURE`, `NEEDS ORACLE/VERIFICATION`, `EXPLORATORY`, `BLOCKED`, `DUPLICATE/CROSS-MAPPED`.

| Execution readiness | Số record | Ý nghĩa |
| --- | ---: | --- |
| READY | 0 | Chưa có fixture/API verification đã triển khai ở G4. |
| NEEDS FIXTURE | 13 | Cần tài khoản, cart hoặc order fixture độc lập. |
| NEEDS ORACLE/VERIFICATION | 72 | Cần xác nhận/thiết kế API-visible verification hoặc oracle partial. |
| EXPLORATORY | 22 | Chỉ ghi nhận observation; không tự coi là PASS. |
| BLOCKED | 2 | Thiếu controlled failure/oracle hoặc blocked baseline condition. |
| DUPLICATE/CROSS-MAPPED | 1 | Không double-count khi thực thi. |

Do đó số executable test case **READY hiện là 0**. Có 110 design records, nhưng record count không phải executable coverage; đặc biệt tồn tại một record cross-mapped và các record còn phụ thuộc fixture/oracle.

## Blockers còn lại

1. Checkout: accepted total/order count/cart representation cần API-visible source; không suy diễn idempotency, rollback hay atomicity.
2. Login: cần controlled account/time fixture và protected API verification; counter-reset semantics chưa được đặc tả.
3. Admin: cần order fixtures theo source state cùng API quan sát exact state; same-state và `shipping → canceled` vẫn ambiguous.
4. Không có response schema normative đầy đủ cho một số response/error contract.
5. `C-HUM-03` chưa có controlled failure mechanism và rollback oracle.

## G4 implementation plan — Postman/Newman

1. **Collection layout:** `00-Common`, `01-Setup`, `10-Login`, `20-Checkout`, `30-Admin`, `90-Verification`, `99-Cleanup-Isolation`. Setup/verification requests không tự được tính thành target test case.
2. **Environment:** `baseUrl`, `studentId=23120252`, runtime tokens, fixture identifiers, unique-run prefix, timestamp/correlation identifier. Không commit token/password thực tế.
3. **Headers:** mọi setup, target và verification request đều đặt `X-Student-Id: 23120252`; chỉ thêm `Authorization` và `Content-Type` khi contract/request phù hợp.
4. **Authentication/fixtures:** Login lấy token runtime; tách User A/User B/Admin; dùng cart/order/account fresh hoặc reset theo API được đặc tả. Không dùng database hoặc implementation internals làm setup/oracle.
5. **Scripts/assertions:** pre-request script chỉ tạo correlation/fixture identifiers và đặt header; assertion chỉ dùng corrected expected result đã có căn cứ, không hard-code HTTP status/schema chưa đặc tả.
6. **State verification:** dùng API quan sát được và before/after snapshots cho cart/order khi contract cho phép; nếu không quan sát được, giữ `NEEDS ORACLE/VERIFICATION` hoặc `EXPLORATORY`.
7. **Isolation/cleanup:** không dùng shared fixture ngoài sequence có chủ đích; cleanup chỉ qua endpoint được đặc tả. Mọi mutation test dùng fixture disposable.
8. **Concurrency:** Postman Runner/Newman tuần tự không chứng minh concurrency. G4 chỉ dùng parallel Newman processes hoặc runner được kiểm soát sau khi fixture/correlation strategy được phê duyệt; mỗi worker có fixture độc lập.
9. **Reporting/evidence:** khi và chỉ khi G4 được bắt đầu, Newman sẽ xuất JSON/HTML report theo cấu hình sẵn có; evidence chỉ là output thực tế của lần chạy, liên kết Test Case ID và không được tạo trước.

## Freeze baseline

Baseline cho giai đoạn G4 là commit freeze của checkpoint này (được ghi sau khi validation và push). Student Human Audit history tại `199dcd3`, AI-generated source baseline tại `07be604` và tất cả original artifacts đều được bảo toàn.
# Freeze V2 addendum — 2026-12-01

Freeze V1 (`641a632`) được bảo toàn. Sau student confirmation của 11 supplementary remediation cases, Freeze V2 có **105 AI-generated records (35/API), 105/105 Human Audit confirmed, 15 accepted Human Extension cases và 1 BLOCKED supplementary candidate**, tổng 121 inventory records. Chi tiết audit, duplicate disposition và G4 backlog: [final_g3_closure_v2.md](final_g3_closure_v2.md).
