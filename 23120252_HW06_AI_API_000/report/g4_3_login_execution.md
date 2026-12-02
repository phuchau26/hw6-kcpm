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

## Auxiliary state, timing and concurrency run

`G4.3-LOGIN-AUX-002` executed 36 real requests with `X-Student-Id` header metadata for every wrapper request. It added individual evidence for 14 IDs. Ledger disposition is now **22 PASS, 3 FAIL, 3 EXPLORATORY OBSERVATION, 12 NOT RUN**.

- `L-EPBVA-11` passes: one failed attempt still permitted valid login.
- `L-EPBVA-12` fails: after two failures, valid login returned 403 although FR-02 locks at three consecutive failures.
- `L-REM-01` and `L-ST-04` fail independently: after measured 31,010 ms, valid login still returned 403 rather than recovering from the specified 30-second temporary lock.
- `L-ST-07`, token usability/malformed/tampered checks and injection-shaped password check have direct results.
- Enumeration, duplicate-key and true parallel request runs are retained as exploratory observations, not PASS.

Evidence: `test-execution/g4/evidence/login_remaining_aux_redacted.json`.
