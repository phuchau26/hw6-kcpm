# G2 Remediation & Final Closure

## Status

**Generation target: PASS.** Bổ sung 11 supplementary AI-generated draft cases độc lập đưa từng API lên tối thiểu 35 AI-generated cases. **Human Audit/official execution: PENDING** cho toàn bộ 11 case mới; điều này không thay đổi 94 Human Audit decisions đã xác nhận.

## Inventory sau remediation

| Nhóm | Login | Checkout | Admin | Tổng |
| --- | ---: | ---: | ---: | ---: |
| Original AI-generated baseline | 34 | 30 | 30 | 94 |
| Supplementary AI-generated (mới) | 1 | 5 | 5 | 11 |
| AI-generated sau remediation | **35** | **35** | **35** | **105** |
| Human Audit confirmed | 34 | 30 | 30 | 94 |
| Human Audit pending (mới) | 1 | 5 | 5 | 11 |
| Accepted Human Extension | 5 | 5 | 5 | 15 |
| BLOCKED Human Extension supplementary | 0 | 1 | 0 | 1 |
| Inventory records | 40 | 46 | 45 | **121** |

94 confirmed records là các record source tương ứng, không cộng thêm vào số AI-generated. Inventory 121 không đồng nghĩa 121 executable test cases; duplicate/cross-map, fixture, oracle và audit state phải được xét riêng.

## New coverage and test techniques

| API | New IDs | Coverage added |
| --- | --- | --- |
| Login | `L-REM-01` | BVA theo timing 30-second lockout expiry, khác state test “in/post lockout” thông thường. |
| Checkout | `C-REM-01`…`C-REM-05` | Metamorphic total invariance; unexpected property; duplicate-key parsing; FR-18 address-display data flow; malformed JSON recovery. |
| Admin | `O-REM-01`…`O-REM-05` | Two-Admin equivalence; malformed JSON recovery; duplicate-key parsing; encoded path target integrity; cross-endpoint state consistency. |

New cases use 8 PARTIAL and 3 EXPLORATORY oracle classifications. Exploratory observations are not automated PASS/FAIL assertions. Formal Checkout/Admin response schema remains absent; the robustness cases neither create a normative schema nor close schema-validation limitation.

## Provenance and duplicate validation

Each new case was compared with 94 AI baseline records and 16 Human Extension candidates. None is a complete duplicate and none is a relabelled Human Extension case. The explicit overlap distinctions, requirements, assumptions, verification and readiness are recorded in [supplementary artifact](../test-cases/23120252_g2_remediation_ai_generated.md).

Original baseline `07be604`, G3 freeze `641a632`, Human Audit decisions and Human Extension provenance are preserved. New records are supplementary AI-generated artifacts with `Human Audit Verdict: PENDING` and `Execution Status: NOT RUN`.

## Remaining limitations and next student action

1. Review only the 11 rows in worksheet `G2 Remediation Audit`; no re-audit of 94 confirmed cases is requested.
2. Confirm timing tolerance/fresh-account strategy for `L-REM-01`.
3. Confirm fixture/accepted-total/order-state observation routes before implementing Checkout/Admin cases.
4. Treat duplicate-key, unexpected-property and encoded-path outcomes as characterization/exploratory observations unless a supplemental contract is approved.
5. `C-HUM-03` remains the sole Human Extension supplementary candidate BLOCKED; remediation does not conceal or replace it.

## Final Human Audit disposition (G3 Closure V2)

Sinh viên đã xác nhận 11 supplementary records: `VALID=2`, `INVALID=1`, `INCOMPLETE=8`. `C-REM-03` là duplicate hoàn toàn của `C-SEC-07`, được giữ record/cross-map và không double-count executable coverage. Human Audit của 105 AI-generated records hiện confirmed; runtime fixture/oracle blockers được chuyển sang G4, không làm giảm quality gate của thiết kế G3.

## Artifact updates

- `test-cases/23120252_g2_remediation_ai_generated.md`
- `test-cases/23120252_HW06_Test_Case_Consolidation.xlsx`: supplementary cases, traceability and targeted audit worksheets
- `report/g2_remediation_report.md`, `report/main_report.md`
- `ai/prompt_log.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`
