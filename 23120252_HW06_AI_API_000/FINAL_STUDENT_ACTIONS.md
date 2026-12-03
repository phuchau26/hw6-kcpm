# Final Student Actions Before Moodle Submission

## Mandatory actions

1. **Student-drawn diagram** — rubric §7; points at risk: Agent Skill. Draw the flow from `ai-test-generator/diagram_drawing_guide.md`, review it against pseudocode, save it as `ai-test-generator/student-drawn-diagram.png` or `.pdf`, and add its link to the G6 report. Do not use an AI-generated finished diagram.
2. **Local Newman evidence — PARTIALLY COMPLETE.** `g4_header_verification.png` is a readable genuine console capture and actual JSON independently verifies 9 requests, 11 assertions (7 PASS/4 FAIL), 840 ms and Student ID 9/9. The separate requested file `g4_core_failures.png` is not currently present; retain the redacted genuine HTML and add that image only if a separate GUI screenshot is required by the marker.
3. **GitHub Issue screenshots — COMPLETE.** Six genuine images `issue_1.png`…`issue_6.png` were inspected against Issues [#1](https://github.com/phuchau26/hw6-kcpm/issues/1)--[#6](https://github.com/phuchau26/hw6-kcpm/issues/6). Do not replace them with cropped/edited evidence.
4. **Remote CI screenshots — COMPLETE for Actions summary/artifact evidence.** `ci_pass.png`, `ci_fail.png`, `ci_regression_steps.png` and `ci_artifacts.png` were inspected against the verified remote runs. Optional per-suite HTML screenshots remain useful but are not claimed as present.
5. **Review AI Critique** — rubric §10. Read/edit/confirm `report/AI_Critique.md` (231 words) and preserve the AI-assistance declaration.
6. **Inspect rendered PDFs** — rubric §9/14. Main report, AI Audit and AI Critique PDFs now exist under `report/`. Review their final content after evidence is integrated; do not claim a screenshot/action is included until it exists.
7. **Repository accessibility** — rubric §14. A read-only local Git-history/current-tree pattern scan found no GitHub token, AWS-key or JWT-shaped value. Before submission, still inspect Settings → General → Danger Zone and confirm the intended visibility; change it manually only if you authorize it, then verify the URL while logged out.

8. **C-REM-04 UI verification — COMPLETE.** The isolated order #1 and student UI screenshot verify unsafe HTML rendering; Issue [#7](https://github.com/phuchau26/hw6-kcpm/issues/7) is published. This finding is not a claimed XSS exploit.

## Optional

8. Record a real demonstration video of the Agent Skill only if useful or requested; store/declare an actual URL after recording.

## Final submission check

After the above, rebuild PDFs, update `SELF_ASSESSMENT_REPORT.md` with evidence-backed score, generate an official ZIP (without `PRE_SUBMISSION_DRAFT`), inspect it, then submit manually to Moodle. No task above has been marked complete by this file.
