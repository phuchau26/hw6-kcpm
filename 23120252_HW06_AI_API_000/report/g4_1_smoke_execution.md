# G4.1 — Smoke Execution Report

## Scope và evidence

Đây là **infrastructure smoke**, không phải official execution của 110 inventory records. Không có Checkout hoặc Admin status mutation. Newman được chạy thật lúc 2026-12-01 (UTC+07), với SUT `85af3ba`, `http://localhost:3000`.

Command (credential được cấp qua local environment bị ignore):

```text
newman run .../HW06_G4.1_Smoke.postman_collection.json --environment .../HW06_G4.1.local.environment.json --reporters cli,json,htmlextra
```

Evidence đã redaction:

- `test-execution/g4.1/evidence/newman_smoke_console_redacted.txt`
- `test-execution/g4.1/evidence/newman_smoke_redacted.json`
- `test-execution/g4.1/evidence/newman_smoke_redacted.html`
- `test-execution/g4.1/evidence/observed_response_shapes.json`

Raw JSON/HTML/console chứa runtime secret đã bị xóa sau khi tạo bản redacted. Không có screenshot thật; console/JSON/HTML là evidence thực tế thay thế, không có ảnh giả lập.

## Kết quả thực tế

| Smoke request | HTTP thực tế | Assertions | Kết quả |
| --- | ---: | ---: | --- |
| `POST /api/login` — documented test user | 200 | Status 200; `token` non-empty string; `user` tồn tại | 3 PASS |
| `GET /api/cart` — authenticated user | 200 | Protected Cart reachable; JSON parseable | 2 PASS |
| `POST /api/login` — documented Admin | 200 | Status 200; `token` non-empty string | 2 PASS |
| `GET /api/admin/orders` — authenticated Admin | 200 | Admin endpoint reachable; JSON parseable | 2 PASS |

Newman evidence-capture run: 4 requests, 4 pre-request scripts, 4 test scripts, **9 assertions passed, 0 failed**; total duration 367 ms, HTTP response time 3–41 ms. Không có HTTP/request error trong run đó. Một run smoke ban đầu cũng PASS trước run dùng để lưu evidence; không double-count hai run này vào test-suite coverage.

## Readiness update

`L-EPBVA-01` chuyển từ dependency cần fixture sang **READY for implementation**: documented user credential, Login response token và protected Cart use đều đã xác minh. Đây không phải PASS execution của case gốc; nó chỉ giải quyết blocker environment/fixture cho lần implementation official sau này.

Không case Checkout/Admin target nào chuyển READY vì chưa chuẩn bị fixture độc lập và chưa thực hiện mutation an toàn. Không thay đổi AI-generated baseline hoặc Human Audit history.

## Errors / limitations

- Lần `npm ci` đầu bị `EPERM` sandbox; retry thành công, được ghi ở Environment Setup.
- npm báo 5 dependency vulnerabilities; không remediation để tránh sửa SUT/dependencies ngoài scope.
- Không có screenshot; phải do sinh viên chụp UI/terminal thật nếu rubric bắt buộc image evidence.
- Không assert implementation-only behavior làm specification oracle.
