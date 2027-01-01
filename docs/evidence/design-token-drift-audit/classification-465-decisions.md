# Classification of the 465 rows: decision log

Capability: `product_experience.design_token_drift_audit`. Baseline: platform commit `48fb4906`.
Tracking table: `classification-465-48fb4906.csv`. Evidence for EX-8: `classification-465-EX-8-evidence.md`
and `classification-465-EX-8-decision-review.md`.

This log keeps decisions apart from mechanical findings. The CSV's evidence columns (value, role,
candidates, nearest token, ΔE, flags) are mechanical and unchanged. Only `outcome`, `rule_ref` and
`decided_by` carry decisions, and each row's `decided_by` names where the decision comes from:

- **R0 rule**: the outcome follows from the signed R0 definition once the role is known.
- **Aleem (precedent)**: the outcome follows a ruling or a signed L1 classification by Aleem.
- **Mihret**: a judgment made by Mihret where no rule or precedent decided it.

Nothing in this log changes the L1 inventory, report, run log or the 26 December reconciliation record.

## EX-8: gradient stops (103 rows)

Approved by Mihret on 2026-12-29. Totals: **exact 0, exact-ambiguous 39, near 5, gap 59.** All 103 rows
stay in the ratcheted 465, as Aleem allocated them.

### Decision by Mihret

**D-EX8-6. Near rows with no background-family candidate become gaps (7 rows).** Mihret, 2026-12-29:

> "A colour match within ΔE 2.0 is not sufficient when the candidate token's semantic role does not fit
> the actual use. These seven gradient stops have no suitable background-family token, so classify them
> as gaps under Aleem's Q13 instruction."

Aleem's Q13 instruction (2026-12-26): if a row truly has no fitting candidate left after removing text
tokens, make it a gap and report it to him.

| Row | Value | Closest token (ΔE) | Why it does not fit |
|---|---|---|---|
| `AutofillButton.css:14` | `#F0731C` | `--activity-orange` (1.57) | activity and track category colour |
| `ArchitectTimeMachineParts.tsx:14` | `#1C4658` | `--blue-800` (1.43) | ramp name |
| `architectTimeMachineStyles.ts:38` | `#1C4658` | `--blue-800` (1.43) | ramp name |
| `timeline.css:399` | `#2B6580` | `--berry-hover` (1.78) | hover state; the rest are ramp, link or text names |
| `timeline.css:479` | `#4A97B8` | `--seq-4` (1.89) | sequential dataviz ramp |
| `global.css:409` (stop 1) | `#E9ECEF` | `--heat-0` (1.19) | heat-map ramp |
| `global.css:409` (stop 2) | `#E9ECEF` | `--heat-0` (1.19) | heat-map ramp |

**For Aleem:** these seven are to be reported to him, as his instruction asks. L1 recorded some of the
same values as near with "(not a role-family token)", for example `#2B6580` near `--berry-hover` and
`#E9ECEF` near `--heat-0`, and `CurriculumCompletionTab.tsx:66` near `--heat-0`. Those L1 rows are not
changed here; whether they should follow the same reading is a question for Aleem.

The two `#EDF2F7` rows (`global.css:219`, `global.css:565`) are not affected: background tokens
(`--status-info-bg`, `--surface-blue-subtle`) are within ΔE 1.59, so they stay near.

### Decisions that follow Aleem's rulings or signed L1 precedent

Mihret approved these as presented on 2026-12-29.

