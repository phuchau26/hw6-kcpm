# G6 — Báo cáo validation AI Test Generator

## Phạm vi

Validation này kiểm tra **generator thiết kế test**, không gọi HTTP, không thay thế kết quả G4 và không thêm record vào inventory 121 của HW06. Harness tạo candidate có traceability/oracle rõ ràng từ input có cấu trúc; sau đó kiểm tra ID duy nhất và sự hiện diện của requirement/oracle.

## Kết quả thực tế

| Kịch bản | Input | Lệnh | Output | Kết quả |
|---|---|---|---|---|
| A — EShop excerpt | `validation/eshop_input.json` | `node validation/validate_examples.js validation/eshop_input.json validation/eshop_output.json` | 8 candidate, 1 `EXPLORATORY` | PASS |
| B — Library REST API chưa từng xuất hiện trong HW06 | `validation/library_input.json` | `node validation/validate_examples.js validation/library_input.json validation/library_output.json` | 8 candidate, 2 `EXPLORATORY` | PASS |

Kịch bản A dùng `POST /api/login` ở mức excerpt: `FR-02`, `SEC-02`, email format được định nghĩa, failed-attempt transition, và ambiguity reset counter. Nó minh họa EP, state, security và cách giữ ambiguity ở `EXPLORATORY`; không khẳng định đây là 8 test case chính thức của EShop.

Kịch bản B dùng `POST /loans/:bookId` với requirement giả lập `LIB-FR-04`, `LIB-SEC-01`. `bookId` có “format unspecified”, vì vậy harness **không** sinh invalid-format candidate. Điều này xác nhận generator không biến thiếu đặc tả thành expected behavior và không hard-code Login/Checkout/Admin, `23120252`, endpoint EShop hay fixture EShop.

## Kiểm tra chất lượng

- Các ID output được kiểm tra unique trước khi ghi file.
- Mọi candidate có ít nhất một requirement và một oracle classification.
- Constraint format chỉ tạo candidate khi input ghi chính xác `format defined`; “format unspecified” không đủ căn cứ.
- Không có BVA vì hai input không có ngưỡng định lượng.
- Không có Schema Validation candidate khi input không có response constraint đủ formal.

## Giới hạn

Harness là validation regression nhỏ, không phải implementation đầy đủ của AI agent, Postman collection hay evidence thực thi. Đặc tả thực tế vẫn cần được đọc, Human Audit phải được sinh viên xác nhận, và API execution chỉ được thực hiện trong môi trường được cho phép với fixture/evidence riêng.
