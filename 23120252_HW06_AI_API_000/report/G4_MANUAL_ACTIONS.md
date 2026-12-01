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
5. For `C-REM-04`, start the documented Admin UI, use only the isolated test fixture, submit the permitted safe-rendering probe, and capture the actual UI observation. Record it as a manual result; do not infer it from API output.

Expected screenshots are real evidence only. Their absence is a manual-evidence blocker, never a PASS.
