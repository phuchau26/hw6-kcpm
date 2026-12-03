# Báo cáo lỗi — HW06

SUT EShop tại commit `85af3ba`. Bảy lỗi được ghi nhận trong các lượt thực thi đã lưu; cột kỳ vọng lấy từ FR/SEC tương ứng. Các ảnh GitHub Issues được giữ nguyên trong gói.

| Issue | Yêu cầu và kỳ vọng | Kết quả quan sát |
| --- | --- | --- |
| #1 | FR-02. Khóa sau ba lần sai liên tiếp và hết hạn theo thời gian quy định. | Khóa trước ngưỡng. Lượt đo đích vẫn ghi nhận tài khoản bị khóa sau 31 giây. |
| #2 | SEC-01. Phản hồi không tiết lộ mật khẩu dạng rõ. | Response đăng nhập thành công chứa mật khẩu dạng rõ. Evidence đã che giá trị. |
| #3 | FR-08. Máy chủ tự tính tổng tiền từ giỏ hàng. | Đơn hàng lưu tổng do client cung cấp. |
| #4 | FR-08. Giỏ hàng rỗng sau khi thanh toán thành công. | Giỏ còn sản phẩm khi truy vấn lại. |
| #5 | FR-12, SEC-03. Chỉ Admin được cập nhật trạng thái đơn. | Yêu cầu của user thường được chấp nhận và trạng thái đơn thay đổi. |
| #6 | FR-10. Đơn đã hủy giữ trạng thái kết thúc. | Hệ thống chấp nhận chuyển đơn đã hủy sang đã giao. |
| #7 | FR-18, SEC-04. Hiển thị địa chỉ người dùng dưới dạng văn bản an toàn. | Admin UI diễn giải định dạng HTML. Bằng chứng xác nhận hành vi hiển thị. |

## Bằng chứng

- [GitHub Issue #1](https://github.com/phuchau26/hw6-kcpm/issues/1) · [Ảnh Issue #1](../test-execution/g4/evidence/screenshots/issue_1.png)
- [GitHub Issue #2](https://github.com/phuchau26/hw6-kcpm/issues/2) · [Ảnh Issue #2](../test-execution/g4/evidence/screenshots/issue_2.png)
- [GitHub Issue #3](https://github.com/phuchau26/hw6-kcpm/issues/3) · [Ảnh Issue #3](../test-execution/g4/evidence/screenshots/issue_3.png)
- [GitHub Issue #4](https://github.com/phuchau26/hw6-kcpm/issues/4) · [Ảnh Issue #4](../test-execution/g4/evidence/screenshots/issue_4.png)
- [GitHub Issue #5](https://github.com/phuchau26/hw6-kcpm/issues/5) · [Ảnh Issue #5](../test-execution/g4/evidence/screenshots/issue_5.png)
- [GitHub Issue #6](https://github.com/phuchau26/hw6-kcpm/issues/6) · [Ảnh Issue #6](../test-execution/g4/evidence/screenshots/issue_6.png)
- [GitHub Issue #7](https://github.com/phuchau26/hw6-kcpm/issues/7) · [Ảnh Issue #7](../test-execution/g4/evidence/screenshots/issue_7.png)
- [Newman HTML](../test-execution/g4/evidence/local-newman-screenshot/20261203-142317/official-failures.html) · [Ảnh Admin UI cho Issue #7](../test-execution/g4/evidence/screenshots/c_rem_04_ui_safe_rendering.png)
