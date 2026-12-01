# G4 Execution Recovery — Evidence Correction and Remaining Queue

## STATUS: PARTIAL

This recovery corrects a traceability issue in the prior reconciliation. The prior values `24 PASS` and `14 FAIL` were **coverage-condition cross-maps from 25 check groups**, not 38 independently executed inventory records. A check group may reference several IDs, but it cannot set every referenced record PASS/FAIL unless the exact preconditions, steps and assertions of that record were performed. Consequently, those aggregate record verdicts are withdrawn; the raw core and targeted evidence remains valid.

## Verified execution facts

| Run | Actual requests | Assertions/check groups | Result | Evidence |
| --- | ---: | ---: | --- | --- |
| Core Newman | 9 | 9 assertions | 5 PASS / 4 FAIL | `test-execution/g4/evidence/newman_official_core_redacted.{json,html}` |
| Targeted auxiliary | 47 | 25 check groups | 19 PASS / 6 FAIL / 1 exploratory group | `test-execution/g4/evidence/targeted_regression_redacted.json` |

Only the four core requirements and the independently measured lockout observations are confirmed defects. They are reproduced by real requests, but the evidence is used as a requirement-level finding, not as blanket execution completion for every cross-mapped test case.

## Queue for the previously uncompleted records

The queue below is specific by test-ID family. Individual IDs inside a family retain `NOT RUN` until their corrected design is executed; no family is silently promoted to PASS.

| Group | Exact records | Work required / disposition |
| --- | --- | --- |
| A — direct Newman input partitions | `L-EPBVA-13/14`, `C-EPBVA-01/02/04/07…14`, `O-EPBVA-01/02/04/08…10` | Independent fixture per request plus direct behavioral assertion; not yet implemented in a final Newman collection. |
| B — state fixture sequences | `L-ST-01/02/05…09`, `C-ST-01…07`, `O-ST-01…14` excluding independently evidenced terminal probe | Needs fresh account/order per sequence and before/after observable state. |
| C — security/property cases | `L-SEC-01…08`, `C-SEC-01…09`, `O-SEC-01…06` except the exact malformed-token/normal-user checks already evidenced | Needs a case-specific security invariant, rather than status-only checking. |
| D — raw transport/parser | `L-REM-01`, `C-REM-01…05`, `O-REM-01…05` | Raw duplicate-key/malformed JSON transport exists in the auxiliary runner only for one Admin malformed body; remaining cases need individual payload/assertion mappings. |
| E — timing/concurrency | `L-HUM-01…05`, `C-HUM-01/02/04/05/06`, `O-HUM-01…05` | The runner made real timing/concurrent probes; most Human Extension designs still need their own controlled fixtures and final-state assertions. |
| F — schema/UI/manual | `L-SCH-01…03`, `C-SCH-01`, `O-SCH-01`, `C-REM-04` | Login high-level response constraint can be automated after an exact corrected schema assertion is approved. Checkout/Admin are characterization-only. `C-REM-04` requires a documented Admin UI safety flow. |
| G — genuinely blocked/duplicate | `C-HUM-03`; `L-SCH-01`, `C-REM-03` | `C-HUM-03` remains BLOCKED: no permitted controlled failure plus no rollback oracle. The other two are historical duplicate/cross-mapped records, never double-counted. |

## Corrected inventory disposition

| Disposition | Count | Meaning |
| --- | ---: | --- |
| Evidence-linked requirement findings | 5 defects | `BUG-G4-01`…`05`; not a count of completed inventory records. |
| Executed check groups | 34 total across both runs | 9 Newman assertions plus 25 targeted groups; runs are retained separately. |
| Exploratory observations | 1 targeted concurrent-checkout group | Observation only; no idempotency verdict. |
| Blocked | 1 | `C-HUM-03`. |
| Duplicate/cross-mapped | 2 | Preserved historical records. |
| Remaining individual record disposition | `NOT RUN` / `MANUAL VERIFICATION REQUIRED` | Must be updated only after each exact case executes. |

The `G4 Final Reconciliation` worksheet is therefore an intermediate summary, not a completed per-record execution ledger. A 121-row execution ledger is still required before G4 may be marked PASS.

## GitHub and screenshots

`gh auth status` still reports the active token invalid. Issue publication cannot be honestly completed in this environment. Required manual steps are consolidated in [G4 Manual Actions](G4_MANUAL_ACTIONS.md).
