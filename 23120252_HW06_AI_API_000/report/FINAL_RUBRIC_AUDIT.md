# G7 — Final Rubric Audit

## Căn cứ audit

Audit đọc trực tiếp đề HW06, artifact G1--G6, unified ledger và G4/G5/G6 reports. Đây là self-audit nghiêm ngặt; điểm chỉ là estimate, không thay thế điểm giảng viên.

| Criterion | Max | Evidence | Status | Proposed | Deduction / action |
|---|---:|---|---|---:|---|
| API 1 — Login pipeline | 30 | `test-cases/*login*`, workbook, G4 Login evidence/ledger | PARTIALLY SATISFIED | 25 | Có 35 AI cases, audit, 5 Human Extension và per-ID execution. Còn thiếu GitHub Issue screenshot/URL, console screenshot thật và schema contract hạn chế. |
| API 2 — Checkout pipeline | 30 | `test-cases/*checkout*`, workbook, G4 Checkout evidence/ledger | PARTIALLY SATISFIED | 23 | Có 35 AI cases, audit, extension và evidence; `C-HUM-03` blocked, thiếu Issue/screenshot và response schema formal. |
| API 3 — Admin pipeline | 30 | `test-cases/*admin*`, workbook, G4 Admin evidence/ledger | PARTIALLY SATISFIED | 23 | Có 35 AI cases, audit, extension và evidence; thiếu Issue/screenshot, remote CI and some API-only observability limits. |
| Agent Skill / generator | 10 | `ai-test-generator/` | PARTIALLY SATISFIED | 7 | Pseudocode, reusable Skill và two-scenario validation có thật; thiếu mandatory student-drawn diagram. |
| **Current verified score** | **100** |  |  | **78** | Không cộng điểm cho manual evidence chưa tồn tại. |

## Rubric-to-artifact mapping

| Requirement | Evidence locator | Status |
|---|---|---|
| 3 APIs, 1 API mỗi Pool A/B/C | `report/api_specification_analysis.md`; Login, Checkout, Admin artifacts | FULLY SATISFIED |
| Target at least 35 AI cases/API | `report/final_g3_closure_v2.md`, workbook | FULLY SATISFIED |
| Human Audit & corrections | `report/human_audit_confirmation.md`, workbook | FULLY SATISFIED |
| >=5 Human Extension/API | `report/human_extension_consolidation.md`, Freeze V2 | FULLY SATISFIED |
| Postman/Newman & X-Student-Id | collections + `test-execution/g4/evidence/` + `report/g4_closure_execution.md` | PARTIALLY SATISFIED: raw redacted evidence exists; required real console screenshot absent |
| Bug reports + GitHub Issues screenshots | `report/g4_bug_report_drafts.md` | PARTIALLY SATISFIED: drafts/evidence exist; Issues/screenshots absent |
| CI/CD two remote runs/screenshots/links | `.github/workflows/`, `report/g5_ci_cd_integration.md` | PARTIALLY SATISFIED: remote pass [46892087410](https://github.com/phuchau26/hw6-kcpm/actions/runs/46892087410) and assertion-failure regression [46894041552](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552) verified; student screenshots remain required |
| Generator diagram/pseudocode | `ai-test-generator/` | PARTIALLY SATISFIED: pseudocode exists; diagram pending student-drawn |
| AI Critique 200--300 words | `report/AI_Critique.md` | PARTIALLY SATISFIED pending student review |
| AI Audit appendix | `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`, `report/23120252_HW06_AI_Audit_Report.pdf` | PARTIALLY SATISFIED: Markdown/DOCX/PDF exists; final student review remains required |
| Git log (text) | `git_log.txt` | FULLY SATISFIED |

## Evidence integrity finding

`unified_execution_ledger.json` declares 121 unique records with 57 PASS, 15 FAIL, 46 EXPLORATORY OBSERVATION, 2 DUPLICATE/CROSS-MAPPED and 1 BLOCKED. `EXPLORATORY` remains observation, not a converted `NOT RUN`; duplicates retain source IDs and cross-map. The final audit does not claim a case PASS/FAIL unless its ledger record contains run/evidence information. G4 uses Newman for collection regressions and an auxiliary runner for raw-body, timing/concurrency and stateful orchestration; the latter is disclosed rather than described as full Newman coverage.

## Potential after manual actions

**93/100 (estimate, not official):** only if the student creates the diagram, captures genuine console/UI/Issue/Actions evidence, posts/reviews Issues, records real CI URLs and revises the final report/audit accordingly. Remaining specification ambiguity and the blocked failure/rollback candidate still prevent a guaranteed 100.

## G7 follow-up status (student-provided / agent-verified)

- Student verified repository `phuchau26/hw6-kcpm` is **PRIVATE**, default branch `master`, with Admin/Push permission and no existing Issues.
- GitHub CLI is now authenticated as repository owner; remote Actions runs and Issues can be verified. Repository remains private; no visibility change is implied.
- Current-tree sensitive-data scan found no `ghp_` or `github_pat_` token. Matches for `Authorization` and `HW06_CI_ADMIN_PASSWORD` are documented placeholders/specification text/environment-variable names, not values. Historical scan could not be completed because the sandbox prevents Git's POSIX helper from creating its signal pipe; the student must perform a final GitHub secret/history review before publicizing.
- Actual regression run [46894041552](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552) at `2d2e65a` is a valid failing demonstration: all setup/fixture/artifact steps succeeded, Admin login returned `200`, and the final workflow gate received `login_exit=0`, `checkout_exit=1`, `admin_exit=1`. Newman totals were Login 17/17 assertions passed, Checkout 4/6 passed, Admin 1/2 passed. Required screenshots are still not present in the repository.
