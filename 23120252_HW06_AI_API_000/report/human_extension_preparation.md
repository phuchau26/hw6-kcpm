# G3.6.1 — Human Extension Preparation

## 1. Phạm vi

Tài liệu này là reference material để sinh viên tự thiết kế Human Extension sau G3.5. Nó không tạo test case mới, không thay đổi 94 AI-generated source artifacts, không thực thi API và không là evidence.

Các gaps được suy ra từ 94 records đã Human Audit confirmation tại commit `199dcd3`, cùng corrections/blockers đã được sinh viên xác nhận. Một gap không tự chứng minh defect và không phải mọi gap đều có definitive test oracle.

## 2. Login — `POST /api/login`

| Hạng mục | Reference cho sinh viên |
| --- | --- |
| Requirements liên quan | API Specification dòng 23–32; FR-02 dòng 38–44; SEC-01/SEC-02. |
| Existing coverage | EP/BVA credential shape, failed attempts/lockout sequences, token/authentication risks và partial response checks. |
| Remaining gaps | Concurrency giữa các login cùng account; exact failed-attempt counter; timing boundary quanh 30-second lockout; race giữa successful login và failed login; JWT claims/expiry/revocation; formal error response/content type. |
| Fixture khả dụng | Dedicated user/account; valid/invalid credential fixtures; clock/timing log; protected endpoint đã được phép dùng cho verification. Không ghi password/JWT thật vào artifact. |
| Observable verification | Token/session hoặc hành vi trên protected API được phép; các counter nội bộ/JWT claim không phải API oracle nếu chưa được đặc tả. |
| Ambiguities cần tránh | Không suy diễn reset-counter semantics, exact status/error schema, token claims, expiration hay revocation policy. |

### Câu hỏi định hướng

1. Có cách nào tạo hai luồng login cho cùng fixture mà không làm state của test khác bị ảnh hưởng?
2. Có thể định nghĩa time window và tolerance để phân biệt request trong/sau 30 giây, dựa trên FR-02, mà không giả định counter reset không?
3. Một verification request đến protected API nào là được phép và chứng minh được token usable hay không?
4. Trường hợp condition combination nào giữa credential validity, lockout state và authentication context chưa có assertion độc lập?

## 3. Checkout — `POST /api/checkout`

| Hạng mục | Reference cho sinh viên |
| --- | --- |
| Requirements liên quan | API Specification dòng 110–137; FR-07, FR-08; SEC-02, SEC-05. |
| Existing coverage | Auth header partitions, total/address partitions, server-derived-total invariant, empty cart, cart-clear conditional postcondition, retry/replay exploration, cross-account và injection risk. |
| Remaining gaps | Concurrent Checkout trên cùng cart; timing giữa cart modification và Checkout; accepted total API-visible source; cart/order before-after consistency; duplicate order observation; failure recovery/partial effects; multi-account cart isolation; raw duplicate JSON member behavior. |
| Fixture khả dụng | Fresh user/cart per independent case; controlled product/cart total; two independent A/B users/carts; documented Cart and order-history endpoints chỉ dùng theo setup/verification được duyệt. |
| Observable verification | Authorized `GET /api/cart`; `GET /api/orders/my-orders` là observation channel nhưng response/order relation chưa formalized; accepted total cần nguồn được xác nhận trước khi dùng làm definitive assertion. |
| Ambiguities cần tránh | Không quyết định reject hay ignore/recalculate `total_amount`; không suy diễn non-empty cart, order initial state, rollback, atomicity, idempotency, ownership model, status/schema. |

### Câu hỏi định hướng

1. Nếu hai request Checkout cạnh tranh trên một cart fixture, precondition/reset nào bảo đảm kết quả quan sát được không nhiễm sang case khác?
2. Có API-visible source nào cho accepted total? Nếu không, test cần được phân loại oracle thế nào?
3. Snapshot cart/order nào phải được lấy trước và sau target request để kiểm tra data integrity mà không giả định order creation?
4. Condition combination nào giữa JWT, cart ownership, total mismatch và replay có security invariant rõ ràng?

## 4. Admin Update Order Status — `PUT /api/admin/orders/:id/status`

| Hạng mục | Reference cho sinh viên |
| --- | --- |
| Requirements liên quan | API Specification dòng 171–182; FR-10, FR-12, FR-18; SEC-02, SEC-03, SEC-05. |
| Existing coverage | Lexical status partitions, valid/invalid transition matrix, final-state rules, authorization/risk cases, SQL-injection-like risk and broad Admin scope. |
| Remaining gaps | Concurrent Admin updates on one order; state race/consistency; concrete order-state lookup; fixture creation/reset for each source state; no-op/replay observation; path nonexistence/format mutation check; cross-fixture redirection; failure recovery following invalid state update. |
| Fixture khả dụng | Fresh orders prepared at documented source states; Admin/non-Admin contexts; controlled A/B order fixtures; permitted Admin order observation endpoint. Every future setup/target/verification request needs `X-Student-Id`. |
| Observable verification | API-visible Admin order-state observation once confirmed in setup. Database, audit history, notification, inventory and refund are not approved oracle sources. |
| Ambiguities cần tránh | Không suy diễn initial order state, `shipping → canceled`, same-state acceptance, idempotency/replay, `:id` format, response schema/status, inventory/refund/notification effects. |

### Câu hỏi định hướng

1. Làm thế nào để hai Admin update cạnh tranh được quan sát theo state machine mà không dùng database hoặc tự suy diễn last-write-wins?
2. Fixture nào phải được chuẩn bị riêng để state source của mỗi transition không phụ thuộc case trước?
3. Với same-state/repeated request, assertion nào chỉ kiểm tra unintended transition mà không áp đặt idempotency?
4. Với invalid/nonexistent path hay extra body property, controlled order nào cần snapshot trước/sau để phát hiện unintended mutation?

## 5. Quy tắc thiết kế Human Extension

1. Sinh viên tự điền worksheet `Human Extension Template`; không đổi `Generated By` thành Human trước khi có test case do sinh viên tự thiết kế.
2. Một case phải nêu requirement/reference, reason AI missed, fixture/reset, verification method và oracle classification trước khi được Human Audit.
3. Nếu specification không đủ oracle, ghi `EXPLORATORY`, `PARTIAL` hoặc blocker phù hợp; không tự chuyển thành PASS/FAIL case.
4. Không ghi actual result/evidence trước execution thực tế ở giai đoạn sau.
