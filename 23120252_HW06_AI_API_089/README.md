# 23120252 — HW06-AI: API Testing

## Báo cáo chính

- Markdown: [`report/23120252_HW06_API_Testing_Report.md`](report/23120252_HW06_API_Testing_Report.md)
- PDF: [`report/23120252_HW06_API_Testing_Report.pdf`](report/23120252_HW06_API_Testing_Report.pdf)
- LaTeX source: `report/latex/final_consolidated_report.tex`

Bản Markdown/PDF trên là entry point học thuật duy nhất; các checkpoint report cũ được giữ để audit trail. Build PDF bằng XeLaTeX từ `report/latex`:

`xelatex -interaction=nonstopmode -output-directory=build_final final_consolidated_report.tex`
# CI/CD (G5)

GitHub Actions workflows nằm tại `.github/workflows/`. Hướng dẫn fixture runtime, redaction và reproduction ở [CI helpers](test-execution/ci/README.md); trạng thái/giới hạn actual GitHub run ở [G5 CI/CD report](report/g5_ci_cd_integration.md).

# AI Test Generator (G6)

Artifact G6 ở [ai-test-generator](ai-test-generator/): algorithm/pseudocode, reusable Agent Skill, templates, hai validation design-only và [sơ đồ do sinh viên tự vẽ](ai-test-generator/g6_diagram_student.png). Báo cáo tại [G6 report](report/g6_ai_test_generator.md).

# Tổng kết nộp bài (G7)

- Ba API: `POST /api/login`, `POST /api/checkout`, `PUT /api/admin/orders/:id/status`.
- SUT: EShop commit `85af3ba`; base URL thực thi: `http://localhost:3000`.
- Inventory: 105 AI-generated cases (35/API), 105 Human Audit confirmed, 15 accepted Human Extension cases và 1 blocked supplementary candidate; 121 records tổng.
- Execution ledger: 57 PASS, 16 FAIL, 45 EXPLORATORY OBSERVATION, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED.
- Current verified self-assessment: **092/100**, xem [self-assessment](SELF_ASSESSMENT_REPORT.md) và [final rubric audit](report/FINAL_RUBRIC_AUDIT.md). Đây là mức tự đánh giá dựa trên artifacts hiện có, không phải điểm chính thức.
- Public repository URL: `https://github.com/phuchau26/hw6-kcpm` (trạng thái public phải được sinh viên xác minh khi có network; agent không tự đổi visibility).
- Lệnh chạy Newman và setup: [G4 README](test-execution/g4/README.md). CI workflows: `.github/workflows/`.
- AI declaration: AI được dùng cho analysis, generation, audit assistance, automation và documentation; Human Audit đã được sinh viên xác nhận. Chi tiết: [AI Audit](ai/AI_Audit_Report.md), [Prompt Log](ai/prompt_log.md).
- GitHub Issues #1--#7, remote Actions evidence, local Newman evidence và C-REM-04 UI evidence đã được ghi nhận. Các manual deliverable còn lại nằm tại [FINAL_STUDENT_ACTIONS.md](FINAL_STUDENT_ACTIONS.md): diagram do sinh viên tự vẽ, AI Critique confirmation, PDF visual review và official ZIP. Trạng thái hiện tại vẫn **PARTIAL**, chưa phải final submission ready.
