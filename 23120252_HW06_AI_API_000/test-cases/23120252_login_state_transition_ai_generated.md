# G2.1.2 — AI Test Case Generation: State Transition Testing cho Login

## 1. Phạm vi và nguyên tắc

- **API:** `POST /api/login` (Pool A — FR-02).
- **Kỹ thuật:** State Transition Testing; kế thừa `L-COV-04`, `L-COV-05`, `L-COV-06`, `LOG-BR-02` đến `LOG-BR-07`.
- **Không thực thi API:** tài liệu này chỉ là AI-generated test design; không có test result hay evidence.
- **Oracle:** chỉ khẳng định hành vi được đặc tả. Các hành vi sau successful authentication, trong lockout và sau khi lockout hết hạn được ghi là `AMBIGUOUS` hoặc `UNSPECIFIED`, không được biến thành pass/fail oracle.

### Nguồn tham chiếu

| Mã | Nguồn |
| --- | --- |
| S1 | `eshop-sut/api_specification.md`, dòng 23–32: `POST /api/login`, JSON `email`/`password`, success `200` trả JWT token và user. |
| S2 | `eshop-sut/README.md`, dòng 38–44 (FR-02): mỗi failed login tăng counter đúng 1; từ 3 failed attempts liên tiếp, account temporary lockout 30 seconds (demo); success trả JWT; client dùng Bearer token sau đó. |
| S3 | `report/business_rules_security_analysis.md`, mục Login Business Rules và Login State Transition Table (`LOG-BR-02`…`LOG-BR-07`). |
| S4 | `report/test_coverage_matrix.md`, `L-COV-04`…`L-COV-06`. |
| S5 | `test-cases/23120252_login_ep_bva_ai_generated.md`, `L-EPBVA-01`…`L-EPBVA-14`. |

## 2. Bước 1 — Identify States

### 2.1 Trạng thái thực tế được specification mô tả

| State ID | Trạng thái / sự kiện | Loại | Căn cứ và giới hạn oracle |
| --- | --- | --- | --- |
| SYS-L01 | Account đang available, chưa bị lockout; failed-attempt counter có thể đang dưới ngưỡng. | Trạng thái account được suy ra trực tiếp từ quy tắc lockout. | S2 xác định lockout từ 3 failed attempts liên tiếp, nhưng không định nghĩa giá trị khởi tạo/cách lưu counter. |
| SYS-L02 | Account temporary locked trong 30 seconds sau ngưỡng lockout. | Trạng thái account được đặc tả. | S2; status code, body, và cách xử lý request trong thời gian lockout không được định nghĩa. |
| EVT-L01 | Successful authentication trả JWT token và user. | Observable result, **không phải** một persistent account state được mô tả. | S1, S2; việc success reset counter không được đặc tả. |
| EVT-L02 | Failed authentication tăng failed-attempt counter đúng 1. | Observable state update được đặc tả. | S2; chỉ áp dụng khi account ở trạng thái available; hành vi trong lockout không được định nghĩa. |

### 2.2 Nút mô hình phục vụ kiểm thử — không phải trạng thái được specification định nghĩa riêng

| Model node | Diễn giải | Phân loại |
| --- | --- | --- |
| M-L0 | Available với counter quan sát/chuẩn bị là 0. | Model assumption để cô lập sequence; khởi tạo 0 không được S2 định nghĩa. |
| M-L1 | Available sau một failed attempt liên tiếp (counter 1). | Suy ra từ S2. |
| M-L2 | Available sau hai failed attempts liên tiếp (counter 2). | Suy ra từ S2. |
| M-LOCK | Locked, cửa sổ 30 seconds chưa hết. | SPECIFIED về lockout duration; request handling chưa specified. |
| M-POST-SUCCESS | Nút sau successful authentication. | Counter reset/giữ nguyên không được specified. |
| M-POST-EXPIRY | Nút sau khi đã qua 30 seconds. | Việc account available lại và counter sau expiry không được specified. |

**Kết luận đếm trạng thái:** specification mô tả 2 trạng thái account (`SYS-L01`, `SYS-L02`) và 2 sự kiện/observable results; mô hình dùng 6 nút để thiết kế sequence. `M-L0` và các nút hậu sự kiện không phải assertion về implementation.

## 3. Bước 2 — State Transition Table

