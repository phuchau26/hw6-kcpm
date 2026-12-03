# G5 — CI/CD Integration

## Mục tiêu và kiến trúc

G5 dùng GitHub Actions để checkout repository, cài Node.js 20/dependencies, reset SQLite seed bằng `node database.js`, khởi động EShop, chờ `/api/products`, tạo fixture runtime, chạy Newman, redact artifact và upload evidence. Workflows ở:

- `.github/workflows/hw06-ci-pass-demo.yml`: demonstration scope Login có ý nghĩa, chỉ được coi là pipeline-health/pass demonstration.
- `.github/workflows/hw06-ci-regression.yml`: official normative regression Login + Checkout + Admin. Workflow giữ exit code từng suite, upload evidence trước, rồi fail job nếu bất kỳ required suite fail.

Mọi request của fixture helper và collection-level pre-request script mang `X-Student-Id: 23120252`. `verify_ci_evidence.js` đọc Newman JSON thật và fail khi thiếu header.

## Pre-CI validation thực tế

- Unified ledger có 46 `EXPLORATORY OBSERVATION`; `validate_g5_preflight.js` xác nhận mỗi record có evidence path và documented oracle limitation. Các observation không được chuyển thành PASS.
- Final Newman trước G5 có 25 requests, khác 387 auxiliary requests của G4. Đây là regression subset; raw-body, timing, concurrency và stateful fixture orchestration dùng auxiliary runner nên không được gọi là full Newman coverage.
- Discrepancy Admin G4 đã được kiểm tra: run Admin 0 failure cũ dùng `fixture_order_id` rỗng, nên request trả 404 và assertion `status != 200` pass vacuously. Helper CI hiện tạo checkout fixture thật và điền order ID. Local CI-equivalent Admin run trả `admin_exit=1` do `FR-12 normal user prohibited` thực tế fail; đây là expected SUT defect, không phải infrastructure failure.

## Fixture, secrets và evidence

`prepare_ci_environment.js` đăng ký user synthetic khi runtime, chuẩn bị cart/order fixture và ghi environment tạm trong `$RUNNER_TEMP`. Tokens/passwords không được commit. Official Admin regression yêu cầu GitHub Secrets `HW06_CI_ADMIN_EMAIL` và `HW06_CI_ADMIN_PASSWORD`; thiếu secrets là infrastructure prerequisite failure rõ ràng, không bị che giấu.

`redact_ci_artifacts.js` redact password/JWT từ JSON, HTML và console trước `actions/upload-artifact`. Workflow upload reports kể cả khi test assertions fail.

## Passing vs failing scope

Passing demonstration commit `2f6d47d` chạy Login collection với fixture runtime. Nó không chứng minh toàn bộ SUT không lỗi. Official regression commit `4dcfd2c` chạy Login, Checkout và Admin; Checkout/Admin normative assertions dự kiến phát hiện verified defects and therefore fail the workflow truthfully. Không dùng `continue-on-error`, `|| true`, `--suppress-exit-code` hoặc conditional skip để làm xanh workflow.

## Actual GitHub execution status

Hai commits đã được push để trigger GitHub Actions. Tuy nhiên, environment hiện tại không có quyền đọc private Actions runs/logs: REST API unauthenticated trả `404`; `gh run list` không kết nối được proxy/auth. Ngoài ra, official Admin regression cần hai repository secrets chưa thể provision qua quyền hiện có. Vì vậy chưa có actual run URL, conclusion, uploaded artifact reference hoặc screenshot nào được tuyên bố. Các thao tác xác minh chính xác nằm trong [G5 Manual Actions](G5_MANUAL_ACTIONS.md).

## Actual remote verification update (2026-12-02)

