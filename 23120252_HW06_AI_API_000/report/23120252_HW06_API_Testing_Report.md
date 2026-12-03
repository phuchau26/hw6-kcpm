<!-- COVER -->
# TRƯỜNG ĐẠI HỌC KHOA HỌC TỰ NHIÊN
## ĐẠI HỌC QUỐC GIA TP. HỒ CHÍ MINH
### KHOA CÔNG NGHỆ THÔNG TIN

![Logo Trường Đại học Khoa học Tự nhiên](latex/figures/logo/university_logo.png)

# HW06 – AI-ASSISTED API TESTING

## BÁO CÁO BÀI TẬP CÁ NHÂN

**Môn học:** Kiểm thử phần mềm

**Sinh viên:** Nguyễn Phúc Hậu

**Mã số sinh viên:** 23120252

**Hệ thống kiểm thử:** EShop

**Phạm vi:** Login • Checkout • Admin Order Status

TP. Hồ Chí Minh, tháng 12 năm 2026

<!-- AUTO TOC -->

## Quy ước và nguồn số liệu

Số trang tính cả bìa. Báo cáo tổng hợp kết quả cuối, không sao chép checkpoint, prompt log hoặc toàn bộ test cases. Ký hiệu [S1]–[S8], [E1]–[E7] được giải thích trong mục Tài liệu tham khảo; đường dẫn tính từ thư mục bài làm hoặc gói nộp.

**Nguồn kết quả:** unified execution ledger [E1] và sheet `G4 Final Execution` của workbook [S4]. Human Audit lấy từ `Global Audit Review`; các sheet baseline chỉ dùng truy nguyên, không thay kết quả cuối.

SPECIFIED/AMBIGUOUS/UNSPECIFIED mô tả căn cứ specification; DEFINITIVE/PARTIAL/EXPLORATORY/BLOCKED mô tả chất lượng oracle. PASS/FAIL và các disposition khác mô tả kết quả thực thi. Ba lớp này không thay thế nhau.

HTTP status quan sát được là actual result, trừ khi specification quy định rõ. Request, assertion, test case và defect được thống kê riêng. Case có nhiều request không được tính thành nhiều test cases.

# Chương 1 — Tổng quan, phạm vi và môi trường kiểm thử

## 1.1 Mục tiêu và phạm vi

Bài tập áp dụng AI-First cho ba API của EShop: phân tích contract, thiết kế theo từng kỹ thuật, Human Audit, Human Extension, automation, bug reporting và CI/CD. Sinh viên chịu trách nhiệm xác nhận audit; AI hỗ trợ phân tích, bản nháp, công cụ và tổng hợp evidence [S1].

| Pool / requirement | API mục tiêu | Trọng tâm |
| --- | --- | --- |
| A / FR-02 | POST /api/login | Credential, lockout, token |
| B / FR-08 | POST /api/checkout | Authentication, total integrity, cart |
| C / FR-18 | PUT /api/admin/orders/:id/status | Admin authorization, order state |

## 1.2 Môi trường đã sử dụng

| Thành phần | Cấu hình ghi nhận |
| --- | --- |
| SUT | EShop, commit `85af3ba` [S2] |
| Backend / database | Node.js, Express, SQLite; môi trường kiểm thử |
| Base URL / hostname local | `http://localhost:3000` / MSI |
| Công cụ local | Node.js 24.11.0; npm 11.8.0; Git 2.49.0.windows.1 |
| Automation | Newman 6.2.3; htmlextra 1.23.1; auxiliary Node runners |
| CI | GitHub Actions, Ubuntu, Node.js 20, SUT pinned revision |

## 1.3 Ranh giới và kết quả tổng quát

Inventory có **121 records**: 105 AI-generated, 15 accepted Human Extension và một supplementary candidate BLOCKED. Ledger ghi **57 PASS, 16 FAIL, 45 EXPLORATORY, 2 DUPLICATE/CROSS-MAPPED, 1 BLOCKED**. Có bảy defect reports liên kết GitHub Issues [E1, E6].

Chỉ dùng test accounts/fixtures được phép; không sửa business logic để làm test pass. Request kiểm thử phải có `X-Student-Id: 23120252`. Credentials/JWT chỉ giữ ở runtime và redact khỏi evidence. Lần biên tập này không chạy lại tests; số liệu lấy từ artifacts đã lưu.

# Chương 2 — Kiểm thử Login API

## 2.1 Contract và miền đầu vào

`POST /api/login` nhận JSON có email/password. API Specification §1.2 quy định success `200 OK`, trả chuỗi JWT `token` và thông tin `user`. FR-02 quy định failed attempts tăng một, khóa sau ba lần sai liên tiếp trong 30 giây và thông báo không tiết lộ chi tiết nguyên nhân lỗi [S2].

| Thành phần | Căn cứ và giới hạn |
| --- | --- |
| Body | Ví dụ có email/password dạng chuỗi; thiếu formal requiredness/nullability |
| Path / query | Không có path parameter; không có query parameter được đặc tả |
| Email validation | HTML5 type=email là yêu cầu UI, không tự áp vào API |
| Password | Không áp password complexity của Registration cho Login |
| Error response | Không có exact status/schema cho invalid credential hoặc lockout |

## 2.2 Equivalence Partitioning và BVA

| Domain / kỹ thuật | Nhóm đại diện | Oracle |
| --- | --- | --- |
| Credential — EP | Hợp lệ; sai; thiếu; rỗng; null; sai type | Không xác thực trái phép; input validation chi tiết còn thiếu |
| Counter — BVA | Một, hai, ba failures; request đúng kế tiếp | Ngưỡng ba lần sai liên tiếp của FR-02 |
| Thời gian — BVA | Trước/sau thời hạn 30 giây | Dùng timestamp/tolerance; không suy ra counter reset |

Miền thiếu constraint định lượng không được gán min/max tùy ý. Không dùng độ dài password 8/9 làm biên Login chỉ vì FR-01 có password policy. Negative partitions dùng account riêng hoặc kiểm soát failed-attempt history để tránh lockout của case trước [S3, S4].

Traceability: L-COV-01…03 cho body; L-COV-04…06 cho counter/lockout; LOG-BR-01…07 cho contract/state rules. Human correction bổ sung authentication invariant thay vì chỉ ghi “không có expected status”. JSON là request format dùng trong test, không tự suy ra rejection code từ Content-Type.

