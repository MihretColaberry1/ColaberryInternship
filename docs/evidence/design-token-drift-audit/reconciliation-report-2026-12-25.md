# Design-token drift audit: final reconciliation report (2026-12-25)

> **Status: PENDING REVIEW AND APPROVAL BY ALEEM. NOTHING IN THIS REPORT IS APPROVED.**
> Every figure past the L1 baseline is a proposal. No classification here has been applied to the L1 evidence, the substitution patch, the platform tool's decision copy, or the progress file.

**Prepared for:** Mohammed Abdul Aleem
**Capability:** `product_experience.design_token_drift_audit`
**Companion document:** [exception-recommendations-2026-12-25.md](exception-recommendations-2026-12-25.md) (recommendations for the 11 open exceptions)

## Scope and sources

| Item | Value |
|---|---|
| Audited platform commit | `48fb4906af0a737bcaa9101ce4d411645f5adaa7` (1:06 PM CST on 2026-12-12), read-only |
| L1 evidence last changed | commit `47f73e3` (2026-12-13); unchanged since |
| Repository main at review | `85cba1a` (sync of 6:41 PM CST on 2026-12-23) |
| Inputs read | `L1-inventory-48fb4906.csv` (3,874 rows), `exception-register.md`, `contract-snapshot.json`, `independent-outputs.json`, the R0 definition, Aleem's rulings of 2026-12-21, platform source at 48fb4906 |
| Not done | No new audit run, no Maru run, no edit to any L1 file |

Integrity checks on the L1 inventory, done during this review:

- **No missing rows.** Nine lines appeared to hold more literals than rows. All ten extra literals are the leading characters of 8-digit colours (`#ffffff0d`, `#8fc7db26`, `#78350f22`, `#367895aa` and similar), each of which already has its own row on the same line.
- **No duplicate rows.** Across all 2,424 lines with findings, no line has more rows than its source has occurrences.

---

## 1. Executive summary

- **The original L1 stands as recorded.** Confirmed drift 534 (21 exact, 513 exact-ambiguous); ratcheted colour line 2,154.
- **Proposed, with Aleem's Dec 21 rulings and two later corrections** (the JourneyInsightRail role and the studioCss preview classification): **confirmed drift 671, ratcheted line 2,413.**
- **Two further errors found in this pass, not applied, each needing Aleem's decision:**
  - `studioKit.tsx:207` is a border recorded as background. Exact 40 to 39, exact-ambiguous 631 to 632; confirmed unchanged at 671.
  - 45 colour-line rows sit inside dark-theme blocks. Under R0 §2.3 they belong on the dark-only line: ratcheted 2,413 to 2,368, dark-only 18 to 63.
- **One allocation figure changed.** 39 of EX-6's 201 rows are dark-theme rows, so the proposed split of the 1,301 unresolved rows is now 466 / 241 / 313 / 162 / 119 (previously 466 / 202 / 313 / 201 / 119). This split covers only the 1,301. The 45 dark rows above were already classified on the colour line, so they are not part of it. If everything is adopted, the dark-only line totals 304 (18 in L1, plus 45, plus 241) and the ratcheted line totals 2,834.
- **Nothing here is approved.** Every figure past the L1 baseline is a recommendation pending Aleem.

## 2. Baseline (A, original L1, reproduced exactly)

| exact | ambiguous | confirmed | near | gap | unclassified | ratcheted | D6 | dark-only | dataviz | allow-listed | open | unresolved |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 21 | 513 | 534 | 211 | 1,407 | 2 | 2,154 | 215 | 18 | 52 | 70 | 7 | 1,358 |

All lines together: 2,154 + 215 + 18 + 52 + 70 + 7 + 1,358 = 3,874 rows.

## 3. Rulings of 2026-12-21 and their effect (B)

| Ruling | Effect on the figures |
|---|---|
| 1. Confirmed drift 534; near matches on their own line | No change. This is how A already counts. |
| 2. Computed colours are unclassified. `CoryOverlay.tsx:118` switches between two fixed whites (40% and 30%); both are noted. | gap 1,407 to 1,405; unclassified 2 to 4 |
| 3. EX-5: a token's meaning must fit the use | 57 rows leave unresolved. Of the 48 outside studioKit: 3 exact (the `TimelineEditorTab.tsx:1118`, `:1202`, `:1225` focus outlines) and 45 exact-ambiguous. The 9 inside studioKit go to D6, as L1 labelled them. |
| 4. EX-9: flag only, worded "out of date compared with the design system" | No count change |
| 5. CoryMark is not a brand mark: line 11 stays a gap, line 33 a near match | No change. L1 already has them this way. |

