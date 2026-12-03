# HW06 — API Testing | Nguyễn Phúc Hậu — 23120252

[Mở báo cáo chính (PDF)](report/23120252_HW06_API_Testing_Report.pdf) · [Markdown](report/23120252_HW06_API_Testing_Report.md) · [Repository GitHub](https://github.com/phuchau26/hw6-kcpm) · [Bản cập nhật trên nhánh codex](https://github.com/phuchau26/hw6-kcpm/tree/codex/submisson)

## Tóm tắt kiểm thử

| API | AI sinh / đã audit | Sinh viên bổ sung | Có kết quả hoặc quan sát | PASS | FAIL | Exploratory | Cross-map | Blocked |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Login | 35 | 5 | 39 | 27 | 5 | 7 | 1 | 0 |
| Checkout | 35 | 5 | 39 | 7 | 7 | 25 | 1 | 1 |
| Admin Order Status | 35 | 5 | 40 | 23 | 4 | 13 | 0 | 0 |
| **Tổng 3 API** | **105** | **15** | **118** | **57** | **16** | **45** | **2** | **1** |

Có 121 records trong ledger, trong đó 73 có verdict PASS/FAIL và 45 có quan sát exploratory. Hai cross-map và một blocked nằm ngoài 118 records có kết quả hoặc quan sát. Có bảy lỗi được ghi trên GitHub Issues. Các cột thống kê đếm records theo ID, độc lập với số requests hay assertions.

## Tự đánh giá

| Tiêu chí theo §15 | Tối đa | Tự đánh giá | Căn cứ |
| --- | ---: | ---: | --- |
| Login, full pipeline | 30 | 28 | Có thiết kế, audit, extension, execution, issue evidence; giới hạn hợp đồng phản hồi. |
| Checkout, full pipeline | 30 | 27 | Có kiểm thử các bất biến nghiệp vụ và issue evidence; C-HUM-03 thiếu oracle rollback. |
| Admin, full pipeline | 30 | 27 | Có kiểm tra quyền và chuyển trạng thái; giới hạn về khả năng quan sát và schema. |
| Agent Skill | 10 | 7 | Có pseudocode, Skill và hai mẫu validation; thiếu sơ đồ tự vẽ. |
| **Tổng** | **100** | **89** | Điểm tự đánh giá dựa trên chứng cứ hiện có. |

## Danh mục đối chiếu §14

| Yêu cầu | Vị trí trong gói |
| --- | --- |
| Báo cáo chính và tóm tắt AI Audit | [PDF](report/23120252_HW06_API_Testing_Report.pdf), [Markdown](report/23120252_HW06_API_Testing_Report.md), [logo bìa](report/assets/university_logo.png). |
| Phân tích và thiết kế kiểm thử | [Đặc tả](report/api_specification_analysis.md), [quy tắc nghiệp vụ](report/business_rules_security_analysis.md), [ma trận bao phủ](report/test_coverage_matrix.md), [giới hạn schema](report/schema_recovery_analysis.md), [chốt Human Audit](report/final_g3_closure_v2.md). |
| Excel, bản thiết kế và ledger | [Workbook](test-cases/23120252_HW06_Test_Case_Consolidation.xlsx), [Markdown theo từng API và kỹ thuật](test-cases/), [ledger 121 ID](test-execution/g4/evidence/unified_execution_ledger.json). |
| Postman và Newman | [Collection, environment, HTML, console và hướng dẫn đối chiếu](test-execution/README.md). |
| CI/CD | [PDF](report/CI_CD_Report.pdf), [Markdown](report/CI_CD_Report.md), [workflow](.github/workflows/), [CI helpers](test-execution/ci/), [ảnh Actions](test-execution/g5/screenshots/), [metadata run mới](test-execution/g5/evidence/remote-ci/47080163252/github-run-metadata.json). |
| Bug report và GitHub Issues | [PDF](report/Bug_Report.pdf), [Markdown có liên kết Issues #1–#7](report/Bug_Report.md), [ảnh Issues và Admin UI](test-execution/g4/evidence/screenshots/). |
| AI Critique và AI Audit | Critique [PDF](report/AI_Critique.pdf) · [Markdown](report/AI_Critique.md). Audit [PDF](ai/AI_Audit_Report.pdf) · [Markdown](ai/AI_Audit_Report.md) · [nhật ký prompt](ai/prompt_log.md). |
| Agent Skill | [Pseudocode](ai-test-generator/algorithm_pseudocode.md), [Skill](ai-test-generator/api-test-generation/SKILL.md), [validation](ai-test-generator/validation_report.md), [sơ đồ tham khảo](ai-test-generator/g6-diagram-reference.md). |
| Git commit log | [git_log.txt](git_log.txt). |

**Tính năng Postman đã dùng:** collections và folders, biến collection/environment, pre-request scripts gắn Student ID, post-response assertions, truyền dữ liệu giữa requests và chạy collection tự động bằng Newman. Chi tiết và phạm vi nằm ở Chương 6 của báo cáo chính.

## Mục còn thiếu theo đề

- Sơ đồ G6 do sinh viên tự vẽ. Có [sơ đồ tham khảo do AI tạo](ai-test-generator/g6-diagram-reference.md) và [hướng dẫn tự vẽ](ai-test-generator/diagram_drawing_guide.md) để đối chiếu với pseudocode.
- Truy cập công khai đến repository. URL trả HTTP 404 khi kiểm tra mà không đăng nhập.
- Lượt CI xanh của cả ba API. Lượt xanh có bằng chứng chỉ chạy Login. Regression lịch sử thất bại ở assertions. Workflow cập nhật có thể kiểm tra revision EShop đã sửa bằng cùng ba suite.
- Sinh viên cần đọc và xác nhận AI Critique và AI Audit trước khi nộp.

Gói này là bản rà soát. §17 của đề quy định thiếu tài liệu bắt buộc dẫn đến 0 điểm.
