# G1.3 — Business Rules & Security Analysis

**Homework:** HW06-AI — API Testing

**Scope:** specification analysis only; no test case, execution, test data, result, or evidence.

**Baseline:** G1.2 at commit `51d28f0`.

## 1. Method and sources

This document inherits the endpoint-contract analysis in [api_specification_analysis.md](api_specification_analysis.md). It treats `eshop-sut/api_specification.md` as the primary API contract and `eshop-sut/README.md` as the SRS for functional, state, and security rules. `eshop-sut/setup_guide.md` is used only to record the documented Admin-credential conflict. No implementation source was read or used as an oracle.

| Label | Meaning |
| --- | --- |
| **SPECIFIED** | An explicit rule/fact in a cited document. |
| **AMBIGUOUS** | Mentioned but insufficiently precise, or conflicting across documents. |
| **UNSPECIFIED** | Not defined in the consulted specification; no behaviour is assumed. |

Source shorthand: **API Spec** = `eshop-sut/api_specification.md`; **SRS** = `eshop-sut/README.md`; **Setup guide** = `eshop-sut/setup_guide.md`.

## 2. Business Rules Matrix

### 2.1 `POST /api/login` — FR-02

| Rule ID | Rule / constraint / invariant | Classification | Source |
| --- | --- | --- | --- |
| LOG-BR-01 | Login accepts the documented JSON fields `email` and `password`; the formal type, requiredness, blank/null handling, and API-side email-format validation are not defined. | **AMBIGUOUS** | API Spec lines 23–32; SRS lines 38–44 |
| LOG-BR-02 | Each failed login increases the failed-attempt counter by exactly one. | **SPECIFIED** | SRS line 41 |
| LOG-BR-03 | Three or more consecutive failed logins temporarily lock the account for 30 seconds in the demo environment. | **SPECIFIED** | SRS line 42 |
| LOG-BR-04 | A lockout/failure message must be appropriate and must not reveal detailed cause. Its HTTP code, response schema, and wording are not defined. | **SPECIFIED** message principle / **UNSPECIFIED** contract detail | SRS line 42; API Spec line 32 |
| LOG-BR-05 | A successful login returns JWT token and user information; `200 OK` is documented. The `user` schema and any token claims/expiry are not. | **SPECIFIED** high-level success / **AMBIGUOUS** schema | API Spec line 32; SRS line 43 |
| LOG-BR-06 | The returned token is to be sent in `Authorization: Bearer <token>` on authenticated requests. | **SPECIFIED** | SRS line 43 |
| LOG-BR-07 | Resetting failed attempts after a successful login, lock-expiry unlock behaviour, and whether attempts during lockout mutate the counter are not defined. | **UNSPECIFIED** | SRS lines 40–43 |
| LOG-BR-08 | Passwords must not be stored in plaintext; queries must use parameterized form. These are integrity/security invariants, not a response contract. | **SPECIFIED** | SRS lines 278, 282 |

**State/data impact:** failed-attempt counter and lock state are explicitly changed on failed authentication; a JWT is issued on success. The specification does not define persistence effects after successful authentication beyond token return.

### 2.2 `POST /api/checkout` — FR-08

| Rule ID | Rule / constraint / invariant | Classification | Source |
| --- | --- | --- | --- |
| CHK-BR-01 | Only a logged-in user may checkout; the Cart & Orders API section requires `Authorization: Bearer <token>`. | **SPECIFIED** | SRS line 104; API Spec lines 110–112 |
| CHK-BR-02 | The API example contains `total_amount` and `shipping_address`, but their formal types, requiredness, nullability, and address constraints are not defined. | **AMBIGUOUS** | API Spec lines 129–137 |
| CHK-BR-03 | The payable total must be calculated from the cart by the backend. The client must not be able to set the accepted total. | **SPECIFIED** | SRS lines 105–107 |
| CHK-BR-04 | API Spec shows client `total_amount`; SRS says the backend must not accept client `total_amount`. The required request shape and whether the supplied field is rejected or ignored are unresolved. | **AMBIGUOUS** | API Spec lines 131–137; SRS lines 105–107 |
| CHK-BR-05 | After successful checkout, the cart is cleared. Therefore a successful checkout must not leave the pre-checkout cart contents intact. | **SPECIFIED** | SRS line 108 |
| CHK-BR-06 | The SRS requires the checkout UI to show the products being ordered. This is a UI requirement, not a checkout response schema. | **SPECIFIED** UI rule / **UNSPECIFIED** API response | SRS line 106; API Spec lines 129–137 |
| CHK-BR-07 | Whether checkout requires a non-empty cart, creates an order, assigns an initial order state, changes stock, or applies a coupon is not defined in this API contract. | **UNSPECIFIED** | API Spec lines 129–137; SRS lines 102–108 |
| CHK-BR-08 | Any database query involved in checkout must be parameterized. | **SPECIFIED** system invariant | SRS line 282 |

