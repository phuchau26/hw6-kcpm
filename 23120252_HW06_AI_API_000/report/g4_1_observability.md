# G4.1 — Observability Findings

## Nguyên tắc

Các field dưới đây là **observed response representation** của SUT `85af3ba`, không tự trở thành normative response contract. Expected result official vẫn dựa vào API specification/SRS và Human Audit corrections.

| Khả năng quan sát | Endpoint smoke | Representation thực tế | Căn cứ specification | Có thể dùng verification? | Giới hạn |
| --- | --- | --- | --- | --- | --- |
| JWT authentication | `POST /api/login` | Root fields `message`, `token`, `user`; `token` là string non-empty trong run | API spec 1.2; FR-02 | Có, để gọi protected API runtime | JWT claims/expiry/revocation chưa được đặc tả. |
| User identity / role | `POST /api/login` | `user` có `id`, `email`, `name`, `role` cùng fields khác | API spec chỉ nói token và user information; FR-12 nói admin role | Có thể hỗ trợ fixture routing, không là schema required chưa review | Quan sát response có cả `password`, `reset_token`, `login_attempts`, `locked_until`; đây là sensitive-data observation, không dùng làm expected schema và cần security follow-up. |
| Cart accessibility | `GET /api/cart` | Root là JSON array; fixture test user trả `[]` | API spec 4.1 yêu cầu JWT | Có, xác minh protected endpoint reachable và empty cart representation hiện tại | Không quan sát được item/quantity/line total/cart total do cart rỗng. Không suy ra schema item. |
| Cart items / quantity / total | `GET /api/cart` | Chưa quan sát được field item vì array rỗng | FR-07, FR-08 | Chưa | Cần fixture cart độc lập hoặc documented fixture setup trước khi dùng before/after snapshot. |
| Order history / order ID / accepted total / status | `GET /api/admin/orders` | Root là JSON array; Admin fixture trả `[]` | API spec 6.2, FR-10/FR-18 | Chưa | Không có order fixture; không thực hiện mutation để tạo order. |
| Admin authorization accessibility | `GET /api/admin/orders` sau Admin Login | 200 và JSON parseable | API spec 6; FR-12; SEC-02/SEC-03 | Có, chỉ ở mức smoke access | Chưa kiểm tra normal-user denial, state update, ownership hoặc BFLA. |
| Failed attempts / lockout | Chưa chạy | Không có API-visible field contract được dùng | FR-02 | Chưa | Login response quan sát có fields liên quan nhưng không nâng chúng thành test oracle; cần sequence fixture/time control. |

## Implication cho G4 sau

1. Có thể triển khai Login basic success và protected-endpoint verification với token runtime; không log/commit token.
2. Checkout và Admin state verification vẫn cần fixture factory/reset hoặc API setup được đặc tả.
3. Trước khi automation assertion dựa vào cart/order fields, phải ghi nhận fixture và response path thực tế, sau đó phân biệt characterization observation với specification-based assertion.
4. Sensitive fields quan sát trong Login response là finding cần review riêng; checkpoint này không kết luận defect và không sửa SUT.
