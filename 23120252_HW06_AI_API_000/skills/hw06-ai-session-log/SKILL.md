---
name: hw06-ai-session-log
description: Maintain honest, auditable AI records for HW06 API Testing work, including prompt logging and the required AI Audit artifact gate. Use for AI-assisted HW06 work; exclude secrets, hidden reasoning, tool traces, fabricated execution evidence, and interactions the student explicitly excludes from logging.
---

# HW06 AI Session Log

Maintain the records under `ai/` from the HW06 submission root. Before updating any record, read [the recording policy](references/recording-policy.md).

## Apply the appropriate mode

Use only the mode the student requested. Planning does not authorize a load test, a SUT change, a GitHub post, or a result claim.

| Mode | Inputs | Required handling |
|---|---|---|
| Planning / preparation | Approved scope, endpoint contract, environment facts | Preserve source facts and mark unverified choices `TODO` or `PENDING`; do not manufacture plans or test data. |
| Test design | Workflow, actual API contract, data/reset constraints | Keep Load, Stress, and Spike plans distinct; identify human corrections to AI advice and preserve the actual final plan. |
| Execution / evidence | Student-authorized run, raw outputs, monitor/hardware capture | Reference real `.jtl`/k6 output, HTML reports, and evidence paths only. Missing or ambiguous material remains `PENDING`. |
| Result analysis | Complete raw logs and measured metrics | Cite raw values for every conclusion and each AI misinterpretation; distinguish feasible optimization from unsupported recommendation. |
| Packaging / audit | Final artifacts and real Git history | Reconcile Markdown, LaTeX/PDF, evidence, audit, README, and commit log. Do not invent commits, timestamps, or review outcomes. |

## Record interactions when permitted

If the student says not to log an interaction, do not add it to `ai/prompt_log.md`, AI Audit, disclosure, or derivative records. Otherwise, after the work is complete, append exactly one chronological entry to `ai/prompt_log.md`:

- use the next `HW06-I###` ID;
- record the known tool/model and actual `Asia/Saigon (UTC+07:00)` timestamp, or `Not available`;
- copy the user prompt and final user-visible response verbatim, excluding system/developer instructions, hidden reasoning, commentary, and tool traces;
- redact credentials, JWTs, personal/contact data, and other sensitive material; label every redaction;
- identify affected paths and the human-review state.

Draft the final response before creating this entry so the response in the log is identical to the sent response, subject only to the required redactions. Do not alter older entries except to correct a demonstrated transcription error and document that correction.

## Apply the AI Audit gate

Every permitted interaction goes in the prompt log. Add or update one `ART###` row in `ai/AI_Audit_Report.md` only when AI creates or materially changes a direct submission artifact. Use `PENDING HUMAN REVIEW` until the student explicitly chooses `VALID`, `INVALID`, or `INCOMPLETE`.

For a qualifying artifact:

1. Record one logical artifact row, even when it has multiple files.
2. If a DOCX audit form is required, create `ai/AI-02_AI_Audit_Report_Working.docx` by copying `ai/forms/AI-02_AI_Audit_Report_En.docx` unchanged; never modify the source form.
3. Update the matching `ART###` row in the working DOCX with `scripts/update_ai02.ps1`.
4. When a new AI tool or a materially new declared AI-use scope appears, update the disclosure record. Do not rewrite disclosure for routine follow-ups.

Do not create the mandatory 200–300-word AI Critique from routine logs; write it only on request and ground it in verified HW06 evidence.

## Update the official working form

Run from the HW06 submission root:

```powershell
powershell -ExecutionPolicy Bypass -File skills/hw06-ai-session-log/scripts/update_ai02.ps1 `
  -AuditDocx ai/AI-02_AI_Audit_Report_Working.docx `
  -ArtifactId ART001 `
  -PromptTool "Tool/model and timestamp; prompt log reference" `
  -AiOutput "Changed artifact paths and final-output reference" `
  -Verdict "PENDING HUMAN REVIEW" `
  -Reasoning "Awaiting verification against the assignment, source data, or run evidence" `
  -StudentFix "None recorded yet"
```

## Verify before handoff

- Exactly one permitted prompt-log entry exists for the finished interaction.
- Markdown fences/tables remain valid and prompt/final response agree subject to marked redactions.
- Audit rows and working DOCX use the same Artifact ID, if the audit gate applied.
- Report affected files, whether the gate applied, and any review or evidence still pending.
