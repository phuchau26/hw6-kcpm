# G4 execution instructions

1. Start the local test SUT following `eshop-sut/setup_guide.md`.
2. Optional clean fixture reset: from `eshop-sut/backend`, run `node database.js`.
3. Create a local environment from `HW06_G4.environment.template.json`; do not commit it.
4. Run the collection with Newman and redact JSON/HTML reports before adding any artifact to Git.
5. Confirm every execution request includes `X-Student-Id: 23120252` from the generated report.

The core collection is intentionally a real regression subset. It does not represent all 121 inventory records; refer to `report/g4_execution_report.md` for blockers and dispositions.

## Targeted raw/timing/concurrency runner

`scripts/run_targeted_regression.js` is the reproducible auxiliary runner for cases that require raw malformed JSON, elapsed-time measurement or genuinely concurrent requests. It reads credentials only from the ignored local G4.1 environment, generates isolated runtime users, adds `X-Student-Id` to every request and writes only redacted structured evidence:

```text
node test-execution/g4/scripts/run_targeted_regression.js
```

The generated `evidence/targeted_regression_redacted.json` must be reviewed together with [G4 Final Execution](../../report/g4_final_execution.md). It is an auxiliary run, not an assertion that every inventory record was executed.
