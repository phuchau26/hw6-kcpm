# G4 Unified Execution Ledger

## STATUS: PARTIAL — technical execution remains incomplete

`G4-UNIFIED-001` contains exactly 121 unique inventory IDs: Login 40, Checkout 41, Admin 40.

| Disposition | Records |
| --- | ---: |
| PASS | 34 |
| FAIL | 7 |
| EXPLORATORY OBSERVATION | 5 |
| BLOCKED | 1 |
| NOT RUN | 74 |

The newest auxiliary run `G4-CHECKOUT-ADMIN-AUX-002` made 37 real localhost requests with `X-Student-Id` in every wrapper request and produced 18 per-ID assertions/observations. It confirms Checkout total/cart-clear failures and Admin authorization/canceled-terminal failures while also covering valid lifecycle, invalid status and malformed-body behavior.

Ledgers:

- `test-execution/g4/evidence/login_execution_ledger.json`
- `test-execution/g4/evidence/checkout_execution_ledger.json`
- `test-execution/g4/evidence/admin_execution_ledger.json`
- `test-execution/g4/evidence/unified_execution_ledger.json`

`NOT RUN` is retained only where no exact corrected execution definition/evidence exists yet; it is not a blanket blocker or PASS. `C-HUM-03` remains BLOCKED because no permitted controlled failure and rollback oracle exists.
