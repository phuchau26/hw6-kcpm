# G2.2.3 — AI Test Case Generation: Security Testing cho Checkout

## 1. Phạm vi và nguồn tham chiếu

- **API:** `POST /api/checkout` (Pool B — FR-08).
- **Phạm vi:** chỉ thiết kế trong EShop SUT; không thực thi, không kết luận vulnerability và không dùng implementation/database làm test oracle.
- **S1:** `eshop-sut/api_specification.md`, dòng 110–137: Cart & Orders Bearer header; Checkout JSON example `total_amount`, `shipping_address`; Cart/order observation endpoints.
- **S2:** `eshop-sut/README.md`, FR-08 dòng 102–108: logged-in only, server recalculates total, client cannot decide `total_amount`, clear cart after success.
- **S3:** `eshop-sut/README.md`, SEC-01…SEC-07, dòng 278–284.
- **S4:** `report/business_rules_security_analysis.md`, `CHK-BR-01`…`CHK-BR-08`, §4.2–§4.3, `AMB-G13-01/02/07/08/10`.
- **S5:** `report/test_coverage_matrix.md`, `C-COV-01`, `C-COV-04`, `C-COV-07`…`C-COV-10`.
- **S6:** `test-cases/23120252_checkout_ep_bva_ai_generated.md` và `test-cases/23120252_checkout_state_transition_ai_generated.md`.

## 2. Bước 1 — Security Requirements Identification

| Security requirement | Checkout classification | Requirement-based scope / limit | Reference |
| --- | --- | --- | --- |
| SEC-01 — passwords not plaintext | NOT APPLICABLE | Checkout contract has no password input/storage operation. | S3; S4 §4.2 |
| SEC-02 — valid JWT for security-sensitive API | APPLICABLE | Checkout requires logged-in user and Cart & Orders Bearer token. Validity/error/expiry/revocation contract remains unspecified. | S1, S2, S3; S4 `CHK-BR-01` |
| SEC-03 — Admin role check | NOT APPLICABLE | Checkout is not an Admin API and does not specify an Admin role requirement. | S3; S4 §4.2 |
| SEC-04 — escape user input on UI display | AMBIGUOUS | `shipping_address` is user input, but no Checkout response/order-display flow is specified. UI-safe-display is not inferred as Checkout API response behavior. | S1, S3; S4 §4.2 |
| SEC-05 — parameterized database queries | APPLICABLE | Applies to Checkout processing as a system invariant; no HTTP status or injection response is prescribed. | S3; S4 `CHK-BR-08` |
| SEC-06 — profile role immutable | NOT APPLICABLE | Limited to profile update, not Checkout. | S3; S4 §4.2 |
| SEC-07 — reset OTP quality | NOT APPLICABLE | Limited to password-reset OTP. | S3; S4 §4.2 |

**Requirement-based security testing** applies SEC-02 and SEC-05 plus FR-08 total-integrity invariant. **Risk-based security testing** below explores ownership/IDOR, extra properties, replay, duplicate orders, parser behavior and sensitive disclosure; these are not additional official requirements.

## 3. Bước 2 — Security Risk Analysis

