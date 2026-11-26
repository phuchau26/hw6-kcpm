# HW06 AI recording policy

## Record layers

| Record | Update condition | Required content |
|---|---|---|
| `ai/prompt_log.md` | Every permitted AI interaction used for HW06 | Tool/model when known, actual timestamp or `Not available`, verbatim prompt/final response with marked privacy redactions, affected paths, review status |
| `ai/AI_Audit_Report.md` | AI materially creates or changes a direct submission artifact | Artifact ID, prompt/output reference, pending or student verdict, evidence-based rationale, correction |
| `ai/AI-02_AI_Audit_Report_Working.docx` | Same gate as Markdown audit when the AI-02 form is maintained | Same logical Artifact ID and values as Markdown audit |
| Disclosure record | A new AI tool or materially changed AI-use scope | Tool and affected HW06 stages/artifacts |
| `ai/AI_Critique.md` | Mandatory critique requested after real work | Student-reviewed, 200–300-word critique grounded in actual results |

## Qualifying artifacts for the AI Audit gate

Use one `ART###` record for a logical artifact such as:

- Load, Stress, Spike, or soak-test design; CSV test-data design; endpoint/data-flow mapping; reset runbook.
- Raw-result analysis, misinterpretation review, optimization feasibility assessment, main report, README/self-assessment, test summary, issue report, or supporting evidence index.
- Continuous performance-testing proposal, flowchart, submitted Agent Skill, or substantive AI-compliance artifact.

Advice-only answers, read-only inspection, non-substantive file moves, routine Git commands, build caches, and routine additions to the existing prompt log do not qualify by themselves.

## Verdict ownership and authenticity

Only the student may set `VALID`, `INVALID`, or `INCOMPLETE`; otherwise use `PENDING HUMAN REVIEW`. Reasoning must cite an actual assignment requirement, SUT source/observation, raw run data, or reproducible evidence. Do not invent citations, metrics, test executions, resource captures, videos, defects, Git history, or student reviews.

## Privacy and secrets

Never place passwords, JWTs, API keys, unmasked contact data, or other sensitive inputs in AI records. Privacy redaction overrides verbatim copying: mark the redaction and preserve unredacted data only in a student-controlled location if allowed. Do not send secrets to an AI tool.

## AI-02 column mapping

| Column | Content |
|---|---|
| Prompt + Tool | Artifact ID, tool/model, time, and prompt or precise interaction reference |
| AI Output | Changed artifact paths, concise description, and full-output interaction reference |
| Verdict | Student verdict or `PENDING HUMAN REVIEW` |
| Reasoning | Evidence-backed basis or a clear pending-review statement |
| Student Fix | Student correction or `None recorded yet` |
