---
name: api-test-generation
description: Generate auditable REST API test-design artifacts from specifications, requirements and existing inventories; use for specification-based test generation, coverage gaps and human-audit preparation, not for unauthorized execution or invented contracts.
---

# API Test Generation

Create a traceable test-design package for a REST API while preserving the boundary between specification, observation and student decisions.

## Required input

Obtain an API specification or structured endpoint description, relevant functional/security requirements, known business/state rules, runtime/fixture constraints, and any existing inventory. If a source is absent, record the omission; do not replace it with implementation behavior.

## Workflow

1. Read [test-design techniques](references/test-design-techniques.md), then extract endpoint, parameter, authentication, state and response facts with source references.
2. Build traceability before generation. Create EP/BVA only for evidenced domains/boundaries; generate state, security and schema cases only where their input model exists.
3. Classify every oracle using [oracle rules](references/oracle-classification.md). A missing contract becomes `AMBIGUOUS`, `UNSPECIFIED`, `EXPLORATORY`, or `BLOCKED`, never an invented HTTP code/schema.
4. Validate case independence, assertion observability and duplicate/overlap against the existing inventory. Keep original AI output immutable and create corrections separately.
5. Produce a Human Audit queue according to [Human Audit rules](references/human-audit-rules.md). Only a human may record `VALID`, `INVALID` or `INCOMPLETE` confirmation.
6. Prepare automation definitions only after fixture/setup/verification routes and authorization are available. Use [execution evidence rules](references/execution-evidence-rules.md) before executing any API.

## Required outputs

Use the templates in `templates/` as appropriate: test inventory, traceability, Human Audit queue and execution ledger. Each case requires a unique ID, objective, technique, requirements, preconditions, inputs, expected assertions, oracle classification and source reference.

## Non-negotiable boundaries

- Do not apply a related endpoint's constraints without a source for the target endpoint.
- Do not treat a skipped assertion as PASS, sequential requests as concurrency, or a characterization observation as conformance.
- Do not count setup requests, duplicates or cross-mapped evidence as independent executed cases.
- Do not generate execution evidence, student confirmation, credentials or JWTs. Execute only against explicitly authorized systems and isolated fixtures.
- Do not alter a SUT to make tests pass. Preserve blocked cases and unresolved ambiguities.

## Completion

Finish design only when every generated case has traceability, an honest oracle class, duplicate disposition and a Human Audit state. Finish execution only when every claimed PASS/FAIL has case-specific fixture, request, assertion, actual result and evidence locator.
