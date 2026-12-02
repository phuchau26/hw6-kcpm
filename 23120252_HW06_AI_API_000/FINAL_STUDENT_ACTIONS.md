# Final Student Actions Before Moodle Submission

## Mandatory actions

1. **Student-drawn diagram** — rubric §7; points at risk: Agent Skill. Draw the flow from `ai-test-generator/diagram_drawing_guide.md`, review it against pseudocode, save it as `ai-test-generator/student-drawn-diagram.png` or `.pdf`, and add its link to the G6 report. Do not use an AI-generated finished diagram.
2. **Newman console screenshot** — rubric §6.4 and §11; points at risk: all API pipelines. From submission root, start the permitted local SUT and run the documented command in `report/G4_MANUAL_ACTIONS.md`. Capture the real terminal showing hostname and pre-request header behavior; save `test-execution/g4/evidence/screenshots/g4_newman_console.png`.
3. **GitHub Issue screenshots** — rubric §6.5. Six verified/redacted Issues now exist: [#1](https://github.com/phuchau26/hw6-kcpm/issues/1)--[#6](https://github.com/phuchau26/hw6-kcpm/issues/6). Capture each Issue page (URL, title and redacted content visible) and store under `test-execution/g4/evidence/screenshots/`. Never put a token/password/JWT in chat or Git.
4. **Remote CI screenshots** — rubric §6 CI/CD. Secrets đã provision và hai remote runs đã xác minh: [passing demonstration SUCCESS](https://github.com/phuchau26/hw6-kcpm/actions/runs/46892087410) tại commit `ee68069`, và [official regression FAILURE](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552) tại commit `2d2e65a` do 3 normative assertions (không phải infrastructure). Khi đăng nhập GitHub, chụp: (a) trang run pass có commit/conclusion; (b) trang run regression có commit/conclusion; (c) job summary với steps setup/fixture success và bước fail cuối; (d) artifact listing; (e) console/HTML Newman của Login, Checkout, Admin. Lưu dưới `test-execution/g5/screenshots/`; không hiển thị credential/JWT.
5. **Review AI Critique** — rubric §10. Read/edit/confirm `report/AI_Critique.md` (231 words) and preserve the AI-assistance declaration.
6. **Inspect rendered PDFs** — rubric §9/14. Main report, AI Audit and AI Critique PDFs now exist under `report/`. Review their final content after evidence is integrated; do not claim a screenshot/action is included until it exists.
7. **Repository accessibility** — rubric §14. A read-only local Git-history/current-tree pattern scan found no GitHub token, AWS-key or JWT-shaped value. Before submission, still inspect Settings → General → Danger Zone and confirm the intended visibility; change it manually only if you authorize it, then verify the URL while logged out.

## Optional

8. Record a real demonstration video of the Agent Skill only if useful or requested; store/declare an actual URL after recording.

## Final submission check

After the above, rebuild PDFs, update `SELF_ASSESSMENT_REPORT.md` with evidence-backed score, generate an official ZIP (without `PRE_SUBMISSION_DRAFT`), inspect it, then submit manually to Moodle. No task above has been marked complete by this file.