**State/data impact:** Cart contents must change to cleared after success. Server-derived total is an integrity invariant. All other claimed effects (order creation, initial status, stock/coupon mutation, failure atomicity) are intentionally not assumed.

### 2.3 `PUT /api/admin/orders/:id/status` — FR-10 / FR-18

| Rule ID | Rule / constraint / invariant | Classification | Source |
| --- | --- | --- | --- |
| ORD-BR-01 | The endpoint is an Admin API: a valid JWT and `role = 'admin'` in the token are required. | **SPECIFIED** | API Spec lines 171–182; SRS lines 174–179; SRS lines 279–280 |
| ORD-BR-02 | Path parameter `id` is part of the route, but type, range, existence, and error contract are not defined. | **UNSPECIFIED** constraints | API Spec line 181 |
| ORD-BR-03 | The body documents `status`, with the value set `pending`, `confirmed`, `shipping`, `delivered`, `canceled`; its formal requiredness/null handling is not defined. | **SPECIFIED** value set / **AMBIGUOUS** schema | API Spec line 182 |
| ORD-BR-04 | Admin status changes must follow FR-10: `pending → confirmed → shipping → delivered`, with cancellation shown from `pending` and `confirmed`. | **SPECIFIED** | SRS lines 141–156, 220–221 |
| ORD-BR-05 | `delivered` and `canceled` are final: no outgoing transition is allowed. | **SPECIFIED** invariant | SRS lines 158–160 |
| ORD-BR-06 | Every invalid state transition must return an error with an appropriate message; status code/schema/message text are not defined. | **SPECIFIED** error principle / **UNSPECIFIED** response contract | SRS line 162; API Spec lines 179–182 |
| ORD-BR-07 | SRS prose says only Admin may act when an order is `shipping`; the diagram gives no `shipping → canceled` edge. This endpoint's cancellation behaviour from `shipping` is unresolved. | **AMBIGUOUS** | SRS lines 145–162 |
| ORD-BR-08 | Shipping address must be safely displayed, without HTML rendering. This is a display/security invariant, not a PUT response schema. | **SPECIFIED** UI rule / **UNSPECIFIED** response | SRS line 222; SRS line 281 |
| ORD-BR-09 | Database queries must use parameterized form. | **SPECIFIED** system invariant | SRS line 282 |

**State/data impact:** a valid transition changes the existing order's status. Final states remain immutable. Persistence, audit history, notification, inventory/refund effects, and the response representation are not specified.

## 3. State Transition Analysis

### 3.1 Login failed-attempt and lockout model

`n` denotes the documented consecutive failed-attempt count. The SRS defines increments and the threshold, but not a formal state machine. The table therefore keeps post-lock and success-reset details unresolved.

| Current state | Event/action | Guard condition | Next state | Classification | Specification reference |
| --- | --- | --- | --- | --- | --- |
| Available, `n = 0..1` | Failed login | Credentials are unsuccessful | Available, `n + 1` | **VALID** | SRS line 41 |
| Available, `n = 2` | Failed login | Credentials are unsuccessful | Locked for 30 seconds; counter value after entering lock not stated | **VALID** lock / **UNSPECIFIED** counter representation | SRS lines 41–42 |
| Available | Successful login | Credentials accepted | JWT returned; failed-attempt reset state not stated | **VALID** token issuance / **UNSPECIFIED** reset | SRS line 43; API Spec line 32 |
| Locked | Login request during lock | Account remains in temporary lock | Response/attempt-counter behaviour not stated | **UNSPECIFIED** | SRS line 42 |
| Locked | 30 seconds elapse | Temporary lock duration ends | Whether account becomes available and what `n` becomes are not stated | **AMBIGUOUS** | SRS line 42 |
| Available, `n ≥ 3` | Any normal authentication transition | The account should already be locked by LOG-BR-03 | Not a separately defined state/transition | **UNSPECIFIED** | SRS lines 41–42 |