| # | Rows | Outcome | Basis |
|---|---|---|---|
| 1 | 4 mask-only stops (`BuildSpecPanel.tsx:111` x2, `studio.css:414` x2) | exact-ambiguous, tag "mask only, never painted" | Ruling 10 ("Per stop, as background") and the 465 allocation; L1 precedent C0039 (`#000` background, exact-ambiguous, D3 step 2). Excluding them would change Aleem's 465, which only he can do. |
| 2 | 7 `#FB2832` button fills (`AutofillButton.css:14`, `ConfusionRecoveryDrawer.tsx:252`, `ImplementationTask.tsx:582, 600, 773`, `PromptTemplate.tsx:291, 431`) | exact-ambiguous | L1 precedent C0003: 26 `#FB2832` backgrounds, including the buttons at `ErrorBoundary.tsx:39` and `KnowledgeChecks.tsx:193`, are exact-ambiguous `--action-bg` (flagged), `--surface-brand`; Aleem upheld `studioKit.tsx:212` ("the fill is ambiguous"). This corrects the earlier recommendation of exact `--action-bg` in the decision-review table. |
| 3 | Gradient stop as exact | no rows | Does not arise: no EX-8 row reaches exact. |
| 4 | Card tiles: `TimelineCard.tsx:174`, `:175` (`#FB2832`); `#5BA63C` x3; `#C20E1E` | exact-ambiguous | C0003 covers the same file's tiles (`TimelineCard.tsx:116` to `:143`). EX-5 precedents: "a switch's on colour is not a button fill"; "a pressed colour does not fit". |
| 5 | Progress bar `KnowledgeChecks.tsx:237` | exact-ambiguous | C0003 (for example the active step in `LessonStepTracker.tsx:36`). |
| 7 | Near rows with more than one background token | candidate named closest first | L1 convention; R0 §3.6. |
| 8 | SVG `#amc` stop with `stopOpacity="0"` (`ArchitectTimeMachineParts.tsx:15`, stop 2) | exact-ambiguous (SVG fill), tag "stopOpacity 0, paints nothing" | Ruling 10; R0 §3.3 names no SVG-fill family. |
| 9 | Overridden `global.css:435` sidebar (2) | gap, tag "unapplied" | Aleem's EX-1a ruling kept unapplied rows counted with that tag. The rule is overridden by `admin-shell.css:208`. |
| 10 | Heat-grid `HATCH` (`CurriculumCompletionTab.tsx:67`, 2) | gap, as background | Ruling 10 is specific to EX-8; L1 treated the `RAMP` colours on line 66 as background. |
| 11 | 11 translucent stops | gap | R0 §3.1 (alpha must match; no token has alpha below 1). Aleem's EX-11 ruling: the painted tint is the finding, with the base literal as evidence; grouped by base colour and alpha in the gap list. |

### List for Aleem's attention (no figure changes)

Rows kept under his rulings that he may want to see: the 4 mask-only stops, the 1 `stopOpacity="0"`
stop, the 2 overridden sidebar rows and the 2 `HATCH` rows; plus the 7 rows of D-EX8-6, which his
instruction asks to be reported.

### Not written

`meaning_fits` stays blank on all rows: it was not part of the approved write.

## EX-11: alpha byte appended at the point of use (40 rows)

Approved by Mihret on 2026-12-30. Totals: **gap 40** (exact 0, exact-ambiguous 0, near 0). All 40 stay in the
ratcheted 465, as Aleem allocated them. Evidence: `classification-465-EX-11-evidence.md`.

### Decisions by Mihret

**D-EX11-1. Mixed-use literals: decision A (9 rows).** Mihret, 2026-12-30:

> "Choose A for the 9 mixed-use literals. Classify all 40 translucent occurrences as gaps. Record the opaque uses
> separately as evidence, but do not let them change the translucent tint classification."

The 9 rows: `BusinessProcessesTab.tsx:5` (`#9CA3AF`, `#3B82F6`, `#F59E0B`, `#10B981`), `BusinessProcessesTab.tsx:55`
(`#9CA3AF`), `StrategyPromptsTab.tsx:474` (`#0D6EFD`, `#6F42C1`, `#198754`), `CoryPanel.tsx:240` (`#D69E2E`). Each
literal is also painted opaque in the same component (card left border, badge text, or icon-circle background).
Classified alone, those opaque uses would be gaps, except the 2 `#9CA3AF` rows, whose opaque border and text equal
`--track-other` (exact-ambiguous on their own). Under decision A that does not change the rows' outcome; the opaque
uses are recorded in the evidence columns only.

**D-EX11-2. Gap-list grouping (34 rows that paint two tints).** Mihret, 2026-12-30:

> "For the 34 rows that paint two tints, list each row under both relevant base-colour/alpha groups. Count each
> source occurrence only once in the overall totals."

The groups are named in each row's `rule_ref` (29 groups over 17 base colours).

### Outcomes that follow Aleem's ruling

The 31 `TimelineEditorTab.tsx` rows are tint only: gap under Aleem's EX-11 ruling ("The painted tint is the finding,
with the base literal as evidence") and R0 §3.1 and §3.6 (alpha must match; no contract token has alpha below 1).

### List for Aleem's attention (no figure changes)

The 9 mixed-use rows above: his EX-11 ruling was asked as "base literal or painted tint", without the fact that these
literals are also painted opaque.

