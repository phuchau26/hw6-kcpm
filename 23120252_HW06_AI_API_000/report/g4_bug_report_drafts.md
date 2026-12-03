# G4 Bug Reports — Published and evidenced

Các finding bên dưới đã được đăng trên private repository sau khi sinh viên xác thực GitHub CLI. Sáu screenshot Issue thật đã được kiểm tra trực quan; nội dung, ID và finding khớp với Issues #1--#6, không thấy credential/JWT.

## BUG-G4-01 — Checkout accepts client-controlled total

- **GitHub Issue:** [#3](https://github.com/phuchau26/hw6-kcpm/issues/3)

- **API / related run:** `POST /api/checkout`; core regression client-total probe.
- **Requirement:** FR-08.
- **SUT version:** `85af3ba`.
- **Steps:** Create authenticated cart containing one fixture item price 30,000,000; checkout with `total_amount: 1`; retrieve personal orders.
- **Expected:** Backend recalculates total and does not accept client total.
- **Actual:** Created order observed with total `1`.
- **Severity / priority:** Critical / High.
- **Evidence:** `newman_official_core_redacted.json`, summary và `../test-execution/g4/evidence/screenshots/issue_3.png`.
- **Root-cause hypothesis:** Backend appears to persist request `total_amount`; unverified implementation hypothesis.

## BUG-G4-02 — Successful Checkout does not clear cart

- **GitHub Issue:** [#4](https://github.com/phuchau26/hw6-kcpm/issues/4)

- **API:** `POST /api/checkout` with `GET /api/cart` verification.
- **Requirement:** FR-08.
- **Actual:** Cart retained fixture items after Checkout success.
- **Severity / priority:** High / High.
- **Evidence:** same Newman's cart-clear assertion failure và `../test-execution/g4/evidence/screenshots/issue_4.png`.

## BUG-G4-03 — Normal user can update Admin order status endpoint

- **GitHub Issue:** [#5](https://github.com/phuchau26/hw6-kcpm/issues/5)

- **API:** `PUT /api/admin/orders/:id/status`.
- **Requirement:** FR-12, SEC-03.
- **Actual:** Request with normal-user JWT received HTTP 200 and changed order state.
- **Severity / priority:** Critical / High.
- **Evidence:** Newman authorization assertion failure và `../test-execution/g4/evidence/screenshots/issue_5.png`.

## BUG-G4-04 — Canceled order can transition to delivered

- **GitHub Issue:** [#6](https://github.com/phuchau26/hw6-kcpm/issues/6)
- **Screenshot:** `../test-execution/g4/evidence/screenshots/issue_6.png`.

## BUG-G4-05 — Login locks before the FR-02 threshold

- **GitHub Issue:** [#1](https://github.com/phuchau26/hw6-kcpm/issues/1)
- **Related test case:** `L-ST-03`.
- **Expected / actual:** FR-02 requires lockout after three consecutive failures; observed lockout begins earlier.
- **Evidence:** `close_remaining_backlog_redacted.json`; SUT `85af3ba`; `../test-execution/g4/evidence/screenshots/issue_1.png`.

## BUG-G4-06 — Login response exposes plaintext password

- **GitHub Issue:** [#2](https://github.com/phuchau26/hw6-kcpm/issues/2)
- **Related test case:** `L-SEC-07`.
- **Expected / actual:** SEC-01 prohibits plaintext password disclosure; redacted observation showed it in a successful response.
- **Evidence:** `close_remaining_backlog_redacted.json`; no sensitive value is retained; `../test-execution/g4/evidence/screenshots/issue_2.png`.

## BUG-G4-07 — Admin Orders renders shipping address as HTML

- **GitHub Issue:** [#7](https://github.com/phuchau26/hw6-kcpm/issues/7)
- **Related test case:** `C-REM-04`.
- **Requirement:** FR-18; SEC-04; ORD-BR-08.
- **Fixture/input:** Local isolated order #1 was created with shipping address `<b>HW06-REM-04</b>`; the redacted manifest retains the order ID and marker only.
- **Actual:** In Admin Orders, the UI displays `HW06-REM-04` without literal angle brackets; the student-captured browser image is consistent with HTML `<b>` interpretation. Source inspection confirms `dangerouslySetInnerHTML` is used for `shipping_address` at `frontend-admin/src/App.jsx:801`.
- **Expected:** User-entered markup is escaped and displayed as literal text; HTML must not render.
- **Evidence:** `../test-execution/g4/evidence/local-c-rem-04-fixture.json`, `../test-execution/g4/evidence/screenshots/c_rem_04_ui_safe_rendering.png`, and the source line above.
- **Scope:** Confirmed unsafe HTML rendering. This report does **not** claim script execution or a demonstrated XSS exploit.

- **API:** `PUT /api/admin/orders/:id/status`.
- **Requirement:** FR-10.
- **Actual:** `canceled → delivered` received HTTP 200.
- **Severity / priority:** High / High.
- **Evidence:** Newman terminal-state assertion failure.
