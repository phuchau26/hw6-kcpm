# G4 Manual Actions

No screenshot in this repository is simulated. Complete these actions only after reviewing the saved redacted evidence.

1. From the submission root, start the permitted local SUT, create the ignored local environment, then run:

   ```text
   newman run test-execution/g4/collections/HW06_G4_Official.postman_collection.json -e test-execution/g4.1/HW06_G4.1.local.environment.json -r cli,json,htmlextra
   ```

   If the installed reporter cannot run together, use separate JSON and HTML runs as documented in `report/g4_execution_report.md`.

2. Capture a real terminal screenshot of the Newman summary. Save it as `test-execution/g4/evidence/screenshots/g4_newman_console.png`.
3. Open `test-execution/g4/evidence/newman_official_core_redacted.html`, capture the four failed assertions, and save `g4_core_failures.png` in the same directory.
4. Re-authenticate only in the student-controlled terminal: `gh auth refresh -h github.com`. Do not place a token in the repository. Open the designated HW6 repository, search existing issues, and post only the reviewed drafts in `report/g4_bug_report_drafts.md`, plus the separately reviewed FR-02 lockout issue. Capture each resulting issue URL and screenshot.
5. For `C-REM-04`, perform the UI-only verification as follows; do not infer it from API output:

   1. Reset/start the permitted local backend, then start `eshop-sut/frontend-admin` with `npm install` (if required) and `npm run dev`. Open the URL printed by Vite (documented default: `http://localhost:5174`).
   2. With an isolated registered user, create exactly one Checkout order whose `shipping_address` is the inert marker `<b>HW06-REM-04</b>`; use the local API/fixture flow only to prepare data, not as the UI oracle. Do not use executable HTML/JavaScript payloads.
   3. Log in to Admin UI using the student-controlled documented fixture, navigate to the order list/detail that contains this fresh order, and inspect the displayed address.
   4. **PASS observation condition:** the literal angle brackets/marker are displayed as text and no bold HTML element is rendered. **FAIL observation condition:** the marker is interpreted as HTML (for example, rendered bold). Capture a browser screenshot with the order/marker visible, redact unrelated account data, and record the result as a manual `PARTIAL` oracle observation.
   5. Save the real image as `test-execution/g4/evidence/screenshots/c_rem_04_ui_safe_rendering.png`. If the order cannot be located or the UI route is unavailable, retain `NOT RUN / MANUAL`; do not convert it to PASS.

Expected screenshots are real evidence only. Their absence is a manual-evidence blocker, never a PASS.
