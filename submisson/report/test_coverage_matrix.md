# G1.4 — Test Coverage Matrix

**Phạm vi:** lập Test Conditions và phân bổ số lượng test case dự kiến; chưa sinh test case chi tiết, chưa Human Extension, chưa thực thi API.

**Nguồn kế thừa:** G1.2 API Contract và G1.3 Business Rules & Security Analysis (baseline `00ea44b`). `SPECIFIED`, `AMBIGUOUS`, `UNSPECIFIED` là Oracle Basis, không phải kết quả kiểm thử.

## 1. Quy ước

| Loại coverage | Mục đích |
| --- | --- |
| Requirement-based | Kiểm tra rule/transition/security requirement được đặc tả. |
| Risk-based | Khảo sát rủi ro có căn cứ từ G1.3; không tự tạo expected behavior. |
| Exploratory / oracle-limited | Khảo sát điểm AMBIGUOUS/UNSPECIFIED; kết quả không có definitive oracle cho đến khi được làm rõ. |

## 2. Test Coverage Matrix

### 2.1 `POST /api/login`

| Coverage ID | Requirement / BR | Parameter / Feature | Test Condition | Kỹ thuật / loại | Priority | Oracle Basis | Tham chiếu | Ước lượng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| L-COV-01 | LOG-BR-01 | `email`, `password` body | Các partition có/thiếu/rỗng của hai field; requiredness chưa được đặc tả. | EP; exploratory | MEDIUM | AMBIGUOUS | G1.3 LOG-BR-01 | 3 |
| L-COV-02 | LOG-BR-01 | `email` | Định dạng email hợp lệ/không hợp lệ theo UI `type=email`; API-side validation chưa rõ. | EP; exploratory | MEDIUM | AMBIGUOUS | G1.3 LOG-BR-01; SRS dòng 44 | 5 |
| L-COV-03 | LOG-BR-01 | `password` | Partition độ dài/ký tự/rỗng/null; không có validation login được đặc tả. | EP; exploratory | LOW | UNSPECIFIED | G1.3 LOG-BR-01 | 4 |
| L-COV-04 | LOG-BR-02 | Failed-attempt counter | Failed login từ `n=0..1` tăng đúng một đơn vị. | State transition; requirement-based | HIGH | SPECIFIED | G1.3 LOG-BR-02; §3.1 | 2 |
| L-COV-05 | LOG-BR-03 | Lockout threshold | Failed login khi `n=2` dẫn đến lockout 30 giây. | BVA, state transition | HIGH | SPECIFIED | G1.3 LOG-BR-03; §3.1 | 2 |
| L-COV-06 | LOG-BR-07 | Locked state / expiry | Attempt trong lockout và sau 30 giây; counter/reset chưa có oracle. | State transition; exploratory | MEDIUM | UNSPECIFIED | G1.3 LOG-BR-07; AMB-G13-06 | 3 |
| L-COV-07 | LOG-BR-05/06 | Success response | `200 OK`, token và user info ở mức được mô tả; schema chi tiết chưa rõ. | Schema validation | HIGH | SPECIFIED / AMBIGUOUS | G1.3 LOG-BR-05/06 | 4 |
| L-COV-08 | LOG-BR-04 | Failure/lockout message | Message phù hợp, không lộ nguyên nhân chi tiết; không áp đặt status/schema. | Security; requirement-based | HIGH | SPECIFIED / UNSPECIFIED | G1.3 LOG-BR-04 | 3 |
| L-COV-09 | LOG-BR-08; SEC-05 | Credential input | Input có dạng SQL injection; chỉ SEC-05 là oracle chính thức. | Security; risk-based | HIGH | SPECIFIED | G1.3 LOG-BR-08; §4.3 | 4 |
| L-COV-10 | SEC-02 | Authentication boundary | Xác định login có yêu cầu JWT đầu vào hay không; không giả định endpoint public. | Security; exploratory | LOW | AMBIGUOUS | G1.3 §4.2 SEC-02 | 2 |
| L-COV-11 | G1.3 risk | Replay failed login | Replay failure có thể ảnh hưởng counter; không có replay rule. | Security; exploratory | LOW | UNSPECIFIED | G1.3 §4.3 | 3 |

**Tổng Login: 35 test cases AI-generated dự kiến.**

### 2.2 `POST /api/checkout`

