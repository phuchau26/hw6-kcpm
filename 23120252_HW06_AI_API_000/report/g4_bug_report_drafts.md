# G4 Bug Report Drafts — Publication Pending

Các finding bên dưới đã được đăng trên private repository sau khi sinh viên xác thực GitHub CLI. Screenshots Issue vẫn phải do sinh viên chụp thật; không có ảnh giả trong repository.

## BUG-G4-01 — Checkout accepts client-controlled total

- **GitHub Issue:** [#3](https://github.com/phuchau26/hw6-kcpm/issues/3)

- **API / related run:** `POST /api/checkout`; core regression client-total probe.
- **Requirement:** FR-08.
- **SUT version:** `85af3ba`.
- **Steps:** Create authenticated cart containing one fixture item price 30,000,000; checkout with `total_amount: 1`; retrieve personal orders.
- **Expected:** Backend recalculates total and does not accept client total.
- **Actual:** Created order observed with total `1`.
- **Severity / priority:** Critical / High.
- **Evidence:** `newman_official_core_redacted.json` and summary.
- **Root-cause hypothesis:** Backend appears to persist request `total_amount`; unverified implementation hypothesis.

## BUG-G4-02 — Successful Checkout does not clear cart

- **GitHub Issue:** [#4](https://github.com/phuchau26/hw6-kcpm/issues/4)

- **API:** `POST /api/checkout` with `GET /api/cart` verification.
- **Requirement:** FR-08.
- **Actual:** Cart retained fixture items after Checkout success.
- **Severity / priority:** High / High.
- **Evidence:** same Newman's cart-clear assertion failure.

## BUG-G4-03 — Normal user can update Admin order status endpoint

- **GitHub Issue:** [#5](https://github.com/phuchau26/hw6-kcpm/issues/5)

- **API:** `PUT /api/admin/orders/:id/status`.
- **Requirement:** FR-12, SEC-03.
- **Actual:** Request with normal-user JWT received HTTP 200 and changed order state.
- **Severity / priority:** Critical / High.
- **Evidence:** Newman authorization assertion failure.

## BUG-G4-04 — Canceled order can transition to delivered

- **GitHub Issue:** [#6](https://github.com/phuchau26/hw6-kcpm/issues/6)

## BUG-G4-05 — Login locks before the FR-02 threshold

- **GitHub Issue:** [#1](https://github.com/phuchau26/hw6-kcpm/issues/1)
- **Related test case:** `L-ST-03`.
- **Expected / actual:** FR-02 requires lockout after three consecutive failures; observed lockout begins earlier.
- **Evidence:** `close_remaining_backlog_redacted.json`; SUT `85af3ba`.

## BUG-G4-06 — Login response exposes plaintext password

- **GitHub Issue:** [#2](https://github.com/phuchau26/hw6-kcpm/issues/2)
- **Related test case:** `L-SEC-07`.
- **Expected / actual:** SEC-01 prohibits plaintext password disclosure; redacted observation showed it in a successful response.
- **Evidence:** `close_remaining_backlog_redacted.json`; no sensitive value is retained.

- **API:** `PUT /api/admin/orders/:id/status`.
- **Requirement:** FR-10.
- **Actual:** `canceled → delivered` received HTTP 200.
- **Severity / priority:** High / High.
- **Evidence:** Newman terminal-state assertion failure.