**B (proposed):** exact 24, ambiguous 558, confirmed 582, near 211, gap 1,405, unclassified 4, ratcheted 2,202, D6 224, unresolved 1,301.

Note beside the total, as Aleem asked: confirmed drift rises by 48 here (534 to 582). The rise comes from the EX-5 ruling, not from new drift.

## 4. New findings, with evidence

### Finding C. `JourneyInsightRail.tsx:59` (pending Aleem)

- **Recorded in L1:** `borderLeft` as text, exact match to `--text-subtle`.
- **Correct:** it is a border, and no border token has that value, so it is exact-ambiguous.
- **Effect:** exact −1, ambiguous +1.
- **Patch:** the first hunk of the L1 substitution patch makes this same wrong substitution. It must not be used. (The patch file itself is unchanged.)

### Finding D. studioCss is not a preview string (pending Aleem)

- **Where it renders:** `studioKit.tsx` lines 113 to 253 (studioCss) are injected as `<style>{studioCss}</style>` at `ExperienceStudioTab.tsx:373`, which styles the live admin page itself, not a preview frame.
- **The real previews:** frameHtml (lines 54 to 65) goes into a sandboxed iframe through PreviewFrame. So do EmailPreview (3 rows), MessageAsSent (2) and OutboundBodyView (1). That makes 12 true preview rows in total.
- **The 203 D6 rows, checked one by one:**
  - Source: every literal is present on its recorded line.
  - Destination: all render on the live admin page.
  - Theme and audience: all are in light-theme context; all are admin-only.
  - L1 classification: all D6.
  - Proposed: the colour line, keeping L1's outcome.
  - Roles: text 89, border 35, background 79.
  - Outcomes: near 80, ambiguous 64, gap 42, exact 17.
- **Other studioCss rows:** the 8 EX-5 rows in studioCss move to the colour line as exact-ambiguous. The frameHtml EX-5 row (line 57) stays D6. The 4 EX-7 studioCss rows stay in deferred shadows.
- **Effect:** exact +17, ambiguous +72, near +80, gap +42, D6 −211.

The per-row working table for the 203 rows is kept outside the repository and is available on request.

### Finding E1. `studioKit.tsx:207`, `.es-surf.on` (new; not applied; pending Aleem)

- **Recorded:** two `#1a1a1a` rows, both as background, exact match to `--surface-inverse`.
- **Correct:** in the source one of them is `border-color`. No border token has that value, so that row is exact-ambiguous.
- **Effect:** exact −1, ambiguous +1; confirmed unchanged. Substitution recommendation 36 to 35.

**Same pattern, no count change.** Six other studioCss lines repeat one literal across different properties but record a single role:

- line 129 `#3c7a26`: a gap whatever the role;
- the `#367895` copies at lines 139, 145, 200 and 212: exact-ambiguous under the EX-5 ruling anyway;
- line 212 `#fb2832` (`.es-lifedot.cur`): the border copy would match only `--border-brand` (red-500). That could be exact if Aleem decides the meaning fits. Not counted.

### Finding E2. 45 colour-line rows are dark-theme rows (new; not applied; pending Aleem)

| File | Lines | Rows | Dark context |
|---|---|---|---|
| `FeedControlTab.tsx` | 365, 371, 389, 424, 440, 443, 446, 451, 453, 463 | 39 | `@media (prefers-color-scheme: dark){…}` |
| `cardComments.css` | 20 to 23 | 6 | `[data-theme='dark'] .tlc-…` |

- **In L1:** all 45 are `colour` rows with no exception tag (gap 43, near 2; admin-only 39, shared 6). None is an unresolved row, so **none is part of the 1,301**.
- **What L1 did:** counted them on the ratcheted line. R0 §2.3 puts dark-theme values on the dark-only line.
- **Effect:** gap −43, near −2, ratcheted −45, dark-only +45. Confirmed drift not affected.

### Dark-theme breakdown for EX-1a and EX-1b (by selector context)

