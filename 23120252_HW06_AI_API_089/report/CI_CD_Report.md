# Báo cáo CI/CD — HW06


## Pipeline và failure handling

GitHub Actions checkout bài làm, clone SUT tại 85af3ba, cài dependencies, seed SQLite trên runner cô lập, start backend, đợi readiness và tạo fixtures. Chạy ba collections, lưu exit codes, redact/upload artifacts rồi fail assertion gate nếu suite lỗi.

| Thành phần | Quyết định triển khai |
| --- | --- |
| SUT | Pin revision; không sửa code để regression xanh |
| Secrets | HW06_CI_ADMIN_EMAIL/PASSWORD; không in giá trị |
| Fixtures | User/cart/order thật; không dùng order ID rỗng cho denial test |
| Evidence | JSON, HTML, console, suite exits; upload cả khi assertion fail |
| Header verification | Kiểm tra login.json, checkout.json và admin.json |
| Final gate | Giữ exit codes; không vô hiệu hóa failing assertions |

## Workflow cập nhật trên nhánh `codex`

Regression tự chạy khi thay đổi workflow, helper CI hoặc collections trên `master` và `codex`. Job chạy cùng ba collection với Newman 6.2.3, giữ exit code riêng, lọc dữ liệu nhạy cảm trước khi upload và xác minh header Student ID. Kết quả chung chỉ xanh khi cả ba suite trả 0 và đầy đủ bằng chứng.

Khi chạy thủ công, có thể chọn `sut_revision` là SHA đầy đủ thuộc lịch sử `main` của [EShop upstream](https://github.com/ttbhanh/eshop-sut). Mặc định vẫn dùng `85af3ba` để đối chiếu các lỗi đã công bố. Lượt xanh cho cả ba API cần một revision EShop đã sửa các lỗi đó và một run thật; lượt Login smoke cũ chỉ là bằng chứng cho Login.

## Xác minh workflow mới trên GitHub

[Run 47080163252](https://github.com/phuchau26/hw6-kcpm/actions/runs/47080163252) chạy tự động trên nhánh `codex` tại commit `60c3cf8`. Clone, cài đặt, readiness, fixture, chạy ba suite kèm kiểm tra header và upload báo cáo đều thành công. Bước tổng hợp exit code thất bại, nên kết quả chung là **FAILURE**. GitHub xác nhận upload thành công; máy Cloud không tải được artifact do HTTP 403. Số assertion chi tiết bên dưới thuộc run lịch sử `46894041552`.

## Hai run lịch sử có evidence

| Run / commit | Phạm vi | Conclusion |
| --- | --- | --- |
| 46892087410 / ee68069 | Login pass demonstration | SUCCESS |
| 46894041552 / 2d2e65a | Login + Checkout + Admin regression | FAILURE do assertions |

URLs: [PASS run](https://github.com/phuchau26/hw6-kcpm/actions/runs/46892087410) và [FAIL run](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552). Hai runs thuộc **hai commits khác nhau**. Setup Admin Login trong regression trả 200; startup/fixtures/upload hoàn tất.

**Giới hạn rubric:** pass demonstration chỉ chạy Login, không chứng minh tất cả test của cả ba API đều pass. Vì vậy không dùng run xanh này để tuyên bố đáp ứng đầy đủ all-passing full-suite demonstration theo §6 của đề. Đây là limitation, không che bằng subset success và không sửa SUT/assertions để lấy run xanh.

## Assertion statistics và CI evidence

| Suite — 46894041552 | Requests | Đạt | Lỗi | Header đúng |
| --- | --- | --- | --- | --- |
| Login | 15 | 17 | 0 | 15/15 |
| Checkout | 6 | 4 | 2 | 6/6 |
| Admin | 4 | 1 | 1 | 4/4 |
| Tổng | 25 | 22 | 3 | 25/25 |

![Hình 3. Remote regression: setup/upload thành công, final assertion gate thất bại.](../test-execution/g5/screenshots/ci_regression_steps.png)

Checkout failures: server total (actual 1, expected 30.000.000), cart clear (còn hai items). Admin failure: normal-user update được chấp nhận. Đây là normative failures, không phải thiếu secrets hoặc backend chưa start. Exit codes: Login=0, Checkout=1, Admin=1.

Artifacts lưu tại test-execution/g5/evidence/remote-ci/46894041552/. Ảnh ci_pass.png, ci_fail.png, ci_artifacts.png bổ sung conclusion/commit và artifacts. Không cộng regression assertions lần nữa vào unified ledger, không rerun CI khi viết báo cáo.


## Workflows và ảnh GitHub Actions

- [Cấu hình Login pass demo](../.github/workflows/hw06-ci-pass-demo.yml)
- [Cấu hình regression ba API](../.github/workflows/hw06-ci-regression.yml)
- [Ảnh lượt Login thành công](../test-execution/g5/screenshots/ci_pass.png)
- [Ảnh lượt regression thất bại](../test-execution/g5/screenshots/ci_fail.png)
- [Ảnh artifact đã tải lên](../test-execution/g5/screenshots/ci_artifacts.png)
