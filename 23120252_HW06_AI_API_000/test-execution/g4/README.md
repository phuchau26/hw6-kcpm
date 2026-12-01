# G4 execution instructions

1. Start the local test SUT following `eshop-sut/setup_guide.md`.
2. Optional clean fixture reset: from `eshop-sut/backend`, run `node database.js`.
3. Create a local environment from `HW06_G4.environment.template.json`; do not commit it.
4. Run the collection with Newman and redact JSON/HTML reports before adding any artifact to Git.
5. Confirm every execution request includes `X-Student-Id: 23120252` from the generated report.

The core collection is intentionally a real regression subset. It does not represent all 121 inventory records; refer to `report/g4_execution_report.md` for blockers and dispositions.
