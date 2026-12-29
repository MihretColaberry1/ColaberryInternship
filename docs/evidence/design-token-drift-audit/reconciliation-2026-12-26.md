# Reconciliation record, 2026-12-26: Aleem's rulings on the L1 design-token drift audit

**Capability:** `product_experience.design_token_drift_audit`
**Audited platform commit:** `48fb4906af0a737bcaa9101ce4d411645f5adaa7` (unchanged)
**Decided by:** Mohammed Abdul Aleem, accountable manager, in his Basecamp reply of 26 December 2026
**Recorded by:** Mihret Netsereab, 28 December 2026

> **Status: rulings recorded. 671 is the current confirmed-drift baseline, not the final signed-off figure.**
> The classification of the 465 unresolved rows that join the ratcheted line, and the EX-1c review of all 80 fallback occurrences, are still pending. Aleem signs the final figure as the "can only go down" baseline after those two pieces are done.

## What this record is

- It **adds to** the L1 audit. It does not replace it.
- The L1 inventory, report, run log, sign-off, exception register, decisions files, contract snapshot, independent outputs and substitution patch are **unchanged**.
- The two review documents Aleem ruled on are kept **exactly as sent**:
  - [reconciliation-report-2026-12-25.md](reconciliation-report-2026-12-25.md)
  - [exception-recommendations-2026-12-25.md](exception-recommendations-2026-12-25.md)

  Where they say "pending" or contain an error, this record gives the decision or the correction (section 2).
- Rows are referenced by file and line in the L1 inventory.

## 1. Earlier rulings, 21 December 2026 (context)

These were applied in the 2026-12-25 review documents and are recorded here for the first time.

1. Confirmed drift is exact plus exact-ambiguous (534 at L1, replacing 745). Near matches stay on their own line.
2. Computed colours are unclassified (gaps 1,405, unclassified 4). `CoryOverlay.tsx:118` switches between two fixed whites (40% and 30%); both are noted.
3. EX-5: a matching value is not enough; the token's meaning must fit the use. Where it does not, the row is exact-ambiguous with no automatic replacement. Text tokens such as `--action-fg` are not listed as candidates for backgrounds.
4. EX-9: `--action-bg-hover`, `--action-bg-press` and `--action-green-bg-hover` carry the same flag, worded "out of date compared with the design system", without quoting design-system values.
5. `CoryMark.tsx` is not a brand mark: line 11 stays a gap, line 33 a near match.

## 2. Correction to the 2026-12-25 documents (question 13 wording)

The review documents describe 14 near rows as having `--action-fg` as their **only** candidate:

- `reconciliation-report-2026-12-25.md`, section 6: "14 near rows whose only candidate is `--action-fg`" and "Under the ruling they have no candidate that fits the role."
- Both documents, question 13: "The 14 near rows with no role-fitting candidate".

**This is wrong.** The inventory lists `--action-fg` followed by "+11 more" for each of the 14 rows, and the full lists include `--surface-card` and `--surface-page`, which fit a background. All 14 are near-white backgrounds. Removing the text tokens, as for the 88 white rows, still leaves a fitting candidate.

**Effect:** none on any count. The 14 rows stay near (9 on the colour line, 5 from studioCss). Aleem's instruction: if a row truly has no fitting candidate left after removing text tokens, make it a gap and report it to him.

## 3. The 13 decisions

Aleem decided all 13 at once (question 12).

