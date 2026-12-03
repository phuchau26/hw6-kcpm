# G1.2 — API Specification Analysis

**Homework:** HW06-AI — API Testing

**Scope:** specification analysis only; no test cases or API execution
**Selected APIs:** `POST /api/login`, `POST /api/checkout`, `PUT /api/admin/orders/:id/status`

## 1. Method and source convention

The API specification is the primary source for the contract. The System Requirements Specification (SRS) is used only to identify the selected functional/security requirements and explicit business rules. The current SUT implementation was not inspected for, or used to infer, expected behaviour.

Status labels have the following meaning:

| Label | Meaning |
| --- | --- |
| **SPECIFIED** | The cited document explicitly defines the fact or rule. |
| **AMBIGUOUS** | A document mentions the subject, but omits needed precision or documents conflict. |
| **UNSPECIFIED** | The consulted specification does not define the fact; no expected behaviour is assumed. |

**Source shorthand:** `API Spec` = `eshop-sut/api_specification.md`; `SRS` = `eshop-sut/README.md`; `HW06 brief` = `De/2026.HW06.API Testing_En.pdf`. Line numbers below refer to the current checked-out text files. The brief identifies EShop and instructs students to consult `api_specification.md` for endpoints and SEC-01–SEC-07 (pp. 2–3) and requires one API from each of Pools A, B, and C (p. 3).

## 2. Endpoint verification

| Selected feature | Verified method and endpoint | Status | Primary reference |
| --- | --- | --- | --- |
| Pool A — FR-02 Login | `POST /api/login` | **SPECIFIED** | API Spec lines 23–32; SRS lines 38–44 |
| Pool B — FR-08 Checkout | `POST /api/checkout` | **SPECIFIED** | API Spec lines 110–137; SRS lines 102–108 |
| Pool C — FR-18 Admin order management | `PUT /api/admin/orders/:id/status` | **SPECIFIED** | API Spec lines 171–182; SRS lines 218–222 |

## 3. Contract analysis — `POST /api/login` (FR-02)

### 3.1 API contract table

| Contract item | Analysis | Status | Source |
| --- | --- | --- | --- |
| HTTP method and endpoint | `POST /api/login`. | **SPECIFIED** | API Spec lines 23–24 |
| Business purpose | Login/account-lockout feature; the user enters email and password. | **SPECIFIED** | SRS lines 38–42 |
| Authentication / authorization | The endpoint section does not state whether an Authorization header is required or explicitly state that it is public. A successful login returns a JWT, but that does not formally define its request-authentication rule. | **UNSPECIFIED** | API Spec lines 23–32; SRS line 43 |
| Request headers | No request header is defined. `Content-Type` is not named, although the body is labelled JSON. | **AMBIGUOUS** | API Spec lines 25–31 |
| Path parameters | None are present in the documented route. | **SPECIFIED** | API Spec line 24 |
| Query parameters | None are documented; the specification does not say whether unknown query parameters are rejected or ignored. | **UNSPECIFIED** | API Spec lines 23–32 |
| Request body | A JSON body example contains `email` and `password`. | **SPECIFIED** | API Spec lines 25–31 |
| Field types / requiredness | The example values are JSON strings, but the document does not declare a formal schema, data type, nullable rule, or requiredness for either field. | **AMBIGUOUS** | API Spec lines 25–31 |
| `email` validation | The SRS requires the UI email field to use HTML5 `type="email"`; it does not define equivalent server/API format validation. | **AMBIGUOUS** | SRS line 44 |
| `password` validation | No login-password length, character, or null/blank validation is stated. Password-strength rules in FR-01 concern registration, not this login endpoint. | **UNSPECIFIED** | SRS lines 30–36, 38–44 |
| Failed-login / lockout rule | Every failed login increments the counter by exactly one. Three or more consecutive failures lock the account for 30 seconds in the demo environment; the error must not expose detailed cause. | **SPECIFIED** | SRS lines 40–42 |
| Success response status | `200 OK`. | **SPECIFIED** | API Spec line 32 |
| Success response schema | A JWT `token` and `user` information are returned. Field names other than `token`, types, requiredness, and the `user` object schema are not defined. | **AMBIGUOUS** | API Spec line 32 |
| Error response status/schema | No failure status codes, error-body schema, or lockout response schema is defined. The SRS only requires an appropriate, non-revealing error message. | **UNSPECIFIED** | API Spec line 32; SRS line 42 |
| Preconditions | No formal API preconditions are stated. The feature describes a user entering email and password; account existence/active state and any initial lock-counter state are not specified as contract preconditions. | **AMBIGUOUS** | SRS lines 38–44 |
| Postconditions | On successful login, the response returns JWT token and user information. Resetting a failed-login counter or any other state update after success is not specified. | **AMBIGUOUS** | API Spec line 32; SRS line 43 |

