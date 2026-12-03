# G2.4.3 — AI Test Case Gap Filling: Quyết định sinh bổ sung

## 1. Phạm vi và nguyên tắc

Đã đọc trực tiếp 94 AI-generated test cases hiện có, `report/global_generation_review.md`, `report/schema_recovery_analysis.md`, Coverage Matrix, Business Rules Matrix, API Specification và SRS. Artifact này là kết quả của bước chọn lọc gap-filling; **không sửa, xóa hoặc ghi đè** bất kỳ test case gốc nào.

Chỉ sinh case mới khi khác biệt thực chất về mục tiêu, precondition, input/sequence và assertion; assertion phải có căn cứ specification hoặc security/business invariant. Setup/verification request không được đếm là target test case.

## 2. Review các điều kiện đã đề xuất

| Candidate | Requirement / Coverage | Kỹ thuật phù hợp | Đối chiếu case hiện có | Quyết định và lý do |
| --- | --- | --- | --- | --- |
| `L-GAP-C01` reset counter sau successful login | FR-02; `L-COV-04…06`; `LOG-BR-07` | State Transition | `L-ST-01`, `L-ST-02`, `L-ST-03`, `L-ST-08` đã bao phủ success sau failure history. | Không sinh: FR-02 không định nghĩa reset/giữ counter; một case mới chỉ lặp sequence hoặc biến observation thành oracle. |
| `C-GAP-C01` checkout empty cart | FR-08; `C-COV-06`; `CHK-BR-07` | State Transition | `C-EPBVA-14`, `C-ST-03`. | Không sinh: condition đã có; empty-cart outcome không được specification định nghĩa. |
| `C-GAP-C02` side effects khi checkout fail | FR-08; `C-COV-05/06`; `CHK-BR-05/07` | State / integrity | `C-ST-04`, `C-ST-07`. | Không sinh: rollback/partial side effects không có contract; không được tự đặt atomicity. |
| `C-GAP-C03` retry/replay sau checkout | FR-08; `C-COV-10` | State / Security | `C-ST-05`; `C-SEC-01…09` cross-map replay. | Không sinh: idempotency và duplicate-order behavior không được đặc tả. |
| `C-GAP-C04` cross-account/cart ownership | SEC-02/05; `C-COV-01/03/10` | Security | `C-SEC-02`, `C-SEC-03`, `C-SEC-04`. | Không sinh: đã có cross-account và extra-property probes; contract không có `user_id`/`cart_id` target để tạo variant mới. |
| `C-GAP-C05` quan sát accepted server-derived total | FR-08; `C-COV-02`; `CHK-BR-03/04` | Security / integrity | `C-EPBVA-05/06`, `C-ST-07`, `C-SEC` price-tampering analysis. | Không sinh: accepted total/order total không observable qua normative Checkout response contract; reject hay ignore/recalculate vẫn ambiguous. |
| `O-GAP-C01` chuẩn bị/quan sát fixture source state | FR-10/FR-18; `O-COV-05…07` | State Transition | `O-ST-01…14` đã định nghĩa fixture strategy. | Không sinh: API setup/cleanup và API-only observation chưa được đặc tả; không được đếm fixture request thành test case target. |
| `O-GAP-C02` `shipping → canceled` | FR-10/FR-18; `O-COV-05` | State Transition | `O-ST-13`. | Không sinh: diagram và prose chưa đủ để kết luận transition hợp lệ/không hợp lệ. |
| `O-GAP-C03` same-state/replay | FR-10; `O-COV-07/10` | State Transition / Security | `O-ST-12`, `O-ST-14`. | Không sinh: no-op/idempotency semantics không được đặc tả. |
| `O-GAP-C04` success/error response contract | FR-10/FR-18; `O-COV-08` | Schema Validation | `23120252_admin_order_status_schema_validation_ai_generated.md`; G2.4.2. | Không sinh: không có formal/example/textual schema đủ căn cứ; proposed contract chưa được xác nhận. |
| `O-GAP-C05` safe display shipping address | FR-18; SEC-04 | UI security / exploratory | `O-SEC-06` và Security Mapping. | Không sinh: đây là phạm vi Admin UI display, không phải response contract của target `PUT`; không có API-only oracle cho case mới. |

## 3. Prioritization và kiểm chứng duplicate

Các candidate được ưu tiên theo uncovered requirement, security invariant, business rule, state sequence và partial executable assertion. Không candidate nào đồng thời thỏa hai điều kiện: (1) chưa được case hiện có bao phủ về mục tiêu/sequence/assertion và (2) có `DEFINITIVE` hoặc `PARTIAL` oracle độc lập.

| API | Mục tiêu số case mới | Case mới đủ điều kiện | Kết quả |
| --- | ---: | ---: | --- |
| Login | ≥ 1 | 0 | Reset counter thiếu specification; các sequence success/failure đã có. |
| Checkout | ≥ 5 | 0 | Năm candidate đều overlap hoặc thiếu contract/observability. |
| Admin Update Order Status | ≥ 5 | 0 | Năm candidate đều overlap, ngoài phạm vi endpoint hoặc thiếu contract/fixture. |

Không có Test Case ID mới. Đây là quyết định chất lượng có chủ đích, không phải bằng chứng rằng SUT đã được kiểm thử hay không có lỗi.

## 4. Oracle quality và khả năng automation

Không thay đổi classification của case cũ: Login `12 DEFINITIVE / 14 PARTIAL / 5 EXPLORATORY / 3 BLOCKED`; Checkout `2 / 12 / 13 / 3`; Admin `15 / 7 / 6 / 2`. Không có case mới để automation. Các blocker vẫn là reset/expiry Login; total, failure/replay/ownership observability và response contract Checkout; fixture source state, `shipping → canceled`, same-state/replay và response contract Admin.

## 5. Updated Generation Summary

| API | Trước G2.4.3 | Mới tại G2.4.3 | Sau G2.4.3 | Mục tiêu ≥ 35 | Trạng thái |
| --- | ---: | ---: | ---: | ---: | --- |
| Login | 34 | 0 | 34 | 35 | Gap 1 giữ nguyên. |
| Checkout | 30 | 0 | 30 | 35 | Gap 5 giữ nguyên. |
| Admin Update Order Status | 30 | 0 | 30 | 35 | Gap 5 giữ nguyên. |
| **Tổng** | **94** | **0** | **94** | **105** | **PARTIAL**. |

Requirement coverage không được nâng: FR-02, FR-08, FR-10/FR-18 vẫn `PARTIALLY COVERED`; Checkout/Admin response schema vẫn `NOT TESTABLE WITH CURRENT ORACLE`. Chưa có execution coverage, Human Audit, Human Extension, API run, SUT change hoặc evidence.

## 6. Điều kiện để tiếp tục gap filling

1. Xác nhận FR-02 về reset counter sau successful login và post-lockout behavior.
2. Cung cấp/duyệt contract Checkout về accepted total, failure/replay effects, ownership/observation và response.
3. Cung cấp/duyệt contract Admin về fixture/observation API, `shipping → canceled`, same-state/replay và response schema.
4. Chỉ sau các xác nhận trên mới xem xét bổ sung case mới hoặc thay đổi oracle classification.

## AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I019`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART019`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW.
