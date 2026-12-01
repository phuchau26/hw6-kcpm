# G4.2–G4.7 — Automation & Official Core Regression

## STATUS: PARTIAL

G4 đã xác minh environment, thiết lập collection Newman có enforcement `X-Student-Id`, thực thi một core regression run thật và lưu evidence đã redact. Không thể đánh dấu PASS: toàn bộ 121 inventory records chưa thể chạy do thiếu fixture/verification infrastructure còn lại; GitHub CLI cũng không có token hợp lệ để tạo Issues.

## Environment và fixture

- SUT: `eshop-sut` commit `85af3ba`, base URL `http://localhost:3000`.
- Node.js `v24.11.0`; Newman `6.2.3`; HTML Extra reporter khả dụng.
- Database được reset bằng documented command `node database.js` trong `backend/` trước các run fixture cục bộ.
- Collection-level pre-request script đặt `X-Student-Id: 23120252`; evidence xác nhận header có mặt **9/9** outbound requests.
- Không sửa source/business logic SUT. Không commit credential/JWT; raw reports chưa redact chỉ tồn tại local temporary location.

## Actual official core regression

Command (chạy từ submission root, local environment không commit):

```text
newman run test-execution/g4/collections/HW06_G4_Official.postman_collection.json \
  -e test-execution/g4.1/HW06_G4.1.local.environment.json \
  -r json
```

| Metric | Actual result |
| --- | ---: |
| Requests | 9 |
| Assertions | 9 |
| PASS assertions | 5 |
| FAIL assertions | 4 |
| Infrastructure errors | 0 |

The run deliberately does not count G4.1 smoke assertions. It is a genuine execution subset, not a full 121-record regression.

## Confirmed specification deviations

| Bug ID | API | Actual evidence | Requirement | Status |
| --- | --- | --- | --- | --- |
| `BUG-G4-01` | `POST /api/checkout` | Order accepted `total_amount=1` for a cart fixture totaling 30,000,000. | FR-08 backend must recalculate and not accept client `total_amount`. | Confirmed |
| `BUG-G4-02` | `POST /api/checkout` | Cart still contained items after observed successful Checkout. | FR-08 cart must be cleared after successful Checkout. | Confirmed |
| `BUG-G4-03` | `PUT /api/admin/orders/:id/status` | Normal-user JWT received HTTP 200 and changed status through Admin endpoint. | FR-12, SEC-03 require valid JWT and `role='admin'`. | Confirmed |
| `BUG-G4-04` | `PUT /api/admin/orders/:id/status` | `canceled → delivered` received HTTP 200. | FR-10 declares `canceled` terminal. | Confirmed |

Evidence: `test-execution/g4/evidence/newman_official_core_redacted.json`, `newman_official_core_redacted.html`, `newman_official_core_summary.json`. Response representations are execution evidence, not normative schemas.

## Inventory and limitations

| Inventory category | Disposition at this checkpoint |
| --- | --- |
| 4 mapped core requirement checks | FAIL — confirmed deviations above |
| 5 core checks | PASS |
| Remaining AI/Human Extension records | NOT RUN / BLOCKED / EXPLORATORY as already constrained by fixture, total/state observation, timing, raw-body or UI needs |
| Duplicate `C-REM-03` | DUPLICATE/CROSS-MAPPED with `C-SEC-07` |

No skipped conditional assertion is counted PASS. Checkout/Admin response schema remains characterization-only; `C-HUM-03` stays BLOCKED. The local lockout probe was not retained as an official result because it produced no complete redacted before/after evidence for the full required sequence.

## G4 backlog and manual work

1. Build isolated fixture factory for multiple user/Admin accounts and order states.
2. Map cart/order field paths across controlled responses, separately from normative contract.
3. Implement raw duplicate-key/malformed-body runner and concurrency runner with overlap evidence.
4. Execute timing lockout sequence with monotonic timestamps and clean account fixture.
5. Start Admin UI only for `C-REM-04`, then capture a real safe-rendering screenshot.
6. Re-authenticate GitHub CLI (`gh auth refresh -h github.com`) before creating reviewed issue drafts as public GitHub Issues.

## Postman/Newman features actually used

- Collection-level pre-request script for mandatory header.
- Environment variables (local secret environment excluded from Git).
- Request chaining via `user_token`, `admin_token`, and `fixture_order_id`.
- Post-response assertions and Newman JSON/HTML reporters.

No concurrency, full schema-validation, or GUI evidence is claimed as completed.
