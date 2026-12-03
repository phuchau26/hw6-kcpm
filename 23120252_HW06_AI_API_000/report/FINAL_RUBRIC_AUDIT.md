# G7 — Final Rubric Audit

## Căn cứ audit

Audit đọc trực tiếp đề HW06, artifact G1--G6, unified ledger và G4/G5/G6 reports. Đây là self-audit nghiêm ngặt; điểm chỉ là estimate, không thay thế điểm giảng viên.

| Criterion | Max | Evidence | Status | Proposed | Deduction / action |
|---|---:|---|---|---:|---|
| API 1 — Login pipeline | 30 | `test-cases/*login*`, workbook, G4/Login CI evidence | PARTIALLY SATISFIED | 28 | Có 35 AI cases, audit, extension, ledger, local console evidence, Issue #1/#2 screenshots và remote CI. Schema-contract limits remain. |
| API 2 — Checkout pipeline | 30 | `test-cases/*checkout*`, workbook, G4/Checkout CI evidence | PARTIALLY SATISFIED | 27 | Có evidence, Issues #3/#4/#7, C-REM-04 UI evidence và remote CI; `C-HUM-03` remains blocked. |
| API 3 — Admin pipeline | 30 | `test-cases/*admin*`, workbook, G4/Admin CI evidence | PARTIALLY SATISFIED | 27 | Có evidence, Issue #5/#6 và verified FR-18/SEC-04 Admin UI defect; API-only observability limits remain. |
| Agent Skill / generator | 10 | `ai-test-generator/` | FULLY SATISFIED for required artifacts | 10 | Pseudocode, reusable Skill, validation output và `g6_diagram_student.png` do sinh viên cung cấp; video là phần khuyến khích và không được khai đã có. |
| **Current verified score** | **100** |  |  | **92** | API deductions remain for oracle/observability limitations; public-access confirmation, student AI Critique confirmation và final package validation vẫn là gates ngoài điểm kỹ thuật. |

## Rubric-to-artifact mapping

| Requirement | Evidence locator | Status |
|---|---|---|
| 3 APIs, 1 API mỗi Pool A/B/C | `report/api_specification_analysis.md`; Login, Checkout, Admin artifacts | FULLY SATISFIED |
| Target at least 35 AI cases/API | `report/final_g3_closure_v2.md`, workbook | FULLY SATISFIED |
| Human Audit & corrections | `report/human_audit_confirmation.md`, workbook | FULLY SATISFIED |
| >=5 Human Extension/API | `report/human_extension_consolidation.md`, Freeze V2 | FULLY SATISFIED |
| Postman/Newman & X-Student-Id | collections + `test-execution/g4/evidence/` + `report/g4_evidence_closure.md` | PARTIALLY SATISFIED: redacted JSON/HTML, real console capture and `g4_core_failures.png` are present; API-specific oracle limits remain. |
| Bug reports + GitHub Issues screenshots | `report/g4_bug_report_drafts.md`; `test-execution/g4/evidence/screenshots/` | FULLY SATISFIED: seven published Issues; #1--#6 screenshots and #7 local UI evidence verified |
| CI/CD two remote runs/screenshots/links | `.github/workflows/`, `report/g5_ci_cd_integration.md`, `test-execution/g5/screenshots/` | FULLY SATISFIED: remote pass/regression links, redacted artifacts and four readable screenshots verified |
| Generator diagram/pseudocode | `ai-test-generator/` | FULLY SATISFIED for mandatory diagram/pseudocode artifacts: student PNG plus pseudocode/Skill are present |
| AI Critique 200--300 words | `report/AI_Critique.md` | PARTIALLY SATISFIED pending student review |
| AI Audit appendix | `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`, `report/23120252_HW06_AI_Audit_Report.pdf` | PARTIALLY SATISFIED: Markdown/DOCX/PDF exists; final student review remains required |
| Git log (text) | `git_log.txt` | FULLY SATISFIED |

## Evidence integrity finding

`unified_execution_ledger.json` declares 121 unique records with 57 PASS, 15 FAIL, 46 EXPLORATORY OBSERVATION, 2 DUPLICATE/CROSS-MAPPED and 1 BLOCKED. `EXPLORATORY` remains observation, not a converted `NOT RUN`; duplicates retain source IDs and cross-map. The final audit does not claim a case PASS/FAIL unless its ledger record contains run/evidence information. G4 uses Newman for collection regressions and an auxiliary runner for raw-body, timing/concurrency and stateful orchestration; the latter is disclosed rather than described as full Newman coverage.

## Potential after manual actions

**93/100 (estimate, not official):** only if the student creates the diagram, captures genuine local Newman console/UI evidence, reviews the AI Critique and revises/finalizes PDFs/ZIP accordingly. Issue/Actions evidence and remote CI URLs are already verified. Remaining specification ambiguity and the blocked failure/rollback candidate still prevent a guaranteed 100.

## G7 follow-up status (student-provided / agent-verified)

- Student verified repository `phuchau26/hw6-kcpm` is **PRIVATE**, default branch `master`, with Admin/Push permission. Six Issues now exist and are evidenced by screenshots.
- GitHub CLI is now authenticated as repository owner; remote Actions runs and Issues can be verified. Repository remains private; no visibility change is implied.
- A read-only scan of every reachable Git commit and current submission tree found **0** matches for GitHub token patterns, AWS key pattern or JWT-shaped values. This is a pattern scan, not a replacement for the student's GitHub Settings/repository-visibility review; no repository visibility was changed.
- Actual regression run [46894041552](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552) at `2d2e65a` is a valid failing demonstration: all setup/fixture/artifact steps succeeded, Admin login returned `200`, and the final workflow gate received `login_exit=0`, `checkout_exit=1`, `admin_exit=1`. Newman totals were Login 17/17 assertions passed, Checkout 4/6 passed, Admin 1/2 passed. Four Actions screenshots are present and were visually verified.
