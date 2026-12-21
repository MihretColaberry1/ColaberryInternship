# Tool request: design_token_drift_scan

**Story:** `product_experience.CAP.design_token_drift_audit.L3-TOOL-REQUEST`
**Domain:** `product_experience` · **Agent:** Maru · **Requested by:** Mihret Netsereab
**Drafted:** 2026-12-14 (CST) · **Revised:** 2026-12-15, with Aleem's rulings of 5:19 AM CST that day (Basecamp ticket 10404035970, comment 10607894787)
and Ali's ruling of 2:22 PM CST that day (Basecamp ticket 10607172599, comment 10610220024)

**Status: FILED** at 4:39:46 PM CST on 2026-12-15, change request `a3d013b3-f1f0-45b7-98d4-626994b94d86`. Waiting for a decision. See `60-filed.md`.
Filing grants nothing. Ali or Kes decides it, never Mihret.

## The request, field by field

Each block is the text for one field of the full tool request form: **Admin → Change Requests → domain
`product_experience` → "A tool for my agent"**. The headings follow that form's order. See "How it was filed" for why this
form and not the short box in SYNAPSE.

### Title

```text
Tool for Maru: design_token_drift_scan (read-only design-token drift scan)
```

### Worth building

**Who reads what this produces, and acts on it:** Mohammed Abdul Aleem. Type his work email and pick it from the list.
The form only accepts people on that list.

**What number decides whether it worked**

```text
100% coverage: every in-scope file gets a recorded result, and any file it cannot read is listed, never skipped. The first acceptance test uses the baseline Aleem accepted on 2026-12-15: commit 48fb4906 and the same 1,423 files I audited by hand. It must compare BOTH categories with my manual audit: all 3,874 colour occurrences, by file and line, and all 3,342 spacing occurrences, by count for each of the 72 spacing values. Expected colour totals: confirmed drift 534 (21 exact, 513 exact-ambiguous), near matches for human review 211, gaps 1,407, unclassified 2. Together 2,154. My audit reported drift as 745 because it included the 211 near; Ali ruled on 2026-12-15 that near is not confirmed drift. The 1,358 unresolved colours must stay unresolved, never guessed. It passes only if every difference is explained, and is not complete if either category is missing.
```

**What we already record that would produce that number**

```text
Nothing in the platform records this today, so the measurement is part of the build: each run reports files scanned out of files in scope. The references to compare against already exist in my repo (MihretColaberry1/ColaberryInternship), under docs/evidence/design-token-drift-audit/. Colour: L1-inventory-48fb4906.csv, one row per occurrence. Spacing: decisions/spacing-reading-01.md, counts per value.
```

**Have you done this in the app by hand?** The app cannot do this today

**What the app cannot do today**

```text
I tried the whole audit in the app on 2026-12-13 and it stopped at stage 2 of 9. Gap G2: no page I can open lets me choose or see the code version to audit. Gap G3: no page shows the design tokens or their values. The app's own check answered: "The app cannot do this yet. Nothing in this domain does this today, so this is a genuine build request." Step 2 result, with screenshots E15 to E40: https://github.com/MihretColaberry1/ColaberryInternship/blob/main/docs/evidence/design-token-drift-audit/L2-in-app-run-log.md . Ali also ruled on 2026-12-12 that the visual-review feature does not count, because a drift finding has to be a match against the tokens. I am not asking again for the token-drift screen or for admin access for Aleem; both were declined.
```

### Who

**The agent that would hold it:** Maru. The form fills this in.

### What

**Tool name**

```text
design_token_drift_scan
```

**What it is for**

```text
Reads the platform's frontend code at one fixed commit, compares colour and spacing values with the design tokens, and reports with file and line: (1) confirmed drift: exact and exact-ambiguous; (2) near matches, separately, for a person to review, never counted as confirmed drift; (3) gaps: no token fits; (4) unclassified values and open exceptions. It uses fixed, signed rules and generates no designs. NEVER: changes code, applies or commits a fix, opens or merges a pull request, deploys, reads production data or secrets, or sends messages. WHO APPROVES A RUN: Ali or Kes sign off each run. Aleem's dated Basecamp comment of 2026-12-15 is the manager confirmation. Aleem approves proposed fixes. Approving this tool does NOT authorize sandbox runs: Maru is at R0, and those are R3 and need a separate decision. IF IT IS WRONG: nothing in the product has changed, the report is thrown out, the run is marked failed, and I audit by hand until the fault is fixed and tested.
```

