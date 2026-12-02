# 23120252 — HW06-AI: API Testing

Workspace khởi tạo cho HW06. Chỉ có bộ khung báo cáo và tài nguyên trình bày dùng chung; chưa có test case, dữ liệu, kết quả chạy, bằng chứng, AI Audit/Critique hay Git log.

## Báo cáo

- Markdown: `report/main_report.md`
- LaTeX entry point: `report/latex/main.tex`
- PDF render thử: `report/23120252_HW06_API_Testing_Report.pdf`

Build từ thư mục `report/latex` bằng XeLaTeX (ví dụ: `latexmk -xelatex -outdir=build main.tex`), sau đó xuất PDF vào `report/`.
# CI/CD (G5)

GitHub Actions workflows nằm tại `.github/workflows/`. Hướng dẫn fixture runtime, redaction và reproduction ở [CI helpers](test-execution/ci/README.md); trạng thái/giới hạn actual GitHub run ở [G5 CI/CD report](report/g5_ci_cd_integration.md).
