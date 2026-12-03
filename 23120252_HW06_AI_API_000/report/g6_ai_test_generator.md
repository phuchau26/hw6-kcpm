# G6 — AI Test Generator và reusable Agent Skill

**Trạng thái kỹ thuật: COMPLETE. Trạng thái deliverable: COMPLETE về artifact đã cung cấp** — pseudocode, reusable Agent Skill, validation design-only và sơ đồ do sinh viên tự vẽ đã được lưu. Video chỉ thực hiện nếu sinh viên/giảng viên yêu cầu; không có video hay evidence giả.

## Căn cứ và phạm vi

Đề HW06, mục 6/7, yêu cầu thiết kế AI-driven API test generator, pseudocode và sơ đồ tự vẽ. Agent Skill/video là phần có giá trị bổ sung. G6 không sửa SUT, không gọi API, không tạo test result và không làm thay Human Audit.

## Artifact

- [Algorithm pseudocode](../ai-test-generator/algorithm_pseudocode.md): input → fact extraction → traceability → generation theo kỹ thuật → oracle/duplicate/audit gate → automation/evidence gate.
- [Sơ đồ G6 do sinh viên tự vẽ](../ai-test-generator/g6_diagram_student.png): artifact hình ảnh do sinh viên cung cấp, không phải ảnh do AI tạo.
- [Diagram drawing guide](../ai-test-generator/diagram_drawing_guide.md): hướng dẫn và tiêu chí đối chiếu sơ đồ.
- [Reusable Agent Skill](../ai-test-generator/api-test-generation/SKILL.md): workflow generic, references và templates; không hard-code EShop/HW06.
- [Validation report](../ai-test-generator/validation_report.md): hai kịch bản design-only có output thật.
- [Manual actions](G6_MANUAL_ACTIONS.md): các phần phải do sinh viên thực hiện/xác nhận.

## Bài học được đưa vào thuật toán

| Kinh nghiệm G1–G5 | Biện pháp trong generator |
|---|---|
| Response contract, requiredness và status code thiếu/ambiguous | Gán `AMBIGUOUS`/`UNSPECIFIED`, `EXPLORATORY` hoặc `BLOCKED`; không bịa schema/status. |
| Rule bị suy diễn và expected result thiếu căn cứ | Traceability phải có trước generation; chỉ tạo BVA/state/schema khi constraint/model tồn tại. |
| Duplicate và cross-map từng làm phóng đại coverage | So sánh objective/precondition/input/assertion; duplicate disposition tách khỏi verdict và không double-count. |
| Conditional/vacuous assertion | Assertion bị bỏ qua không được PASS; thiếu assertion là partial/exploratory. |
| Fixture isolation, timing và concurrency không đủ | Case phải nêu fixture/reset/verification; sequential request không chứng minh concurrency. |
| Evidence cross-mapping không hợp lệ | PASS/FAIL chỉ có khi từng ID có fixture, request, assertion, actual result và evidence locator. |

## Validation

Hai output do script tạo là `validation/eshop_output.json` và `validation/library_output.json`. Validation kiểm tra reuse trên một API library chưa từng xuất hiện trong HW06; không phải test execution và không làm tăng 121 inventory records.

## Quality gate

- Pseudocode, guide, skill, references, templates và two-scenario validation: PASS.
- Không hard-code endpoint EShop, ID sinh viên, credentials/JWT hoặc implementation behavior trong reusable skill: PASS.
- Sơ đồ tự vẽ: PRESENT — `ai-test-generator/g6_diagram_student.png`; provenance là student-provided.
- Video demo: NOT PRODUCED; chỉ cần khi sinh viên/giảng viên quyết định thực hiện.