| Transition ID | Current state | Event | Guard condition | Next state | Observable result | Phân loại | Tham chiếu |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ST-L01 | M-L0 hoặc M-L1 | Login với credentials không hợp lệ | Account available | M-L1 hoặc M-L2 | Counter tăng đúng 1. | Valid / SPECIFIED | S2; S3 `LOG-BR-02`; S4 `L-COV-04` |
| ST-L02 | M-L2 | Login với credentials không hợp lệ | Ba failed attempts liên tiếp đạt ngưỡng | M-LOCK | Account temporary lockout 30 seconds. | Valid / SPECIFIED | S2; S3 `LOG-BR-03`; S4 `L-COV-05` |
| ST-L03 | Available (M-L0/M-L1/M-L2) | Login với valid credentials | Credentials xác thực thành công | M-POST-SUCCESS | JWT token và user; counter sau success chưa rõ. | Valid một phần / AMBIGUOUS | S1, S2; S3 `LOG-BR-05`, `LOG-BR-07` |
| ST-L04 | M-LOCK | Bất kỳ login request | Cửa sổ 30 seconds chưa hết | Không xác định | Status/body và counter handling không xác định. | Undetermined / UNSPECIFIED | S2; S3 `LOG-BR-07`; S4 `L-COV-06` |
| ST-L05 | M-LOCK | Thời gian lockout đạt/vượt 30 seconds | Không có event API riêng | M-POST-EXPIRY | Hết duration 30 seconds được đề cập; availability/counter sau đó không xác định. | Undetermined / AMBIGUOUS | S2; S3 `LOG-BR-07`; S4 `L-COV-06` |
| ST-L06 | M-POST-SUCCESS | Diễn giải counter sau success | Successful authentication đã xảy ra | Không xác định | Reset counter, giữ counter, hoặc cách khác không được định nghĩa. | Undetermined / UNSPECIFIED | S3 `LOG-BR-07` |
| ST-L07 | M-LOCK | Login trước khi đủ 30 seconds | Chưa hết lockout duration | M-LOCK theo mô hình | Specification nói lockout 30 seconds; status/body/counter của request vẫn không xác định. | Valid một phần / AMBIGUOUS | S2; S3 `LOG-BR-07` |

Specification không định nghĩa transition nào là **Invalid** theo nghĩa có expected rejection chính thức. Vì vậy không gán nhãn “Invalid” cho các transition không nêu; chúng được giữ là `Undetermined` để tránh tạo oracle từ giả định.

## 4. Bước 3 — State Transition Coverage

| Mục tiêu coverage | Transition / case dùng để bao phủ | Oracle giới hạn |
| --- | --- | --- |
| Failed counter từ dưới ngưỡng | `ST-L01`; tái sử dụng `L-EPBVA-14`, `L-EPBVA-11` | Counter tăng đúng 1 được specified. |
| Ngưỡng lockout | `ST-L02`; tái sử dụng `L-EPBVA-12` | Lockout 30 seconds được specified; response details không. |
| Successful authentication và counter | `ST-L03`, `ST-L06`; `L-ST-01`…`L-ST-03`, `L-ST-08` | JWT/user được specified; reset counter không. |
| Login trong lockout | `ST-L04`, `ST-L07`; `L-ST-04`, `L-ST-09`; tham chiếu `L-EPBVA-13` | Không có status/body/counter oracle. |
| Login sau lockout expiration | `ST-L05`; `L-ST-05`, `L-ST-06` | Post-expiry availability/counter không specified. |
| Cô lập account/state | `L-ST-07` | Counter có per-account hay không không được specified; case exploratory. |

## 5. Bước 4 — AI-generated Test Cases

**Dữ liệu ký hiệu:** `{{valid_email}}`/`{{valid_password}}` là account hợp lệ do sinh viên chuẩn bị hợp lệ; `{{wrong_password}}` chỉ sai đối với account đó. Không đặt credential thật trong artifact. `Content-Type: application/json` được dùng vì API spec nói request JSON (S1). Mỗi case đều phải được Human Audit trước execution.

### L-ST-01 — Successful authentication từ M-L1