### 3.2 Checkout cart and order-creation model

The SRS specifies only cart clearing after a successful checkout. It does not define a complete API-level cart-state or order-creation state machine.

| Current state | Event/action | Guard condition | Next state | Classification | Specification reference |
| --- | --- | --- | --- | --- | --- |
| Authenticated user with cart | Successful checkout | Logged-in user; other cart validity conditions not stated | Cart cleared | **VALID** | SRS lines 104–108 |
| Unauthenticated user | Checkout attempt | No logged-in user / no documented required Bearer token | No behaviour/status defined; checkout is not permitted by FR-08 | **INVALID** action / **UNSPECIFIED** response | SRS line 104; API Spec lines 110–112 |
| Empty cart | Checkout attempt | Cart is empty | Result not stated | **UNSPECIFIED** | SRS lines 102–108 |
| Authenticated user with cart | Client submits `total_amount` | API example includes field; backend must not accept client-supplied total | Reject versus ignore-and-recalculate is not stated | **AMBIGUOUS** | API Spec lines 131–137; SRS lines 105–107 |
| Any cart | Unsuccessful checkout | Failure reason | Cart retention/rollback, order effects, and response not stated | **UNSPECIFIED** | API Spec lines 129–137; SRS lines 102–108 |
| Cart state after success | Repeat identical checkout request | Same request replay | Idempotency/duplicate-order handling is not stated | **UNSPECIFIED** | API Spec lines 129–137 |

### 3.3 Admin Order Status — FR-10 / FR-18 state table

This table covers the target state values listed for the endpoint. A state change not drawn by FR-10 is invalid unless marked ambiguous. A no-op (same-state) request is not a defined transition.

| Current state | Event/action (`status`) | Guard condition | Next state | Classification | Specification reference |
| --- | --- | --- | --- | --- | --- |
| `pending` | Admin confirms (`confirmed`) | Valid JWT + Admin role | `confirmed` | **VALID** | SRS lines 145–156, 174–179, 220–221 |
| `pending` | User/Admin cancels (`canceled`) | Cancellation transition shown | `canceled` | **VALID** | SRS lines 150–155 |
| `pending` | Target `shipping`, `delivered`, or `pending` | Not an edge in FR-10 (same-state no-op not defined) | No transition | **INVALID** / **UNSPECIFIED** no-op | SRS lines 143–162 |
| `confirmed` | Admin ships (`shipping`) | Valid JWT + Admin role | `shipping` | **VALID** | SRS lines 145–156, 174–179, 220–221 |
| `confirmed` | User/Admin cancels (`canceled`) | Cancellation transition shown | `canceled` | **VALID** | SRS lines 150–155 |
| `confirmed` | Target `pending`, `delivered`, or `confirmed` | Not an edge in FR-10 (same-state no-op not defined) | No transition | **INVALID** / **UNSPECIFIED** no-op | SRS lines 143–162 |
| `shipping` | Admin completes (`delivered`) | Valid JWT + Admin role | `delivered` | **VALID** | SRS lines 145–156, 174–179, 220–221 |
| `shipping` | Admin cancels (`canceled`) | Prose reserves operation to Admin; diagram omits edge | Unresolved | **AMBIGUOUS** | SRS lines 145–162 |
| `shipping` | Target `pending`, `confirmed`, or `shipping` | Not an edge in FR-10 (same-state no-op not defined) | No transition | **INVALID** / **UNSPECIFIED** no-op | SRS lines 143–162 |
| `delivered` | Any distinct target state | `delivered` is final | No transition | **INVALID** | SRS lines 158–162 |
| `delivered` | Target `delivered` | No no-op semantics specified | Unresolved | **UNSPECIFIED** | SRS lines 158–162 |
| `canceled` | Any distinct target state | `canceled` is final | No transition | **INVALID** | SRS lines 158–162 |
| `canceled` | Target `canceled` | No no-op semantics specified | Unresolved | **UNSPECIFIED** | SRS lines 158–162 |