| Coverage ID | Requirement / BR | Parameter / Feature | Test Condition | Kỹ thuật / loại | Priority | Oracle Basis | Tham chiếu | Ước lượng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-COV-01 | CHK-BR-01; SEC-02 | `Authorization` | Bearer token có/thiếu/không hợp lệ; response detail chưa đặc tả. | Security, EP | HIGH | SPECIFIED / UNSPECIFIED | G1.3 CHK-BR-01; §4.2 | 5 |
| C-COV-02 | CHK-BR-02/04 | `total_amount` | Có/không có/sai lệch/kiểu dữ liệu khác; chỉ phân biệt reject với ignore/recalculate, không chọn một oracle. | EP; exploratory | HIGH | AMBIGUOUS | G1.3 CHK-BR-02/04; AMB-G13-01 | 5 |
| C-COV-03 | CHK-BR-02 | `shipping_address` | Có/thiếu/rỗng/độ dài/ký tự đặc biệt; validation chưa đặc tả. | EP; exploratory | MEDIUM | UNSPECIFIED | G1.3 CHK-BR-02 | 5 |
| C-COV-04 | CHK-BR-03 | Total integrity | Tổng accepted phải server-derived từ cart; giá trị client không được quyết định total. | Business rule; security | HIGH | SPECIFIED | G1.3 CHK-BR-03 | 4 |
| C-COV-05 | CHK-BR-05 | Cart postcondition | Sau checkout thành công, cart được clear. | State transition | HIGH | SPECIFIED | G1.3 CHK-BR-05; §3.2 | 3 |
| C-COV-06 | CHK-BR-07 | Empty cart / failure | Cart rỗng và unsuccessful checkout; không có definitive result/rollback oracle. | State transition; exploratory | MEDIUM | UNSPECIFIED | G1.3 CHK-BR-07; AMB-G13-07 | 3 |
| C-COV-07 | G1.3 risks | Ownership / IDOR | Token-user/cart ownership boundary; rule chi tiết không đặc tả. | Security; risk-based | HIGH | AMBIGUOUS | G1.3 §4.3; AMB-G13-10 | 3 |
| C-COV-08 | CHK-BR-03/04 | Price tampering | Cart/client price/total manipulation; oracle chỉ là server recalculation. | Security; risk-based | HIGH | SPECIFIED / AMBIGUOUS | G1.3 CHK-BR-03/04 | 3 |
| C-COV-09 | API Contract | Response schema | Success/error body/status shape; chỉ document absence, không áp đặt schema. | Schema validation; exploratory | LOW | UNSPECIFIED | G1.2 §4.1; AMB-G13-02 | 2 |
| C-COV-10 | G1.3 risk | Replay | Repeated identical checkout request; idempotency/duplicate effects chưa đặc tả. | Security; exploratory | LOW | UNSPECIFIED | G1.3 §3.2, §4.3 | 2 |

**Tổng Checkout: 35 test cases AI-generated dự kiến.**

### 2.3 `PUT /api/admin/orders/:id/status`

| Coverage ID | Requirement / BR | Parameter / Feature | Test Condition | Kỹ thuật / loại | Priority | Oracle Basis | Tham chiếu | Ước lượng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| O-COV-01 | ORD-BR-02 | `:id` | Partition ID hợp lệ/không tồn tại/format khác; type/range/error chưa đặc tả. | EP; exploratory | MEDIUM | UNSPECIFIED | G1.3 ORD-BR-02; AMB-G13-03 | 5 |
| O-COV-02 | ORD-BR-03 | `status` | Năm enum documented và các giá trị ngoài enum; requiredness/null chưa rõ. | EP | HIGH | SPECIFIED / AMBIGUOUS | G1.3 ORD-BR-03 | 5 |
| O-COV-03 | ORD-BR-01; SEC-02 | JWT | Header missing/invalid/expired boundary; only valid JWT requirement is definitive. | Security | HIGH | SPECIFIED / UNSPECIFIED | G1.3 ORD-BR-01; AMB-G13-10 | 3 |
| O-COV-04 | ORD-BR-01; SEC-03 | Admin role | Valid non-Admin token versus Admin token. | Authorization | HIGH | SPECIFIED | G1.3 ORD-BR-01; §4.2 SEC-03 | 3 |
| O-COV-05 | ORD-BR-04 | Valid transitions | `pending→confirmed`, `pending→canceled`, `confirmed→shipping`, `confirmed→canceled`, `shipping→delivered`. | State transition | HIGH | SPECIFIED | G1.3 ORD-BR-04; §3.3 | 4 |
| O-COV-06 | ORD-BR-05/06 | Invalid/final transitions | Skipped/backward transitions và outgoing transitions từ final states; yêu cầu error message phù hợp. | State transition | HIGH | SPECIFIED / UNSPECIFIED | G1.3 ORD-BR-05/06 | 4 |
| O-COV-07 | ORD-BR-07 | `shipping→canceled` | Ghi nhận quan sát riêng, không kết luận valid/invalid. | State transition; exploratory | HIGH | AMBIGUOUS | G1.3 ORD-BR-07; AMB-G13-04 | 2 |
| O-COV-08 | ORD-BR-06 | Response schema | Success/error status/body; không có schema/status đặc tả. | Schema validation; exploratory | LOW | UNSPECIFIED | G1.3 ORD-BR-06; AMB-G13-02 | 2 |
| O-COV-09 | ORD-BR-09; SEC-05 | `:id`, `status` input | SQL injection-like input; oracle chính thức là parameterized query. | Security; risk-based | HIGH | SPECIFIED | G1.3 ORD-BR-09; §4.3 | 2 |
| O-COV-10 | G1.3 risk | Replay / no-op | Replay và same-state update; idempotency/no-op semantics chưa rõ. | State transition; exploratory | LOW | UNSPECIFIED | G1.3 §3.3; AMB-G13-09/10 | 3 |
| O-COV-11 | ORD-BR-08; SEC-04 | Shipping address display | Safe-display requirement ở admin UI; không suy ra PUT response schema. | Security; requirement-based | MEDIUM | SPECIFIED / UNSPECIFIED | G1.3 ORD-BR-08; §4.2 SEC-04 | 2 |