- **Coverage ID / Requirement ID / Transition ID:** `L-COV-04`, `LOG-BR-05`, `ST-L03`, `ST-L06`.
- **Testing Technique / Priority:** State Transition Testing; HIGH.
- **Objective:** Quan sát successful authentication khi đã có một failed attempt và ghi nhận reset counter là chưa có oracle.
- **Preconditions / Initial State:** Isolated account được đưa đến `M-L1` bằng đúng một failed login trong setup; account không locked.
- **Request Sequence:** (1) `POST /api/login`, headers `Content-Type: application/json`, body `{"email":"{{valid_email}}","password":"{{valid_password}}"}`.
- **Expected Result after each request:** (1) Success trả JWT token và user theo S1/S2; failed-attempt counter sau đó `UNSPECIFIED`.
- **Expected Final State:** `M-POST-SUCCESS`; không assert reset counter.
- **Oracle Basis / Specification Reference:** SPECIFIED cho JWT/user; UNSPECIFIED cho reset; S1, S2, S3 `LOG-BR-05`, `LOG-BR-07`.
- **Test Data Reset / Isolation Strategy:** Dùng account riêng hoặc reset được sinh viên xác nhận; không dùng lại account cho case khác khi counter sau success chưa rõ.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-ST-02 — Sequence failed rồi successful authentication

- **Coverage ID / Requirement ID / Transition ID:** `L-COV-04`, `LOG-BR-02`, `LOG-BR-05`, `ST-L01`, `ST-L03`, `ST-L06`.
- **Testing Technique / Priority:** State Transition Testing; HIGH.
- **Objective:** Bao phủ sequence `M-L0 → M-L1 → M-POST-SUCCESS` và phân biệt phần counter reset chưa specified.
- **Preconditions / Initial State:** Isolated account ở `M-L0` theo strategy do sinh viên xác nhận.
- **Request Sequence:** (1) `POST /api/login`, `Content-Type: application/json`, body valid email + `{{wrong_password}}`; (2) cùng headers, body valid email + `{{valid_password}}`.
- **Expected Result after each request:** (1) Counter tăng đúng 1 (S2). (2) JWT token và user (S1/S2); counter sau request (2) không có definitive oracle.
- **Expected Final State:** `M-POST-SUCCESS`.
- **Oracle Basis / Specification Reference:** SPECIFIED một phần; S1, S2, S3 `LOG-BR-02`, `LOG-BR-05`, `LOG-BR-07`.
- **Test Data Reset / Isolation Strategy:** Không tiếp tục dùng account này để assert counter; dùng account sạch độc lập cho case sau.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-ST-03 — Successful authentication từ M-L2 trước ngưỡng lockout

- **Coverage ID / Requirement ID / Transition ID:** `L-COV-05`, `LOG-BR-05`, `ST-L03`, `ST-L06`.
- **Testing Technique / Priority:** State Transition Testing; HIGH.
- **Objective:** Xác nhận success trước failed attempt thứ ba và ghi nhận counter reset không được đặc tả.
- **Preconditions / Initial State:** Isolated account được đưa đến `M-L2` bằng hai failed login liên tiếp; chưa lockout.
- **Request Sequence:** (1) `POST /api/login`, `Content-Type: application/json`, body valid email + `{{valid_password}}`.
- **Expected Result after each request:** (1) JWT token và user theo S1/S2; không assert account counter reset hay lockout clearance.
- **Expected Final State:** `M-POST-SUCCESS`.
- **Oracle Basis / Specification Reference:** SPECIFIED cho response success; UNSPECIFIED cho counter reset; S1, S2, S3 `LOG-BR-05`, `LOG-BR-07`.
- **Test Data Reset / Isolation Strategy:** Tạo account riêng cho case hoặc dùng cơ chế reset được sinh viên xác nhận; không sử dụng credentials/profiles từ case khác.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-ST-04 — Wrong credentials trong lockout window

- **Coverage ID / Requirement ID / Transition ID:** `L-COV-06`, `LOG-BR-03`, `ST-L04`.
- **Testing Technique / Priority:** State Transition Testing / exploratory; MEDIUM.
- **Objective:** Quan sát request sai credentials khi account đã locked mà không áp đặt expected status/body/counter.
- **Preconditions / Initial State:** Isolated account ở `M-LOCK`, đạt bằng ba failed attempts liên tiếp và request (1) diễn ra trước khi đủ 30 seconds.
- **Request Sequence:** (1) `POST /api/login`, `Content-Type: application/json`, body valid email + `{{wrong_password}}`.
- **Expected Result after each request:** Không có expected response status, schema hoặc counter update được specification xác định; chỉ ghi nhận quan sát thực tế sau Human Audit-approved execution.
- **Expected Final State:** Không xác định bởi specification.
- **Oracle Basis / Specification Reference:** UNSPECIFIED; S2, S3 `LOG-BR-07`, S4 `L-COV-06`.
- **Test Data Reset / Isolation Strategy:** Dedicated account; sau sequence không tái dùng cho case có assertion counter/lockout. Chờ/khôi phục theo phương án sinh viên xác nhận trước khi bỏ account.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-ST-05 — Valid credentials sau lockout duration