**What it reads** (one entry per row)

```text
Platform frontend source at one fixed commit: .ts, .tsx and .css files inside the scope Aleem signed on 2026-11-13 and extended on 2026-11-17 (the admin pages and the shared files they use). Not included: frontend/src/colaberry/, which signed decision D8 excludes from the audit
```

```text
Token files, read only to work out final values and never scanned for drift (signed definition, section 2.2), in load order: styles/tokens.css; colaberry/styles.css and colaberry/tokens/*.css; styles/colaberry-platform-tokens.css; the :root block of styles/brand-bridge.css. All under frontend/src
```

```text
The signed rules and exception list: docs/definitions/design_token_drift_audit.R0.md, with two rulings of 2026-12-15: Aleem's, which replaces the three-layer baseline in section 7.1, and Ali's, which takes near matches out of confirmed drift
```

```text
The accepted token baseline, with the final value of all 330 tokens: docs/evidence/design-token-drift-audit/contract-snapshot.json
```

**What it produces** (one entry per row)

```text
Confirmed colour drift with file, line, value and rule, in two counts: exact (equals a token the signed rules pick) and exact-ambiguous (equals a token but no signed rule picks one; all candidates listed)
```

```text
Gaps: no token fits. Listed first in the report for Aleem to decide, counted separately and never called drift
```

```text
Needs human review: near matches with candidate token and distance, in their own list and count; values it could not classify or read; and open exceptions under their exception IDs. Never guessed, and never counted as a pass or as confirmed drift
```

```text
Counts per file for confirmed drift, near matches, gaps and unclassified values, colour and spacing shown separately, with files scanned out of files in scope. The count that can only go down is confirmed colour drift only
```

```text
Reconciliation list: token names whose values differ between the platform's own token files and the vendored design system. Kept separate from drift and gaps
```

```text
A suggested-changes file for exact colour matches in admin-only files. It is never applied by the tool
```

### What for

**Capability:** Design-token drift audit across every styled surface (`product_experience.design_token_drift_audit`)

**What work this unblocks**

```text
The design-token drift audit, the starting point for Task 2 (design system adherence) that Aleem and I agreed on 2026-12-03. Colour and spacing only. ONE TOOL, my proposed design, accepted by Ali on 2026-12-15 (change request 2d5957c4): four internal operations complete one audit. repo_read reads the files at one commit; css_token_parser works out each token's final value; typescript_ast_scan finds colour and spacing values in the code; report_renderer builds the report. STILL NEEDED BEFORE A GRANT, per Ali: add design_token_drift_scan to the required tools of product_experience.design_token_drift_audit, keeping the four names already there, and re-confirm the capability. NOT ASKED FOR HERE: sandbox runs (R3, separate decision) and design generation (separate request). People keep the judgment: Aleem decides gaps and exceptions and approves fixes, I check the report, a person makes and merges any fix.
```

**Task key**

```text
design_token_drift_audit
```

**How it is done today, by hand**

```text
I did the full audit by hand on 2026-12-12: about 6 h 47 min over seven sessions, including my review time. Step 1 run log: https://github.com/MihretColaberry1/ColaberryInternship/blob/main/docs/evidence/design-token-drift-audit/L1-run-log.md . Slow and repetitive: 3,874 colour and 3,342 spacing occurrences across 1,423 files, with one decision recorded for each distinct value. Error-prone: a file-level shortcut counted 175 preview uses of #FFFFFF when the real number was 50, and 9 entries that looked like colours were not colours. The token files had also changed since sign-off, so the check has to be repeated on every new commit. The counting used throwaway scripts that were not kept, so today a second audit starts from zero.
```

### When