## 2.3 State Transition và Security

Mô hình Login dùng trạng thái trừu tượng “có thể xác thực” và “đang khóa”, kết hợp failed-attempt count. Không mặc định database phải có một representation cụ thể. Behavioral probes không tự chứng minh giá trị counter nội bộ [S2, S3].

| State / event | Kỳ vọng có căn cứ | Không suy diễn |
| --- | --- | --- |
| 0–1 failures, thêm failure | Counter tăng một | Exact failure status |
| Hai failures, sai lần ba | Khóa 30 giây | Locked response schema |
| Credential đúng trong khóa | Không xác thực thành công | Attempt tự gia hạn khóa |
| Hết khóa, credential đúng | Có thể login nếu không có cản trở khác | Counter reset bằng 0 |
| Success xen failures | Kiểm tra sequence đã audit | Nội bộ counter từ response |

## 2.4 Security requirements và verification

| Requirement / risk | Kiểm chứng và giới hạn |
| --- | --- |
| FR-02 authentication | Credential sai không cấp usable token; token đúng được thử với protected Cart API |
| SEC-01 | Kiểm tra plaintext exposure; HTTP test không chứng minh storage hashing |
| SEC-05 | SQL-like input không bypass authentication; không kết luận query parameterization từ response |
| Token tampering | Tách malformed token khỏi JWT thật bị sửa; không đặt expiry/claims policy |
| Enumeration | So sánh thông báo; giống nhau chưa chứng minh an toàn với mọi timing side channel |

SEC-03 trực tiếp áp dụng ở Admin endpoint, không phải căn cứ yêu cầu Login có Admin role. Quyền thực tế phải kiểm chứng trên protected API, không chỉ đọc user.role hoặc token. Timing/concurrency dùng auxiliary runner; thiếu assertion đủ mạnh thì giữ EXPLORATORY.

Failed attempts, thời điểm bắt đầu và thời gian chờ cần được cô lập giữa cases. Không dùng success của account B để kết luận account A đã unlock. Các correction này tránh nhầm observation runtime với state semantics chưa được đặc tả.

## 2.5 Schema Validation và kết quả Login

Login có ba schema-design records; L-SCH-01 cross-map baseline L-EPBVA-01. Hai kiểm tra còn lại tập trung token và user information. Cần assert presence trước type; conditional assertion không được bỏ qua missing field rồi báo PASS. Không áp additionalProperties=false, nested user schema hay error envelope chưa đặc tả [S2–S4].

| Test case | Actual result / mục tiêu | Kết quả |
| --- | --- | --- |
| L-EPBVA-01 | 200; token và user assertions đạt | PASS |
| L-EPBVA-02 | Invalid credential; 401, không xác thực thành công | PASS |
| L-EPBVA-12 | Request đúng sau hai failures nhận 403 | FAIL |
| L-ST-04 | Sau 31.010 ms vẫn nhận 403 | FAIL |
| L-SEC-07 | Response thành công có plaintext password; đã redact | FAIL |
| L-SCH-02 / 03 | Token contract / user information | PASS |
| L-HUM-04 | Login 200; protected Cart API 200 | PASS |

**Tổng Login:** 40 records: **27 PASS, 5 FAIL, 7 EXPLORATORY, 1 cross-mapped** [E1]. Failures tập trung lockout và plaintext exposure; số failed cases không bằng số defects. Hai bug reports liên quan là Issues #1 và #2.

## 2.6 Diễn giải và giới hạn

Status 401/403 là actual observation, không phải error contract chuẩn. L-ST-04 cung cấp evidence sau thời hạn khóa, không chứng minh counter reset. Fresh account và timestamp là điều kiện tái lập timing finding.

L-SEC-03, một số counter sequences và Human Extension giữ observation vì thiếu oracle hoặc evidence chưa đủ cho toàn bộ mục tiêu. PASS của assertions hẹp không chứng minh toàn bộ attack surface an toàn. Evidence: login_newman_redacted.json, login_remaining_aux_redacted.json và close_remaining_backlog_redacted.json dưới [E1].

# Chương 3 — Kiểm thử Checkout API

## 3.1 Contract, dependencies và EP/BVA

`POST /api/checkout` yêu cầu Bearer token. Ví dụ JSON có total_amount và shipping_address. FR-08 yêu cầu backend tính tổng từ cart và clear cart sau success. Ví dụ request không giải quyết việc phải reject total field hay ignore/recalculate [S2].

| Domain | Partitions | Căn cứ / giới hạn |
| --- | --- | --- |
| Authentication | Valid, missing, invalid/tampered JWT | FR-08, SEC-02; thiếu exact error code |
| total_amount | Có/thiếu, khớp/lệch cart, kiểu khác | Accepted total phải server-derived |
| shipping_address | Chuỗi, rỗng, thiếu, null, kiểu khác, markup | Thiếu length/requiredness chính thức |
| Cart / product | Có item, rỗng, quantity/price khác | Contextual input, không phải field mới của Checkout |
| User fixture | User A/B độc lập | Kiểm tra isolation, tránh contamination |

**BVA:** contract không có min/max tiền, độ dài địa chỉ hoặc số lượng sản phẩm riêng cho Checkout. Total nhỏ/lớn so với cart là EP/risk-based integrity probe, không phải biên số học được specification xác nhận. Không đặt constraint giả để tăng số case.

## 3.2 Oracle về giá và dependency

Nếu Checkout thành công, so sánh accepted order total với tổng có căn cứ từ fixture cart/product. Giá trị client gửi, tổng dự kiến phía server và order total quan sát được phải lưu riêng. Không đánh giá bằng status đơn lẻ.

Setup chain: đăng nhập → chọn product fixture → tạo cart → snapshot → Checkout → đọc cart/order. Không quan sát được accepted total hoặc thiếu thành phần giá thì giữ limitation, không tự suy PASS. Traceability chính: CHK-BR-01/03/05 và C-COV-01/04/05/08 [S3].

Header Authorization là requirement; field ngoài contract như user_id/cart_id chỉ được thử như mass-assignment probes, không được trình bày như tham số API chính thức.

## 3.3 State Transition và Security

