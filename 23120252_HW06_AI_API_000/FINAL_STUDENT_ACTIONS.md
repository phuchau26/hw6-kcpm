# Final Student Actions Before Moodle Submission

## Mandatory actions

1. **Student-drawn diagram** — rubric §7; points at risk: Agent Skill. Draw the flow from `ai-test-generator/diagram_drawing_guide.md`, review it against pseudocode, save it as `ai-test-generator/student-drawn-diagram.png` or `.pdf`, and add its link to the G6 report. Do not use an AI-generated finished diagram.
2. **Newman console screenshot** — rubric §6.4 and §11; points at risk: all API pipelines. From submission root, start the permitted local SUT and run the documented command in `report/G4_MANUAL_ACTIONS.md`. Capture the real terminal showing hostname and pre-request header behavior; save `test-execution/g4/evidence/screenshots/g4_newman_console.png`.
3. **GitHub Issue screenshots — COMPLETE.** Six genuine images `issue_1.png`…`issue_6.png` were inspected against Issues [#1](https://github.com/phuchau26/hw6-kcpm/issues/1)--[#6](https://github.com/phuchau26/hw6-kcpm/issues/6). Do not replace them with cropped/edited evidence.
4. **Remote CI screenshots — COMPLETE for Actions summary/artifact evidence.** `ci_pass.png`, `ci_fail.png`, `ci_regression_steps.png` and `ci_artifacts.png` were inspected against the verified remote runs. Optional per-suite HTML screenshots remain useful but are not claimed as present.
5. **Review AI Critique** — rubric §10. Read/edit/confirm `report/AI_Critique.md` (231 words) and preserve the AI-assistance declaration.
6. **Inspect rendered PDFs** — rubric §9/14. Main report, AI Audit and AI Critique PDFs now exist under `report/`. Review their final content after evidence is integrated; do not claim a screenshot/action is included until it exists.
7. **Repository accessibility** — rubric §14. A read-only local Git-history/current-tree pattern scan found no GitHub token, AWS-key or JWT-shaped value. Before submission, still inspect Settings → General → Danger Zone and confirm the intended visibility; change it manually only if you authorize it, then verify the URL while logged out.

## Optional

8. Record a real demonstration video of the Agent Skill only if useful or requested; store/declare an actual URL after recording.

## Final submission check

After the above, rebuild PDFs, update `SELF_ASSESSMENT_REPORT.md` with evidence-backed score, generate an official ZIP (without `PRE_SUBMISSION_DRAFT`), inspect it, then submit manually to Moodle. No task above has been marked complete by this file.