- **Coverage ID / Requirement ID / Transition ID:** `L-COV-06`, `LOG-BR-03`, `ST-L05`.
- **Testing Technique / Priority:** State Transition Testing / exploratory; HIGH.
- **Objective:** Quan sát hành vi sau khi thời lượng lockout 30 seconds đã qua mà không suy diễn auto-unlock hoặc reset counter.
- **Preconditions / Initial State:** Isolated account ở `M-LOCK`; ghi nhận thời điểm lockout; đợi ít nhất 30 seconds theo S2.
- **Request Sequence:** (1) Sau thời lượng trên, `POST /api/login`, `Content-Type: application/json`, body valid email + `{{valid_password}}`.
- **Expected Result after each request:** Không có definitive oracle cho availability hoặc counter sau expiry. Nếu successful authentication xảy ra, JWT/user là phần specified; nếu không, specification không định nghĩa đánh giá pass/fail.
- **Expected Final State:** `M-POST-EXPIRY`, sau đó không xác định.
- **Oracle Basis / Specification Reference:** AMBIGUOUS; S1, S2, S3 `LOG-BR-07`, S4 `L-COV-06`.
- **Test Data Reset / Isolation Strategy:** Dùng account riêng; log timestamp thực tế chỉ khi thực thi đã được phê duyệt, không tạo evidence ở giai đoạn này.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-ST-06 — Wrong credentials sau lockout duration

- **Coverage ID / Requirement ID / Transition ID:** `L-COV-06`, `LOG-BR-02`, `LOG-BR-03`, `ST-L05`.
- **Testing Technique / Priority:** State Transition Testing / exploratory; MEDIUM.
- **Objective:** Tách trường hợp login sai sau expiry khỏi login đúng sau expiry; không giả định counter reset hay continue.
- **Preconditions / Initial State:** Isolated account ở `M-LOCK`; đợi ít nhất 30 seconds từ lockout.
- **Request Sequence:** (1) `POST /api/login`, `Content-Type: application/json`, body valid email + `{{wrong_password}}`.
- **Expected Result after each request:** Counter/state sau expiry và response request không được defined; không xác nhận pass/fail ngoài việc ghi nhận ambiguity.
- **Expected Final State:** Không xác định.
- **Oracle Basis / Specification Reference:** UNSPECIFIED; S2, S3 `LOG-BR-07`, S4 `L-COV-06`.
- **Test Data Reset / Isolation Strategy:** Account riêng, không dùng cho case assertion; không dùng actual result làm specification thay thế.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-ST-07 — Cô lập state giữa hai account

- **Coverage ID / Requirement ID / Transition ID:** `L-COV-04`, `LOG-BR-02`, `ST-L01`.
- **Testing Technique / Priority:** State Transition Testing / exploratory; LOW.
- **Objective:** Kiểm tra test-data isolation giữa Account A có failure history và Account B đăng nhập hợp lệ; đồng thời ghi rõ phạm vi counter per-account không được đặc tả.
- **Preconditions / Initial State:** Account A ở `M-L1`; Account B ở trạng thái sạch do sinh viên xác nhận.
- **Request Sequence:** (1) Login Account B với valid credentials, headers `Content-Type: application/json`; (2) không gửi thêm request Account A trong case này.
- **Expected Result after each request:** (1) JWT token và user cho Account B theo S1/S2. Không có oracle chính thức rằng counter A không ảnh hưởng B vì scope per-account của counter không được định nghĩa rõ.
- **Expected Final State:** Account B `M-POST-SUCCESS`; state Account A không quan sát/không assert.
- **Oracle Basis / Specification Reference:** SPECIFIED một phần; S1, S2, S3 `LOG-BR-07`.
- **Test Data Reset / Isolation Strategy:** Dùng hai identity riêng biệt; không ghi credential thật; discard cả hai khỏi các case counter-sensitive khác.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-ST-08 — Failure sau successful authentication

