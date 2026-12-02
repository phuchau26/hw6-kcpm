# G4.3 — Login API Implementation & Execution

## STATUS: PARTIAL

New Login Newman collection was implemented and executed on the local SUT (`85af3ba`). The run is distinct from prior core evidence.

| Metric | Actual |
| --- | ---: |
| Newman requests | 15 |
| Newman assertions | 17 PASS / 0 FAIL |
| Student-ID header verified from actual request metadata | 15/15 |
| Login inventory ledger records | 40 |
| Per-case PASS with direct Newman evidence | 15 |
| EXPLORATORY OBSERVATION | 1 (`L-HUM-03`) |
| NOT RUN | 24 |

`L-EPBVA-01` and `L-SCH-02` directly verify successful token/user high-level behavior. `L-EPBVA-02`…`10`, `L-EPBVA-14`, `L-SEC-01/02/08` directly verify the corrected security invariant: their request did not yield a usable token. The exact HTTP error contract is not asserted.

Files:

- Collection: `test-execution/g4/collections/HW06_G4_Login.postman_collection.json`
- Generated collection source: `test-execution/g4/scripts/build_login_collection.js`
- JSON: `test-execution/g4/evidence/login_newman_redacted.json`
- HTML: `test-execution/g4/evidence/login_newman_redacted.html`
- Console: `test-execution/g4/evidence/login_newman_console.log`
- 40-record ledger: `test-execution/g4/evidence/login_execution_ledger.json`

The auxiliary timing/concurrency evidence from `targeted_regression_redacted.json` remains preserved but is not used to promote individual state/timing IDs in this ledger, because its combined setup did not satisfy every corrected per-case precondition. This is why G4.3 remains PARTIAL rather than claiming 40 completed tests.

No SUT source was modified; JSON/HTML were redacted before storage and raw reports deleted.