Sau khi sinh viên xác thực GitHub CLI, infrastructure defect được xác minh: workflows ban đầu tham chiếu SUT chưa tồn tại trong runner. Commit `ee68069` clone pinned SUT revision `85af3ba` trước khi cài dependencies. Run pass demo [46892087410](https://github.com/phuchau26/hw6-kcpm/actions/runs/46892087410) tại `ee68069` kết thúc **success**. Run regression [46892087538](https://github.com/phuchau26/hw6-kcpm/actions/runs/46892087538) kết thúc **failure** vì `HW06_CI_ADMIN_EMAIL` và `HW06_CI_ADMIN_PASSWORD` đang rỗng; log xác nhận nó chưa chạy assertion suite. Đây không phải failing-test demonstration. Sinh viên phải provision hai secrets và re-run regression để thu assertion-failure URL/artifacts/screenshots thật.

## Actual regression after secret provisioning (2026-12-02)

Sau khi sinh viên provision hai repository secrets, workflow dispatch trên `master` tại commit `2d2e65aa3659255fd9deb2c676b6bd3ef4bb99d1` tạo run [46894041552](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552). Kết quả workflow là **failure có chủ đích do normative assertions**, không phải infrastructure:

- Các bước checkout, Node 20, clone pinned SUT `85af3ba`, `npm ci`, cài Newman/reporter, reset database, khởi động SUT, readiness check, tạo fixture CI và upload artifact đều **success**.
- `Setup Admin Login` trong Admin suite trả `200 OK`; xác nhận Admin fixture/secrets được dùng thành công, nhưng không ghi giá trị credential vào log hay artifact.
- Ba Newman suites đều đã chạy và tạo đầy đủ JSON/HTML/console artifacts: Login `15 requests`, `17 assertions`, `0 failed`; Checkout `6 requests`, `6 assertions`, `2 failed`; Admin `4 requests`, `2 assertions`, `1 failed`.
- Exit code được workflow giữ riêng: `login_exit=0`, `checkout_exit=1`, `admin_exit=1`. Job chỉ fail tại bước cuối `Fail workflow when a required regression assertion failed`, sau khi artifact đã upload.
- Các assertion fail thực tế là `FR-08 server total` (observed `1`, expected `30000000`), `FR-08 cart clear` (observed 2 cart items, expected 0), và `FR-12 normal user prohibited` (normal user update trả `200`). Đây là các observations/defects normative đã được collection assert, không phải kết quả do thiếu secret, startup hay dependency.
- `verify_ci_evidence.js` hoàn tất thành công trong bước regression; collection-level pre-request script đã upsert `X-Student-Id: 23120252` cho mọi request và verifier không báo lỗi thiếu header. Đây là xác minh evidence thực tế, không thay thế screenshot console do sinh viên chụp.

Artifact GitHub Actions `hw06-ci-regression-2d2e65aa3659255fd9deb2c676b6bd3ef4bb99d1` chứa `login.json/html/console.log`, `checkout.json/html/console.log`, `admin.json/html/console.log`, suite exits và SUT log đã được redact trước upload. Không dùng output này để suy ra normative schema ngoài assertions đã ghi rõ.

## Screenshot và submission evidence đã xác minh

Các screenshot thật đã được kiểm tra trực quan và tích hợp: `test-execution/g5/screenshots/ci_pass.png` xác nhận pass run `46892087410`/`ee68069`; `ci_fail.png` xác nhận regression run `46894041552`/`2d2e65a`; `ci_regression_steps.png` cho thấy toàn bộ setup/fixture/upload steps success và final assertion gate failure; `ci_artifacts.png` cho thấy artifact regression. Bản artifact đã tải, redact lần hai và lưu ở [`../test-execution/g5/evidence/remote-ci/46894041552/`](../test-execution/g5/evidence/remote-ci/46894041552/). `verify_ci_evidence.js` đã được chạy độc lập với Login, Checkout và Admin reports: tương ứng 15, 6 và 4 requests đều có header Student ID.

## Reproduction

1. Mở run pass [46892087410](https://github.com/phuchau26/hw6-kcpm/actions/runs/46892087410) và regression [46894041552](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552) khi đăng nhập GitHub.
2. Tải/download hoặc mở artifact regression đã redact; đối chiếu ba JSON/HTML/console log và suite exits.
3. Chụp ảnh thật theo `G5_MANUAL_ACTIONS.md`; không thêm credential/JWT vào screenshot hay Git.
4. Passing demonstration ở commit `ee68069` phải xanh; regression assertion demonstration ở commit `2d2e65a` phải đỏ do assertions nêu trên, không phải startup/dependency failure.

## Status

**STATUS: PARTIAL.** Hai remote runs có URL/conclusion thật và regression đã được xác minh bằng log/artifact thật. Các screenshot Actions/Newman do sinh viên chụp, sơ đồ sinh viên tự vẽ, UI-only verification và final packaging vẫn là manual deliverables; vì vậy không tuyên bố G5/submission PASS hoàn toàn.

## Workflow cập nhật trên nhánh `codex`

Regression tự chạy khi thay đổi workflow, helper CI hoặc collections trên `master` và `codex`. Job chạy cùng ba collection với Newman 6.2.3, giữ exit code riêng, lọc dữ liệu nhạy cảm trước khi upload và xác minh header Student ID. Kết quả chung chỉ xanh khi cả ba suite trả 0 và đầy đủ bằng chứng.

Khi chạy thủ công, có thể chọn `sut_revision` là SHA đầy đủ thuộc lịch sử `main` của [EShop upstream](https://github.com/ttbhanh/eshop-sut). Mặc định vẫn dùng `85af3ba` để đối chiếu các lỗi đã công bố. Lượt xanh cho cả ba API cần một revision EShop đã sửa các lỗi đó và một run thật; lượt Login smoke cũ chỉ là bằng chứng cho Login.

## Xác minh workflow mới trên GitHub

[Run 47080163252](https://github.com/phuchau26/hw6-kcpm/actions/runs/47080163252) chạy tự động trên nhánh `codex` tại commit `60c3cf8`. Clone, cài đặt, readiness, fixture, chạy ba suite kèm kiểm tra header và upload báo cáo đều thành công. Bước tổng hợp exit code thất bại, nên kết quả chung là **FAILURE**. GitHub xác nhận upload thành công; máy Cloud không tải được artifact do HTTP 403. Số assertion chi tiết ở các mục trước thuộc run lịch sử `46894041552`.