| | Light | Active dark | Unapplied dark | Total |
|---|---|---|---|---|
| EX-1a | 262 (261 CSS, plus `PeerWinsPanel.tsx:45`, a JS accent written to `--pw-accent`) | 155 | 29 | 446 |
| EX-1b | 42 (25 same value, 17 different) | 18 (all different) | 0 | 60 |

- **EX-1a active dark (155):** studio.css 58, CommunityThreadPanel 16, PeerWinsPanel 16, portfolio.css 13, themeKit 13, architectTimeMachineStyles 12, AssessmentPanel 12, CardSurveyExperience 10, FeedControlTab 5.
- **Unapplied (29):** the `.gps-dark-tokens` block at studio.css:17. The class name appears only at studio.css:17 and :449 in the whole repository and is never applied, so these rows never render.
- **EX-1b active dark (18):** timeline.css 14, themeKit 4.
- **Deliberate contrast adjustments (6, all light, all with a contrast comment):** `commsHub.css:273` sets `--color-primary #D91A23` and `--color-primary-light #B8141C`; `voiceStudio.css:9` to `:12` sets the same two plus `--status-success #2F6B1F` and `--status-danger #B8141C`.
- **EX-1a light rows equal to a contract value:** 67.
- **Dark rows from the unresolved set for Aleem to place (202):** EX-1a active 155, EX-1a unapplied 29, EX-1b active 18. EX-6 adds a further 39 (see the companion document).

## 5. Arithmetic

| Stage | exact | ambig. | confirmed | near | gap | uncl. | ratcheted | D6 | dark-only | unresolved |
|---|---|---|---|---|---|---|---|---|---|---|
| A original L1 | 21 | 513 | 534 | 211 | 1,407 | 2 | 2,154 | 215 | 18 | 1,358 |
| B + rulings (proposed) | 24 | 558 | 582 | 211 | 1,405 | 4 | 2,202 | 224 | 18 | 1,301 |
| C + JourneyInsightRail (proposed) | 23 | 559 | 582 | 211 | 1,405 | 4 | 2,202 | 224 | 18 | 1,301 |
| **D + studioCss (proposed)** | **40** | **631** | **671** | **291** | **1,447** | **4** | **2,413** | **13** | 18 | **1,301** |
| E + 207 and 45 dark (not applied) | 39 | 632 | 671 | 289 | 1,404 | 4 | 2,368 | 13 | 63 | 1,301 |

- D ratcheted: 40 + 631 + 291 + 1,447 + 4 = 2,413. E ratcheted: 39 + 632 + 289 + 1,404 + 4 = 2,368.
- D6: 224 − 203 − 8 = 13.
- D matches all nine previously proposed figures (40 / 631 / 671 / 291 / 1,447 / 4 / 2,413 / 13 / 1,301). The only differences are in E, and the rows behind them are `studioKit.tsx:207` and the 45 rows in Finding E2.
- **Substitution recommendation (never applied):** L1 17, B 20, C 19, D 36, E 35.

### Allocation of the 1,301 unresolved rows only (revised, proposed)

| Line | Rows | Made up of |
|---|---|---|
| Ratcheted | 466 | EX-1a 262, EX-1b 42, EX-3 19, EX-8 103, EX-11 40 |
| Dark-only | 241 | EX-1a 155 + 29, EX-1b 18, EX-6 39 |
| Dataviz | 313 | EX-2 |
| Iframe documents | 162 | EX-6 light |
| Deferred (shadows) | 119 | EX-7, including 2 dark rows |
| **Total** | **1,301** | |

The 45 dark rows in Finding E2 are not in this table. In L1 they were `colour` rows, not unresolved rows, so their move shows in the stage E row of the arithmetic table (dark-only 18 to 63). EX-1c is also outside the 1,301; it could add up to 71 occurrences, reach unresolved.

### Line totals if everything is adopted (proposed)

| Line | Classified (D) | Classified (E) | From the 1,301 | Total (D) | Total (E) |
|---|---|---|---|---|---|
| Ratcheted | 2,413 | 2,368 | 466 | 2,879 | **2,834** |
| Dark-only | 18 | 63 | 241 | 259 | **304** |
| Dataviz | 52 | 52 | 313 | 365 | 365 |
| Iframe documents | 0 | 0 | 162 | 162 | 162 |
| Deferred (shadows) | 0 | 0 | 119 | 119 | 119 |
| D6 | 13 | 13 | 0 | 13 | 13 |
| Allow-listed | 70 | 70 | 0 | 70 | 70 |
| Open | 7 | 7 | 0 | 7 | 7 |
| **Total** | **2,573** | **2,573** | **1,301** | **3,874** | **3,874** |