**Needed by:** 2027-01-15. This is a proposed date, not a confirmed deadline. · **How often it would run:** When somebody asks

### Where

**Every system it would touch** (one entry per row)

```text
ColaberryInternship GitHub repository (read-only access at one fixed commit)
```

```text
Platform repository ColaberryIntern/ColaberryEnterprise_AI_LeadershipAccelerator: read only, on a separate copy of one commit. Only the files in the signed audit scope, the token files, and the files named in the section 7.1 checks
```

```text
The tool's own output folder, where it leaves the report
```

```text
MUST NEVER TOUCH: the live site, the production database, secrets, or any branch, commit, pull request or deploy
```

```text
READ ONLY, for token values: frontend/src/colaberry/styles.css and frontend/src/colaberry/tokens/*.css. Excluded from the audit by signed decision D8: never reported as drift, changed or given a suggested fix. Mismatches go on the reconciliation list. No other file in frontend/src/colaberry/ is read
```

```text
NOT USED: apps/*/src/assets/design. Excluded from the audit by signed rule A4, and the admin frontend does not load it. Never report on it, suggest changes to it or modify it
```

```text
MUST NEVER MODIFY: any file in the platform repository. Suggested changes go in a separate file, only for exact colour matches in admin-only files
```

### Which data

**Where it runs:** sandbox · **Datasets:** none. The tool reads code files, not a database. "Sandbox" is the widest place the
tool could ever run. It is not permission to run there.

### How

**What it needs as input** (one entry per row)

```text
The commit to scan
```

```text
What to scan: one page, one component, or the whole signed scope
```

```text
The approved exception list
```

**Does it write anything?** No, it only reads. Its own report is its output, not a change to a system.

## One tool, four internal operations

**This is Mihret's proposed design, and Ali accepted the arrangement on 2026-12-15:** "one tool can do all four steps."
That is not yet approval of the tool. Ali or Kes still decides this request, and Mihret cannot grant any of it.

The request is for one tool, `design_token_drift_scan`. The capability record lists four names. They stay in the record
unchanged, and here they are the four steps of one audit:

| Step | Operation | What it does | What it hands on | Changes anything? |
|---|---|---|---|---|
| 1 | `repo_read` | Reads the in-scope files and token files at one fixed commit | The file contents, and a list of files it could not read | No |
| 2 | `css_token_parser` | Reads the four token layers in load order and works out the final value of each token | 330 tokens with final values, checked against the accepted baseline | No |
| 3 | `typescript_ast_scan` | Finds every colour and spacing value in the code, with file and line | The list of values to compare with the tokens | No |
| 4 | `report_renderer` | Matches the values by the signed rules, lists near matches separately, counts and builds the report | The report, the counts and the suggested-changes file | No. It only creates the report |

**Why one tool:** no step finishes an audit alone, and the form accepts one tool per request. All four operations are granted
or taken back together, as one thing.

## What counts as drift, and what does not

Aleem's ruling of 2026-12-15 keeps drift, gaps and unclassified values separate. Ali's ruling later that day takes near
matches out of confirmed drift. These are the colour totals from the manual audit, grouped the way the tool will report them:

| Group | What puts a value here | Manual audit | Who acts |
|---|---|---|---|
| **Confirmed drift: exact** | The value equals a token and the signed rules pick it, but the code uses the raw value. | 21 | Aleem approves the fix |
| **Confirmed drift: exact-ambiguous** | The value equals at least one token, but no signed rule picks one. The tool lists every candidate. | 513 | A person picks the token; Aleem approves the fix |
| **Confirmed drift total** | The only number with a "can only go down" target. | **534** | |
| **Near matches** | Not equal, but within the signed distance of a token (CIEDE2000 of 2.0 or less, same transparency). Listed separately, never counted as confirmed drift, never substituted automatically. | **211** | A person reviews each one; Aleem approves any fix |
| **Gaps** | No token fits. This is a gap in the design system, not drift. | **1,407** | Aleem decides each gap |
| **Unclassified** | The tool could not decide. Never a pass. | **2** | A person reviews it |
| **Total** | Equals the total under the signed definition. | **2,154** | |

