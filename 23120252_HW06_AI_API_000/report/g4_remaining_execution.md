# G4 Remaining Execution — Initial Newman Expansion

## STATUS: PARTIAL

This run adds real Newman-compatible Checkout and Admin requests; it does not claim full completion of their 40-record ledgers.

| Run | Requests | Student-ID headers | Passing assertions | Failing assertions |
| --- | ---: | ---: | ---: | ---: |
| `G4-CHECKOUT-NEWMAN-001` | 6 | 6/6 | 3 | 2 |
| `G4-ADMIN-NEWMAN-001` | 4 | 4/4 | 1 | 1 |

Checkout reproduced `C-EPBVA-05` (accepted order total was `1`, not server-derived `30,000,000`) and `C-EPBVA-06` (cart remained length 1). It also passed the invalid-token invariant for `C-EPBVA-03`.

Admin reproduced `O-SEC-03`: a normal-user JWT received HTTP 200 for the Admin status update. `O-EPBVA-03` passed: nonexistent order ID received non-success status.

Evidence is redacted and preserves actual transmitted Student-ID header metadata:

- `test-execution/g4/evidence/checkout_newman_redacted.json`
- `test-execution/g4/evidence/admin_newman_redacted.json`

Collections are `HW06_G4_Checkout.postman_collection.json` and `HW06_G4_Admin.postman_collection.json`. The still-unimplemented cases remain NOT RUN rather than being cross-mapped to these requirement-level results.