## EX-3: chart tooltip rows (18 rows)

Approved by Mihret on 2026-12-30. Totals: **exact 0, exact-ambiguous 15, near 0, gap 3.** All 18 stay in the
ratcheted 465. Evidence: `classification-465-EX-3-evidence.md`. Aleem's EX-3 ruling (2026-12-26) makes these 18 rows
ordinary UI; the `LabelList` fill at `AnalyticsTab.tsx:207` is on the dataviz line and is not among them.

### Decision by Mihret

**D-EX3-1. `JourneySankeyChart.tsx:420`, `#F5F6F8` used as text: gap (1 row).** Mihret, 2026-12-30:

> "I choose Decision A for `JourneySankeyChart.tsx:420`: classify it as a gap because there is no qualifying
> text-role token within ΔE 2.0."

Every token within ΔE 2.0 is a surface, background or ramp name (closest `--color-bg-alt`, ΔE 1.61); the nearest
text token, `--text-on-accent`, is at ΔE 2.10. This applies the principle of D-EX8-6 to a text role. To be reported
to Aleem with the seven D-EX8-6 rows.

### Outcomes that follow Aleem's ruling, signed L1 precedent or R0

Mihret approved these as presented on 2026-12-30.

| Rows | Outcome | Basis |
|---|---|---|
| 14 recharts `<Tooltip contentStyle>` backgrounds, `#FFFFFF` | exact-ambiguous | R0 §3.2, §3.3 (`--surface-card`, `--surface-page`); L1 precedent C0001 background (88 rows) |
| `JourneySankeyChart.tsx:428`, `#FFFFFF` title text | exact-ambiguous | R0 §3.2, §3.3 (`--text-on-accent`, `--text-on-inverse`); L1 precedent C0001 text (231 rows) |
| `JourneySankeyChart.tsx:419`, `#16181D` background | gap | R0 §3.2 (nothing within ΔE 2.0; closest background token `--surface-inverse` ΔE 3.63) |
| `JourneySankeyChart.tsx:421`, `#343842` border | gap | R0 §3.2 (nothing within ΔE 2.0) |

### List for Aleem's attention (no figure changes)

The 4 Sankey tooltip rows carry the platform's comment that their colours are pinned on purpose for contrast,
"rather than assembled from tokens". Under current R0 and his EX-3 ruling they are ordinary UI; treating deliberately
pinned colours differently would be a new rule for him to make.

## EX-1b: contract token names re-declared in component scopes (42 rows)

Approved by Mihret on 2026-12-30. Totals: **exact 7, exact-ambiguous 22, near 0, gap 13.** All 42 stay in the
ratcheted 465 and all 42 are on the scoped-forks list (Aleem decision 6). Evidence: `classification-465-EX-1b-evidence.md`.

**Limit of the evidence, which applies to every EX-1b outcome.** Roles come from reads of each re-declared name in
the files that were traced: the scope's own file; for `.tl-de`, also the other timeline CSS files and the timeline
components; for the six contrast adjustments, `global.css`, `admin-shell.css` and `orchestration.css`. Reads in any
other file have not been verified. A read found later in another role would move a single-role row to
exact-ambiguous. These classifications are therefore verified only as far as that evidence goes.

### Decisions by Mihret

**D-EX1b-1. Role for a re-declared name (all 42 rows).** Mihret, 2026-12-30:

> "Apply Aleem's EX-1a role-based instruction to the 42 re-declared names. Classify by how the property reads the
> name; if it is read in multiple roles, record exact-ambiguous."

**D-EX1b-2. Exact rows whose only in-role token is the re-declared name itself (6 rows).** Mihret, 2026-12-30:

> "Classify the six rows as exact, with the proposed fix recorded as 'remove the re-declaration.' Do not introduce a
> self-referencing `var()` replacement."

Rows, all in `.tl-de` (`timeline.css`): `--surface-subtle` (:12), `--text-strong`, `--text-body`, `--text-muted` (:13),
`--border-default`, `--border-subtle` (:14). Each has the contract value, so removing it changes nothing rendered today.

**D-EX1b-3. Near only to a token outside the role family: gap (7 rows).** Mihret, 2026-12-30:

> "Classify the seven rows as gaps because their closest tokens are outside the required role family."

