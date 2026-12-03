# Hướng dẫn sinh viên tự vẽ Algorithm Diagram

**PENDING STUDENT-DRAWN DIAGRAM.** Tài liệu này chỉ hướng dẫn cách tự vẽ; không
phải là sơ đồ do AI tạo thay sinh viên. Lưu sơ đồ đã tự vẽ tại
`ai-test-generator/student_drawn_algorithm_diagram.<svg|png|drawio>`.

## Bố cục đề xuất trên draw.io

Vẽ từ trên xuống dưới, chia trang thành ba vùng: **AI-first generation** (trái),
**Human control** (giữa), và **execution/evidence** (phải). Dùng hình oval cho
Start/End, hình bình hành cho Input/Output, hình chữ nhật cho Processing và hình
thoi cho Decision. Gắn nhãn mũi tên của decision là **Có/Không**.

1. **Oval:** `Bắt đầu`.
2. **Bình hành:** `Input: specification, FR/SEC, business/state rules, fixture capability, existing inventory`.
3. **Chữ nhật:** `Phân tích specification: endpoint, method, input, auth, response, ambiguity`.
4. **Hình thoi:** `Contract/requirement có đủ căn cứ cho test oracle?`
   - **Không** → **Chữ nhật:** `Ghi Ambiguity Register + đánh dấu PARTIAL / EXPLORATORY / BLOCKED`.
     Từ đây mũi tên đi **một lần** sang `Build Coverage Model`; không quay lại phân
     tích tự động để bịa constraint.
   - **Có** → đi thẳng sang `Build Coverage Model`.
5. **Chữ nhật:** `Build Coverage Model và traceability (FR/SEC/BR/state/coverage ID)`.
6. **Chữ nhật lớn:** `Sinh candidates: EP/BVA; State Transition khi có state model; Security; Schema khi response constraints có căn cứ`.
7. **Chữ nhật:** `Allocate unique ID; classify oracle; validate observable assertion và fixture capability`.
8. **Hình thoi:** `Duplicate / cross-map / unsupported assertion?`
   - **Có** → **Chữ nhật:** `Cross-map hoặc mark EXPLORATORY/BLOCKED; giữ original AI record`.
   - **Không** → đi thẳng.
   Hai nhánh nhập lại tại `Evaluate coverage gaps`.
9. **Chữ nhật:** `Evaluate coverage gaps; tạo Human Audit Queue`.
10. **Hình thoi (vùng Human control):** `Human Audit: sinh viên xác nhận verdict/correction?`
    - **Không / PENDING** → **Oval:** `Dừng: giữ PENDING, không tự thay verdict`.
    - **Có** → **Chữ nhật:** `Lưu human decision/correction riêng; bảo toàn AI baseline`.
11. **Hình thoi:** `Còn gap có giá trị mà sinh viên muốn bổ sung?`
    - **Có** → **Chữ nhật:** `Human Extension: sinh viên tự thiết kế; AI chỉ hỗ trợ tài liệu tham khảo` →
      `Review/confirm Human Extension` → nhập vào `Freeze test suite`.
    - **Không** → đi thẳng đến `Freeze test suite`.
12. **Chữ nhật:** `Freeze: immutable AI baseline + audit history + human cases + duplicate disposition`.
13. **Hình thoi (vùng execution):** `Fixture, request, verification và case-specific oracle đã sẵn sàng?`
    - **Không** → **Chữ nhật:** `Record readiness blocker / manual action / ambiguity` →
      **Oval:** `Dừng nhánh: NOT RUN, BLOCKED hoặc EXPLORATORY`.
    - **Có** → **Chữ nhật:** `Execute setup → target request → verification; collect redacted evidence`.
14. **Hình thoi:** `Assertion có PASS/FAIL theo oracle của chính test case?`
    - **Có** → **Chữ nhật:** `Record PASS hoặc FAIL + evidence locator; create verified defect report if applicable`.
    - **Không** → **Chữ nhật:** `Record EXPLORATORY observation; không suy ra normative requirement`.
15. Hai nhánh nhập tại **Chữ nhật:** `Update execution ledger, readiness và coverage`.
16. **Hình thoi:** `Có gap/blocker mới cần quyết định của sinh viên/giảng viên?`
    - **Có** → **Chữ nhật:** `Record decision request` → **Oval:** `Dừng: chờ quyết định; không lặp vô hạn`.
    - **Không** → **Oval:** `Kết thúc: package/report/evidence đã đồng bộ`.

## Quy tắc mũi tên và vòng phản hồi

- Chỉ vẽ **một vòng phản hồi có điều kiện** từ `Update execution ledger, readiness
  và coverage` về `Evaluate coverage gaps`: dùng nhãn `Có gap có oracle/fixture
  mới và sinh viên yêu cầu bổ sung?`. Nếu **Không**, đi tới `Kết thúc`; nếu thiếu
  contract/fixture, đi tới `Dừng: chờ quyết định` — **không** quay lại generation.
- Đặt `Human Audit` và `Human Extension` ở sau AI generation/duplicate analysis,
  trước `Freeze`, đúng quy trình thực tế của HW06. AI không có mũi tên tự phê duyệt
  Human Audit hoặc tự tạo Human Extension như sinh viên.
- Không nối observed implementation response trở về `Analyze specification` như
  một requirement. Chỉ có thể ghi nó là characterization/observation.
- Không tính setup, verification hoặc cleanup request là target test case; ghi rõ
  chúng trong khối execution.

## Checklist trước khi xuất sơ đồ

- Có đủ ba điểm dừng: `Human Audit PENDING`, `missing contract/fixture`, và
  `coverage complete/no unresolved decision`.
- Có nhánh explicit cho `EXPLORATORY/BLOCKED`, `DUPLICATE/CROSS-MAPPED`, và
  `PASS/FAIL`.
- Có **Human Audit gate** và **Human Extension** do sinh viên sở hữu.
- Không có vòng lặp chỉ nhằm đạt chỉ tiêu số lượng test case.
