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

## Reproduction

1. Configure two GitHub Secrets cho Admin demo account.
2. Push workflow commit hoặc chọn `workflow_dispatch` từ GitHub Actions.
3. Mở Actions run, tải artifact đã redact, rồi ghi actual URL/conclusion/screenshot theo `G5_MANUAL_ACTIONS.md`.
4. Passing workflow phải xanh; official regression phải fail vì assertion SUT thực tế, không phải startup/dependency failure.

## Status

CI configuration và local CI-equivalent execution đã được validated. G5 chưa thể được PASS cho đến khi student xác minh actual GitHub Actions passing/failing runs, URLs và screenshots.
