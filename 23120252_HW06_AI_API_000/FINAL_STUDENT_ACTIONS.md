# Final Student Actions Before Moodle Submission

## Mandatory actions

1. **Student-drawn diagram** — rubric §7; points at risk: Agent Skill. Draw the flow from `ai-test-generator/diagram_drawing_guide.md`, review it against pseudocode, save it as `ai-test-generator/student-drawn-diagram.png` or `.pdf`, and add its link to the G6 report. Do not use an AI-generated finished diagram.
2. **Newman console screenshot** — rubric §6.4 and §11; points at risk: all API pipelines. From submission root, start the permitted local SUT and run the documented command in `report/G4_MANUAL_ACTIONS.md`. Capture the real terminal showing hostname and pre-request header behavior; save `test-execution/g4/evidence/screenshots/g4_newman_console.png`.
3. **GitHub Issues/screenshots** — rubric §6.5. Re-authenticate with `gh auth refresh -h github.com`, review `report/g4_bug_report_drafts.md`, post only verified findings, and save real Issue URLs/screenshots. Update drafts/report with actual URLs only.
4. **Remote CI evidence** — rubric §6 CI/CD. In the logged-in browser open `https://github.com/phuchau26/hw6-kcpm/actions`; configure the two approved Admin secrets, verify one passing demo and one assertion-failing regression run, record actual URLs/conclusions, and save required screenshots under `test-execution/g5/screenshots/`. Details: `report/G5_MANUAL_ACTIONS.md`.
5. **Review AI Critique** — rubric §10. Read/edit/confirm `report/AI_Critique.md` (200--300 words) and preserve the AI-assistance declaration.
6. **Generate/inspect audit PDF** — rubric §9/14. Once final AI Audit content is approved, render its required PDF and inspect it; do not claim the existing DOCX is a PDF.
7. **Repository accessibility** — rubric §14. Verify the GitHub repository is public and its URL opens while logged out. Do not change visibility without student authorization.

## Optional

8. Record a real demonstration video of the Agent Skill only if useful or requested; store/declare an actual URL after recording.

## Final submission check

After the above, rebuild PDFs, update `SELF_ASSESSMENT_REPORT.md` with evidence-backed score, regenerate the draft ZIP, inspect it, then submit manually to Moodle. No task above has been marked complete by this file.