Outside that total:

- **1,358 unresolved colours** stay unresolved under their exception IDs until Aleem decides the 13 open
  exceptions (EX-1a to EX-11). The tool never guesses them.
- **Chart colours, preview strings, dark-theme-only values and allow-listed values** stay on their own lines,
  as the signed definition requires.
- **Spacing** is reported separately and has no target. It has no "near" group: a value equals a spacing
  token, is zero (a signed exception), or is a gap.

### How Ali's ruling changes the totals

No value was added, removed or re-measured. 211 near matches move from one line to another:

| | Manual audit, and Aleem's ruling | What the tool reports |
|---|---|---|
| Exact | 21 | 21 |
| Exact-ambiguous | 513 | 513 |
| Near | 211, inside drift | 211, on its own line for human review |
| **Drift** | **745** | **534 confirmed drift** |
| Gaps | 1,407 | 1,407 |
| Unclassified | 2 | 2 |
| **Total** | **2,154** | **2,154** |

- **745 stays correct** as the manual audit's number. The evidence files and the signed definition are not changed.
- **534 is the starting point** for the "can only go down" target. Going from 745 to 534 is a change in counting, not an
  improvement, and no report may present it as one.
- **Aleem has not seen this change yet.** His ruling set drift at 745 including near, so he needs to be told.

## What the tool does and what stays with a person

| Work | Who |
|---|---|
| Read the files at one commit and list every colour and spacing value | Tool |
| Work out each token's real value and compare | Tool |
| Count, and list what could not be read or classified | Tool |
| Authorize the tool | Ali or Kes. Never Mihret |
| Confirm, as manager, that read-only scans are wanted | Aleem, by standing written approval dated 2026-12-15. Ali accepted that comment as manager confirmation. Aleem does not need to confirm each scan again |
| Sign off each run | Ali or Kes |
| Allow sandbox runs | A separate R3 decision. Approving this tool does not include it |
| Approve proposed fixes | Aleem. There is no stand-in, so fixes wait if he is away |
| Decide gaps, where no token fits | Aleem (signed decision D7) |
| Change the exception list | Aleem, in writing |
| Review near matches, and choose between several matching tokens | A person; the tool lists the candidates |
| Check the report against the code, and save it in the evidence folder | Mihret |
| Apply, merge and deploy any approved fix | A person, never this tool |
| Generate designs | Not part of this tool. It will be a separate request |

## If the tool is wrong

- **It stops, with no count, and Aleem is told** if the final value of any token differs from the accepted
  baseline below.
- **It continues and notes the change** if only the structure changed, for example a token moved to another file,
  and every final value is the same.
- **It still stops** on the other checks in section 7.1 of the signed definition: a token file that is missing or
  cannot be read, a token that does not resolve, or a new root font size.
- **It fails the run** if a finding has no file or line, if a suggested change names a token that does not exist, or if a
  change is suggested for anything except an exact match in an admin-only file, or if a near match is counted as confirmed
  drift.
- **It marks the run incomplete, never clean,** if a file cannot be read. The file is listed. If no files are found, it
  reports "0 of 0", never "no violations".
- **A missed or wrong finding:** the report is thrown out and the run marked failed. The audit goes back to
  by hand until the fault is fixed and has a test. Nothing in the product needs undoing.

Source: `docs/definitions/design_token_drift_audit.R0.md`, section 7, and Aleem's ruling 2 of 2026-12-15.

### How it is verified before anyone relies on it

Every test that runs the tool in the sandbox waits for the R3 decision.

| Test | Passes when | Source |
|---|---|---|
| First acceptance test | Same commit `48fb4906` and the same 1,423 files; every colour and spacing difference from the manual audit is explained; the 1,358 unresolved colours stay unresolved | Aleem, 2026-12-15 |
| Stop conditions | Each stop, fail and incomplete condition above is triggered on purpose and behaves as written | Signed definition, section 7 |
| Known violations | A small set of files with planted drift: every planted value is found | Proposed by Mihret |
| Clean files | A small set with no drift: zero findings | Proposed by Mihret |
| Same commit twice | Both reports are identical | Proposed by Mihret |