**Tổng Admin Update Order Status: 35 test cases AI-generated dự kiến.**

## 3. Requirement Coverage Summary

| API | Business Rules được mapping | Applicable / ambiguous security | Parameter coverage | Trạng thái |
| --- | --- | --- | --- | --- |
| Login | LOG-BR-01…08: L-COV-01…11 | SEC-01/05: L-COV-09; SEC-02: L-COV-10 | Body `email`, `password`; không có path; query chưa đặc tả | Đủ điều kiện G1.4; nhiều oracle-limited condition |
| Checkout | CHK-BR-01…08: C-COV-01…10 | SEC-02: C-COV-01; SEC-04/05: C-COV-03/07/08 | Header, `total_amount`, `shipping_address`, cart state | Đủ điều kiện G1.4; contract body/response còn thiếu |
| Admin status | ORD-BR-01…09: O-COV-01…11 | SEC-02/03/04/05: O-COV-03/04/09/11 | Header, `:id`, `status`, state machine | Đủ condition; `shipping→canceled` chưa có oracle |

## 4. Test Case Allocation

| API | EP / Domain | BVA | State transition | Security | Schema | Exploratory / risk | Tổng |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Login | 12 | 2 | 7 | 7 | 4 | 3 | **35** |
| Checkout | 10 | 0 | 6 | 11 | 2 | 6 | **35** |
| Admin status | 10 | 0 | 13 | 8 | 2 | 2 | **35** |
| **Tổng** | **32** | **2** | **26** | **26** | **8** | **11** | **105** |

Một test case có thể hỗ trợ nhiều kỹ thuật, nhưng bảng allocation gán mỗi test case vào một nhóm chính để tránh double count. Đây là mục tiêu cho AI-generated test cases; chưa có test case chi tiết hoặc Human Extension.

## 5. Coverage Gaps và Oracle Limitations

1. **AMB-G13-01:** Checkout `total_amount` reject hay ignore/recalculate.
2. **AMB-G13-02:** Response status code/schema cho ba API chưa đầy đủ.
3. **AMB-G13-03:** Requiredness/type/constraints của body fields và `:id` chưa có formal schema.
4. **AMB-G13-04:** `shipping→canceled` chưa thể có definitive transition oracle.
5. **AMB-G13-06:** Login counter reset/lock expiry chưa rõ.
6. **AMB-G13-07/08:** Empty cart, failure/replay, order creation/initial status/side effects của Checkout chưa rõ.
7. **AMB-G13-09/10:** No-op/replay semantics, token/error/ownership details chưa rõ.

Các condition có Oracle Basis AMBIGUOUS hoặc UNSPECIFIED phải được ghi rõ là exploratory/risk-based ở G1.5; không được gán expected HTTP status, response schema hay acceptance criteria do người viết tự suy diễn.

## 6. Quality Gate

| Kiểm tra | Kết quả |
| --- | --- |
| Mọi Business Rule liên quan được mapping | PASS — LOG-BR-01…08, CHK-BR-01…08, ORD-BR-01…09 đều có Coverage ID. |
| Mọi Security Requirement applicable/ambiguous được xem xét | PASS — mapping G1.3 SEC-01…07 được phản ánh hoặc ghi NOT APPLICABLE. |
| Mọi input đã biết được phân tích | PASS — headers, body fields, `:id`, status enum và state/cart feature đã có condition. |
| Không tự suy diễn oracle | PASS — mọi gap giữ AMBIGUOUS/UNSPECIFIED. |
| Không có test case/evidence/API execution | PASS. |
