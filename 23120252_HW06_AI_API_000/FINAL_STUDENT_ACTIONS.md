# Final Student Actions Before Moodle Submission

## Mandatory actions

1. **Student-drawn diagram** — rubric §7; points at risk: Agent Skill. Draw the flow from `ai-test-generator/diagram_drawing_guide.md`, review it against pseudocode, save it as `ai-test-generator/student-drawn-diagram.png` or `.pdf`, and add its link to the G6 report. Do not use an AI-generated finished diagram.
2. **Newman console screenshot** — rubric §6.4 and §11; points at risk: all API pipelines. From submission root, start the permitted local SUT and run the documented command in `report/G4_MANUAL_ACTIONS.md`. Capture the real terminal showing hostname and pre-request header behavior; save `test-execution/g4/evidence/screenshots/g4_newman_console.png`.
3. **GitHub authentication, Issues and screenshots** — rubric §6.5. Repository `phuchau26/hw6-kcpm` is currently **PRIVATE** (student-verified) and no existing Issues were found. In an external PowerShell (not the sandbox) run `gh auth refresh -h github.com`, then `gh issue list -R phuchau26/hw6-kcpm --limit 50`. Review `report/g4_bug_report_drafts.md`, post only verified/redacted findings, save the real Issue URLs and screenshots, then update the report. Never put a token/password/JWT in chat or Git.
4. **Remote CI evidence** — rubric §6 CI/CD. In the logged-in browser open `https://github.com/phuchau26/hw6-kcpm/actions`; add approved synthetic-admin values as secrets `HW06_CI_ADMIN_EMAIL` and `HW06_CI_ADMIN_PASSWORD` (Settings → Secrets and variables → Actions). Run/verify **HW06 CI Passing Demonstration** and **HW06 CI Official Regression**. Record actual URLs/conclusions only; the latter must fail from test assertions, not missing secrets/startup. Save required screenshots under `test-execution/g5/screenshots/`. Details: `report/G5_MANUAL_ACTIONS.md`.
5. **Review AI Critique** — rubric §10. Read/edit/confirm `report/AI_Critique.md` (231 words) and preserve the AI-assistance declaration.
6. **Inspect rendered PDFs** — rubric §9/14. Main report, AI Audit and AI Critique PDFs now exist under `report/`. Review their final content after evidence is integrated; do not claim a screenshot/action is included until it exists.
7. **Repository accessibility** — rubric §14. Before submission, decide whether to make the repository public. First inspect Settings → General → Danger Zone and confirm no secret history, then change visibility manually only if you authorize it. Verify the URL while logged out.

## Optional

8. Record a real demonstration video of the Agent Skill only if useful or requested; store/declare an actual URL after recording.

## Final submission check

After the above, rebuild PDFs, update `SELF_ASSESSMENT_REPORT.md` with evidence-backed score, generate an official ZIP (without `PRE_SUBMISSION_DRAFT`), inspect it, then submit manually to Moodle. No task above has been marked complete by this file.