**Proposed safeguards for the build:** a time limit on every run, with a timed-out run marked failed; no passwords, keys or
network access while scanning; and the scanned code is read as text, never run.

### The accepted token baseline

Accepted by Aleem on 2026-12-15, measured at commit `48fb4906`. Files are under `frontend/src`.

| Load order | Layer | Loaded at | Declarations |
|---|---|---|---|
| 1 | `styles/tokens.css` | `index.tsx:23`, through `styles/global.css` | 101 |
| 2 | `colaberry/tokens/*.css` | `index.tsx:25`, through `colaberry/styles.css` | 210 |
| 3 | `styles/colaberry-platform-tokens.css` | `index.tsx:26` | 5 |
| 4 | `styles/brand-bridge.css`, `:root` block | `index.tsx:27` | 43 |
| | **Total declarations** | | **359** |
| | **Final tokens** | | **330** |

**Why 359 and 330 are both right.** 359 counts every declaration. 27 token names are declared in more than one
layer (25 twice, 2 three times), which makes 29 repeats: 359 - 29 = 330. When a name repeats, the last layer
loaded wins, so each of the 330 tokens has one final value.

**Section 7.1 of the signed definition still shows three layers.** Aleem asked for it to be updated. Until that is
done, his ruling of 2026-12-15 applies.

## Ali's ruling on the four questions

Posted 2:22 PM CST on 2026-12-15 (Basecamp ticket 10607172599, comment 10610220024), on change request `2d5957c4`.
That request shows as declined because there was nothing to build. Ali wrote "this is not a rejection" and "Please go ahead
and file the tool request."

| # | Question | Ali's answer | What it means here |
|---|---|---|---|
| 1 | Near matches | List them separately for a person to review. Do not count them as confirmed drift. | Confirmed drift is 534. Near is its own line, 211 |
| 2 | One tool | Yes, for all four steps. Its name must be added to the capability's required tools and the capability re-confirmed before the grant. | Not done yet. See the next section |
| 3 | Approval record | Aleem's dated comment is fine as manager confirmation. Sign-off on each run stays with Ali or Kes. | Two separate roles: manager confirmation and run sign-off |
| 4 | Sandbox runs | Not covered by approving the tool. Sandbox runs that a person starts are R3 and need a separate decision. | No run until that decision is made |

The ruling answers the questions. It does not decide this tool request, which was filed later that day.

## Registering the tool on the capability

**Only step 1 has been done.** The rest blocks the grant. The platform refuses a grant unless all of the
checks below pass, as read in its code on 2026-12-15 (`agentToolGrantContract.ts`, `capabilityConfirmationContract.ts`).

| Order | Step | Who | State today |
|---|---|---|---|
| 1 | File this request | Mihret | Filed 2026-12-15 |
| 2 | Approve it to be built | Ali or Kes | Not decided |
| 3 | Build the tool and register its name in the backend. A name that no code implements cannot be granted | Whoever Ali or Kes assigns | Not built |
| 4 | Add `"design_token_drift_scan"` to `required_tools`, keeping the four names already there | Same pull request as step 3, merged and deployed on Ali's approval | Four names listed, not this one |
| 5 | Confirm the capability on the request's page under Admin → Tool Requests | A Super Admin only | Not known. See below |
| 6 | Grant the tool to Maru | An approver set in the platform. Ali by default | No tools granted |
| 7 | Decide on R3 sandbox runs, separately | Ali or Kes | Maru is at R0 and switched off |

**Step 4, the exact change.** File: `backend/src/services/agentDomain/capabilities/product_experience.json` in the platform
repository. There is no screen for it.

```json
"required_tools": [
  "repo_read",
  "css_token_parser",
  "typescript_ast_scan",
  "report_renderer",
  "design_token_drift_scan"
]
```

This follows an earlier example on the platform, `read_timer_registry_entry`: its name was added in the pull request that
built it, then the capability was confirmed and the tool was granted.