Both columns add up to the inventory's 3,874 rows, so nothing is counted twice and nothing is lost.

## 6. Rechecks requested by Aleem

| Item | Result |
|---|---|
| 88 white rows | All exact-ambiguous: colour line 72, studioCss 14, frameHtml 1, other D6 1. Each lists 4 candidates. Removing the text tokens `--action-fg` and `--action-green-fg` leaves `--surface-card` and `--surface-page`, so they stay exact-ambiguous. No overlap with EX-5. |
| 14 near rows whose only candidate is `--action-fg` | 9 on the colour line, 5 in studioCss. Under the ruling they have no candidate that fits the role. Whether they stay near or become gap is question 13. |
| EX-9 | Flag only, worded as ruled, no DS PR #1 values quoted. `timeline.css:503` (pressed colour used as a resting fill) carries the flag. |
| CoryMark | Line 11 gap, line 33 near, as ruled |
| `CoryOverlay.tsx:118` | Both whites unclassified, both noted |
| Substitution patch | A recommendation only. Its JourneyInsightRail hunk is wrong, and so would be the 207 row if the patch were rebuilt. The patch file is unchanged. |

## 7. Questions for Aleem

1. Accept the studioCss correction (Finding D)?
2. The three borderline EX-5 rows: `TimelineEditorTab.tsx:1201`, `timeline.css:503`, `studioKit.tsx:117`. Recommended: exact-ambiguous for all three. (`studioKit.tsx:117` as exact would make the exact count 41.)
3. Accept the JourneyInsightRail correction (Finding C)?
4. Accept the `studioKit.tsx:207` correction (Finding E1)?
5. Move the 45 dark-theme colour rows to dark-only (Finding E2)?
6. EX-1b: keep a separate "scoped forks" list rather than widening §3.7?
7. EX-2: treat Mermaid diagrams as dataviz, listed separately?
8. EX-4: keep D3 strict for `--status-*` tokens used on text?
9. EX-6: a separate report-only iframe-documents line, with its 39 dark rows on dark-only?
10. EX-8: count gradient stops per stop or per gradient?
11. How to treat the 29 rows in the unapplied `.gps-dark-tokens` block?
12. Approval style: decide all items at once, or one by one?
13. The 14 near rows with no role-fitting candidate: stay near, or become gap?

## 8. Preservation of the original L1

- The L1 inventory, run log, sign-off, exception register, decisions file, contract snapshot, independent outputs and substitution patch are unchanged.
- This report and its companion are new files. They reference L1 rows by file and line and do not restate L1 figures as corrected.
- The R0 definition, the progress file and the platform tool's decision copy are unchanged.
- A separate dated reconciliation record will be created only after Aleem rules.

## 9. Verification checklist

| Check | Result |
|---|---|
| Baseline reproduced | Done. All figures match L1. |
| 203 studioCss rows, one by one | Done. Source, destination, theme and audience confirmed; roles text 89 / border 35 / background 79. |
| Role errors | 2 found (`JourneyInsightRail.tsx:59`, `studioKit.tsx:207`). 6 more repeated-literal lines change no count. |
| EX-1a and EX-1b theme breakdown | Done. 262/155/29 and 42/18, from selector context. |
| Dark rows elsewhere | 45 on the colour line, 39 in EX-6, 2 in EX-7 |
| Duplicates | None |
| Missing rows | None |
| A, B, C, D arithmetic | Done. D equals every earlier proposed figure. |
| 1,301 allocation | 466 + 241 + 313 + 162 + 119 = 1,301; the 45 dark colour rows are kept separate |
| All lines total 3,874 | Done, for both D and E |
| EX-1c reach | **Unresolved.** Needs a manual review per use site. |

## 10. Closing statement

- **Verified:** everything marked done in the checklist.
- **Changed from L1:** nothing in the L1 files. Stage D is the proposed set of figures; stage E items are listed as pending.
- **Uncertain:** EX-1c reach; whether `--border-brand` fits at `studioKit.tsx:212`; the 14 near rows.
- **Aleem-only decisions:** all 13 questions, and every figure past stage A.
- **Ready:** ready for Aleem's review as a recommendation. Not to be applied until Aleem rules.