Cart có dữ liệu, sau Checkout và sau failure là trạng thái trừu tượng của test sequence, không phải toàn bộ order state machine. Không tự thêm initial order status, rollback hoặc duplicate suppression vào FR-08.

| Sequence / state | Assertion hoặc observation |
| --- | --- |
| Valid cart → successful Checkout | Cart clear; accepted total server-derived |
| Invalid JWT → valid Checkout | Request trái phép không thực hiện nghiệp vụ; before/mid/after snapshots |
| Failed request → retry | Tách failure condition, retry và postcondition của success |
| Empty cart → Checkout | Policy chưa rõ; không tự đặt rejection |
| Success → replay | Quan sát effects, không áp idempotency guarantee |
| Concurrent requests cùng cart | Cần overlap thật; không suy ra chỉ một order |

## 3.4 Security properties ưu tiên

SEC-02 yêu cầu authentication hợp lệ; FR-08 bảo vệ total integrity. SEC-05 quy định parameterized queries ở tầng hệ thống; HTTP injection probes chỉ kiểm tra hành vi, không chứng minh cách viết SQL. Shipping address nối sang FR-18/SEC-04 khi hiển thị trên Admin UI, không trở thành schema Checkout.

Cross-account tests dùng A/B fixtures độc lập, snapshot cart/order và so sánh mutation đúng tài khoản. Verification phải chạy bằng context được phép; thiếu ownership contract chi tiết cần ghi limitation thay vì khẳng định mọi cross-account observation là IDOR.

## 3.5 Schema Validation

Specification không có success/error schema, root type, required fields hoặc Content-Type response cho Checkout. Kết quả có **0 normative schema cases**. Observed order fields phục vụ verification không tự trở thành contract. Characterization schema chỉ có thể làm regression baseline sau review, không tính như specification-based schema coverage [S6].

Giữ khoảng trống này minh bạch là lựa chọn đúng về oracle, nhưng vẫn là hạn chế coverage theo yêu cầu bài tập; không gọi semantic total/cart assertions là schema tests để bù số lượng.

## 3.6 Case tiêu biểu và kết quả Checkout

| Test case | Actual result / ý nghĩa | Disposition |
| --- | --- | --- |
| C-EPBVA-03 | Invalid authentication nhận 403 | PASS |
| C-EPBVA-05 | accepted_total=1, cart_total=100 ở fixture của case | FAIL |
| C-EPBVA-06 | Cart còn một item sau success | FAIL |
| C-ST-01 | Verification cart_length=1 | FAIL |
| C-SEC-03 | cart_B_unchanged=true trong isolation probe | PASS |
| C-REM-04 | Order #1 render HTML marker trên Admin UI | FAIL |
| C-REM-05 | Malformed 400, retry 200 nhưng cart còn item | FAIL |
| C-HUM-06 | Invalid JWT 403, valid Checkout 200; cart 1→1→1 | FAIL |

**Tổng Checkout:** 41 records: **7 PASS, 7 FAIL, 25 EXPLORATORY, 1 cross-mapped, 1 BLOCKED** [E1]. C-REM-03 cross-map C-SEC-07. C-HUM-03 thiếu controlled failure mechanism/rollback oracle. Không biến observation HTTP 200 của input bất thường thành PASS.

## 3.7 Nhận xét thực nghiệm

Hai lỗi FR-08 được xác minh bằng postconditions: accepted total chịu ảnh hưởng client và cart không clear. C-HUM-06 bổ sung recovery sequence: request trái phép không đổi cart ở snapshot giữa, nhưng successful Checkout tiếp theo vẫn không clear cart.

Fixture giữa các runs không giống nhau. C-EPBVA-05 dùng cart_total=100; remote regression ghi expected 30.000.000, actual 1. Cả hai chỉ ra total integrity defect nhưng không được ghép thành một execution.

Replay, empty cart, unexpected properties và concurrency còn limitation. 25 EXPLORATORY records thể hiện thiếu specification/verification đáng kể, không chứng minh full Checkout coverage. Findings liên quan được tổng hợp ở Issues #3, #4 và #7 [E6].

# Chương 4 — Kiểm thử Admin Order Status API

## 4.1 Contract và miền dữ liệu

`PUT /api/admin/orders/:id/status` yêu cầu valid JWT và quyền Admin. Body có status thuộc domain pending, confirmed, shipping, delivered, canceled. FR-18 dẫn tới order state machine FR-10; FR-12/SEC-03 quy định Admin authorization [S2].

| Domain | EP / test condition | Giới hạn oracle |
| --- | --- | --- |
| Path :id | Tồn tại; không tồn tại; dạng bất thường | Không giả định positive integer, min/max |
| status | Năm enum; ngoài enum; missing/null/wrong type | Không tạo state ngoài domain; thiếu error contract |
| Authentication | Missing, malformed, tampered JWT | Không mutation trái phép; không đặt expiry/revocation |
| Authorization | Normal user so với Admin | Quyền gọi API khác tính hợp lệ của transition |
| Current state | Năm source states và target state | Fixture phải đúng state trước target request |

**BVA không áp dụng** cho enum chỉ vì có thứ tự nghiệp vụ. Không đặt độ dài status hoặc khoảng ID khi thiếu căn cứ. Lexical invalid status khác với status hợp lệ nhưng transition bị cấm.

## 4.2 Fixture và state observability

Fresh order fixtures được chuẩn bị qua cart/Checkout hoặc procedure đã phê duyệt. Đọc state trước update; không mặc định mọi order mới luôn pending vì runtime từng trả như vậy. Verification dùng `GET /api/admin/orders` hoặc order APIs đã xác minh khả năng quan sát.

Invalid/nonexistent ID cần kiểm tra không gây unintended mutation. Non-Admin denial response chưa đủ nếu order vẫn đổi state. Không tự yêu cầu inventory restoration, refund, notification hoặc audit logging ngoài specification. Traceability: ORD-BR-01…09 và O-COV-01…11 [S3].

Mỗi independent case dùng order riêng hoặc reset hợp lệ. Chỉ tái sử dụng order trong sequence có chủ đích, ghi rõ setup request, target request và verification request; không tính setup thành một case độc lập.

## 4.3 Order State Transition Matrix