Rows: the six deliberate contrast adjustments (`commsHub.css:273` x2, `voiceStudio.css:9` to `:12`), nearest
`--track-project`, `--cherry-deep` or `--green-800`; and `themeKit.tsx:19` `--cherry:#E4231F`, nearest
`--color-secondary`. Same principle as D-EX8-6 and D-EX3-1.

### Outcomes that follow R0 under D-EX1b-1

| Rows | Outcome | Basis |
|---|---|---|
| `timeline.css:9` `--leaf-action:#5BA63C` (read only as background) | exact, `--action-green-bg` | the one background-family token; proposed substitution literal to `var(--action-green-bg)` |
| 22 rows | exact-ambiguous | read in more than one role, or equal only to tokens outside the role family (D3 step 2) |
| `ReflectionReview.css:7` `--amber:#B8801B`, `themeKit.tsx:19` `--leaf:#3C7A26` | gap | nothing within ΔE 2.0 |
| 4 colours inside `--shadow-md` and `--shadow-lg` (`timeline.css:15-16`) | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |

### For Aleem (no figure changes)

- The six deliberate contrast adjustments, with what sits on each (in the evidence document). For `--status-success`
  and `--status-danger` in `.voice-studio`, the background is not stated in the source: unresolved.
- The 7 EX-1b exact rows are the first exact rows of the 465 and the first entries for the rebuilt substitution
  patch; 6 of them are removals of a re-declaration, not substitutions.

## EX-1a batch 1 (66 rows)

Evidence: `classification-465-EX-1a-batch1-evidence.md`. **Evidence limit:** the role of each declaration comes from
reads in the files traced for its scope (listed in the evidence document). Reads in other files are not verified, and
every batch 1 `rule_ref` says so. These classifications are verified only as far as that evidence goes.

### Decisions by Mihret

**D-EX1a-1. Declarations never read in their own scope: unclassified (2 rows).** Mihret, 2026-12-30:

> "The 2 declarations never read in their own scope must remain **unclassified**, flagged `never read`. Do not
> classify them as gaps because their actual UI role cannot be established."

Rows: `themeKit.tsx:19` `--leaf-soft #E9F5E4` and `AssessmentPanel.tsx:325` `--mist #F7F8FA`. Both stay counted in
the ratcheted 465. This differs from the recommendation (gap).

**D-EX1a-2. Near only to tokens outside the role family, for every role read: gap (6 rows).** Mihret, 2026-12-30:

> "The 6 declarations fully outside the role family should be **gap**, following the established principle that a
> known role with no fitting token is a gap."

Rows: `ReflectionReview.css:5` `--line #E9ECF2`; `themeKit.tsx:17` `--panel2 #F1F4F7`, `--line-soft #EDF1F4`;
`AssessmentPanel.tsx:325` `--sunken #EFF2F5`, `--line #E6EAEE`, `--line-soft #EEF1F4`. Same principle as D-EX8-6,
D-EX3-1 and D-EX1b-3.

**D-EX1a-3. Partly outside the role family: gap (3 rows).** Mihret first ruled these exact-ambiguous; they were held
because none equals a token. Mihret, 2026-12-30, option C:

> "Classify them as gaps because no matching token fits all the roles in which each property is read. This is
> consistent with R0's exact-ambiguous definition, which requires two or more matching tokens."

Rows: `composerKit.tsx:163` `--sunken #EEF2F3` (background near `--status-unmapped-bg` 1.96; also an SVG stroke),
`--berry-soft #E4EEF1` (background near `--status-matched-bg` 1.48; also a box-shadow); `composerKit.tsx:165`
`--line-soft #E9EEF0` (background 1.58, border `--border-subtle` 3.20).

**Distinction recorded:** being read in more than one role and having more than one matching token are different
facts. R0 §3.2 exact-ambiguous needs two or more tokens that match the value. A row read in several roles with no
matching token is classified by the near and gap rules, which these three fail for at least one role, so gap. This is
how the batch reads the instruction pending Aleem's answer below; it does not replace his instruction.

### Clarification question for Aleem (open)

Your EX-1a instruction says: "If it is read in more than one role, record exact-ambiguous." Does that apply only when
an equal token exists for at least one of the roles, or to every declaration read in more than one role? Batch 1 is
written on the first reading. On the second, 20 more batch 1 rows (including these three) would be exact-ambiguous:
batch 1 would be exact-ambiguous 28, near 9, gap 27, unclassified 2, and EX-1b would need rechecking.

### Outcomes that follow R0

