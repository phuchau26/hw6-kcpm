# G3.6.2 — Human Extension Consolidation

## 1. Provenance và phạm vi

16 candidates trong workbook là do **sinh viên đề xuất**, với AI hỗ trợ định hướng, phản biện và hiệu chỉnh. Chúng không được mô tả là human-only. Không có request nào đã chạy, không có evidence và không thay đổi 94 AI-generated source artifacts hoặc Human Audit decisions.

Mọi setup, target và verification request trong pha thực thi sau này phải mang `X-Student-Id: 23120252`.

## 2. Consolidation outcome

| API | Candidates có giá trị thiết kế | Retained nhưng BLOCKED | Kết quả |
| --- | ---: | ---: | --- |
| Login | 5 | 0 | Đạt 5 candidate bổ sung. |
| Checkout | 5 (`C-HUM-01`, `C-HUM-02`, `C-HUM-04`…`C-HUM-06`) | 1 (`C-HUM-03`) | Đạt 5 design candidate; `C-HUM-03` vẫn là supplementary candidate BLOCKED. |
| Admin Order Status | 5 | 0 | Đạt 5 candidate bổ sung. |

**STATUS: PASS (design completion, not execution readiness).** `C-HUM-06` hoàn tất nhóm Checkout bằng recovery sequence: invalid JWT → cart không bị thay đổi trái phép → valid Checkout kế tiếp → cart clear sau success quan sát được. Đây là legitimate variant, không phải duplicate hoàn toàn với `C-EPBVA-03`, `C-ST-04` hoặc `C-ST-06`: các case cũ lần lượt cô lập malformed token, retry sau failure không xác định, hoặc unauthenticated state observation.

`C-HUM-03` được giữ nguyên là supplementary candidate **BLOCKED**, không tính vào 15 accepted design cases: FR-08 không đưa rollback/atomicity oracle và chưa có controlled failure mechanism được phép. Không che giấu limitation này.

## 3. Specification / oracle classification

| Nhóm | Cases | Phân loại và giới hạn |
| --- | --- | --- |
| Normative / definitive | `L-HUM-02`, `L-HUM-04`, `O-HUM-03`…`O-HUM-05` | Dựa vào FR-02, SEC-02 hoặc valid/invalid state/auth rules FR-10/12/18; không assert HTTP status/schema. |
| Partial invariant | `L-HUM-01`, `L-HUM-03`, `C-HUM-02`, `C-HUM-04`, `O-HUM-01`, `O-HUM-02` | Có authentication/state/server-derived-total invariant, nhưng cần API-visible verification, fixture hoặc timing/concurrency control. |
| Exploratory / proposed policy | `L-HUM-05`, `C-HUM-01`, `C-HUM-05` | Fixed-duration lockout, one-order idempotency và price consistency policy không phải requirement normative hiện có. |
| Blocked | `C-HUM-03` | Missing controlled failure and no normative rollback/atomicity contract. |
| Partial recovery | `C-HUM-06` | SEC-02 và FR-08 hỗ trợ invariant không thực hiện Checkout trái phép và cart clear sau successful Checkout; tiêu chí nhận biết success và cart representation vẫn cần xác minh bằng API ở G4. |

## 4. Duplicate / overlap disposition

Không candidate nào là complete duplicate. Các cross-map chỉ phục vụ traceability và tránh double-count:

- `L-HUM-01` với Login lockout state cases; `L-HUM-04` với Login success/schema cases.
- `C-HUM-02` với `C-EPBVA-05`/`C-ST-07`; `C-HUM-04` với price-integrity cases; `C-HUM-01` là concurrent variant của replay `C-ST-05`.
- `C-HUM-06` cross-map `C-EPBVA-03`, `C-ST-04`, `C-ST-06`, nhưng là recovery chain riêng: invalid JWT không được ảnh hưởng cart trước khi authorized path tiếp tục.
- `O-HUM-01` với `O-ST-01/02`; `O-HUM-03` với `O-ST-07/O-ST-06`; `O-HUM-04` với authorization/transition cases; `O-HUM-05` với final-state and valid-transition cases.

## 5. Automation readiness và blockers

1. Concurrent candidates cần runner hỗ trợ đồng thời, request correlation và fixture isolation.
2. Login needs account/time fixtures and protected API token verification; lockout rolling/fixed behavior remains unspecified.
3. Checkout needs approved accepted-total/order-count source; idempotency, price policy, rollback and atomicity remain unspecified.
4. Admin needs API-visible exact-state lookup plus prepared source-state fixtures. No candidate proves optimistic locking or database locking.
5. Không dùng database, implementation internals, raw JWT/password hoặc unapproved failure setup làm test oracle/evidence.

## 6. Remaining student action

Không cần bổ sung candidate để đạt mục tiêu design. Nếu muốn chuyển `C-HUM-03` khỏi BLOCKED ở giai đoạn sau, sinh viên cần xác nhận controlled failure mechanism và specification/supplemental contract cho rollback oracle.