Ma trận xét actor Admin có valid JWT. **V**: VALID; **I**: INVALID; **U**: UNDETERMINED. Admin role là guard riêng, không biến transition sai thành đúng [S2: FR-10/FR-18].

| Source / Target | pending | confirmed | shipping | delivered | canceled |
| --- | --- | --- | --- | --- | --- |
| pending | U | V | I | I | V |
| confirmed | I | U | V | I | V |
| shipping | I | I | U | V | U |
| delivered | I | I | I | U | I |
| canceled | I | I | I | I | U |

**25 pairs = 5 VALID + 14 INVALID + 6 UNDETERMINED.** Năm same-state updates thiếu no-op contract. Shipping→canceled còn mâu thuẫn giữa prose dành quyền cho Admin và diagram không có cạnh đó. Không kết luận vi phạm chỉ từ việc cạnh này được chấp nhận.

## 4.4 Chọn sequences và assertions

| Nhóm | Thiết kế kiểm thử |
| --- | --- |
| Forward lifecycle | pending→confirmed→shipping→delivered; đọc state sau từng bước |
| Cancellation | pending→canceled, confirmed→canceled trên fixtures riêng |
| Skip / backward | Bỏ bước hoặc quay lại; error principle và state unchanged |
| Terminal states | Không outgoing transition sang state khác từ delivered/canceled |
| Same-state / replay | Observation; không suy ra idempotency hoặc exact acceptance |

Đây là **designed coverage**, không phải chứng nhận 25/25 pairs đã có definitive execution assertion. Setup fail có thể khiến request kế tiếp sai precondition; skipped sub-cases không được tính PASS. O-ST-07…11 cần test independence, tránh state contamination.

O-ST-13 có cancellation và revive observations. Revive sau canceled có thể vi phạm terminal invariant; ambiguity shipping→canceled vẫn phải giữ riêng. Corrected expected results không tự bổ sung side effects chưa được đặc tả.

## 4.5 Security, Schema và kết quả Admin

SEC-02/03 và FR-12 yêu cầu valid JWT cùng Admin role. BFLA/vertical privilege escalation là trọng tâm. Không coi Admin quản lý order user khác là IDOR khi FR-18 cho phép quản lý toàn hệ thống. SEC-05 liên quan injection; SEC-04 liên quan safe shipping-address display.

**Schema:** response update/error envelope không được đặc tả; giữ **0 normative schema cases**. “Thông báo phù hợp khi transition sai” là semantic contract, chưa đủ để đặt field message, type hoặc exact status.

| Test case | Actual result trong ledger | Kết quả |
| --- | --- | --- |
| O-EPBVA-01 | Target 200; observed state confirmed | PASS |
| O-EPBVA-04 | Target 400; state giữ pending | PASS |
| O-ST-01 | Ba forward updates trong lifecycle nhận 200 | PASS |
| O-ST-07 / 08 / 09 | 400; giữ pending/confirmed/shipping | PASS |
| O-ST-11 | Canceled được update thành delivered | FAIL |
| O-SEC-01 | Authentication probe nhận 401 | PASS |
| O-SEC-02 / 03 | Unauthorized update nhận 200 trong evidence liên quan | FAIL |
| O-ST-12 / 14 | Same-state/repeated sequence | EXPLORATORY |

**Tổng Admin:** 40 records: **23 PASS, 4 FAIL, 13 EXPLORATORY** [E1]. Findings chính là normal-user access và terminal-state bypass, liên kết Issues #5 và #6.

## 4.6 Giới hạn kết luận

PASS chỉ áp dụng assertion thực sự ghi nhận, không tự chứng minh mọi objective của multi-request case. Response 200 chưa đủ chứng minh đúng target order; cần đọc lại state. O-SEC-05/06 và nhiều remediation/Human Extension vẫn là observation, nên không tuyên bố complete security hoặc cross-account isolation coverage.

# Chương 5 — AI Test Generation, Human Audit và Human Extension

## 5.1 Quy trình AI-First và inventory

AI được hướng dẫn theo từng kỹ thuật: domain → EP/BVA → state model → security mapping → schema feasibility → generation → duplicate/oracle review. Không dùng một prompt “sinh và chạy tất cả”. Gap giữ trong Ambiguity Register; remediation không đồng nghĩa đóng schema gaps [S3–S6].

| Nhóm thiết kế | Login | Checkout | Admin | Tổng |
| --- | --- | --- | --- | --- |
| EP/BVA ban đầu | 14 | 14 | 10 | 38 |
| State Transition ban đầu | 9 | 7 | 14 | 30 |
| Security ban đầu | 8 | 9 | 6 | 23 |
| Schema ban đầu | 3 | 0 | 0 | 3 |
| Remediation đa kỹ thuật | 1 | 5 | 5 | 11 |
| AI-generated records | 35 | 35 | 35 | 105 |
| Accepted Human Extension | 5 | 5 | 5 | 15 |
| Supplementary BLOCKED | 0 | 1 | 0 | 1 |
| Inventory records | 40 | 41 | 40 | 121 |

Các hàng kỹ thuật là provenance của bản sinh, không double-count secondary techniques. Remediation bổ sung timing, metamorphic/data integrity, malformed JSON, duplicate keys, UI data flow và state consistency. Hai duplicate records giữ để truy nguyên; 35 AI records/API không đồng nghĩa 35 unique executable coverage items/API.

## 5.2 Human Audit đã xác nhận

Workbook có **105/105 student-confirmed decisions: 22 VALID, 2 INVALID, 81 INCOMPLETE**. Verdict đánh giá bản AI gốc; corrections lưu riêng, không ghi đè original expected result. INCOMPLETE đã xác nhận không phải verdict pending, cũng không tự chứng minh correction đã chạy thành công.

L-SCH-01 cross-map L-EPBVA-01; C-REM-03 cross-map C-SEC-07. Duplicate disposition tách khỏi technical validity. AI recommendation chỉ thành Human Audit khi sinh viên xác nhận thực tế [S4, S5].

## 5.3 Human Extension và đóng góp của sinh viên

