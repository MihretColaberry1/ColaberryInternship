# Design-token drift audit: recommendations for the 11 open exceptions (2026-12-25)

> **Status: RECOMMENDATIONS ONLY, PENDING REVIEW AND APPROVAL BY ALEEM.**
> None of these recommendations has been applied. Each exception in `exception-register.md` remains open, and the register itself is unchanged.

**Prepared for:** Mohammed Abdul Aleem
**Audited platform commit:** `48fb4906af0a737bcaa9101ce4d411645f5adaa7`
**Companion document:** [reconciliation-report-2026-12-25.md](reconciliation-report-2026-12-25.md) (figures, findings and arithmetic)

EX-5 and EX-9 were ruled on by Aleem on 2026-12-21 and are covered in the companion report. The 11 below are the remaining open exceptions: EX-1a, EX-1b, EX-1c, EX-2, EX-3, EX-4, EX-6, EX-7, EX-8, EX-10 and EX-11.

Each entry uses the same format:
**A** the question · **B** the facts · **C** the count · **D** the R0 rule involved · **E** the options · **F** the recommendation · **G** the effect on the figures · **H** what Aleem needs to decide.

All effects in G are proposed and apply to the allocation of the 1,301 unresolved rows only. The 45 already-classified dark-theme colour rows (Finding E2 in the companion report) are not part of any exception below.

---

## EX-1a. Literals in component-local custom properties (446)

- **A.** Are literals in component-local custom properties (`--svx-*`, `--gps-*` and similar) counted, and per declaration or per `var()` read?
- **B.** The properties are declared with literal colours. By selector context: 262 light (261 CSS, plus `PeerWinsPanel.tsx:45`, a JS accent written to `--pw-accent`), 155 in active dark-theme blocks, 29 in the `.gps-dark-tokens` block at `studio.css:17`, which is never applied anywhere in the repository. 67 of the light rows equal a contract value.
- **C.** 446 (262 light, 155 active dark, 29 unapplied).
- **D.** R0 §3, a value in a constant whose value reaches styling; §2.3, light theme only.
- **E.** (1) Count per declaration. (2) Count per `var()` read. (3) Exclude.
- **F.** Count per declaration, so each literal counts once where it is written. Light rows go on the ratcheted line; active dark rows on dark-only. The 29 unapplied rows go on dark-only with a note that they never render.
- **G.** Ratcheted +262, dark-only +184 (155 + 29).
- **H.** Per declaration or not; how to treat the 29 unapplied rows (question 11).

## EX-1b. Contract token names re-declared inside component scopes (60)

- **A.** Are these ordinary findings, reconciliation items, or both?
- **B.** 42 light (25 same value as the contract, 17 different) and 18 active dark (all different; timeline.css 14, themeKit 4). Six of the light rows are commented contrast adjustments: `commsHub.css:273` (`--color-primary #D91A23`, `--color-primary-light #B8141C`) and `voiceStudio.css:9` to `:12` (the same two, plus `--status-success #2F6B1F`, `--status-danger #B8141C`).
- **C.** 60.
- **D.** §3.7 defines reconciliation only for `tokens.css` and the bridge `:root`.
- **E.** (1) Ordinary findings only. (2) Widen §3.7. (3) Ordinary findings plus a separate "scoped forks" list.
- **F.** Option 3: count them as ordinary findings and also list them as scoped forks, without widening §3.7. Mark the six contrast adjustments as deliberate, needing a design-system decision, not automatic replacement.
- **G.** Ratcheted +42, dark-only +18.
- **H.** The scoped-forks list instead of widening §3.7 (question 6), and whether deliberate contrast adjustments count as drift.

## EX-1c. `var(--t, literal)` fallbacks where `--t` is not a contract token (80 occurrences, 38 pairs)

- **A.** What should the fallback literal be compared with, when `--t` is local or undefined?
- **B.** 37 occurrences use a name declared nowhere in the frontend; 34 use names declared in component code; 9 are Bootstrap `--bs-*`. A spot check of 18 names found none set from JavaScript. Declarations are scoped (for example `--muted` is declared in at least nine places, `--gps-line` under four `.gps` scopes), and L1 kept at most three sample sites per pair.
- **C.** 80 occurrences. Reach per use site is **unresolved** and cannot be settled automatically.
- **D.** §3.1, the fallback rule.
- **E.** (1) Treat every fallback as a literal finding. (2) Decide per use site. (3) Report only.
- **F.** Where the name is declared nowhere, the fallback always paints, so treat it as a literal finding. Where the name is declared in scope, review each use site manually. Bootstrap names: report only.
- **G.** Outside the 1,301. Up to +71 occurrences (80 minus the 9 Bootstrap), unconfirmed until the manual review.
- **H.** The rule, and approval for the manual review.

## EX-2. Data visualisations not built with recharts (313)

- **A.** Does A1 cover data visualisations built with other libraries?
- **B.** force-graph 197, global d3 41, Mermaid 26 (`WorkGraphTab.tsx` 21, `MermaidDiagram.tsx` 4, `govBidAssessment.ts` 1), canvas 18, hand-built SVG 13, departmentConfig 18.
- **C.** 313.
- **D.** §4 A1 cites recharts only.
- **E.** (1) Extend A1 to any data visualisation. (2) Recharts only; the rest are ordinary findings.
- **F.** Option 1, extend A1 to any data visualisation regardless of library. List Mermaid separately: those are structure diagrams, not data.
- **G.** Dataviz line +313.
- **H.** The A1 scope, and Mermaid (question 7).