### 3.2 Related requirements and preparation dependencies

| Category | Item | Status | Source |
| --- | --- | --- | --- |
| Functional requirement | FR-02 governs email/password login, exact failed-attempt increment, 3+ consecutive failed-attempt lockout for 30 seconds, token return, and UI email field type. | **SPECIFIED** | SRS lines 38–44 |
| Security requirement | SEC-01 requires passwords not be stored as plaintext; SEC-05 requires parameterized database queries. These are system security requirements, not request/response schemas. | **SPECIFIED** | SRS lines 274–284 |
| Dependency: register an account | `POST /api/register` is documented and can establish a non-default account; its documented JSON example is at the cited location. Whether it is required before every login scenario is not specified. | **SPECIFIED** endpoint / **UNSPECIFIED** necessity | API Spec lines 11–21 |
| Dependency: known account | The SRS documents default Admin and test-user credentials. A separate setup guide documents a different Admin password, so its use needs student confirmation rather than assumption. | **AMBIGUOUS** | SRS lines 21–24; `eshop-sut/setup_guide.md` lines 103–105 |
| Dependency: protected endpoint | `GET /api/users/me` is documented under APIs that require `Authorization: Bearer <token>` and can be used later to prepare/verify use of a returned token; its response contract is not given. | **SPECIFIED** endpoint/header / **UNSPECIFIED** response | API Spec lines 57–74 |

## 4. Contract analysis — `POST /api/checkout` (FR-08)

### 4.1 API contract table

| Contract item | Analysis | Status | Source |
| --- | --- | --- | --- |
| HTTP method and endpoint | `POST /api/checkout`. | **SPECIFIED** | API Spec lines 129–137 |
| Business purpose | The API section labels it “Checkout/Đặt hàng”; FR-08 covers checkout for logged-in users. | **SPECIFIED** | API Spec lines 129–137; SRS lines 102–108 |
| Authentication | Cart & Orders APIs require `Authorization: Bearer <token>`; FR-08 allows only logged-in users to checkout. | **SPECIFIED** | API Spec lines 110–112; SRS line 104 |
| Authorization | The specification requires an authenticated user but does not define ownership/cart identity enforcement, role limits, or the response for an invalid/expired token. | **AMBIGUOUS** | API Spec lines 110–137; SRS line 104 |
| Request headers | `Authorization: Bearer <token>` is explicitly required. `Content-Type` is not named although a JSON body is shown. | **SPECIFIED** Authorization / **AMBIGUOUS** Content-Type | API Spec lines 110–112, 129–137 |
| Path parameters | None are present in the documented route. | **SPECIFIED** | API Spec line 130 |
| Query parameters | None are documented; acceptance/rejection of query parameters is not defined. | **UNSPECIFIED** | API Spec lines 129–137 |
| Request body | A JSON example lists `total_amount` and `shipping_address`. | **SPECIFIED** | API Spec lines 131–137 |
| Field types / requiredness | The examples show a JSON number for `total_amount` and a JSON string for `shipping_address`; neither formal types nor requiredness/nullability are stated. | **AMBIGUOUS** | API Spec lines 131–137 |
| `total_amount` rule | The API example sends `total_amount`, while FR-08 says the backend recalculates the total from the cart and does not accept client-sent `total_amount`. The specification does not resolve whether the field must be omitted, may be sent and ignored, or is otherwise handled. | **AMBIGUOUS** | API Spec lines 131–137; SRS lines 105–107 |
| `shipping_address` validation | No format, length, requiredness, or ownership/default-address rule is defined for this API. | **UNSPECIFIED** | API Spec lines 129–137; SRS lines 102–108 |
| Success response status/schema | No success status code or response body is defined. | **UNSPECIFIED** | API Spec lines 129–137 |
| Error response status/schema | No error status code or response schema is defined. | **UNSPECIFIED** | API Spec lines 129–137 |
| Preconditions | A valid logged-in user is required. A cart is referenced as the source of the recalculated total, but the specification does not explicitly state that it must be non-empty or define any other checkout preconditions. | **SPECIFIED** authentication / **AMBIGUOUS** cart precondition | SRS lines 104–107 |
| Postconditions | After successful checkout, the cart is cleared. The order object, initial order status, inventory effects, and coupon effects are not defined by this API contract. | **SPECIFIED** cart cleared / **UNSPECIFIED** remaining effects | SRS line 108; API Spec lines 129–137 |

