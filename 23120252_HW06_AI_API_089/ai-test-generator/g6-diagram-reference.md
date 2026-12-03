# G6 — Sơ đồ AI Test Generator

Sơ đồ này do sinh viên tự vẽ, minh họa quy trình trong pseudocode và dùng cho bản nộp chính thức.

![Sơ đồ G6 do sinh viên tự vẽ](g6_diagram_student.png)

```mermaid
flowchart TD
    A["Đầu vào: đặc tả, quy tắc nghiệp vụ, fixture và inventory"] --> B["Trích xuất endpoint, yêu cầu, ràng buộc và trạng thái"]
    B --> C["Lập ma trận bao phủ và ghi điểm chưa rõ"]
    C --> D["Sinh ca EP/BVA, chuyển trạng thái, bảo mật và schema theo căn cứ"]
    D --> E["Gán ID, phân loại oracle, kiểm tra khả năng quan sát"]
    E --> F["Dò trùng, cross-map và rà soát khoảng trống"]
    F --> G{"Còn khoảng trống có căn cứ và fixture?"}
    G -->|Có| D
    G -->|Không| H["Chốt inventory và ghi khoảng trống chưa thể xử lý"]
    H --> I["Sinh viên audit, ghi hiệu chỉnh riêng và bổ sung ca"]
    I --> J{"Có fixture, oracle và cách xác minh?"}
    J -->|Có| K["Thực thi ca và lưu request, assertion, actual, evidence"]
    J -->|Thiếu căn cứ| L["Ghi BLOCKED hoặc quan sát exploratory nếu khả thi"]
    K --> M["Xuất ledger và truy vết theo Test Case ID"]
    L --> M
```

Mỗi vòng bổ sung phải có điều kiện kiểm thử mới, có căn cứ và quan sát được. Dừng khi khoảng trống cần thêm đặc tả hoặc fixture, hoặc khi ứng viên còn lại trùng mục tiêu kiểm thử.

[Pseudocode](algorithm_pseudocode.md) · [Hướng dẫn tự vẽ](diagram_drawing_guide.md)