## EX-3. Chart axes, gridlines, tooltips and legends (19)

- **A.** Are chart chrome colours dataviz (A1) or ordinary UI?
- **B.** 14 white tooltip backgrounds (4 of them recharts `contentStyle`), 4 dark Sankey HTML tooltip rows (`JourneySankeyChart.tsx:419` to `:428`), 1 LabelList white fill (`AnalyticsTab.tsx:207`).
- **C.** 19.
- **D.** §4 A1, "passed to chart elements".
- **E.** (1) Dataviz. (2) Ordinary UI.
- **F.** Ordinary UI. Tooltips are HTML surfaces, not encodings of data. The LabelList fill is borderline and noted.
- **G.** Ratcheted +19.
- **H.** Confirm, and rule on the LabelList fill.

## EX-4. Foreground `--status-*` tokens for status text (23 candidates)

- **A.** Can a foreground `--status-*` token satisfy D3 for text that communicates that status?
- **B.** All 23 candidates are already exact-ambiguous under L1. `CardDetailBody.tsx:461` (`#5BA63C`) has 2.94:1 contrast, below WCAG AA for normal text.
- **C.** 23 candidates.
- **D.** §3.3 D3: text maps to `--text-*`; otherwise exact-ambiguous.
- **E.** (1) Allow `--status-*` for status text. (2) Keep D3 strict.
- **F.** Keep D3 strict. Pass the 2.94:1 case to the accessibility track.
- **G.** None.
- **H.** Confirm (question 8).

## EX-6. Learner lesson documents in sandboxed iframes (201)

- **A.** Are lesson documents rendered in sandboxed iframes (`cardDocs.ts` into `CardDetailBody.tsx:250`, `:256`, `:424`) preview strings under D6?
- **B.** `cardDocs.ts` contains no `var(--`. It renders as a srcDoc iframe. All rows are shared. 39 rows sit under `@media(prefers-color-scheme:dark)`.
- **C.** 201 (162 light, 39 dark).
- **D.** §4 D6, "strings for a preview frame".
- **E.** (1) D6. (2) Ratcheted. (3) A separate report-only iframe-documents line.
- **F.** Option 3. Learners do see these documents, but tokens cannot reach a srcDoc document without injecting them. The 39 dark rows go on dark-only.
- **G.** Iframe-documents line 162; dark-only +39.
- **H.** The line and the 39 dark rows (question 9).

## EX-7. Colours inside shadows (119)

- **A.** Is a colour inside `box-shadow`, `text-shadow` or `drop-shadow` a colour finding (in scope) or a shadow (out of scope)?
- **B.** box-shadow 110, text-shadow 7, drop-shadow 2. 58 are black with alpha; 2 are in dark-theme context.
- **C.** 119.
- **D.** §2.3, shadows "not in scope yet".
- **E.** (1) Count now as colour. (2) Defer.
- **F.** Defer to pass two (radius and shadow), keeping the rows listed.
- **G.** Deferred line 119 (including the 2 dark rows).
- **H.** Confirm.

## EX-8. Gradient stops (103)

- **A.** Which D3 role applies to gradient stops?
- **B.** linear 93, radial 3, conic 1, SVG `<stop>` 6. 94 are shared.
- **C.** 103.
- **D.** §3.3 D3 names no gradient role.
- **E.** (1) One finding per stop, as background. (2) One finding per gradient.
- **F.** Per stop, as background. A gradient paints a background, and per-stop counting matches how L1 counted.
- **G.** Ratcheted +103.
- **H.** Per stop or per gradient (question 10).

## EX-10. Reconciliation items outside colour and spacing (8 distinct names)

- **A.** Should legacy-versus-DS differences outside colour be listed?
- **B.** `--radius-sm`, `--radius-md`, `--radius-lg`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--font-body`, `--font-mono` (`--font-mono` appears twice).
- **C.** 8 distinct names.
- **D.** §3.7 is not limited by value type; §2.3 limits the ratchet to colour and spacing.
- **E.** (1) List them. (2) Omit them.
- **F.** List them as reconciliation items, off the ratchet. Radius and shadow carry into pass two.
- **G.** None.
- **H.** Confirm.

## EX-11. Alpha byte appended at the point of use (40)

- **A.** When the consumer appends an alpha byte (`` `${color}20` ``), is the finding the base literal or the painted tint?
- **B.** `TimelineEditorTab` 31, `BusinessProcessesTab` 5, `StrategyPromptsTab` 3, `CoryPanel` 1.
- **C.** 40.
- **D.** §3.1, alpha must match exactly for an exact match.
- **E.** (1) The base literal. (2) The painted tint.
- **F.** The painted tint, with the base literal recorded as evidence. No opaque token can match it exactly.
- **G.** Ratcheted +40.
- **H.** Confirm.

---

## Effect of all 11 recommendations on the 1,301 unresolved rows (proposed)

| Line | Rows | From |
|---|---|---|
| Ratcheted | 466 | EX-1a 262, EX-1b 42, EX-3 19, EX-8 103, EX-11 40 |
| Dark-only | 241 | EX-1a 155 + 29, EX-1b 18, EX-6 39 |
| Dataviz | 313 | EX-2 |
| Iframe documents | 162 | EX-6 light |
| Deferred (shadows) | 119 | EX-7 |
| **Total** | **1,301** | |

EX-4 and EX-10 change no count. EX-1c sits outside the 1,301 (up to +71, unresolved). The 45 dark-theme colour rows from the companion report are already classified and are not included here.

## The 13 questions for Aleem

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