### 4.2 Related requirements and preparation dependencies

| Category | Item | Status | Source |
| --- | --- | --- | --- |
| Functional requirement | FR-08 requires authentication, automatic total from cart, no acceptance of client-supplied `total_amount`, and cart clearing after success. | **SPECIFIED** | SRS lines 102–108 |
| Security requirement | SEC-02 requires valid JWT for security-sensitive APIs. The API’s own Cart & Orders heading also requires Bearer token. | **SPECIFIED** | SRS lines 274–280; API Spec lines 110–112 |
| Dependency: login | `POST /api/login` supplies the JWT token referenced by the required Bearer header. | **SPECIFIED** | API Spec lines 23–32, 110–112 |
| Dependency: cart | `POST /api/cart` documents a product object (`id`, `name`, `price`, `quantity`); `GET /api/cart` retrieves the cart. The API document does not define their response schemas or say a cart must be non-empty for checkout. | **SPECIFIED** endpoints/body / **UNSPECIFIED** checkout emptiness rule | API Spec lines 114–127 |
| Dependency: product data | `GET /api/products` and `GET /api/products/:id` are documented sources for product information; the checkout specification does not prescribe which one must be used. | **SPECIFIED** endpoints / **UNSPECIFIED** necessity | API Spec lines 80–85 |
| Optional related dependency: coupon | `POST /api/apply-coupon` documents coupon calculation, while FR-09 describes its conditions. Neither source specifies how a coupon result is passed to `POST /api/checkout`. | **AMBIGUOUS** | API Spec lines 151–163; SRS lines 110–126 |

## 5. Contract analysis — `PUT /api/admin/orders/:id/status` (FR-18)

### 5.1 API contract table

| Contract item | Analysis | Status | Source |
| --- | --- | --- | --- |
| HTTP method and endpoint | `PUT /api/admin/orders/:id/status`. | **SPECIFIED** | API Spec lines 179–182 |
| Business purpose | Update a system-wide order’s status. FR-18 permits Admin to transition order state under the FR-10 state machine. | **SPECIFIED** | API Spec lines 179–182; SRS lines 218–222 |
| Authentication | All Admin APIs require `Authorization: Bearer <token>`. | **SPECIFIED** | API Spec lines 171–173 |
| Authorization | Account must have Admin permission; FR-12 requires a valid JWT and `role = 'admin'` in the token for all `/api/admin/*` APIs. | **SPECIFIED** | API Spec lines 171–173; SRS lines 174–179 |
| Request headers | `Authorization: Bearer <token>` is required. `Content-Type` is not named although a JSON body is shown. | **SPECIFIED** Authorization / **AMBIGUOUS** Content-Type | API Spec lines 171–182 |
| Path parameters | The route explicitly contains `:id`; the parameter name is `id` and a path segment is required by that route template. Its type, format, range, existence rule, and error response are not defined. | **SPECIFIED** name/presence / **UNSPECIFIED** constraints | API Spec line 181 |
| Query parameters | None are documented; acceptance/rejection is not defined. | **UNSPECIFIED** | API Spec lines 179–182 |
| Request body | A JSON example contains `status: "confirmed"`. | **SPECIFIED** | API Spec line 182 |
| `status` domain | The API explicitly lists `pending`, `confirmed`, `shipping`, `delivered`, and `canceled`. | **SPECIFIED** | API Spec line 182 |
| `status` type / requiredness | The example establishes a string literal, but formal type and requiredness/nullability are not declared. | **AMBIGUOUS** | API Spec line 182 |
| State-transition constraints | `pending → confirmed → shipping → delivered`; `pending → canceled` and `confirmed → canceled`; `delivered` and `canceled` are final. Invalid transitions must return an error with an appropriate message. | **SPECIFIED** | SRS lines 141–162 |
| Shipping cancellation | The SRS says a user cannot cancel at `shipping`, only Admin can, but the transition diagram shows cancellation arrows only from `pending` and `confirmed`. Whether this endpoint may change `shipping → canceled` is therefore unresolved. | **AMBIGUOUS** | SRS lines 145–162 |
| Success response status/schema | No success status code or response schema is defined. | **UNSPECIFIED** | API Spec lines 179–182 |
| Error response status/schema | Invalid state changes must return an appropriate error message, but no HTTP status, error structure, or wording is defined. For invalid IDs/authorization failures, no response contract is given. | **AMBIGUOUS** / **UNSPECIFIED** | SRS line 162; API Spec lines 171–182 |
| Preconditions | Valid JWT, Admin role, a route `id`, and a state change consistent with FR-10 are required. Order existence and the precise initial state are not formally stated as preconditions. | **SPECIFIED** access/state-rule / **AMBIGUOUS** order-state setup | API Spec lines 171–182; SRS lines 141–162, 174–179, 218–222 |
| Postconditions | Under a valid transition, the intended order-state change is the operation’s stated purpose. Other side effects and response representation are not defined. | **AMBIGUOUS** | API Spec lines 179–182; SRS lines 218–222 |