| Rows | Outcome | Basis |
|---|---|---|
| 8 | exact-ambiguous | equal tokens, none in the role family (D3 step 2), or read in more than one role with an equal token for at least one (`--berry-deep` x2) |
| 9 | near | in-family candidate within ΔE 2.0, named in `rule_ref`; no substitution until accepted |
| 38 | gap | nothing within ΔE 2.0 (36), or alpha below 1 (2 `.wf` shadow colours, R0 §3.1); the other 9 gaps are D-EX1a-2 (6) and D-EX1a-3 (3) |

Batch 1 as written: **exact 0, exact-ambiguous 8, near 9, gap 47, unclassified 2** (66).

## EX-1a batch 2 (53 rows)

Evidence: `classification-465-EX-1a-batch2-evidence.md`. **Evidence limit:** roles come from reads in the files traced
for each scope. Reads in other files are not verified, and every batch 2 `rule_ref` says so. A repo-wide search found
no outside reads of the prefixed names (`--ops-*`, `--fc-*`, `--adv2-nav-*`, `--orch-shadow-*`); the careerDesk names
are generic, so for them this could not be checked.

### Decisions by Mihret

**D-EX1a-4. Bootstrap variable, role not verified: gap (1 row).** Mihret, 2026-12-31:

> "Classify as `gap`, retaining the `role not verified` flag. The unknown role does not change the outcome because no
> token has a matching alpha value below 1."

Row: `styles/orchestration.css:481` `--bs-table-bg: rgba(251, 40, 50, 0.04)` under `.orch-engine .table-active`. Read
by Bootstrap 5.3's stylesheet, which is not in the read-only clone.

**D-EX1a-5. Near only to tokens outside the role family: gap (3 rows), and a standing rule.** Mihret, 2026-12-31:

> "Classify all three as `gap`. A numerically near token outside the property's role family is not a valid near match."
>
> "Apply the outside-role-family principle consistently to EX-1a batches 3–5. If the nearest token is outside the
> property's role family, classify the row as `gap`, even when its numerical difference is within ΔE 2.0."

Rows: `operations.css:46` `--ops-heading` and `:49` `--ops-bad-fg` `#A30B19` (text; near `--red-800` 1.51, nearest
text token 28.65); `operations.css:50` `--ops-warn-bg` `#FFF0CC` (background; near `--color-warning-bg-legacy` 1.57,
nearest background token `--status-warning-bg` 5.07).

**How the standing rule is applied:** a row is gap when no token in its role family is within ΔE 2.0, whatever the
overall nearest token is. A row whose overall nearest token is outside the family but which also has an in-family token
within ΔE 2.0 stays near, naming the in-family token; this is how batch 1 was approved. In batch 2 that covers
careerDesk `--bg` (`--surface-subtle` 1.89), `--bg-sunk` (`--status-matched-bg` 1.20) and FeedControl `--fc-soft`
(`--surface-page` 1.62). For a row read in more than one role, the rule applies if any role it is read in has no
in-family token within ΔE 2.0 (as D-EX1a-3).

### Outcomes that follow R0

| Rows | Outcome | Basis |
|---|---|---|
| 4 | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 3 | near | in-family candidate within ΔE 2.0, named in `rule_ref` |
| 42 | gap | nothing within ΔE 2.0 (37, of which 7 are read in more than one role with no equal token, read as D-EX1a-3), or alpha below 1 (5) |

Batch 2 as written: **exact 0, exact-ambiguous 4, near 3, gap 46, unclassified 0** (53).

### Standing rule for EX-1a batches 3 to 5 (recorded 2026-12-31)

Mihret, 2026-12-31, approving the batch 2 outcomes and the application of D-EX1a-5:

> "A row is near when at least one token in the property's role family is within ΔE 2.0. An outside-role-family token
> does not invalidate that in-family near match.
>
> A row is gap when no token in the property's role family is within ΔE 2.0, regardless of how close an outside-family
> token may be."

> "Keep the existing Batch 1 and Batch 2 outcomes unchanged. Do not retroactively reclassify anything."

Batches 1 and 2 already follow this rule; nothing was reclassified.

## EX-1a batch 3 (43 rows)

Evidence: `classification-465-EX-1a-batch3-evidence.md`. **Evidence limit:** roles come from reads in the files traced
for each scope (`.gps`: the proposalStudio folder; `.pf`: the portfolio components, the preview page, the public work
page and its viewer). Reads in other files are not verified, and every batch 3 `rule_ref` says so. Four values held in
JavaScript (`FACTOR_COLORS`, `TEAM_VAR`, `colr()`, the NeedsInbox `border`) were resolved by hand from their uses; no R0
result depends on them.