| Risk ID | Risk description / attack scenario | Affected feature | Expected security property | Related SEC / rule | Oracle basis | Priority | Observability limitation / reference |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C-SR-01 | Missing, malformed, invalid or tampered JWT may bypass authentication. | `Authorization` | Only logged-in/valid-JWT user may Checkout. | SEC-02; `CHK-BR-01` | SPECIFIED precondition; response/state detail UNSPECIFIED | HIGH | No expiry/revocation/error schema. S1–S5 |
| C-SR-02 | User B attempts Checkout while User A owns/populates a cart (authorization bypass / IDOR-like isolation). | User-token/cart boundary | A user must not cause cross-account cart/order effects; detailed ownership contract absent. | FR-08; supplementary risk | AMBIGUOUS | HIGH | No cart ownership model or order creation contract. S1, S2, S4 §4.3, `AMB-G13-10` |
| C-SR-03 | Client manipulates `total_amount` to pay less/more. | `total_amount` | Accepted payable total, if Checkout success, must be server-derived. | FR-08; `CHK-BR-03/04` | SPECIFIED invariant / AMBIGUOUS request treatment | HIGH | Accepted total absent from response contract; reject vs ignore/recalculate unresolved. S1, S2, S4 `AMB-G13-01` |
| C-SR-04 | Extra `user_id`, `cart_id`, `role` or price-like properties may redirect/mutate checkout (mass assignment). | Unexpected body properties | Client fields outside contract must not be treated as authoritative identity/cart/privilege data; property policy unspecified. | No direct SEC; SEC-03 not applicable | Risk-based / UNSPECIFIED | MEDIUM | API does not define these fields nor extra-property policy. S1, S4 §4.3 |
| C-SR-05 | SQL injection through address or type-confused total input. | `shipping_address`, `total_amount` | Query processing must be parameterized and input must not create unauthorized Checkout effect. | SEC-05; `CHK-BR-08` | SPECIFIED invariant / response UNSPECIFIED | HIGH | No input schema/error contract. S1, S3, S4 |
| C-SR-06 | Replayed request may create duplicate order/effects. | Repeated identical Checkout | No official idempotency guarantee; observations must not be labelled defect. | Supplementary risk | UNSPECIFIED | MEDIUM | Order creation/duplicate semantics absent. S4 `AMB-G13-07/08/10` |
| C-SR-07 | Business logic bypass via client total or cart context. | Server-derived total/cart | Client must not choose accepted total. | FR-08; `CHK-BR-03` | SPECIFIED conditional invariant | HIGH | Cart/product calculation precision and accepted total observation absent. S2, S4 |
| C-SR-08 | Sensitive data exposure in Checkout response or downstream order/address representation. | Response / `shipping_address` | No credential/token/address disclosure policy is defined for Checkout response. | SEC-04 ambiguous; supplementary risk | UNSPECIFIED | LOW | Response/order schema and display flow absent. S1, S4, `AMB-G13-02` |
| C-SR-09 | Cross-account data isolation failure through verify/observation APIs after target Checkout. | User A/B cart/order observations | User B should not obtain or affect User A data; ownership details not formalized. | FR-11 supports own-order view; Checkout link ambiguous | AMBIGUOUS | HIGH | `GET /api/cart`/orders response schemas and ownership contract not provided. S1, S2 FR-11, S4 `AMB-G13-10` |
| C-SR-10 | Duplicate JSON member/parsing ambiguity changes total/address authoritative value. | Raw JSON duplicate keys | Parser handling must not let ambiguous client input set accepted total; parser policy unspecified. | FR-08; supplementary risk | AMBIGUOUS | MEDIUM | No duplicate-key/schema policy. S1, S2, S4 `CHK-BR-03/04` |

## 4. Bước 3 — Price Tampering Analysis

| Khái niệm | Căn cứ / diễn giải |
| --- | --- |
| Client-sent value | `total_amount` appears in the API request example (S1). This is not proof the value is accepted. |
| Server-derived value | FR-08 requires backend recalculation from cart (S2); this is the security invariant. |
| Accepted order value | Value actually accepted for a successful Checkout. API contract does not expose response/order amount, so it cannot currently be observed definitively. |
| Definitive oracle | **If** success and an approved observation exposes accepted value, it must equal server-derived total, not a manipulated client value. |
| Non-oracle | No requirement says request must be rejected, ignored, or recalculated in a particular HTTP response shape. No status/schema is assigned. |
| Needed verification | Student/instructor must approve an API-visible accepted-total source or a non-implementation test oracle. `GET /api/orders/my-orders` exists but its schema and Checkout-order relationship are unspecified. |

`C-SR-03`/`C-SR-07` are covered by cross-mapping to existing total-mismatch sequences rather than a duplicate new test case.

## 5. Bước 4 — AI-generated Security Test Cases

**Data safety:** all `{{...}}` values are synthetic fixtures. A “fresh fixture” means a distinct test user/cart; no real JWT, address, product or user data is recorded. `Content-Type: application/json` is test transport, not a specified header requirement.

