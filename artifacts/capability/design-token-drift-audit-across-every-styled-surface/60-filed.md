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
| Status | Approved to build at 7:46 AM CST on 2026-12-17 (platform record). Not granted |
| Decision | Ali Muwwakkil, approved to build, with three conditions (below) |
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

## The decision

- **Platform record:** status approved, approved at 7:46 AM CST on 2026-12-17 (`.colaberry/agent-domain.json`, synced by the platform).
- **Basecamp ticket 10610777448:** "Approved to build by Ali Muwwakkil" at 7:52 AM CST (comment 10616791105), with the build scaffold.
- **Ali's conditions, 8:00 AM CST (comment 10616819871), word for word:**
  1. The acceptance test must also cover the 362 color occurrences left out of the request totals. Your audit log accounts for them, so they belong in the comparison.
  2. Before the tool is granted, add design_token_drift_scan to the required tools of product_experience.design_token_drift_audit, keeping the four names already there, and re-confirm the capability.
  3. This does not cover sandbox runs. Maru is at R0, and R3 runs need a separate decision.

The 362 are the separate lines of the L1 report: preview strings 215, allow-listed 70, chart colours 52, dark-only 18 and open bridge literals 7. With the 2,154 counted and the 1,358 unresolved they make all 3,874 colour occurrences.

## What is still pending

L3 is complete. Approval to build is not a grant. Still to come, none of it part of L3:

1. The tool is built and registered.
2. `design_token_drift_scan` is added to the capability's required tools, and the capability is re-confirmed.
3. The tool is granted to Maru.
4. Ali or Kes makes a separate decision on sandbox runs (R3).
5. Ali or Kes signs off each run.

Neither filing nor approval grants anything. The tool has not been built or run.
