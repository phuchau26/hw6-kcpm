# G4 Evidence Closure — Local Newman and C-REM-04

## Evidence checked on 2026-12-03

| Evidence | Finding | Status |
|---|---|---|
| `g4_header_verification.png` | Readable local Newman console: hostname `MSI`, 9 requests, 11 assertions, 4 failures and duration 840 ms. | VALID for local-console summary. |
| `c_rem_04_ui_safe_rendering.png` | Readable Admin Orders view of order #1; marker content is rendered without literal HTML angle brackets. | VALID manual UI evidence. |
| `g4_newman_console.png` | Not present in the submission directory. | NOT VERIFIED as a separate file. |
| `g4_core_failures.png` | Not present in the submission directory. | NOT VERIFIED as a separate file. |

The actual redacted Newman JSON at `test-execution/g4/evidence/local-newman-screenshot/20261203-133600/official.json` independently reports 9 requests, 11 assertions, 7 passed and 4 failed in 840 ms. Header verifier output confirms `X-Student-Id: 23120252` in all 9 executions. This is local core-regression evidence and must not be confused with remote CI or the 121-record unified inventory.

## C-REM-04 closure

Fixture manifest records local order #1 with exact inert input `<b>HW06-REM-04</b>`. The Admin UI screenshot shows only the marker content, not the literal markup. The frontend source uses `dangerouslySetInnerHTML` for this data. FR-18 and SEC-04 explicitly require safe display without HTML rendering/direct `innerHTML`; therefore `C-REM-04` is recorded as **FAIL** and Issue [#7](https://github.com/phuchau26/hw6-kcpm/issues/7) documents the verified defect.

This observation establishes unsafe HTML rendering only. It does not execute JavaScript and does not claim a demonstrated XSS exploit.

## G4/G5 status

- **G4:** PARTIAL — actual local evidence and C-REM-04 closure are integrated; the separate `g4_core_failures.png` file remains unavailable although the genuine redacted HTML exists.
- **G5:** PASS — previously verified remote passing/failing runs, all three Newman reports/header verification, artifact evidence and CI screenshots remain unchanged.

## Workbook reconciliation (2026-12-03)

The Excel package had a missing relationship for its pre-existing `G4 Final Execution`
worksheet (`rId29`), which prevented `openpyxl` from opening it. A timestamped local
backup was made before repair; only that missing package relation and targeted G4
execution/summary fields were updated. The workbook reopened successfully with all
27 worksheets preserved. `G4 Final Execution` now records the authoritative unified
ledger: **57 PASS, 16 FAIL, 45 EXPLORATORY, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED =
121 records**. `C-REM-04` is synchronised as **FAIL** where an execution-status
field exists, with Issue #7 and real evidence references. Human Audit and immutable
AI-generated baseline fields were not changed.