**Step 5, the evidence.** The form needs all four of the first fields and refuses elapsed time, a closed story, a
conversation or a mocked test as evidence. Suggested entries, for the Super Admin to check and change:

| Field | Suggested entry |
|---|---|
| Kind of evidence | Manual audit, done end to end by hand |
| Where it is | https://github.com/MihretColaberry1/ColaberryInternship/blob/main/docs/evidence/design-token-drift-audit/L1-run-log.md |
| When it was observed | 2026-12-12 |
| Who evaluated it | The person who reviewed it. Aleem, if he agrees to be named: he accepted the baseline and totals on 2026-12-15 |
| What you saw | The audit was completed by hand on 1,423 files at commit `48fb4906`. `design_token_drift_scan` was added to the required tools on (date) |

**One thing only Ali or Kes can settle.** The platform keeps one confirmation per capability and refuses a second one. The
code has no way to remove or repeat it. If this capability has never been confirmed, step 5 works as written, once step 4 is
live. If it has already been confirmed, "re-confirm" is not possible on the screen, and Ali or Kes must say how to do it. The
synced project file says "draft", but that file would say so either way.

## How it was filed

Filed on 2026-12-15 through the Change Requests page. The comparison below is why that page was chosen.

**Both routes create the same formal tool request.** They use the same filing code, the same checks and the same list of
requests, and both open a Basecamp ticket. The request appears under "My requests" in SYNAPSE either way.

| | SYNAPSE: Enterprise → "Ask for a tool or a change" | Admin → Change Requests → "A tool for my agent" |
|---|---|---|
| Creates a formal tool request | Yes | Yes |
| Keeps the domain `product_experience` | Yes | Yes |
| Keeps the capability | The AI picks it and does not show which one. Filing from the capability's own card also groups it there | Yes. You pick it and see it |
| Keeps this exact text | **No.** An AI rewrites it, and shows only title, tool, purpose, reads and writes | **Yes** |
| Length | The server refuses more than 2,000 characters | Each field has its own limit, and this text fits |
| Goes to | Ali and Kes. From the capability's card, Aleem first | Ali and Kes |

**Chosen: the Change Requests page.** The story in this repository names that page, and the platform's current wording of
the story says it "files the same request" as the SYNAPSE button. Do not press "Draft this for me" or "Suggest one for me"
there: the AI draft would replace the text and attach an AI-written case.

**The one difference:** only the card in SYNAPSE groups the request under the capability on the board and asks Aleem first.
The capability is still recorded on the request itself, which is what the approver's page reads. Aleem already wrote "file it now".

## Evidence

| Evidence | What it shows |
|---|---|
| [Step 1 run log](../../../docs/evidence/design-token-drift-audit/L1-run-log.md) | The audit done by hand: time, steps, judgment calls, errors found |
| [Step 2 result](../../../docs/evidence/design-token-drift-audit/L2-in-app-run-log.md) | The app cannot do it; first gap is G2, choosing the code version |
| [Signed definition](../../../docs/definitions/design_token_drift_audit.R0.md) | Scope, exceptions and stop conditions, signed by Aleem on 2026-11-13 and extended on 2026-11-17 |
| Aleem's rulings, 5:19 AM CST on 2026-12-15 (Basecamp ticket 10404035970, comment 10607894787) | Standing approval for read-only scans, the token baseline, the first test, and separate totals (drift 745, including near) |
| Ali's ruling, 1:14 PM CST on 2026-12-12 (Basecamp ticket 10583895415, comment 10601372278) | A drift finding "has to be a match against the tokens"; no token-drift screen |
| Ali's ruling, 2:22 PM CST on 2026-12-15 (Basecamp ticket 10607172599, comment 10610220024) | Near matches, one tool, approval record and sandbox runs. "Please go ahead and file the tool request." |

**Update to the step 2 result.** Its screenshot E32 shows change request `b9701a76` as approved. That was
replaced: the request was declined at 9:32 PM CST on 2026-12-13. No screen will be built and Aleem gets no
admin access. The step 2 verdict does not depend on that approval.