- **Coverage ID / Requirement ID / Transition ID:** `L-COV-04`, `LOG-BR-02`, `LOG-BR-07`, `ST-L03`, `ST-L06`.
- **Testing Technique / Priority:** State Transition Testing; MEDIUM.
- **Objective:** Thể hiện rõ không thể xác định baseline counter cho failure sau success.
- **Preconditions / Initial State:** Isolated account ở `M-L1` và không locked.
- **Request Sequence:** (1) Login valid email + valid password; (2) login cùng email + `{{wrong_password}}`; cả hai dùng `Content-Type: application/json`.
- **Expected Result after each request:** (1) JWT token và user. (2) Nếu request được xử lý khi available, mỗi failed login tăng counter đúng 1; nhưng giá trị counter trước (2), lockout outcome và final state không thể suy ra vì S2 không nói success reset counter.
- **Expected Final State:** Không xác định.
- **Oracle Basis / Specification Reference:** SPECIFIED một phần / UNSPECIFIED; S1, S2, S3 `LOG-BR-02`, `LOG-BR-05`, `LOG-BR-07`.
- **Test Data Reset / Isolation Strategy:** Dedicated account; dừng sequence sau request (2), không dùng lại để suy luận counter.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### L-ST-09 — Login trước khi lockout đủ 30 seconds

- **Coverage ID / Requirement ID / Transition ID:** `L-COV-06`, `LOG-BR-03`, `ST-L07`.
- **Testing Technique / Priority:** State Transition Testing; MEDIUM.
- **Objective:** Bao phủ cửa sổ thời gian trong lockout khác với case login đúng đang locked của G2.1.1.
- **Preconditions / Initial State:** Isolated account ở `M-LOCK`; có timestamp lockout do test setup tạo ra; request (1) được gửi trước khi đạt 30 seconds.
- **Request Sequence:** (1) `POST /api/login`, `Content-Type: application/json`, body valid email + `{{valid_password}}`.
- **Expected Result after each request:** Specification định nghĩa duration lockout là 30 seconds, nhưng không định nghĩa response, schema, counter, cũng không mô tả rõ auto-unlock. Không gán HTTP status hoặc expected token cho request này.
- **Expected Final State:** `M-LOCK` theo mô hình thời gian; observable result không xác định.
- **Oracle Basis / Specification Reference:** AMBIGUOUS; S2, S3 `LOG-BR-07`, S4 `L-COV-06`.
- **Test Data Reset / Isolation Strategy:** Dedicated account; không tái sử dụng; chỉ thực thi sau Human Audit và khi có cách đo thời gian được sinh viên phê duyệt.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

## 6. Bước 5 — Duplicate Analysis với G2.1.1

| G2.1.1 case đã có | Coverage được tái sử dụng | Quyết định ở G2.1.2 |
| --- | --- | --- |
| `L-EPBVA-14` | `M-L0 → M-L1`, counter tăng 1 | Không sinh lại; dùng làm bằng chứng cho `ST-L01`. |
| `L-EPBVA-11` | `M-L1 → M-L2` | Không sinh lại; dùng làm bằng chứng cho `ST-L01`. |
| `L-EPBVA-12` | `M-L2 → M-LOCK`, threshold 3 | Không sinh lại; dùng làm bằng chứng cho `ST-L02`. |
| `L-EPBVA-13` | Login valid credentials khi đang locked | Không sinh lại với cùng precondition/action/expected result; `L-ST-04` dùng wrong credentials, `L-ST-09` nêu time guard trước 30 seconds. |
| `L-EPBVA-01` | Login success không có failure history | Không sinh lại; `L-ST-01` đến `L-ST-03`, `L-ST-08` khác initial state hoặc là multi-request sequence. |

G2.1.2 tạo **9 test cases mới** (`L-ST-01`…`L-ST-09`). Mỗi test case chỉ được tính một lần dù có mapping đồng thời State Transition Testing và exploratory testing. Không case nào được sinh chỉ để tăng số lượng.

## 7. Oracle limitations cần Human Audit

1. Specification không nói successful authentication có reset failed-attempt counter hay không.
2. Specification không định nghĩa status code, response schema, hoặc counter behavior cho login request trong lockout.
3. Specification nêu duration 30 seconds nhưng không nói rõ auto-unlock, state/counter sau expiry, hay behavior của request đầu tiên sau expiry.
4. Giá trị khởi tạo và scope per-account của failed-attempt counter không được định nghĩa rõ.
5. Không có transition bị từ chối chính thức để tạo negative state-transition oracle.

## 8. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I006`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART006`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW cho toàn bộ nội dung và mọi test case ở trên.
