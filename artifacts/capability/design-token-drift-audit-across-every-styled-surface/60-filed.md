# Tool request filed: design_token_drift_scan

**Change request id: `a3d013b3-f1f0-45b7-98d4-626994b94d86`**

| Field | Value |
|---|---|
| Story | `product_experience.CAP.design_token_drift_audit.L3-TOOL-REQUEST` |
| Tool | `design_token_drift_scan` |
| Domain | `product_experience` |
| Capability | `product_experience.design_token_drift_audit` |
| Filed by | Mihret Netsereab |
| Submitted | 4:39:46 PM CST on 2026-12-15 (time shown by the platform) |
| Status when recorded | Submitted. Waiting for a decision from Ali or Kes |
| Decision | None yet. The ticket had no comments when checked at about 4:43 PM CST on 2026-12-15 |
| Ticket | Basecamp ticket 10610777448 |
| Screenshot | `evidence/E41-tool-request-filed-2026-12-15.png` |

## What the filed request contains

Checked against the ticket, which repeats the main text of the request:

- **Scope:** colour and spacing values in the platform's frontend code, read at one fixed commit.
- **Must never:** change code, apply or commit a fix, open or merge a pull request, deploy, read production data or secrets, or send messages.
- **Who approves a run:** Ali or Kes sign off each run. Aleem's dated Basecamp comment of 2026-12-15 is the manager confirmation.
- **Step 1 evidence:** https://github.com/MihretColaberry1/ColaberryInternship/blob/main/docs/evidence/design-token-drift-audit/L1-run-log.md
- **Step 2 evidence:** https://github.com/MihretColaberry1/ColaberryInternship/blob/main/docs/evidence/design-token-drift-audit/L2-in-app-run-log.md
- **Needed by:** 2027-01-15

## The scope sheet

`50-tool-request.md` holds the full text as filed, field by field. Five rows (two reads, three touches) were corrected on the form just before filing, and the file was updated to match on 2026-12-15. The ticket does not show the reads and touches rows, so those were checked against the form as it looked before it was submitted.

## Rulings the request relies on

- **Ali, 2:22 PM CST on 2026-12-15:** near matches are listed separately and are not confirmed drift; one tool may do all four steps; Aleem's comment is fine as manager confirmation; sandbox runs need a separate decision. Basecamp ticket 10607172599, comment 10610220024
- **Aleem, 5:19 AM CST on 2026-12-15:** standing approval for read-only scans, the new token baseline, and the first test commit. Basecamp ticket 10404035970, comment 10607894787

Ali's ruling answered an earlier question (change request `2d5957c4`). It is not a decision on this tool request.

## What is still pending

**Now, to finish L3:** Ali or Kes records a decision on request `a3d013b3-f1f0-45b7-98d4-626994b94d86`. Approve or decline both count.

**Later, only if it is approved.** None of this blocks L3:

1. The tool is built and registered.
2. `design_token_drift_scan` is added to the capability's required tools, and the capability is re-confirmed.
3. The tool is granted to Maru.
4. Ali or Kes makes a separate decision on sandbox runs (R3).
5. Ali or Kes signs off each run.

Filing grants nothing. The tool has not been built or run.