| API | Năm accepted design cases / phần bổ sung |
| --- | --- |
| Login | L-HUM-01…05: concurrent failures; failures xen success; A/B lockout; token usability; timing interaction |
| Checkout | C-HUM-01/02/04/05/06: concurrency; stale total; multi-product total; price change; unauthorized recovery |
| Admin | O-HUM-01…05: concurrent transitions; hai orders; invalid-update recovery; authorization recovery; terminal isolation |

C-HUM-03 là **BLOCKED supplementary**, không tính vào 15 accepted cases vì thiếu controlled failure/rollback oracle. Provenance là “student-proposed, AI-assisted”: sinh viên đề xuất reasoning, AI hỗ trợ diễn đạt/refinement; không gán là human-only.

## 5.4 Hạn chế AI và hiệu chỉnh

| Nhóm hạn chế | Biểu hiện và correction |
| --- | --- |
| Thiếu invariant | Không biết error code không đồng nghĩa thiếu authentication/state oracle |
| Vacuous assertions | Field thiếu hoặc fixture ID rỗng làm điều kiện không được kiểm tra; phải validate precondition |
| Verification / fixture yếu | Thêm before/after state, account/order riêng, timestamp và authorized observation |
| Duplicate / coverage | So sánh objective, precondition, sequence, assertion; không chỉ khác payload |
| Nhầm tầng kiểm chứng | HTTP probe không chứng minh parameterized SQL; API evidence không thay UI |

AI-F01…AI-F13 lưu chi tiết trong workbook và AI Audit. Corrections quan trọng: không cấp usable token trái phép; giữ terminal state; accepted total server-derived; cart clear; skipped assertion không được tính PASS.

## 5.5 Disclosure và audit trail

Tôi sử dụng AI tools cho phân tích specification, bản nháp test design, automation, rà soát evidence và biên tập báo cáo. Prompt/tool/time/output lưu trong ai/prompt_log.md; artifact review trong ai/AI_Audit_Report.md và AI-02. Chương này không thay AI Audit đầy đủ hoặc deliverables độc lập ở phần phụ lục và trong gói nộp.

# Chương 6 — Postman/Newman và kết quả thực thi

## 6.1 Automation và Postman features

Collections chia theo API; setup, target và verification được phân biệt bằng mục đích. Environment giữ base_url, student_id, tokens và fixture IDs ở runtime. Pre-request script upsert Student ID; post-response script kiểm tra assertions có căn cứ. Không đưa credential/JWT thật vào bản nộp.

| Feature sử dụng | Vai trò |
| --- | --- |
| Collections / folders | Tách Login, Checkout, Admin và regression subset |
| Environment / variables | URL, token, fixture ID tái sử dụng; không hard-code secrets |
| Pre-request scripts | Gắn X-Student-Id: 23120252 |
| Post-response assertions | Token/user, total, cart clear, authorization, state |
| Request chaining | Login → token → protected request → verification |
| Newman CLI / reporters | Console, JSON, htmlextra HTML; giữ exit code |
| CI integration | Runner, redaction, upload artifacts và assertion gate |

Không tuyên bố dùng monitors/mock servers hoặc data-file Collection Runner khi chưa có evidence. Fixture variation trong helper script không mặc nhiên là Postman data-driven feature.

## 6.2 Auxiliary runners và evidence gate

Raw malformed/duplicate-key JSON, timing boundaries, concurrency và stateful setup dùng Node runners ngoài Newman. Runner cần request ID, timestamps, assertions/observations và evidence locator. Nhiều request tuần tự không phải concurrency; overlap không tự đủ oracle để kết luận PASS.

Mỗi PASS/FAIL cần đúng fixture, target, assertion, actual result và evidence của chính case. Không cross-map defect-level observation để tăng coverage. C-REM-04 có manual UI observation riêng; C-HUM-03 không được “giải quyết” bằng controlled failure giả lập.

Automation readiness, design acceptance và execution status là ba quyết định khác nhau. Case đã được sinh viên chấp nhận có thể vẫn EXPLORATORY hoặc BLOCKED khi chạy vì thiếu oracle hoặc observability.

## 6.3 Kết quả thống nhất theo API

| API | PASS | FAIL | Exploratory | Cross-map | Blocked | Tổng |
| --- | --- | --- | --- | --- | --- | --- |
| Login | 27 | 5 | 7 | 1 | 0 | 40 |
| Checkout | 7 | 7 | 25 | 1 | 1 | 41 |
| Admin | 23 | 4 | 13 | 0 | 0 | 40 |
| Tổng | 57 | 16 | 45 | 2 | 1 | 121 |

Tính trực tiếp từ records[].final_execution_status của [E1], khớp sheet G4 Final Execution. Có **73 records được phân loại PASS/FAIL**, 45 exploratory observations, hai duplicates và một blocked. Không có NOT RUN trong ledger không có nghĩa mọi mục tiêu đã được kiểm chứng đầy đủ.

## 6.4 Tách các cấp thống kê

| Tập evidence | Số liệu | Ý nghĩa |
| --- | --- | --- |
| Unified inventory | 121 records; 57 PASS/16 FAIL | Per-case disposition qua nhiều runs |
| Local core run mới nhất | 9 requests; 11 assertions; 7 đạt/4 lỗi; 935 ms | Regression subset, không phải 121 cases |
| Remote regression | 25 requests; 25 assertions; 22 đạt/3 lỗi | Ba Newman suites trên CI |
| Auxiliary close-out | 387 requests theo workbook | Bao gồm setup/verification, không phải 387 cases |

## 6.5 Giới hạn coverage thực thi

Một số records chỉ có assertion hẹp hoặc observation cho sequence phức tạp. Báo cáo giữ disposition đã lưu, không nâng thành “100% executed coverage”. Designed transitions, security risks và response schema thiếu oracle được báo cáo riêng.

Ưu tiên tiếp theo là clarification cho Checkout/Admin response và verification sâu cho multi-request/concurrency designs. Raw evidence đã redact giữ trên repository; không đưa password/JWT hoặc toàn bộ logs vào báo cáo.

## 6.6 Minh chứng Newman và Student ID

![Hình 1. Newman HTML: failed assertions của local core regression.](../test-execution/g4/evidence/screenshots/g4_core_failures.png)

Hình 1 là ảnh thật do sinh viên cung cấp. Report mới nhất tại [E2], run 20261203-142317 có **9 requests, 11 assertions, 7 PASS, 4 FAIL, 935 ms**. Failures gắn với total, cart clear, Admin authorization và terminal-state rule; không phải lỗi cài đặt Newman.