For all **INVALID** transitions, FR-10 requires an error with an appropriate message. It does not specify status code, body schema, or exact wording (SRS line 162).

## 4. Security Requirements Mapping

### 4.1 Status legend

- **APPLICABLE**: the official SEC rule directly governs the API/use case or a data operation it necessarily performs.
- **NOT APPLICABLE**: the SEC rule explicitly concerns another feature and no selected-API link is stated.
- **AMBIGUOUS**: the SEC rule is system-wide but the API contract does not establish enough endpoint-specific detail.

### 4.2 SEC-01 through SEC-07

| Security requirement | Login | Checkout | Admin update order status | Source and rationale |
| --- | --- | --- | --- | --- |
| **SEC-01** Passwords are not stored plaintext | **APPLICABLE** — login handles password credentials; storage conformance remains a system invariant, not response behaviour. | **NOT APPLICABLE** — no password field/rule is specified for checkout. | **NOT APPLICABLE** — no password field/rule is specified for status update. | SRS line 278; Login credential fields: API Spec lines 25–31 |
| **SEC-02** Security-sensitive APIs require valid JWT | **AMBIGUOUS** — API/SRS say success returns JWT, but do not label login as exempt or define incoming JWT need. | **APPLICABLE** — Bearer token and logged-in user are explicitly required. | **APPLICABLE** — all Admin APIs require Bearer token/valid JWT. | SRS line 279; API Spec lines 23–32, 110–112, 171–173 |
| **SEC-03** Admin API verifies `role = 'admin'` | **NOT APPLICABLE** — not an Admin route. | **NOT APPLICABLE** — selected route is not `/api/admin/*`; no Admin role rule is stated. | **APPLICABLE** — it is an Admin route and FR-12 explicitly requires Admin role in token. | SRS line 280; SRS lines 174–179 |
| **SEC-04** Escape user input on UI display | **AMBIGUOUS** — user information may be returned but no display contract is defined. | **AMBIGUOUS** — `shipping_address` is user input but no relevant display step/response is specified. | **APPLICABLE** — FR-18 expressly requires safe shipping-address display. | SRS line 281; SRS line 222; API Spec lines 129–137, 179–182 |
| **SEC-05** Parameterized database queries | **APPLICABLE** — applies to login data lookup/processing as a system security invariant. | **APPLICABLE** — applies to checkout data processing as a system security invariant. | **APPLICABLE** — applies to order ID/status processing as a system security invariant. | SRS line 282; it defines an implementation-wide query rule, not an HTTP schema. |
| **SEC-06** Profile update cannot change `role` | **NOT APPLICABLE** — applies to profile update. | **NOT APPLICABLE** — no profile-update field. | **NOT APPLICABLE** — no profile-update field. | SRS line 283; profile scope SRS lines 62–67 |
| **SEC-07** Reset OTP entropy/expiry/single use | **NOT APPLICABLE** — applies to password reset, not login. | **NOT APPLICABLE** — no OTP feature. | **NOT APPLICABLE** — no OTP feature. | SRS line 284; reset scope SRS lines 46–60 |

### 4.3 Official requirements vs supplementary security-risk analysis

The following are **risks for later test-design review**, not extra requirements or claimed SUT defects. Only SEC/FR items cited above are official expected behaviour.

| API | Risk | Official basis, if any | Analysis boundary |
| --- | --- | --- | --- |
| Login | Authentication bypass / weak credential handling | FR-02 lockout and JWT return; SEC-01/SEC-05 | Exact failure response, token expiry, and lock reset are not specified. |
| Login | SQL injection via credential input | SEC-05 | Parameterization is official; no response/status or attack outcome is assumed. |
| Login | Replay of failed login requests can affect lockout count | FR-02 counter increment | No nonce/rate-limit/replay rule is specified; this is supplementary risk only. |
| Checkout | Missing/invalid authentication or user/cart ownership (IDOR) | Bearer token and login required by FR-08/API Spec | Ownership enforcement and invalid-token response are not specified. |
| Checkout | Price tampering / business-logic bypass | FR-08 server recalculation and no acceptance of client total | Reject vs ignore semantics remain ambiguous; no expected HTTP result is set. |
| Checkout | Replay could create duplicate effects | None | Idempotency/request-key/duplicate-order rule is unspecified. |
| Checkout | SQL injection through address/input | SEC-05 | Only parameterization is official; input schema/outcome are unspecified. |
| Admin status update | Privilege escalation | SEC-02/SEC-03 and FR-12 | Valid JWT plus `role = 'admin'` are official; token claims/error response are not specified. |
| Admin status update | State-machine / business-logic bypass | FR-10/FR-18 | Valid and final-state rules are official; `shipping → canceled` is unresolved. |
| Admin status update | IDOR / arbitrary order selection | Admin may view all orders under FR-18 | Admin scope is broad; ID type/existence/error contract is unspecified. |
| Admin status update | SQL injection via `id`/`status` | SEC-05 | Parameterization is official; input-format and HTTP behaviour are unspecified. |
| Admin status update | Replay/no-op update | None | Idempotency and same-state semantics are unspecified. |