### 5.2 Related requirements and preparation dependencies

| Category | Item | Status | Source |
| --- | --- | --- | --- |
| Functional requirement | FR-18 requires Admin order management under the FR-10 state machine. It also requires safe display of a shipping address, which is a UI display rule rather than an API response schema. | **SPECIFIED** | SRS lines 218–222 |
| Functional requirement | FR-10 defines five states, valid transitions, final states, and invalid-transition error-message requirement. | **SPECIFIED** | SRS lines 141–162 |
| Security requirements | SEC-02 requires valid JWT; SEC-03 requires Admin role checking. SEC-04 requires safe UI display of user input and SEC-05 parameterized database queries; the latter two are system rules, not endpoint response contracts. | **SPECIFIED** | SRS lines 274–284 |
| Dependency: Admin login | `POST /api/login` documents JWT token return. The Admin API requires a token and Admin account. | **SPECIFIED** | API Spec lines 23–32, 171–173; SRS lines 174–179 |
| Dependency: obtain an order ID | `GET /api/admin/orders` is documented and can identify existing orders. No response schema is supplied. | **SPECIFIED** endpoint / **UNSPECIFIED** response | API Spec lines 179–181 |
| Dependency: create controlled order state | `POST /api/checkout` is the documented order-placement endpoint; `POST /api/cart` and login are upstream preparation endpoints. The initial state created by checkout is not explicitly stated. | **SPECIFIED** endpoints / **UNSPECIFIED** initial state | API Spec lines 23–32, 114–137 |

## 6. Consolidated specification gaps and conflicts

The following are questions for clarification, not assumed expected behaviour:

1. **Checkout `total_amount` contradiction:** API Spec lines 131–137 shows it in the request body; SRS lines 105–107 says the backend must not accept it. Clarify whether it is forbidden, optional-and-ignored, or retained for another purpose.
2. **Response contracts:** none of Checkout or Admin status update defines success/error HTTP statuses or response schemas; Login defines only `200` and a high-level token/user response.
3. **Formal parameter schemas:** requiredness, nullability, length, and formal JSON types are missing for all selected API request fields. `:id` has no declared type/range/existence contract.
4. **Content type:** the selected endpoints show JSON bodies but do not explicitly require `Content-Type: application/json`.
5. **Login failures:** authentication-failure and lockout status codes/schema, the exact counter scope/reset rule, and account-state preconditions are absent.
6. **Checkout preconditions/effects:** non-empty cart policy, shipping-address validation, order response/initial status, inventory effects, and how coupon results integrate with checkout are absent.
7. **Admin transition edge:** SRS lines 145–162 leaves `shipping → canceled` unclear because its prose names Admin while the diagram omits the transition.
8. **Default Admin credential conflict:** SRS line 23 and setup guide line 105 list conflicting Admin-password values. Values are redacted from this submission; confirm directly in the permitted SUT setup source before using either as test setup data.

## 7. Dependency list for later test preparation

This is a preparation map only; it does not prescribe execution steps or create data.

| Target API | Documented dependencies | Purpose in later preparation | Source |
| --- | --- | --- | --- |
| Login | `POST /api/register`; documented default accounts; `GET /api/users/me` | Establish/identify account state; subsequently use a returned token with a protected endpoint. | API Spec lines 11–32, 57–74; SRS lines 21–24 |
| Checkout | `POST /api/login`; `GET/POST /api/cart`; optionally `GET /api/products` or `GET /api/products/:id`; optional coupon endpoint | Obtain Bearer token and a cart; product/coupon relationships need clarification where not specified. | API Spec lines 80–85, 110–163 |
| Admin status update | Admin login; `GET /api/admin/orders`; checkout/cart/login chain if a controlled order/state is needed | Obtain Admin token and target order ID; create an order only if permitted by the clarified state setup. | API Spec lines 23–32, 114–137, 171–182; SRS lines 141–162, 174–179 |

## 8. Scope boundary

This document is G1.2 analysis. It intentionally contains no generated test cases, expected results beyond stated specification, HTTP execution, test data, screenshots, Newman/Postman output, or bug claims.