## Student ID verification

g4_header_verification.png là console evidence của lượt trước: hostname MSI, 9 requests, 11 assertions, 4 failures, 840 ms. Không gán duration 840 ms cho lượt 935 ms. Actual JSON lưu request headers; verifier kiểm tra Student ID trên executions. Console screenshot và JSON bổ sung cho nhau.

Tên g4_newman_console.png không tự chứng minh nguồn là terminal: ảnh được cung cấp hiển thị HTML dashboard. Console proof dùng g4_header_verification.png. Cả hai giữ nguyên trên repository; không chỉnh sửa HTML screenshot thành console evidence.

Infrastructure failure được phân biệt với normative failure bằng fixture, report tồn tại, actual request execution và assertion errors. Có HTML report không tự chứng minh toàn bộ suite đã chạy đúng preconditions.

# Chương 7 — Tổng hợp 7 defects và GitHub Issues

## 7.1 Defect register

| Bug / Issue | Finding | Requirement / evidence |
| --- | --- | --- |
| BUG-G4-01 / #3 | Client quyết định accepted order total | FR-08; total=1 thay vì tổng fixture |
| BUG-G4-02 / #4 | Cart không clear sau Checkout success | FR-08; snapshot còn items |
| BUG-G4-03 / #5 | Normal user update Admin order status | FR-12, SEC-03; token thường và state mutation |
| BUG-G4-04 / #6 | Canceled chuyển thành delivered | FR-10; O-ST-11 và terminal-state evidence |
| BUG-G4-05 / #1 | Login khóa trước ba failures | FR-02; L-ST-03, L-EPBVA-12 |
| BUG-G4-06 / #2 | Login response lộ plaintext password | L-SEC-07; sensitive value đã redact |
| BUG-G4-07 / #7 | Admin UI render shipping-address HTML | FR-18, SEC-04; C-REM-04 và screenshot |

Issue URLs có dạng `https://github.com/phuchau26/hw6-kcpm/issues/<id>`. Bảy screenshots issue_1.png…issue_7.png nằm dưới [E6]. Không đăng lại Issues trong lần biên tập này.

## 7.2 Độ tin cậy và ưu tiên

Total tampering và unauthorized Admin mutation được ưu tiên cao vì ảnh hưởng giá trị order và quyền thực hiện nghiệp vụ. Cart persistence và terminal-state bypass ảnh hưởng state consistency. Một defect có thể làm nhiều case FAIL; **16 failed records không phải 16 defects**.

SEC-01 nguyên văn nói về không lưu plaintext password. Response disclosure là finding bảo mật thực tế, nhưng chỉ HTTP response chưa đủ chứng minh toàn bộ storage vi phạm SEC-01. Báo cáo giữ ranh giới này, không khẳng định đã audit database security.

Tương tự, injection probe không chứng minh SQL implementation; HTML rendering không tự chứng minh JavaScript execution. Root-cause hypotheses không thay actual evidence hoặc requirement basis. Bug reports giữ revision, fixture, bước tái lập, expected property, actual result và locator để giảng viên đối chiếu.

## 7.3 Minh chứng C-REM-04