### Decision by Mihret

**D-EX1a-6. Declaration never read anywhere: unclassified (1 row).** Mihret, 2026-12-31:

> "For `--gps-shadow-md` in `studio.css:13`, approve `unclassified` and retain the `never read` flag. Since no file
> reads this property, its role cannot be established. Please do not infer its role from the alpha value alone. This
> follows the Batch 1 precedent for declarations never read in their own scope."

Row: `studio.css:13` `--gps-shadow-md: 0 4px 14px rgba(17,26,43,.08)`. No reads in the traced set or repo-wide. This
settles the D-EX1a-1 versus D-EX1a-4 question: a declaration that is never read stays unclassified even when its alpha
alone would rule out every token; D-EX1a-4 covers only names that are read but whose role cannot be verified.

### Outcomes under the standing rule and R0

| Rows | Outcome | Basis |
|---|---|---|
| 3 | exact-ambiguous | `--pf-card`, `--gps-surface` `#FFFFFF` (equal tokens, none or several in role); `--pf-a2` `#7C3AED` (one equal token, `--track-community`, outside the role family: D3 step 2, as the 4 EX-8 C0039 rows) |
| 2 | near | `--gps-paper` (`--surface-subtle` 1.12), `--gps-warn-soft` (`--status-warning-bg` 0.47) |
| 4 | gap | standing rule: outside-family token within ΔE 2.0, no in-family token within ΔE 2.0 (`--pf-bg`, `--gps-bg`, `--gps-sunk`, `--gps-glove-soft`) |
| 33 | gap | nothing within ΔE 2.0 (28, of which 21 are read in more than one role with no equal token, read as D-EX1a-3), or alpha below 1 (5) |

Batch 3 as written: **exact 0, exact-ambiguous 3, near 2, gap 37, unclassified 1** (43).

## EX-1a batch 4 (34 rows)

Evidence: `classification-465-EX-1a-batch4-evidence.md`. **Evidence limit:** each renderer's traced set is its own file
(`ClaudeStudioRender`, `BuildArtifactsRender`, `PromptCatalogRender`, `SetupLabRender`); reads in other files are not
verified, and every batch 4 `rule_ref` says so. No row is within ΔE 2.0 of any token in any family, so no reading of the
role could change an outcome.

Approved by Mihret, 2026-12-31: "Write all 34 EX-1a batch 4 outcomes as gaps, following the evidence and recommendation."
No decision of judgment was needed; all 34 follow R0 §3.2 (nothing within ΔE 2.0, nearest token ΔE 2.56 to 13.70).
9 are read in more than one role with no equal token (read as D-EX1a-3).

For the gaps-first list: the four renderers share one palette (`#E4E9F1`, `#1A2233`, `#5B6675`, `#0B2B4A`, `#D97757`,
`#C4633A`, `#0B8A4A`, `#0F1830`) under different names; each declaration is counted separately.

Batch 4 as written: **exact 0, exact-ambiguous 0, near 0, gap 34, unclassified 0** (34).

## EX-1a batch 5 (66 rows)

Evidence: `classification-465-EX-1a-batch5-evidence.md`. **Evidence limit:** roles come from reads in the files traced
for each scope (`.am`, `.svx`, `.ct`, `.pw`); reads in other files are not verified, and every batch 5 `rule_ref` says so.
No outside reads of the batch 5 prefixes were found repo-wide. `PeerWinsPanel.tsx:45` (a JavaScript sample value applied
as an inline `--pw-accent`) was resolved by hand.

Approved by Mihret, 2026-12-31: "I approve the Batch 5 recommendations: 29 exact, 23 exact-ambiguous, 6 near, 7 gap, and
1 unclassified. Keep all 21 base declarations tagged 'unapplied in light' and preserve the separate question for Aleem
without making that decision on his behalf."

No new ruling was needed: the 29 exact rows follow R0 §3.2 and §3.3 (one in-role token each; proposed substitution
literal to `var(<token>)`); `--am-berry-deep` is unclassified as D-EX1a-1 and D-EX1a-6; `--am-ink` is gap under the
standing rule; the 6 near rows name `--surface-subtle` (ΔE 1.09).

