# G4 Bug Report Drafts — Publication Pending

GitHub CLI authentication is invalid on this environment, so no GitHub Issue was created. The following are reviewed drafts based on the real Newman evidence, not fabricated Issue URLs.

## BUG-G4-01 — Checkout accepts client-controlled total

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

- **API:** `POST /api/checkout` with `GET /api/cart` verification.
- **Requirement:** FR-08.
- **Actual:** Cart retained fixture items after Checkout success.
- **Severity / priority:** High / High.
- **Evidence:** same Newman's cart-clear assertion failure.

## BUG-G4-03 — Normal user can update Admin order status endpoint

- **API:** `PUT /api/admin/orders/:id/status`.
- **Requirement:** FR-12, SEC-03.
- **Actual:** Request with normal-user JWT received HTTP 200 and changed order state.
- **Severity / priority:** Critical / High.
- **Evidence:** Newman authorization assertion failure.

## BUG-G4-04 — Canceled order can transition to delivered

- **API:** `PUT /api/admin/orders/:id/status`.
- **Requirement:** FR-10.
- **Actual:** `canceled → delivered` received HTTP 200.
- **Severity / priority:** High / High.
- **Evidence:** Newman terminal-state assertion failure.
