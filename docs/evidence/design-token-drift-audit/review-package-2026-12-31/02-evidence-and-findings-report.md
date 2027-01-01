# Design-token drift audit: evidence and findings report

For: Mohammed Abdul Aleem
Baseline: platform commit 48fb4906 (read-only clone)
Status: draft for your review. Not signed, not applied.

The decisions you are asked to make are in `03-decision-requests.md`. This report gives the evidence behind them.

## 1. What was done since 26 December

| Workstream | Scope | Result |
|---|---|---|
| A | The 465 rows you allocated to the ratcheted line (EX-1a 262, EX-1b 42, EX-3 18, EX-8 103, EX-11 40) | All 465 classified |
| B | EX-1c, all 80 fallback occurrences, checked per use site | All 80 classified |
| Recalculation | Confirmed figure from your baseline plus A and B | 838 (821 excluding EX-1c) |
| Patch rebuild | The 38 exact rows | 15 safe, 23 held |
| Gaps-first list | Every gap on the ratcheted line | 1,726 rows |

Your previous rulings, the original L1 records, the L1 sign-off and the historical L1 substitution patch were not changed.

## 2. Findings: the figures

Confirmed drift = exact + exact-ambiguous (your 21 December ruling 1).
Ratcheted = exact + exact-ambiguous + near + gap + unclassified.

| Step | exact | exact-ambiguous | **Confirmed** | near | gap | unclassified | **Ratcheted** |
|---|---|---|---|---|---|---|---|
| Your 26 Dec baseline (section 6) | 40 | 631 | **671** | 289 | 1,404 | 4 | **2,368** |
| + the 465 (Workstream A) | +36 | +114 | +150 | +25 | +286 | +4 | +465 |
| After the 465 | 76 | 745 | **821** | 314 | 1,690 | 8 | **2,833** |
| + EX-1c, the 54 that paint (Workstream B) | +2 | +15 | +17 | +1 | +36 | 0 | +54 |
| **Now** | **78** | **760** | **838** | **315** | **1,726** | **8** | **2,887** |

Check: 78 + 760 + 315 + 1,726 + 8 = 2,887.

How the 465 break down (exact / exact-ambiguous / near / gap / unclassified):

| Group | exact | exact-ambiguous | near | gap | unclassified |
|---|---|---|---|---|---|
| EX-8 | 0 | 39 | 5 | 59 | 0 |
| EX-11 | 0 | 0 | 0 | 40 | 0 |
| EX-3 | 0 | 15 | 0 | 3 | 0 |
| EX-1b | 7 | 22 | 0 | 13 | 0 |
| EX-1a | 29 | 38 | 20 | 171 | 4 |
| **Total** | **36** | **114** | **25** | **286** | **4** |

EX-1c: 2 exact, 15 exact-ambiguous, 1 near, 36 gap (54 paint). The other 26 do not paint: 17 are not counted and 9 are Bootstrap names, report only.

### All lines

| Line | Your 26 Dec table | Now |
|---|---|---|
| Ratcheted | 2,833 | 2,887 |
| Dark-only | 304 | 304 |
| Dataviz | 366 | 366 |
| Iframe documents | 162 | 162 |
| Deferred (shadows) | 119 | 119 |
| D6 | 13 | 13 |
| Allow-listed | 70 | 70 |
| Open | 7 | 7 |
| EX-1c not counted | (outside) | 17 |
| EX-1c report only | (outside) | 9 |
| **All lines** | **3,874** | **3,954** |

Why the figures differ from yours:
1. **Ratcheted after the 465 is 2,833, as in your table.** Classifying them moved rows between outcomes, not between lines.
2. **Confirmed rises by 150 because of the 465.** Your record said their exact and exact-ambiguous rows "will add to 671" without giving a number.
3. **EX-1c adds 54, not "up to 71".** 17 fewer paint than your ceiling:
   - 16 fallbacks never paint, because the name is declared on an ancestor;
   - 1 is inside a code comment.
4. **All lines rise by 80.** The EX-1c occurrences came from L1's separate fallback list, not from the inventory.
5. **Unclassified rises from 4 to 8.** These are the four declarations that are never read.

