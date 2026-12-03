# 23120252 — HW06-AI: API Testing

Workspace khởi tạo cho HW06. Chỉ có bộ khung báo cáo và tài nguyên trình bày dùng chung; chưa có test case, dữ liệu, kết quả chạy, bằng chứng, AI Audit/Critique hay Git log.

## Báo cáo

- Markdown: `report/main_report.md`
- LaTeX entry point: `report/latex/main.tex`
- PDF render thử: `report/23120252_HW06_API_Testing_Report.pdf`

Build từ thư mục `report/latex` bằng XeLaTeX (ví dụ: `latexmk -xelatex -outdir=build main.tex`), sau đó xuất PDF vào `report/`.
# CI/CD (G5)

GitHub Actions workflows nằm tại `.github/workflows/`. Hướng dẫn fixture runtime, redaction và reproduction ở [CI helpers](test-execution/ci/README.md); trạng thái/giới hạn actual GitHub run ở [G5 CI/CD report](report/g5_ci_cd_integration.md).

# AI Test Generator (G6)

Artifact G6 ở [ai-test-generator](ai-test-generator/): algorithm/pseudocode, reusable Agent Skill, templates và hai validation design-only. Báo cáo tại [G6 report](report/g6_ai_test_generator.md). Sơ đồ tự vẽ của sinh viên vẫn chưa được thêm; xem [manual actions](report/G6_MANUAL_ACTIONS.md).

# Tổng kết nộp bài (G7)

- Ba API: `POST /api/login`, `POST /api/checkout`, `PUT /api/admin/orders/:id/status`.
- SUT: EShop commit `85af3ba`; base URL thực thi: `http://localhost:3000`.
- Inventory: 105 AI-generated cases (35/API), 105 Human Audit confirmed, 15 accepted Human Extension cases và 1 blocked supplementary candidate; 121 records tổng.
- Execution ledger: 57 PASS, 16 FAIL, 45 EXPLORATORY OBSERVATION, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED.
- Current verified self-assessment: **089/100**, xem [self-assessment](SELF_ASSESSMENT_REPORT.md) và [final rubric audit](report/FINAL_RUBRIC_AUDIT.md).
- Public repository URL: `https://github.com/phuchau26/hw6-kcpm` (sinh viên phải tự xác minh khả năng truy cập public trước khi nộp).
- Lệnh chạy Newman và setup: [G4 README](test-execution/g4/README.md). CI workflows: `.github/workflows/`.
- AI declaration: AI được dùng cho analysis, generation, audit assistance, automation và documentation; Human Audit đã được sinh viên xác nhận. Chi tiết: [AI Audit](ai/AI_Audit_Report.md), [Prompt Log](ai/prompt_log.md).
- GitHub Issues #1--#7, remote Actions evidence, local Newman console evidence và C-REM-04 UI evidence đã được xác minh. Các manual deliverable còn lại nằm tại [FINAL_STUDENT_ACTIONS.md](FINAL_STUDENT_ACTIONS.md): diagram do sinh viên tự vẽ, optional separate core-failures screenshot, critique review, PDF visual review và final ZIP. Chưa phải final submission ready.