| # | Question | Decision | Compared with the recommendation |
|---|---|---|---|
| 1 | studioCss (Finding D) | **Accepted.** studioCss is injected as a `<style>` tag at `ExperienceStudioTab.tsx:373`, so it styles the live admin page and D6 does not apply. The 203 rows and the 8 EX-5 studioCss rows move to the colour line. D6 becomes 13. | As recommended |
| 2 | Three borderline EX-5 rows | `TimelineEditorTab.tsx:1201`: **exact-ambiguous** (a switch's "on" colour is not a button fill). `timeline.css:503`: **exact-ambiguous**, with the EX-9 flag (a resting button fill, so a pressed colour does not fit). `studioKit.tsx:117`: **exact, `--border-focus`** (the border takes this colour only on `:focus-within`, so it is a focus indicator, the same case as the three focus outlines). | **One changed:** `studioKit.tsx:117` exact, not exact-ambiguous |
| 3 | `JourneyInsightRail.tsx:59` (Finding C) | **Accepted.** It is a `borderLeft`, so exact-ambiguous. Do not use that hunk of the substitution patch. | As recommended |
| 4 | `studioKit.tsx:207` (Finding E1) | **Accepted.** One of the two rows is `border-color`, so it is exact-ambiguous. On line 212 the `#FB2832` border stays exact-ambiguous: it only repeats its fill, and the fill is ambiguous. Record the correct role on the other repeated-literal lines too, even where no count changes (section 5). | As recommended |
| 5 | The 45 dark-theme colour rows (Finding E2) | **Accepted.** They move to dark-only under R0 §2.3. The ratcheted line drops by 45 because of this move, not because anything was fixed. | As recommended |
| 6 | EX-1b | **Yes:** a separate "scoped forks" list, and §3.7 stays as signed. The six contrast adjustments count as findings like the rest, tagged "deliberate contrast adjustment", with no substitution proposed. List the six with the colour each sits on. A contrast fix belongs in the design system, not in a component; Aleem decides whether the tokens need to change. | As recommended, plus a list |
| 7 | EX-2 and Mermaid | **Yes.** A1 covers any data visualisation, whatever the library. Mermaid diagrams go on the dataviz line as their own sub-list, because they show structure, not data. | As recommended |
| 8 | EX-4 | **Yes, D3 stays strict.** A status colour is not guaranteed to be readable as text, and `CardDetailBody.tsx:461` at 2.94:1 shows why; send that case to the accessibility track. List the 23 as one design-system question: does the system need text versions of the status colours? | As recommended, plus a list |
| 9 | EX-6 | **Yes.** A separate report-only "iframe documents" line of 162, with the 39 dark rows on dark-only. Note on that line that learners see these documents. Tokens can reach them only if the platform injects them, so list that under "for the platform team". | As recommended, plus a platform note |
| 10 | EX-8 | **Per stop, as background.** That matches how L1 counted. | As recommended |
| 11 | The 29 `.gps-dark-tokens` rows | **Dark-only, tagged "unapplied".** Also list the block under "for the platform team" as styles that are never applied. | As recommended, plus a platform note |
| 12 | Approval style | **All at once.** | n/a |
| 13 | The 14 near rows | **They stay near.** See section 2. | Corrects the documents' wording |

## 4. The 11 exception rulings

Approved as recommended, with one change in EX-3.

| Exception | Ruling |
|---|---|
| EX-1a | Count per declaration. Light rows are ratcheted; active dark rows are dark-only; the 29 unapplied rows are dark-only, tagged "unapplied". For the role, use how the property is read. If it is read in more than one role, record exact-ambiguous. |
| EX-1b | As decision 6. |
| EX-1c | The rule and the manual review are both approved. A name declared nowhere means the fallback always paints, so it is a finding. A name declared in scope is checked per use site. Bootstrap names are report only. List all 80 occurrences, not three samples per pair. |
| EX-2 | As decision 7. |
| EX-3 | **One change:** the 18 tooltip rows are ordinary UI, but the `LabelList` fill at `AnalyticsTab.tsx:207` goes to dataviz. It is a white label drawn on the coloured funnel segments, so its colour depends on the chart palette. |
| EX-4 | As decision 8. |
| EX-6 | As decision 9. |
| EX-7 | Deferred to pass two. Keep the 119 rows listed, with the 2 dark rows tagged. |
| EX-8 | As decision 10. |
| EX-10 | Listed as reconciliation items, off the ratchet. Radius and shadow carry into pass two. |
| EX-11 | The painted tint is the finding, with the base literal as evidence. In the gap list, group these by base colour and alpha. |

## 5. Corrected roles on repeated-literal lines (no count change)

`studioKit.tsx` studioCss lines where one literal appears in more than one property but L1 recorded a single role. Roles as read from the source at 48fb4906:

| Line | Selector | Literal | Roles in the source | Outcome |
|---|---|---|---|---|
| 129 | | `#3c7a26` (3 rows) | text, background, border | gap (does not depend on role) |
| 139 | `.es-btn.pri` | `#367895` | background, border | exact-ambiguous |
| 145 | `.es-tab.on` | `#367895` | text, border | exact-ambiguous |
| 200 | `.es-capchip.on` | `#367895` | background, border | exact-ambiguous |
| 207 | `.es-surf.on` | `#1a1a1a` (2 rows) | background, border | background exact `--surface-inverse`; border exact-ambiguous (decision 4) |
| 212 | `.es-lifedot.done` | `#367895` | background, border | exact-ambiguous |
| 212 | `.es-lifedot.cur` | `#fb2832` (2 rows) | background, border | exact-ambiguous (decision 4) |

The `#367895` border copies are not focus indicators, so under the EX-5 ruling they stay exact-ambiguous.

## 6. Figures after these rulings

### Colour line and other lines

| Line | L1 (original) | After rulings | Note |
|---|---|---|---|
| Exact | 21 | **40** | |
| Exact-ambiguous | 513 | **631** | |
| **Confirmed drift** | 534 | **671** | The rise of 137 is 48 from the EX-5 ruling and 89 from the studioCss correction. None of it is new drift. |
| Near | 211 | **289** | |
| Gap | 1,407 | **1,404** | |
| Unclassified | 2 | **4** | |
| **Ratcheted** | 2,154 | **2,368** | Would be 2,413 without decision 5. The drop of 45 comes from moving dark-theme rows to dark-only under §2.3, not from anything being fixed. |
| D6 (preview strings) | 215 | **13** | |
| Dark-only | 18 | **63** | |
| Dataviz | 52 | 52 | |
| Allow-listed | 70 | 70 | |
| Open | 7 | 7 | |
| Unresolved | 1,358 | **1,301** | |
| **All lines** | 3,874 | **3,874** | |

Ratcheted check: 40 + 631 + 289 + 1,404 + 4 = 2,368.

How the confirmed figure moves from the 2026-12-25 documents: their stage E was exact 39 / exact-ambiguous 632. Decision 2 makes `studioKit.tsx:117` exact, giving 40 / 631. Confirmed drift is unchanged at 671.

### Allocation of the 1,301 unresolved rows

| Line | Rows | Made up of |
|---|---|---|
| Ratcheted | **465** | EX-1a 262, EX-1b 42, EX-3 18, EX-8 103, EX-11 40 |
| Dark-only | **241** | EX-1a 155 active + 29 unapplied, EX-1b 18, EX-6 39 |
| Dataviz | **314** | EX-2 313, EX-3 `LabelList` 1 |
| Iframe documents | **162** | EX-6 light |
| Deferred (shadows) | **119** | EX-7, including 2 dark rows |
| **Total** | **1,301** | |

The 45 dark-theme colour rows in decision 5 are **not** part of this allocation: in L1 they were already-classified colour rows, so their move appears in the table above (ratcheted −45, dark-only +45). EX-1c also sits outside the 1,301.

### Line totals once the allocation is applied (before the 465 are classified)

| Line | Classified | From the 1,301 | Total |
|---|---|---|---|
| Ratcheted | 2,368 | 465 | 2,833 |
| Dark-only | 63 | 241 | 304 |
| Dataviz | 52 | 314 | 366 |
| Iframe documents | 0 | 162 | 162 |
| Deferred (shadows) | 0 | 119 | 119 |
| D6 | 13 | 0 | 13 |
| Allow-listed | 70 | 0 | 70 |
| Open | 7 | 0 | 7 |
| **Total** | 2,573 | 1,301 | **3,874** |

## 7. What is still pending

The confirmed-drift figure of 671 covers only rows already classified. It becomes final only after:

1. **The 465 rows are classified** with D3 and the EX-5 rule (per declaration; a property read in more than one role is exact-ambiguous). Their exact and exact-ambiguous rows will add to 671.
2. **EX-1c is reviewed:** all 80 occurrences listed and each checked per use site.
3. **Aleem signs the final figure** as the "can only go down" baseline.

Other work Aleem asked for, not started in this change:

- Rebuild the substitution patch from the corrected roles. It stays a recommendation; nothing is applied until Aleem approves the fixes.
- Update the tool's decision copy in its own change (platform PR #4937 is merged), then rerun the tool on 48fb4906. It should reproduce the reconciled figures, with every difference explained.
- Reissue the gaps-first list from the reconciled rows, grouped by value (EX-11 grouped by base colour and alpha).
- The six EX-1b contrast adjustments, with the colour each sits on.
- The 23 EX-4 candidates, as one design-system question.
- A "for the platform team" list: token injection for the EX-6 iframe documents, and the never-applied `.gps-dark-tokens` styles.

## 8. Watch item: design-system sync

Platform PR #2342 merged on 22 December 2026 and changed a light-theme value in the platform's copy: `--text-subtle` now points to neutral-600.

- The reconciliation stays on 48fb4906, so it is not affected.
- Before the next scan on main, apply Aleem's 15 December rule: list every final token value that changed and send it to him first.