Gaps (1,726) are on the ratcheted line but are not confirmed drift. The dark-only, dataviz, iframe, deferred, D6, allow-listed and open lines are unchanged and outside both.

## 3. The substitution patch (candidate, not applied)

Files, in `docs/evidence/design-token-drift-audit/`:
- `substitution-patch-48fb4906-rebuilt-2026-12-31.diff`: the candidate patch. 15 substitutions in 4 files, SHA-256 `19b3830b…`. The cross-check in `00-cross-check-for-mihret.md` records `ecfdc62e`, the hash of the same patch with Windows (CRLF) line endings. The committed file uses Unix (LF) line endings, which is the form that applies to the platform's committed files; its SHA-256 is `19b3830b6b3e256a991169c4e3d9bdf559dc85d7ac85d0bdb46951cb7d151797`. The content is otherwise identical.
- `substitution-patch-48fb4906-rebuilt-2026-12-31.md`: the review document. It covers all 38 entries with file, line, current value, token, proposed text, status and reason.
- The historical `L1-substitution-patch-48fb4906.diff` is unchanged and separate.

### Checks on all 38

| Check | Result |
|---|---|
| Literal at the recorded file, line and column | 38 / 38 |
| Token in the property's R0 §3.3 role family | 38 / 38 |
| Token's contract light value equals the literal | 38 / 38 |
| `git apply --check` against the clone | passes; clone left unchanged |
| Brace, semicolon and backtick balance on changed lines | unchanged |
| `tsc --noEmit` | not run (the clone has no `node_modules`); all changes sit inside CSS template strings |
| Browser render | not done; the theme analysis is static |

### The 15 safe substitutions

These are the base declarations of the local panel variables:
- `CardSurveyExperience.tsx:85`: 3 entries;
- `CommunityThreadPanel.tsx:224`: 4 entries;
- `PeerWinsPanel.tsx:164`: 4 entries;
- `architectTimeMachineStyles.ts:5`: 4 entries.

