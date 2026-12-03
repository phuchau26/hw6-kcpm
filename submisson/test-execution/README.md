# Kiểm thử và bằng chứng HW06

| Nhóm | Tệp và cách đọc |
| --- | --- |
| Smoke G4.1 | [Collection](g4.1/HW06_G4.1_Smoke.postman_collection.json), [mẫu environment](g4.1/HW06_G4.1.environment.template.json), [Newman HTML](g4.1/evidence/newman_smoke_redacted.html) và [console](g4.1/evidence/newman_smoke_console_redacted.txt). |
| G4 | [Bốn collection](g4/collections/), [mẫu environment](g4/HW06_G4.environment.template.json), [ledger 121 records](g4/evidence/unified_execution_ledger.json), [ảnh console Student ID](g4/evidence/screenshots/g4_header_verification.png) và [ảnh Issues](g4/evidence/screenshots/). |
| Newman local | [Run 133600 JSON](g4/evidence/local-newman-screenshot/20261203-133600/official.json) đi cùng ảnh console ngày 03/12. [Run 142317 HTML](g4/evidence/local-newman-screenshot/20261203-142317/official-failures.html) có [JSON riêng](g4/evidence/local-newman-screenshot/20261203-142317/official.json). |
| GitHub Actions | [Báo cáo G5](../report/CI_CD_Report.md), [workflow](../.github/workflows/), [CI helpers](ci/), [run lịch sử 46894041552](g5/evidence/remote-ci/46894041552/) và [metadata run mới 47080163252](g5/evidence/remote-ci/47080163252/github-run-metadata.json). |

## Xác minh Student ID từ bằng chứng có sẵn

Chạy các lệnh sau với Node.js từ thư mục chứa README chính của gói. Các lệnh chỉ đọc bằng chứng Newman đã lưu.

```bash
node test-execution/ci/verify_ci_evidence.js test-execution/g4/evidence/local-newman-screenshot/20261203-133600/official.json
node test-execution/ci/verify_ci_evidence.js test-execution/g4/evidence/local-newman-screenshot/20261203-142317/official.json
for suite in login checkout admin; do
  node test-execution/ci/verify_ci_evidence.js "test-execution/g5/evidence/remote-ci/46894041552/$suite.json"
done
```

Workflow trong gói dùng đường dẫn từ gốc gói. Workflow thực thi trên GitHub nằm tại gốc repository, dùng đường dẫn qua thư mục bài làm. Cả hai dùng cùng ba collection và CI helpers. [SUT upstream](https://github.com/ttbhanh/eshop-sut/tree/85af3ba875c88283615e22cb108f13e2fccaf0e9) được pin theo commit trong workflow.