### C-SEC-01 — Tampered JWT cannot establish Checkout authority

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `C-COV-01`; SEC-02, FR-08; `CHK-BR-01`; `C-SR-01`.
- **Testing Technique / Priority:** Security Testing — JWT tampering exploratory; HIGH.
- **Objective:** Distinguish a structurally JWT-like tampered placeholder from the malformed-token EP case.
- **Preconditions / Test Data:** Fresh controlled cart; header value `Bearer x.y.tampered-signature`, never a real JWT; ordinary body placeholders.
- **Request Headers / Body:** Authorization tampered placeholder; `Content-Type: application/json`; `{ "total_amount": {{cart_total}}, "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Send target Checkout once. 2. Under approved observation only, inspect cart afterward; do not infer response status.
- **Expected Result / Security Property / Side Effects:** Valid JWT is required; tampered placeholder must not establish authority. Response and cart-mutation contracts are unspecified.
- **Observable Verification Method:** Target response and documented cart endpoint are observations only; no database inspection.
- **Oracle Basis / Reference:** SPECIFIED authentication precondition / UNSPECIFIED result; S1–S4 `CHK-BR-01`, SEC-02.
- **Reset / Isolation:** Dedicated cart/user, then discard/reprovision due unknown failed-request effects.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-SEC-02 — Cross-account Checkout attempt

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `C-COV-07`; FR-08; `CHK-BR-01`; `C-SR-02`, `C-SR-09`.
- **Testing Technique / Priority:** Security Testing — authorization/IDOR risk-based; HIGH.
- **Objective:** Explore whether User B's Checkout can affect User A's independently prepared cart.
- **Preconditions / Test Data:** Fresh User A has controlled cart A; fresh User B has valid JWT B and independent empty/controlled cart B. No client `user_id` or `cart_id` is assumed.
- **Request Headers / Body:** `Authorization: Bearer {{jwt_B}}`; normal documented body only.
- **Execution Steps:** 1. Snapshot cart A and B through approved authenticated observation. 2. Send Checkout as B. 3. Observe A/B carts only through their respective authorized contexts.
- **Expected Result / Security Property / Side Effects:** Cross-account effects must not be assumed from contract; this is exploratory because cart ownership semantics are not specified. Do not label any observation a defect without Human Audit/spec clarification.
- **Observable Verification Method:** Documented Cart API under each test identity; its response schema/ownership contract is limited.
- **Oracle Basis / Reference:** AMBIGUOUS risk-based; S1, S2 FR-08/11, S4 §4.3, `AMB-G13-10`.
- **Reset / Isolation:** Two dedicated test accounts; never reuse either; no shared cart fixtures.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-SEC-03 — Extra user_id property mass-assignment probe

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `C-COV-07`; `CHK-BR-02`; `C-SR-04`.
- **Testing Technique / Priority:** Security Testing — mass assignment exploratory; MEDIUM.
- **Objective:** Explore unexpected identity property without assuming `user_id` is a Checkout contract field.
- **Preconditions / Test Data:** User A/B independent fixtures; Checkout target is sent as B; `{{user_A_reference}}` is synthetic and not a documented API member.
- **Request Headers / Body:** `Authorization: Bearer {{jwt_B}}`; `{ "total_amount": {{cart_total_B}}, "shipping_address": "{{test_address}}", "user_id": "{{user_A_reference}}" }`.
- **Execution Steps:** 1. Send one target request. 2. Observe only via approved A/B cart/order APIs; do not expect reject/accept behavior.
- **Expected Result / Security Property / Side Effects:** Undocumented client property must not be made an authoritative identity by test assumption. Extra-property rejection/ignore policy, response, order and side effects are unspecified.
- **Observable Verification Method:** Separate authorized observations for A/B; no database lookup.
- **Oracle Basis / Reference:** Risk-based / UNSPECIFIED; S1, S4 `CHK-BR-02`, §4.3, `AMB-G13-10`.
- **Reset / Isolation:** Fresh A/B fixtures; dispose after request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-SEC-04 — Extra cart_id property mass-assignment probe

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `C-COV-07`; `CHK-BR-02`; `C-SR-04`.
- **Testing Technique / Priority:** Security Testing — mass assignment exploratory; MEDIUM.
- **Objective:** Explore cart-selection field outside the documented Checkout contract.
- **Preconditions / Test Data:** User A and B cart fixtures; B JWT; synthetic `{{cart_A_reference}}` not derived from an assumed Checkout field.
- **Request Headers / Body:** `Authorization: Bearer {{jwt_B}}`; `{ "total_amount": {{cart_total_B}}, "shipping_address": "{{test_address}}", "cart_id": "{{cart_A_reference}}" }`.
- **Execution Steps:** 1. Send once. 2. Observe A/B cart state only after Human Audit-approved execution.
- **Expected Result / Security Property / Side Effects:** No client `cart_id` authority is specified. Unexpected-property policy and all results/side effects are UNSPECIFIED; no HTTP status is assumed.
- **Observable Verification Method:** Authorized per-user Cart API observation only.
- **Oracle Basis / Reference:** Risk-based / UNSPECIFIED; S1, S4 `CHK-BR-02`, §4.3, `AMB-G13-10`.
- **Reset / Isolation:** Dedicated A/B fixtures, no fixture reuse.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-SEC-05 — SQL Injection-like payload in shipping_address

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `C-COV-03`; SEC-05; `CHK-BR-02/08`; `C-SR-05`.
- **Testing Technique / Priority:** Security Testing — SQL Injection; HIGH.
- **Objective:** Check address input does not create an unauthorized Checkout effect due to injection-like text.
- **Preconditions / Test Data:** Fresh authenticated controlled cart; synthetic non-secret injection string.
- **Request Headers / Body:** Valid Bearer; `{ "total_amount": {{cart_total}}, "shipping_address": "' OR '1'='1' --" }`.
- **Execution Steps:** 1. Send one request. 2. If success is observed, apply only server-derived-total/cart-clear conditional assertions; do not infer injection outcome from status.
- **Expected Result / Security Property / Side Effects:** Database query processing must be parameterized. Input validation/error response and success/failure side effects are not specified.
- **Observable Verification Method:** Target response and Cart API are limited observations; no direct proof of query parameterization via API-only test.
- **Oracle Basis / Reference:** SPECIFIED SEC-05 invariant / UNSPECIFIED outcome; S1, S3, S4 `CHK-BR-08`.
- **Reset / Isolation:** Fresh cart/user; discard after target request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-SEC-06 — SQL Injection-like total_amount type-confusion probe

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `C-COV-02`, `C-COV-04`; SEC-05, FR-08; `CHK-BR-02/03/08`; `C-SR-05`, `C-SR-07`.
- **Testing Technique / Priority:** Security Testing — SQL Injection/type confusion; HIGH.
- **Objective:** Isolate text payload in client total without assuming numeric type validation or reject behavior.
- **Preconditions / Test Data:** Fresh authenticated controlled cart with server-derived `{{cart_total}}`.
- **Request Headers / Body:** Valid Bearer; `{ "total_amount": "0 OR 1=1", "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Send once. 2. If success is observed, only assess server-derived-total invariant through an approved observable source, if available.
- **Expected Result / Security Property / Side Effects:** SEC-05 parameterization and FR-08 server-derived-total invariant apply; type/error/status/request treatment and accepted-total observability are unspecified.
- **Observable Verification Method:** No current definitive accepted-total response field; document observation limitation rather than infer result.
- **Oracle Basis / Reference:** SPECIFIED invariants / AMBIGUOUS-UNSPECIFIED behavior; S1–S4 `CHK-BR-02/03/08`, `AMB-G13-01/03`.
- **Reset / Isolation:** Fresh fixture and no reuse.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-SEC-07 — Duplicate total_amount JSON key parser probe

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `C-COV-02`, `C-COV-04`; FR-08; `CHK-BR-03/04`; `C-SR-10`.
- **Testing Technique / Priority:** Security Testing — parser ambiguity / business logic risk; MEDIUM.
- **Objective:** Explore duplicate-key handling without inventing first/last-key parser policy.
- **Preconditions / Test Data:** Fresh authenticated controlled cart with `{{cart_total}}` distinct from `{{mismatched_total}}`.
- **Request Headers / Body:** Valid Bearer; raw JSON `{ "total_amount": {{cart_total}}, "total_amount": {{mismatched_total}}, "shipping_address": "{{test_address}}" }`.
- **Execution Steps:** 1. Send raw body once preserving duplicate keys. 2. If success observed and accepted total becomes observable, compare only with server-derived cart total.
- **Expected Result / Security Property / Side Effects:** Parser precedence/request handling unspecified. If success, accepted payable total cannot be client-controlled. No status/order/cart assumption except conditional cart clear after success.
- **Observable Verification Method:** Requires approved API-visible accepted-total source; otherwise only record as exploratory.
- **Oracle Basis / Reference:** SPECIFIED conditional integrity / AMBIGUOUS parser handling; S1, S2, S4 `CHK-BR-03/04`, `AMB-G13-01`.
- **Reset / Isolation:** Dedicated fixture, discarded after one request.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-SEC-08 — Shipping-address markup reflection probe

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `C-COV-03`; SEC-04; `CHK-BR-02`; `C-SR-08`.
- **Testing Technique / Priority:** Security Testing — input/display risk exploratory; LOW.
- **Objective:** Preserve a safe-display risk for later UI review without treating Checkout API response as display contract.
- **Preconditions / Test Data:** Fresh authenticated controlled cart; inert marker string `{{html_like_address_marker}}`, no active payload/evidence.
- **Request Headers / Body:** Valid Bearer; body with normal total and marker in `shipping_address`.
- **Execution Steps:** 1. Send one request. 2. Only if success/order observation exists, defer any UI display assessment to a later approved UI scope.
- **Expected Result / Security Property / Side Effects:** SEC-04 says user input shown on UI must be escaped, but Checkout-to-display path is not specified. No Checkout status/body/display assertion.
- **Observable Verification Method:** Requires later Human-Audit-approved UI flow; not API-only executable oracle.
- **Oracle Basis / Reference:** AMBIGUOUS; S1, S3 SEC-04, S4 §4.2.
- **Reset / Isolation:** Synthetic marker and dedicated fixture; no real address.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

### C-SEC-09 — Sensitive response exposure boundary

- **Coverage ID / Requirement ID / Business Rule ID / Security Risk ID:** `C-COV-09`; API contract; `CHK-BR-06/07`; `C-SR-08`.
- **Testing Technique / Priority:** Security Testing — Sensitive Data Exposure exploratory; LOW.
- **Objective:** Document safe handling of any Checkout response without inventing a response schema or leakage policy.
- **Preconditions / Test Data:** Fresh authenticated fixture, normal documented body; secure local redaction procedure approved before execution.
- **Request Headers / Body:** Valid Bearer; normal body.
- **Execution Steps:** 1. Send target Checkout. 2. If response exists, inspect locally for unexpected credentials/tokens/address disclosure; redact all actual values before any record. 3. Do not treat absent/present unspecified field as defect.
- **Expected Result / Security Property / Side Effects:** No Checkout response schema/disclosure contract is specified. This case has no definitive API-only pass/fail oracle.
- **Observable Verification Method:** Local, Human-Audit-approved observation only; no raw response/JWT/PII in artifacts.
- **Oracle Basis / Reference:** UNSPECIFIED supplementary risk; S1, S4 `CHK-BR-06/07`, `AMB-G13-02`.
- **Reset / Isolation:** Fresh fixture; dispose credentials/session safely; no response data committed.
- **Generated by:** AI. **Human Audit Verdict:** PENDING.

## 6. Bước 5 — Duplicate Analysis

| Existing test / area | Decision for G2.2.3 |
| --- | --- |
| `C-EPBVA-02/03`, `C-ST-06` missing/malformed auth | Cross-map `C-SR-01`; no duplicate new case. `C-SEC-01` specifically probes tampered JWT. |
| `C-EPBVA-05/06`, `C-ST-07` total mismatch | Cross-map `C-SR-03/07`; no duplicate price-tampering target sequence. Price oracle is analyzed in §4. |
| `C-EPBVA-14`, `C-ST-03` empty cart | Cross-map only; no security duplicate. |
| `C-ST-04` failed checkout/retry and `C-ST-05` replay | Cross-map `C-SR-06`; no new replay/duplicate-order sequence. |
| `C-EPBVA-08` text total and `C-EPBVA-13` special address | `C-SEC-05/06` use distinct injection objectives/payloads under SEC-05, not generic type/character EP. |

G2.2.3 creates **9 new security test cases** (`C-SEC-01`…`C-SEC-09`). Each is counted once; price tampering and replay are cross-mapped rather than inflated as duplicate new cases.

## 7. Oracle Limitations

1. No idempotency, atomicity, rollback or duplicate-order guarantee exists.
2. JWT claims, expiry, revocation, invalid-token error and formal response status/schema are unspecified.
3. Cart/order ownership and cross-account semantics are not a formal Checkout contract.
4. Extra-property and duplicate-key handling policies are unspecified.
5. Accepted total/order amount is not observable in Checkout response contract; server-derived invariant is conditional on approved observation after success.
6. Checkout response, order display, response headers and sensitive-data policy are not specified.
7. All exploratory observations require Human Audit; none proves a vulnerability at design stage.

## 8. AI provenance

- **Generated by:** AI (OpenAI Codex).
- **Interaction record:** `ai/prompt_log.md` — `HW06-I011`.
- **Artifact review:** `ai/AI_Audit_Report.md` — `ART011`.
- **Human Audit Verdict:** PENDING HUMAN REVIEW for all security risks and test cases.