![Hình 2. Admin Orders hiển thị marker của order #1 trong UI verification.](../test-execution/g4/evidence/screenshots/c_rem_04_ui_safe_rendering.png)

Fixture gửi shipping_address là `<b>HW06-REM-04</b>`; manifest giữ order ID 1 và marker vô hại. Sinh viên quan sát UI hiển thị nội dung marker nhưng không hiển thị literal tags. Frontend `src/App.jsx:801` dùng dangerouslySetInnerHTML cho shipping_address [E7].

Đối chiếu FR-18 và SEC-04, evidence đủ ghi nhận **unsafe HTML rendering**: dữ liệu được diễn giải như HTML thay vì literal text. Đây không phải kết luận sanitization đã an toàn, cũng **không phải XSS exploit**. Không có JavaScript payload được thực thi trong phép thử này.

## 7.4 Traceability của defect

API input, UI observation và source inspection có vai trò khác nhau: requirement là oracle; implementation chỉ hỗ trợ giải thích hiện tượng. Screenshot đơn lẻ không đủ để biết raw input, nên phải đối chiếu fixture manifest.

Ledger/workbook ghi C-REM-04 FAIL; Issue #7 liên kết finding này. Không nhầm với BUG-G4-04 về canceled→delivered. Ảnh GitHub Issues chứng minh nội dung đã đăng, không thay request/response evidence của defect.

# Chương 8 — CI/CD Integration

## 8.1 Pipeline và failure handling

GitHub Actions checkout bài làm, clone SUT tại 85af3ba, cài dependencies, seed SQLite trên runner cô lập, start backend, đợi readiness và tạo fixtures. Chạy ba collections, lưu exit codes, redact/upload artifacts rồi fail assertion gate nếu suite lỗi [S7].

| Thành phần | Quyết định triển khai |
| --- | --- |
| SUT | Pin revision; không sửa code để regression xanh |
| Secrets | HW06_CI_ADMIN_EMAIL/PASSWORD; không in giá trị |
| Fixtures | User/cart/order thật; không dùng order ID rỗng cho denial test |
| Evidence | JSON, HTML, console, suite exits; upload cả khi assertion fail |
| Header verification | Kiểm tra login.json, checkout.json và admin.json |
| Final gate | Giữ exit codes; không vô hiệu hóa failing assertions |

## 8.2 Hai run đã có evidence

| Run / commit | Phạm vi | Conclusion |
| --- | --- | --- |
| 46892087410 / ee68069 | Login pass demonstration | SUCCESS |
| 46894041552 / 2d2e65a | Login + Checkout + Admin regression | FAILURE do assertions |

URLs: [PASS run](https://github.com/phuchau26/hw6-kcpm/actions/runs/46892087410) và [FAIL run](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552). Hai runs thuộc **hai commits khác nhau**. Setup Admin Login trong regression trả 200; startup/fixtures/upload hoàn tất.

**Giới hạn rubric:** pass demonstration chỉ chạy Login, không chứng minh tất cả test của cả ba API đều pass. Vì vậy không dùng run xanh này để tuyên bố đáp ứng đầy đủ all-passing full-suite demonstration [S1 §6]. Đây là limitation, không che bằng subset success và không sửa SUT/assertions để lấy run xanh.

## 8.3 Assertion statistics và CI evidence

| Suite — 46894041552 | Requests | Đạt | Lỗi | Header đúng |
| --- | --- | --- | --- | --- |
| Login | 15 | 17 | 0 | 15/15 |
| Checkout | 6 | 4 | 2 | 6/6 |
| Admin | 4 | 1 | 1 | 4/4 |
| Tổng | 25 | 22 | 3 | 25/25 |

![Hình 3. Remote regression: setup/upload thành công, final assertion gate thất bại.](../test-execution/g5/screenshots/ci_regression_steps.png)

Checkout failures: server total (actual 1, expected 30.000.000), cart clear (còn hai items). Admin failure: normal-user update được chấp nhận. Đây là normative failures, không phải thiếu secrets hoặc backend chưa start. Exit codes: Login=0, Checkout=1, Admin=1 [E3].

Artifacts lưu tại test-execution/g5/evidence/remote-ci/46894041552/. Ảnh ci_pass.png, ci_fail.png, ci_artifacts.png bổ sung conclusion/commit và artifacts. Không cộng regression assertions lần nữa vào unified ledger, không rerun CI khi viết báo cáo.

# Chương 9 — AI Test Generator, pseudocode và Agent Skill

## 9.1 Thiết kế thuật toán

Input gồm specification, FR/SEC, business/state rules, fixture capability và inventory cũ. Output gồm candidates, traceability, oracle classification, duplicate disposition, coverage gaps và Human Audit queue. Mục tiêu là design kiểm chứng được, không chỉ đủ số lượng [S8].

```text
facts = AnalyzeSpecification(input)
coverage = BuildCoverageModel(facts)
for endpoint in selected_endpoints:
    generate EP/BVA from evidenced domains/bounds
    generate State cases if state model exists
    generate Security cases from cited requirements
    generate Schema cases if constraints exist
for case in candidates:
    allocate ID; link requirement; classify oracle
    validate fixture and observable assertion
detect duplicates; preserve original records
evaluate gaps; return Human Audit queue
stop if gaps require external decisions
```

Bản đầy đủ tại ai-test-generator/algorithm_pseudocode.md. Thiếu response contract không kích hoạt vòng lặp tự sinh schema; thiếu numeric bound không sinh BVA tùy ý.

## 9.2 Human control và termination

Chỉ áp dụng audit decisions khi sinh viên xác nhận; corrections lưu riêng. Human Extension thuộc sinh viên, AI không tạo cases rồi gán Generated By: Human. Sau freeze, execution chỉ được kết luận khi fixture, target, assertion và evidence locator đủ.

Dừng khi candidates trùng lặp, thiếu requirement/fixture hoặc cần quyết định bên ngoài. Feedback chỉ mở lại khi có căn cứ mới và yêu cầu phù hợp, không lặp để đủ số lượng. PENDING, EXPLORATORY và BLOCKED là outputs hợp lệ, không phải lý do bịa expected behavior.

## 9.3 Reusable Agent Skill và validation

Skill api-test-generation tách workflow khỏi EShop: đọc nguồn → coverage → oracle → duplicate/fixture → Human Audit → evidence gate. References/templates hỗ trợ inventory và ledger; không hard-code credentials hoặc Student ID cho SUT khác.

| Validation scenario | Kết quả đã lưu | Giới hạn |
| --- | --- | --- |
| EShop excerpt | 8 candidates; 1 EXPLORATORY; harness PASS | Không phải tám cases mới của official suite |
| Library REST API | 8 candidates; 2 EXPLORATORY; harness PASS | Scenario giả lập để kiểm tra reuse, không phải execution evidence |

Harness kiểm tra unique IDs, requirement/oracle có mặt; không sinh invalid-format khi format unspecified. Không có BVA nếu thiếu ngưỡng, không có schema candidate nếu thiếu response constraints. Kết quả không chứng minh một autonomous agent hoàn chỉnh hay end-to-end API conformance.

## 9.4 Sơ đồ và deliverable còn thiếu

Đề yêu cầu student-drawn diagram. diagram_drawing_guide.md chỉ là hướng dẫn, không được tính thay sơ đồ. Tại thời điểm biên tập chưa có student-drawn diagram được xác minh; báo cáo không tạo hình hoàn chỉnh thay sinh viên.

Sơ đồ cần Input, contract analysis, coverage, generation, oracle/duplicate gates, Human Audit, Human Extension, freeze và evidence. Nhánh thiếu contract/fixture đi tới recorded limitation hoặc dừng, không quay lại generation vô hạn.

Video demonstration là phần khuyến khích, không khai đã có nếu chưa có URL thật. Skill và pseudocode vẫn là artifacts độc lập trên repository, không bị thay bằng phần mô tả ngắn này.

## 9.5 Khả năng áp dụng lại

SUT mới cần bộ requirement và fixture capability riêng. Schema policy, authentication và state model phải trích từ specification mới; không mang constraints EShop sang endpoint khác. Generator chỉ hỗ trợ kiểm tra consistency của thiết kế; chất lượng oracle và quyết định audit vẫn cần human review.

# Chương 10 — AI Critique, hạn chế và kết luận

## 10.1 AI Critique — bản có AI hỗ trợ

AI hỗ trợ tôi tăng tốc việc trích xuất contract, lập traceability và tạo nhiều test design theo EP/BVA, state transition, security và schema. Tuy nhiên, kết quả ban đầu cho thấy AI không phải test oracle. AI đã tạo các case gần trùng nhau, coi một số assertion có điều kiện là đủ để PASS, và đôi khi mô tả expected result vượt quá phần specification xác định. Những thiếu sót này đặc biệt rõ ở Checkout và Admin Order Status: response contract không đầy đủ, trạng thái đơn hàng có ambiguity, còn fixture/verification route ban đầu chưa đủ để quan sát side effect. Nếu chỉ tin vào số lượng case hoặc HTTP status, các lỗi như client-controlled total, cart không clear, normal-user access to Admin endpoint, và canceled-to-delivered transition có thể bị diễn giải sai hoặc bị bỏ sót. Human Audit vì vậy là bước quyết định: 105 AI-generated records đã được sinh viên xác nhận, correction được giữ tách khỏi baseline, và duplicate được cross-map thay vì xóa lịch sử. Khi thực thi, tôi cũng học được rằng evidence phải gắn với từng Test Case ID, fixture, target request, assertion và actual result; không được dùng một defect-level observation để nâng nhiều case thành PASS/FAIL. Timing, concurrency và UI-only verification vẫn có giới hạn dù AI có thể đề xuất scenario. Nguyên tắc rút ra là dùng AI như một trợ lý có traceability và quality gate rõ ràng, còn sinh viên chịu trách nhiệm xác nhận requirement, oracle, evidence và các quyết định nghiệp vụ.

Human Audit vì vậy là bước quyết định: 105 AI-generated records đã được sinh viên xác nhận, correction được giữ tách khỏi baseline, và duplicate được cross-map thay vì xóa lịch sử. Khi thực thi, tôi cũng học được rằng evidence phải gắn với từng Test Case ID, fixture, target request, assertion và actual result; không được dùng một defect-level observation để nâng nhiều case thành PASS/FAIL. Timing, concurrency và UI-only verification vẫn có giới hạn dù AI có thể đề xuất scenario. Nguyên tắc rút ra là dùng AI như một trợ lý có traceability và quality gate rõ ràng, còn sinh viên chịu trách nhiệm xác nhận requirement, oracle, evidence và các quyết định nghiệp vụ.

Bản có AI hỗ trợ, chờ sinh viên đọc và xác nhận.

## 10.2 Hạn chế và kết luận

Kết quả cuối: 121 records, 57 PASS, 16 FAIL và bảy defect reports. Còn 45 exploratory observations, hai cross-mapped và C-HUM-03 BLOCKED. Checkout/Admin thiếu normative response schema; pass CI demo chỉ có Login. Các giới hạn này không cho phép tuyên bố full conformance.

Giá trị bài làm nằm ở invariant-based assertions, state verification, Human Audit và evidence thật. Còn cần xác nhận student-drawn diagram, AI Critique và repository accessibility theo đề. Tự đánh giá hiện tại **89/100**: Login 28/30, Checkout 27/30, Admin 27/30 và Agent Skill 7/10. Điểm giữ theo evidence và rubric [S1].

# Phụ lục — Tóm tắt AI Audit

## Khai báo và hồ sơ tương tác

Tôi sử dụng OpenAI Codex để phân tích đặc tả, thiết kế test theo từng kỹ thuật, đề xuất hiệu chỉnh, hỗ trợ automation, kiểm tra bằng chứng và biên tập báo cáo. Công cụ thực thi và đối soát gồm Postman, Newman, GitHub Actions, Node.js và openpyxl. Tên công cụ, thời điểm được ghi nhận, prompt và output nằm trong nhật ký `ai/prompt_log.md`. Bản AI Audit độc lập ghi quyết định review và giới hạn theo từng artifact [S5].

| Giai đoạn | Vai trò AI | Quyết định và bằng chứng |
| --- | --- | --- |
| G1–G2 | Trích xuất yêu cầu, xây ma trận, sinh và rà soát case | SRS và API specification là căn cứ. Giá trị quan sát được giữ ngoài oracle chính thức. |
| G3 | Đề xuất verdict, sửa expected result và đối chiếu trùng lặp | Sinh viên xác nhận 105 verdict; giữ baseline riêng với correction. |
| G4–G5 | Hỗ trợ automation, traceability, lọc dữ liệu nhạy cảm và kiểm tra kết quả | Chỉ ghi PASS/FAIL khi có evidence theo ID. Ảnh console, Issues và Actions lấy từ lượt thực tế. |
| G6–G7 | Soạn pseudocode, kiểm tra mẫu thiết kế, đối soát số liệu và biên tập | Sơ đồ và xác nhận AI Critique thuộc sinh viên. Nhật ký ghi riêng phiên biên tập và tạo gói. |

# Tài liệu tham khảo và danh mục evidence

## Nguồn chính

| Mã | Nguồn / vị trí tra cứu |
| --- | --- |
| S1 | De/2026.HW06.API Testing_En.pdf, §6–15: pipeline, audit, critique, deliverables, rubric |
| S2 | EShop 85af3ba: api_specification.md §1.2/4.3/6.2; README.md FR-02/07/08/10/12/18, SEC-01…07 |
| S3 | report/: contract analysis, business rules/security, test coverage matrix |
| S4 | test-cases/23120252_HW06_Test_Case_Consolidation.xlsx; designs/corrections |
| S5 | ai/AI_Audit_Report.md; ai/prompt_log.md; AI-02 working form |
| S6 | report/schema_recovery_analysis.md; feasibility/oracle limitations |
| S7 | .github/workflows/: regression/pass-demo workflows; CI scripts |
| S8 | ai-test-generator/: pseudocode, drawing guide, Skill, validation report |

## Evidence và artifacts độc lập

| Mã | Artifact trên repository |
| --- | --- |
| E1 | test-execution/g4/evidence/unified_execution_ledger.json; per-case evidence locators |
| E2 | g4/evidence/local-newman-screenshot/20261203-142317/: official.json, official-failures.html |
| E3 | g5/evidence/remote-ci/46894041552/: ba JSON/HTML/console reports |
| E4 | test-execution/g4/collections/; environments, runners, verifier |
| E5 | test-execution/g5/screenshots/: PASS, FAIL, steps, artifacts |
| E6 | g4/evidence/screenshots/: Issues #1…#7, Newman, header |
| E7 | local-c-rem-04-fixture.json dưới E1; UI screenshot; Issue #7 |

E2/E3/E6 viết gọn từ test-execution/. Repository: [phuchau26/hw6-kcpm](https://github.com/phuchau26/hw6-kcpm); truy cập không đăng nhập trả HTTP 404 khi kiểm tra lần này; quyền đọc qua Cloud Git proxy vẫn hoạt động. Theo S1 §14, báo cáo chính không thay Excel, collection JSON, Newman HTML, AI Audit/Critique độc lập, Git log, README/self-assessment và diagram/pseudocode. Giữ các artifacts đó khi đóng gói; không nộp raw secrets hoặc build cache.