They are safe for three reasons:
- **In light**, the token gives the same value.
- **In dark**, each panel has its own dark rules (an `@media (prefers-color-scheme: dark)` block and a `:root[data-theme="dark"]` rule) that override the base value, so the token is never painted. Inside forced-light wrappers, the panel's light rule wins instead.
- **Other scopes** that declare the same tokens in light use the same values. The two scopes that set `--action-bg-press` to a different value (`.cbv2-shell` and `/try`'s enterprise brand) do not render these panels, by import trace.

### The 23 held entries

All 23 equal their token in light. The concern is how they render in dark mode and inside light-only areas.
- **13 light-theme pins.** These rules keep the panels light inside forced-light wrappers.
  - `TodayFeedV2.tsx:225` and `TodayPlan.tsx:76` render `<div className="tl-de" data-theme="light">` inside the portal's `.te-main`.
  - When the page is dark, `timeline.css:28` sets the dark values on that wrapper.
  - The token would therefore paint white text on the pinned white panel. The literal is what keeps the pin working.
- **2 greens with no dark override** (`--svx-good`, `--leaf-action`). Today they are #5BA63C in every theme. `--action-green-bg` is #77BB4A in dark. This would also reach the admin previews that are meant to stay light.
- **2 EX-1c fallbacks** (`timeline.css:554`, `:573`). `--tl-strong` is declared nowhere. With `var(--text-strong)` the text would turn #FFFFFF in the dark Classroom.
- **6 same-value removals** (`timeline.css:12-14`, `.tl-de`). These declarations pin the scoped fork light. `timeline.css:24-27` says the admin Experience Studio previews keep a standalone light rendering. Removing them would let the global dark values through.

The held entries keep their exact outcome and stay in the 838.

## 4. The gaps-first list

Files, in the same folder:
- `gaps-first-list-48fb4906-2026-12-31.csv`: 1,726 rows, one per gap, SHA-256 `d91cb574…`.
- `gaps-first-list-48fb4906-2026-12-31.md`: the summary.

How the 1,726 are made up:
- L1 colour-line gaps 1,407;
- less the 2 computed colours (ruling of 21 December);
- plus the 42 studioCss gaps (decision 1);
- less the 43 dark-theme gaps (decision 5), giving your baseline of 1,404;
- plus 286 from Workstream A and 36 from EX-1c.

No row was merged or dropped.

### By kind

| Kind | Rows | What it means |
|---|---|---|
| Missing token: no contract token within ΔE 2.0 | 1,251 | No token of any family is close |
| Missing token: translucent | 380 | Alpha below 1; no contract token has alpha below 1 (R0 §3.1) |
| Existing token outside the role family | 36 | A token is within ΔE 2.0, but it belongs to another family |
| Multi-role: an in-family token for one role only | 5 | Read in more than one role, no equal token; gap under D-EX1a-3 |
| Role with no D3 family | 54 | Fill, stroke and chart uses |

- That makes **1,631 missing token definitions** and **41 rows with an existing token outside the role family**. The 41 are the rows that depend on your near-versus-gap ruling.
- **Multi-role cases:** 177 gap rows are read in more than one role. Of these, 81 are L1 rows, which L1 counted once under their least-resolved role. 60 are tagged with question A1.

By role family: text 512, background 709, border 260, multi-role 177, no D3 family 68.

### Largest repeated values

There are 602 distinct values; 246 repeat, covering 1,370 rows. The 25 largest groups cover 580 rows. The biggest are:
- `#718096` (42 rows, 14 files);
- black at alpha 0.5 (39 rows, 36 files);
- `#E53E3E` (37);
- `#D69E2E` (36);
- `#38A169` (35);
- `#2B6CB0` (28);
- `#E2E8F0` (27).

46 values appear under more than one name, and some generic names (`bg`, `--line`, `--muted`) carry many values. These are listed side by side, not merged. EX-11 is grouped by base colour and alpha, as you ruled.

### The nearest-token column

It is for orientation only. It shows which part of the palette a value sits near. It does **not** propose a substitution: under R0 §3.2 a gap has none.

### New design-system questions

The list raises three new design-system questions:
- translucent tokens;
- status-colour tokens;
- a D3 family for fill, stroke and chart.

They are B1 to B3 in the decision requests.

## 5. Evidence limits

- **Reads:** for Workstream A, the role comes from reads in the traced files of each scope. Reads elsewhere are not verified.
- **Render paths:** for EX-1c, scope comes from the render tree at 48fb4906. Other render paths are not verified.
- **Global verification:** no classification is described as globally verified.
- **Baseline gaps:** the 1,404 keep their L1 classifications. Only their nearest-token columns were recomputed, with the same matcher and contract snapshot.
- **Names for L1 rows** were read from the source line. JS keys were found by pattern matching, so a few may be imprecise.
- **Patch, verified:** every literal at its recorded location, every token in its role family with the same light value, `git apply --check` passing against the clone, brace and semicolon balance unchanged.
- **Patch, not tested:** nothing was rendered in a browser, and TypeScript checking (`tsc --noEmit`) was not run. The theme analysis is static: CSS rules and an import-traced render tree.
- **Multi-role upper figure:** the 896 counts the 58 rows flagged "read in more than one role". Two EX-1b rows (`commsHub.css:273`, `voiceStudio.css:10`) are also read in three roles but were classified under the EX-1b rulings. They are not in 896. If your multi-role rule also applies to them, the upper figure is 898.
- **Scripts:** the read-only scripts that produced the figures, the patch and the gaps list are not in the repository. The figures can be checked from the files here; `00-cross-check-for-mihret.md` lists 47 checks and their sources.
- **Unresolved:** the background behind the two `.voice-studio` status colours is not stated in the source.

## 6. Record of what stays unchanged

- The L1 inventory, report, run log, sign-off and historical substitution patch.
- Your rulings of 21 and 26 December, and the reconciliation record.
- The tracking files `classification-465-48fb4906.csv` (465 rows) and `classification-ex1c-48fb4906.csv` (80 rows).
- Nothing was committed, merged, deployed or applied to the platform.
