# G4 Final Completion — Targeted Execution & Reconciliation

## STATUS: PARTIAL

Đây là kết quả thực thi thật trên EShop SUT local (`85af3ba`, `http://localhost:3000`), không phải kết quả mô phỏng. SUT source không bị chỉnh sửa. Lượt final bổ sung fixture người dùng độc lập, raw malformed JSON, kiểm tra timing 31 giây và concurrent requests thực sự. Tuy nhiên, không thể ghi PASS toàn bộ G4 vì nhiều inventory record vẫn cần oracle/fixture/UI verification riêng và GitHub CLI chưa xác thực được.

## Evidence và tái lập

- Runner: `test-execution/g4/scripts/run_targeted_regression.js`.
- Kết quả redact: `test-execution/g4/evidence/targeted_regression_redacted.json`.
- Lệnh: `node test-execution/g4/scripts/run_targeted_regression.js` từ submission root, sau khi có local ignored environment `test-execution/g4.1/HW06_G4.1.local.environment.json`.
- Runner tạo email/password fixture chỉ trong memory; report không lưu credential hay JWT. Mọi wrapper request đặt và kiểm tra `X-Student-Id: 23120252`.

Lượt cuối có **47 HTTP requests**, **25 check groups**, **19 PASS**, **6 FAIL**, và **1 exploratory observation**. Một check group có thể cross-map nhiều Test Case ID; setup/verification request không được tính như test case.

## Kết quả theo API

| API | Các ID được thực thi/cross-map đáng kể | PASS | FAIL | Observation | Kết luận |
| --- | --- | ---: | ---: | ---: | --- |
| Login | `L-EPBVA-01`…`12`, `L-ST-03/04`, `L-SEC-04/06`, `L-SCH-02`, `L-REM-01`, `L-HUM-01/02/03` | 12 groups | 2 groups | 0 | Invalid/incomplete credential không cấp token; lock xảy ra trước ngưỡng 3 và chưa hết sau 31 s. |
| Checkout | `C-EPBVA-03/05/06`, `C-ST-05/07`, `C-SEC-01/07`, `C-HUM-01/04/06` | 1 group | 2 groups | 1 group | Invalid token không thay đổi cart; total client-controlled và cart không clear. Concurrent checkout chỉ là observation vì FR-08 không định nghĩa idempotency. |
| Admin status | `O-EPBVA-03/05/06/07`, `O-ST-13`, `O-SEC-01/03`, `O-REM-03/04`, `O-HUM-04/05` | 3 groups | 2 groups | 0 | Nonexistent ID, invalid enum và malformed JSON không update thành công; normal user cập nhật Admin API được và `canceled → delivered` được chấp nhận. |

## Confirmed defects

| Bug | Requirement | Reproduced actual result | Evidence |
| --- | --- | --- | --- |
| BUG-G4-01 | FR-08 | Cart item price `30,000,000`, client sends `total_amount=1`, resulting order stores `1`. | `targeted_regression_redacted.json` — `C-EPBVA-05/C-SEC-07/C-HUM-04` |
| BUG-G4-02 | FR-08 | Cart has one item after successful checkout. | same — `C-EPBVA-06/C-ST-07/C-HUM-06` |
| BUG-G4-03 | FR-12, SEC-03 | Normal-user JWT receives HTTP 200 for Admin order update. | same — `O-SEC-03/O-HUM-04` |
| BUG-G4-04 | FR-10 | `canceled → delivered` receives HTTP 200. | same — `O-ST-13/O-REM-03/O-HUM-05` |
| BUG-G4-05 | FR-02 | Account is unavailable after two failed attempts and remains unavailable after measured 31,000+ ms. | same — `L-EPBVA-11`, `L-ST-04/L-REM-01/L-HUM-02` |

The earlier core evidence is retained unchanged at `test-execution/g4/evidence/newman_official_core_redacted.{json,html}`. The targeted runner is auxiliary evidence, not a replacement for that Newman run.

## 121-record reconciliation

The authoritative arithmetic is **105 AI records + 15 accepted Human Extension records + 1 blocked supplementary record = 121**. Therefore the coherent per-API inventory is Login **40**, Checkout **41**, Admin **40**. The old text `40/46/45` in Final G3 Closure V2 is an arithmetic/documentation defect (sums to 131), not additional executable records.

| Final disposition | Count | Basis |
| --- | ---: | --- |
| PASS (implemented, executed, mapping available) | 24 | Assertions/invariants that passed in the core or targeted run. |
| FAIL (implemented, executed, requirement deviation) | 14 | The five confirmed defects above cross-map several IDs. |
| EXPLORATORY OBSERVATION | 3 | Concurrency/replay/schema characterization without normative oracle. |
| DUPLICATE/CROSS-MAPPED | 2 | `L-SCH-01 ↔ L-EPBVA-01`, `C-REM-03 ↔ C-SEC-07`; preserved, not double-counted. |
| BLOCKED | 1 | `C-HUM-03`: no permitted controlled failure/rollback oracle. |
| NOT RUN / NEEDS VERIFICATION OR MANUAL | 77 | Each remaining record needs one of: state-specific order fixture, independently observable counter/order/cart field, formal schema contract, Admin UI safety verification, or a non-ambiguous idempotency/rollback rule. These are not counted as PASS. |
| **Total inventory** | **121** | Reconciled without counting setup/verification/rerun requests. |

## Blockers and manual closure

1. **Issue creation:** `gh auth status` reports the active `phuchau26` token invalid. The four prior drafts plus BUG-G4-05 must be reviewed and posted after `gh auth refresh -h github.com`; no URL was fabricated.
2. **Screenshots:** no GUI screenshot is claimed. Student should open the saved Newman HTML report and, after GitHub re-authentication, capture the approved issues; capture the Admin UI only for the existing UI-safety candidate.
3. **Remaining records:** fixture factory is limited to API-registered users and checkout-created orders. It cannot safely manufacture exact state/timing/schema/UI or rollback conditions where the specification does not provide an oracle.

## Postman/Newman and G5 readiness

Used features: Newman collection execution, collection-level `X-Student-Id` pre-request header, environment variables, request chaining, post-response assertions, JSON and HTML reporting. Auxiliary Node fetch runner was used only where raw JSON/concurrency/timing required capabilities beyond the current sequential collection. The reusable collection, environment template, core Newman evidence and targeted runner are ready as the starting point for G5; G5 itself has not begun.