## 5. Specification Ambiguity Register and student decisions

The register retains all G1.2 gaps. The first five are the priority review decisions requested for G1.3.

| ID | Decision needed from student/instructor | Why it remains unresolved | Source |
| --- | --- | --- | --- |
| AMB-G13-01 | Does checkout **reject** a client-sent `total_amount`, or accept the JSON member but **ignore** it and recalculate? | API Spec includes the member; FR-08 says backend must not accept its value. These are materially different contracts. | API Spec lines 131–137; SRS lines 105–107 |
| AMB-G13-02 | What are the response status codes and JSON schemas for success and each failure of Checkout/Admin update/Login lockout? | The documents do not define them. No status/schema has been invented here. | API Spec lines 23–32, 129–137, 179–182; SRS line 162 |
| AMB-G13-03 | Which request fields are required, nullable, constrained, and what is `:id`'s type/range? | Examples are supplied without formal JSON Schema/OpenAPI-style constraints. | API Spec lines 25–31, 131–137, 181–182 |
| AMB-G13-04 | Is `shipping → canceled` legal through the Admin status endpoint? | FR-10 prose reserves a shipping cancellation action to Admin, while its diagram omits the edge. It is not assumed valid or invalid. | SRS lines 145–162 |
| AMB-G13-05 | Which documented Admin credential is correct for setup? | SRS and setup guide list conflicting Admin-password values; values are redacted from this submission. | SRS line 23; Setup guide lines 103–105 |
| AMB-G13-06 | On successful login, is failed-attempt count reset? What occurs during/after lock expiry? | Counter increment/threshold/duration are stated, but reset and locked-request transition details are absent. | SRS lines 40–43 |
| AMB-G13-07 | Must checkout cart be non-empty, and what happens on failure/replay? | Only successful cart clearing is explicitly specified. | SRS lines 102–108 |
| AMB-G13-08 | Does checkout create an order, what is its initial state, and what are stock/coupon effects? | No endpoint response/postcondition defines these effects. | API Spec lines 129–137; SRS lines 102–108 |
| AMB-G13-09 | What are same-state update semantics (`pending → pending`, etc.)? | FR-10 defines state changes, not no-op update requests. | SRS lines 141–162 |
| AMB-G13-10 | How are token expiry, invalid-token errors, ownership controls, and replay/idempotency handled? | Required Bearer/Admin checks are stated; detailed HTTP and replay/ownership contracts are not. | API Spec lines 110–112, 171–173; SRS lines 174–179, 279–280 |

## 6. Traceability summary

| Selected API | Business-rule IDs | State table | Official security mapping |
| --- | --- | --- | --- |
| `POST /api/login` | LOG-BR-01 to LOG-BR-08 | §3.1 | SEC-01, SEC-02, SEC-05 (§4) |
| `POST /api/checkout` | CHK-BR-01 to CHK-BR-08 | §3.2 | SEC-02, SEC-04, SEC-05 (§4) |
| `PUT /api/admin/orders/:id/status` | ORD-BR-01 to ORD-BR-09 | §3.3 | SEC-02, SEC-03, SEC-04, SEC-05 (§4) |

## 7. Scope boundary

This G1.3 deliverable stops at rules/security analysis. It neither generates test cases nor executes APIs, changes the SUT, produces test data, asserts implementation behaviour, or creates execution evidence.