The 21 "unapplied in light" rows are classified like any other row (13 exact, 5 exact-ambiguous, 3 near; corrected 2026-12-31 from "4 exact-ambiguous", a miscount in this sentence only; the tag is in
each `rule_ref`). They stay in the ratcheted 465. **The allocation question is Aleem's and is not decided here.**

Batch 5 as written: **exact 29, exact-ambiguous 23, near 6, gap 7, unclassified 1** (66).

## Workstream A result: all 465 rows classified (2026-12-31)

| Group | exact | exact-ambiguous | near | gap | unclassified | rows |
|---|---|---|---|---|---|---|
| EX-8 | 0 | 39 | 5 | 59 | 0 | 103 |
| EX-11 | 0 | 0 | 0 | 40 | 0 | 40 |
| EX-3 | 0 | 15 | 0 | 3 | 0 | 18 |
| EX-1b | 7 | 22 | 0 | 13 | 0 | 42 |
| EX-1a | 29 | 38 | 20 | 171 | 4 | 262 |
| **Total** | **36** | **114** | **25** | **286** | **4** | **465** |

Every classification is verified only as far as the evidence collected: reads outside the traced files and scopes were
not verified. The substitution patch is not rebuilt yet; 36 exact rows are its candidate entries (30 substitutions and 6
removals of a re-declaration).

### Open questions for Aleem (collected, none decided here)

1. Scope of the EX-1a multi-role instruction: only when an equal token exists for one of the roles (as applied), or for
   every declaration read in more than one role (D-EX1a-3).
2. The 21 base declarations re-declared under a light-theme selector: stay on the ratcheted line or move, given they still
   apply in light wherever no `data-theme` is set (batch 5 evidence).
3. Items listed in earlier sections for him: the principle-gap rows (near only outside the role family), the mixed-use
   EX-11 literals, the masks, the overridden sidebar, HATCH, the six contrast adjustments and the Voice Studio status
   backgrounds (unresolved), and the four unclassified never-read declarations.

## Workstream B: EX-1c (80 fallback occurrences)

Evidence: `classification-ex1c-evidence.md`; tracking table `classification-ex1c-48fb4906.csv` (separate from the 465).
All 80 sites were re-found in the source and match L1 per pair. **Evidence limit:** whether a declared name is in scope
at a use site comes from the render tree at 48fb4906; other render paths are not verified, and every `rule_ref` says so.

### Decisions by Mihret (2026-12-31)

> "I approve the EX-1c recommendations: 2 exact, 15 exact-ambiguous, 1 near, 36 gap, 17 not counted, 9 report only."

**D-EX1c-1. Non-painting occurrences (26).** "Mark the 26 non-painting occurrences appropriately: 17 as not counted and
9 Bootstrap variables as report only." The 16 in-scope fallbacks never paint (the name is declared on an ancestor); none
matches the value its scope declares, so they go on the platform-team list as dead, out-of-date fallbacks. Outside the
drift count.

**D-EX1c-2. `JourneySankeyChart.tsx:406` (1).** "Mark JourneySankeyChart.tsx:406 as not counted and flag it for Aleem
because it is inside a code comment and does not paint anything." L1 counted it, so EX-1c has 79 live occurrences.

**D-EX1c-3. Standing rule applied to EX-1c (9).** "Apply the established EX-1a standing rule to the nine rows that are
near only to tokens outside their role family. Classify those nine as gaps." Rows: `--tl-faint` x4, `--tl-sunk` x3,
`adminInternship.css:21` `--text-faint`, `PresentationStudioPanel.tsx:290` `--line-soft`.

### Result

| exact | exact-ambiguous | near | gap | not counted | report only | total |
|---|---|---|---|---|---|---|
| 2 | 15 | 1 | 36 | 17 | 9 | 80 |

The 54 painting occurrences (exact, exact-ambiguous, near, gap) are colour drift; the 26 others are not. The 2 exact rows
(`timeline.css:554`, `:573`, `--tl-strong` fallback `#1A1A1A` to `var(--text-strong)`) are new substitution-patch
candidates; the patch itself is not rebuilt yet.

### For Aleem (added)

4. `JourneySankeyChart.tsx:406` is inside a comment: EX-1c is 79 live occurrences, and 54 of them paint.
5. The six `--tl-*` names (17 occurrences), `--surface-default` (5) and `--surface-raised` (3) are declared nowhere: a
   missing set of names, a candidate for the gaps-first list.
