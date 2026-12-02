# G4 Closure — Actual Execution Reconciliation

## Kết quả thực thi

Batch `G4-CLOSE-BACKLOG-001` đã thực thi **387 HTTP requests** trên localhost SUT commit `85af3ba`. Mỗi request setup, target và verification do runner tạo đều gửi `X-Student-Id: 23120252`. Evidence redacted theo Test Case ID nằm tại `test-execution/g4/evidence/close_remaining_backlog_redacted.json` (mỗi record có `target_request_ids`).

Hai duplicate đã được sinh viên xác nhận được giữ trong inventory nhưng không chạy độc lập:

- `L-SCH-01` → `L-EPBVA-01`.
- `C-REM-03` → `C-SEC-07`.

## Ledger cuối

| Disposition | Số record |
| --- | ---: |
| PASS | 57 |
| FAIL | 15 |
| EXPLORATORY OBSERVATION | 46 |
| DUPLICATE/CROSS-MAPPED | 2 |
| BLOCKED | 1 (`C-HUM-03`) |
| NOT RUN | 0 |

Validator ledger xác nhận 121 ID unique: Login 40, Checkout 41, Admin Order Status 40. `EXPLORATORY OBSERVATION` không được xem là PASS; `C-HUM-03` vẫn BLOCKED vì chưa có controlled failure mechanism và rollback/atomicity oracle được đặc tả.

## Newman final regression

Ba collection được chạy lại bằng Newman thật. Bản JSON/HTML/console đã redact:

| API | Requests | Assertions | Assertion failures | Evidence |
| --- | ---: | ---: | ---: | --- |
| Login | 15 | 17 | 0 | `HW06_G4_Login_final_redacted.{json,html}`, `HW06_G4_Login_final_console.log` |
| Checkout | 6 | 6 | 2 | `HW06_G4_Checkout_final_redacted.{json,html}`, `HW06_G4_Checkout_final_console.log` |
| Admin | 4 | 2 | 0 | `HW06_G4_Admin_final_redacted.{json,html}`, `HW06_G4_Admin_final_console.log` |

Các failure Newman không dừng batch và không bị đổi thành PASS.

## Defects xác minh trong batch đóng G4

- Login khóa sớm sau hai failure (`L-ST-03`) — trái FR-02.
- Login response lộ plaintext password (`L-SEC-07`) — trái SEC-01.
- Checkout không clear cart sau success (`C-ST-01`, `C-REM-05`, `C-HUM-06`) — trái FR-08.
- Checkout chấp nhận client-controlled total (`C-ST-07`) — trái FR-08.
- `canceled → delivered` được chấp nhận (`O-ST-11`) — trái FR-10 final-state invariant.
- Normal user cập nhật Admin order (`O-SEC-02`) — trái FR-12/SEC-03.

Các fail lịch sử khác vẫn nằm trong unified ledger. GitHub Issues chưa được đăng vì local `gh` authentication đã được xác minh là invalid; manual action giữ ở `report/G4_MANUAL_ACTIONS.md`.

## Kết luận

**TECHNICAL IMPLEMENTATION & EXECUTION: COMPLETE** đối với inventory hiện có: không còn NOT RUN do thiếu code, fixture hoặc collection. **OVERALL G4: PARTIAL** vì `C-HUM-03` vẫn BLOCKED và còn yêu cầu manual UI/screenshot/GitHub posting ngoài phạm vi automation đã được phép. Không sửa SUT và không tạo evidence giả.
