# Gaps-first list, 48fb4906 (2026-12-31)

Status: **for Mihret's review. Not sent to Aleem; nothing committed.** No outcome, figure or record was changed to build it.

- List: `gaps-first-list-48fb4906-2026-12-31.csv`, one row per gap, **1,726 rows**, SHA-256 `d91cb574986e00329b59a880c967919717ea4c1404b3082ee505e54cc8a02869`.
- Built by a read-only script from the L1 inventory, the two tracking CSVs and the contract snapshot. Confirmed drift stays at 838 (821 excluding EX-1c). Gaps are not part of the confirmed figure.
- Nothing here proposes a substitution: under R0 §3.2 a gap has none. Any token named below is evidence of distance, not a replacement.

## 1. Where the 1,726 come from

| Part | Rows | How it was taken |
|---|---|---|
| L1 colour-line gaps | 1,407 | `L1-inventory-48fb4906.csv`, `line_kind = colour`, `outcome = gap` |
| less two computed colours | −2 | Ruling of 21 Dec, item 2: `CoryOverlay.tsx:118` (C0938) and `TimelineCard.tsx:35` (C0933) are unclassified |
| plus studioCss gaps | +42 | Decision 1 (Finding D): D6 rows in `studioKit.tsx` lines 113–253 with outcome gap move to the colour line |
| less dark-theme gaps | −43 | Decision 5 (Finding E2): `FeedControlTab.tsx` (10 listed lines) and `cardComments.css` 20–23 move to dark-only |
| **Baseline after the 26 Dec rulings** | **1,404** | Equals reconciliation §6 |
| Workstream A (465) | +286 | `classification-465-48fb4906.csv`, outcome gap |
| Workstream B (EX-1c) | +36 | `classification-ex1c-48fb4906.csv`, outcome gap |
| **Total** | **1,726** | Equals the recalculation of 2026-12-31 |

Each part is asserted in the script, so a mismatch stops the build. No row was merged or removed. One row stays one gap, and every row keeps its source id (`source_row`).

## 2. What each row carries

`gap_id`, source and source row, file, line, column (where recorded), raw literal, value and alpha, role and role family, declared name (where there is one) and where that name came from, gap kind, nearest contract token in any family with its ΔE, nearest token in the role family with its ΔE, the repeated-value group with its size and file count, all the names used for that value, the recorded flags, and a separate column of open questions for Aleem. Rows are ordered from the largest repeated-value group down.

**Gap kind** splits missing definitions from existing tokens that sit outside the role family:

- *Missing: no token within ΔE 2.0.* No contract token of any family comes within ΔE 2.0 of the value.
- *Missing: translucent.* The value has alpha below 1. Under R0 §3.1 no token has alpha below 1, so there is no definition to match.
- *Role has no D3 family.* Fill, stroke, chart or shadow uses. R0 §3.3 names no family for them.
- *Existing token, outside the role family.* A token lies within ΔE 2.0 but belongs to another family (a primitive, a legacy name, a chart or heat token, or a DS token of another role). These are the principle-gap rows.
- *Multi-role, in-family token for one role only.* The value is read in more than one role. One role has an in-family token within 2.0 and no equal token exists, so the row is a gap under D-EX1a-3.

## 3. Summary by gap kind and role family

| Gap kind | text | background | border | multi-role | no D3 family | Total |
|---|---|---|---|---|---|---|
| Missing: no token within ΔE 2.0 | 478 | 470 | 175 | 128 | 0 | **1251** |
| Missing: translucent (no token below alpha 1) | 24 | 221 | 81 | 40 | 14 | **380** |
| Role has no D3 family | 0 | 0 | 0 | 0 | 54 | **54** |
| Existing token, outside the role family | 10 | 16 | 4 | 6 | 0 | **36** |
| Multi-role, in-family token for one role only | 0 | 2 | 0 | 3 | 0 | **5** |
| **Total** | **512** | **709** | **260** | **177** | **68** | **1726** |

Missing definitions: **1631** rows. Existing tokens outside the role family: **41** rows. Role with no D3 family: **54** rows.

By source: L1 baseline: 1362; L1 baseline (studioCss, decision 1): 42; Workstream A: 286; Workstream B (EX-1c): 36.

## 4. Summary by token

### 4a. Declared names (the row is a custom-property declaration, a var() fallback, or a JS key or constant)

373 of 1,726 rows carry a name. The rest (1353) are literals used directly in a property. For L1 rows the name is read from the source line at 48fb4906. Where it is a JS key (for example a status map such as `error`, `failed`), it is labelled that way in `name_source`.

| Name | Rows | Distinct values |
|---|---|---|
| `bg` | 43 | 32 |
| `--muted` | 15 | 6 |
| `--line` | 10 | 7 |
| `bgLight` | 7 | 7 |
| `--bk` | 7 | 7 |
| `medium` | 6 | 5 |
| `accent` | 6 | 6 |
| `fg` | 6 | 6 |
| `--ink` | 6 | 5 |
| `high` | 5 | 4 |
| `low` | 4 | 4 |
| `--line-soft` | 4 | 4 |
| `--tl-mut` | 4 | 1 |
| `--tl-faint` | 4 | 1 |
| `success` | 3 | 3 |
| `critical` | 3 | 2 |
| `--accent` | 3 | 2 |
| `--leaf-deep` | 3 | 1 |
| `--cherry-soft` | 3 | 2 |
| `--muted2` | 3 | 3 |

### 4b. Missing definitions: nearest contract token (any family), for orientation only

These rows have no token within ΔE 2.0. The nearest token shows which part of the palette the value sits near, nothing more.

| Nearest token | Rows |
|---|---|
| `--activity-black` | 110 |
| `--heat-4` | 91 |
| `--heat-0` | 69 |
| `--blue-400` | 51 |
| `--activity-yellow` | 49 |
| `--color-muted` | 46 |
| `--color-success-bg` | 45 |
| `--activity-orange` | 41 |
| `--color-primary` | 39 |
| `--berry-hover` | 38 |
| `--green-800` | 36 |
| `--track-other` | 33 |
| `--color-info` | 30 |
| `--seq-3` | 26 |
| `--heat-3` | 26 |

Translucent rows by base colour: `#FFFFFF` 101, `#000000` 74, `#FB2832` 38, `#1A365D` 20, `#367895` 20, `#2B6CB0` 9, `#5BA63C` 8, `#0F172A` 7, `#E53E3E` 7, `#808080` 7.

### 4c. Existing tokens outside the role family (41 rows)

| Token within ΔE 2.0 (outside the family) | Rows |
|---|---|
| `--heat-0` | 17 |
| `--track-other` | 5 |
| `--cherry-deep` | 3 |
| `--color-info-bg` | 3 |
| `--blue-800` | 2 |
| `--red-800` | 2 |
| `--track-project` | 2 |
| `--berry-hover` | 1 |
| `--green-800` | 1 |
| `--seq-4` | 1 |
| `--color-secondary` | 1 |
| `--activity-orange` | 1 |
| `--color-bg-alt` | 1 |
| `--color-warning-bg-legacy` | 1 |

All 41 come from Workstream A (32) and B (9). L1 gaps had no token within 2.0 in any family.

## 5. By source file (182 files; top 25)

| File | Rows |
|---|---|
| `components/portal/lesson/ImplementationTask.tsx` | 106 |
| `components/timeline/architectTimeMachineStyles.ts` | 93 |
| `pages/admin/orchestration/TimelineEditorTab.tsx` | 65 |
| `components/timeline/timeline.css` | 64 |
| `pages/admin/orchestration/FeedControlTab.tsx` | 50 |
| `components/admin/intelligence/SituationalAwarenessPanel.tsx` | 49 |
| `components/admin/intelligence/CoryCenterTabs.tsx` | 43 |
| `components/timeline/ClaudeStudioRender.tsx` | 43 |
| `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` | 42 |
| `pages/admin/orchestration/studio/studioKit.tsx` | 42 |
| `styles/admin-shell.css` | 41 |
| `components/portal/lesson/KnowledgeChecks.tsx` | 37 |
| `styles/global.css` | 35 |
| `components/portal/lesson/AIStrategy.tsx` | 34 |
| `components/admin/intelligence/CoryPanel.tsx` | 30 |
| `components/portal/lesson/PromptTemplate.tsx` | 29 |
| `pages/admin/intelligence/IntelligenceOSPage.tsx` | 28 |
| `components/timeline/BuildArtifactsRender.tsx` | 27 |
| `pages/portal/projects/proposalStudio/studio.css` | 27 |
| `components/portal/lesson/ConfusionRecoveryDrawer.tsx` | 25 |
| `pages/admin/system/operations/operations.css` | 22 |
| `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` | 19 |
| `components/admin/intelligence/tabs/openclaw/DashboardSubTab.tsx` | 19 |
| `components/admin/ActivityTimeline.tsx` | 18 |
| `components/admin/intelligence/entityPanel/departmentConfig.ts` | 18 |

## 6. Largest repeated groups

The 1,726 rows hold **602** distinct values (colour plus alpha). **246** of them repeat, covering **1370** rows, and 356 occur once. The 10 largest groups cover 317 rows, the 25 largest 580, the 50 largest 793 and the 100 largest 1022.

| # | Value | Rows | Files | Gap kind | Main roles | Names used | Nearest (ΔE) |
|---|---|---|---|---|---|---|---|
| 1 | `#718096` | 42 | 14 | Missing: no token within ΔE 2.0 41; Role has no D3 family 1 | background 24, text 14, multi-role 2 | `idle`, `infrastructure`, `skipped`, `unknown` | `--blue-400` (10.88) |
| 2 | `#000000 a=0.5` | 39 | 36 | Missing: translucent (no token below alpha 1) 39 | background 39 | (none) | `--neutral-1000` (0.00) |
| 3 | `#E53E3E` | 37 | 21 | Missing: no token within ΔE 2.0 29; Role has no D3 family 8 | background 12, text 8, no D3 family 8 | `accent`, `cancelled`, `critical`, `dangerous`, `error`, `failed`, `marketing` | `--color-primary` (3.89) |
| 4 | `#D69E2E` | 36 | 16 | Missing: no token within ΔE 2.0 32; Role has no D3 family 4 | background 17, multi-role 7, text 7 | `finance`, `medium`, `moderate`, `on_hold`, `paused`, `warning` | `--activity-yellow` (3.86) |
| 5 | `#38A169` | 35 | 18 | Missing: no token within ΔE 2.0 28; Role has no D3 family 7 | background 12, text 8, no D3 family 7 | `completed`, `good`, `growth`, `low`, `safe`, `success` | `--heat-4` (6.25) |
| 6 | `#2B6CB0` | 28 | 18 | Missing: no token within ΔE 2.0 23; Role has no D3 family 5 | text 9, background 8, no D3 family 5 | `capstone`, `fg`, `info`, `operations`, `running` | `--berry-hover` (9.15) |
| 7 | `#E2E8F0` | 27 | 17 | Missing: no token within ΔE 2.0 27 | border 18, background 6, text 2 | `--adv2-line`, `--pf-bd`, `bgLight` | `--heat-0` (2.82) |
| 8 | `#1A365D` | 25 | 18 | Missing: no token within ΔE 2.0 19; Role has no D3 family 6 | background 10, no D3 family 6, text 5 | `intelligence` | `--activity-black` (7.19) |
| 9 | `#94A3B8` | 24 | 10 | Missing: no token within ΔE 2.0 24 | text 16, background 5, border 2 | `--pf-mut`, `low`, `neutral` | `--track-other` (3.95) |
| 10 | `#805AD5` | 24 | 15 | Missing: no token within ΔE 2.0 18; Role has no D3 family 6 | text 6, background 6, no D3 family 6 | `accent`, `education` | `--purple-500` (4.01) |
| 11 | `#10B981` | 23 | 5 | Missing: no token within ΔE 2.0 23 | text 11, background 10, border 2 | `r3` | `--heat-3` (5.56) |
| 12 | `#DD6B20` | 22 | 14 | Missing: no token within ΔE 2.0 15; Role has no D3 family 7 | no D3 family 7, multi-role 4, text 4 | `error`, `high`, `risky` | `--activity-orange` (5.57) |
| 13 | `#1E293B` | 22 | 7 | Missing: no token within ΔE 2.0 22 | text 20, background 2 | (none) | `--activity-black` (7.69) |
| 14 | `#3C7A26` | 22 | 9 | Missing: no token within ΔE 2.0 22 | text 16, multi-role 3, background 2 | `--leaf`, `--leaf-deep` | `--green-800` (5.71) |
| 15 | `#8FC7DB` | 21 | 1 | Missing: no token within ΔE 2.0 21 | text 9, border 8, background 4 | (none) | `--seq-3` (3.71) |
| 16 | `#64748B` | 20 | 11 | Missing: no token within ΔE 2.0 20 | text 17, background 2, multi-role 1 | `accent`, `fg`, `prep` | `--color-info` (11.11) |
| 17 | `#15803D` | 20 | 8 | Missing: no token within ΔE 2.0 19; Role has no D3 family 1 | text 12, multi-role 4, background 2 | `--pf-good`, `annual`, `fg` | `--heat-4` (6.26) |
| 18 | `#F59E0B` | 18 | 8 | Missing: no token within ΔE 2.0 18 | text 12, background 5, border 1 | `r4` | `--color-warning` (3.64) |
| 19 | `#475569` | 18 | 8 | Missing: no token within ΔE 2.0 18 | text 13, multi-role 3, background 2 | `--pf-body` | `--activity-black` (6.76) |
| 20 | `#A0AEC0` | 17 | 5 | Missing: no token within ΔE 2.0 17 | text 9, background 5, multi-role 2 | `planned` | `--activity-unknown` (3.17) |
| 21 | `#047857` | 15 | 4 | Missing: no token within ΔE 2.0 15 | text 15 | (none) | `--heat-4` (10.56) |
| 22 | `#ECFDF5` | 12 | 5 | Missing: no token within ΔE 2.0 12 | background 12 | `bg` | `--color-success-bg` (4.24) |
| 23 | `#000000 a=0.4` | 11 | 9 | Missing: translucent (no token below alpha 1) 11 | background 11 | (none) | `--neutral-1000` (0.00) |
| 24 | `#FB2832 a=0.08` | 11 | 8 | Missing: translucent (no token below alpha 1) 11 | background 11 | `bg` | `--color-primary` (0.00) |
| 25 | `#FDE68A` | 11 | 7 | Missing: no token within ΔE 2.0 11 | border 11 | (none) | `--color-warning-bg-legacy` (11.36) |

## 7. One value under several names, and one name with several values

**46 values** appear under more than one name. They are listed, not merged: each declaration stays its own row and its own count.

| Value | Rows | Names |
|---|---|---|
| `#E53E3E` | 37 | `accent`, `cancelled`, `critical`, `dangerous`, `error`, `failed`, `marketing` |
| `#D69E2E` | 36 | `finance`, `medium`, `moderate`, `on_hold`, `paused`, `warning` |
| `#38A169` | 35 | `completed`, `good`, `growth`, `low`, `safe`, `success` |
| `#2B6CB0` | 28 | `capstone`, `fg`, `info`, `operations`, `running` |
| `#718096` | 42 | `idle`, `infrastructure`, `skipped`, `unknown` |
| `#E2E8F0` | 27 | `--adv2-line`, `--pf-bd`, `bgLight` |
| `#94A3B8` | 24 | `--pf-mut`, `low`, `neutral` |
| `#DD6B20` | 22 | `error`, `high`, `risky` |
| `#64748B` | 20 | `accent`, `fg`, `prep` |
| `#15803D` | 20 | `--pf-good`, `annual`, `fg` |
| `#6B7280` | 10 | `--fc-sub`, `--tl-mut`, `bg` |
| `#D97706` | 8 | `group`, `medium`, `warning` |
| `#E4E9F1` | 4 | `--line`, `--sl-line`, `--st-line` |
| `#1A2233` | 4 | `--sl-tx`, `--st-tx`, `--tx` |
| `#5B6675` | 4 | `--mut`, `--sl-mut`, `--st-mut` |
| `#805AD5` | 24 | `accent`, `education` |
| `#3C7A26` | 22 | `--leaf`, `--leaf-deep` |
| `#6F42C1` | 9 | `sms`, `staff` |
| `#DCFCE7` | 9 | `--pf-goodbg`, `bg` |
| `#198754` | 8 | `bg`, `voice` |
| `#D97757` | 8 | `--accent`, `--sl-accent` |
| `#C4633A` | 7 | `--accent2`, `--sl-accent2` |
| `#FFC107` | 6 | `discourse`, `medium` |
| `#0B2B4A` | 6 | `--ink`, `--st-ink` |
| `#0D6EFD` | 5 | `bg`, `email` |

The reverse also happens: a generic name carries many different values in different files (again listed, not merged):

| Name | Distinct values |
|---|---|
| `bg` | 32 |
| `bgLight` | 7 |
| `--line` | 7 |
| `--bk` | 7 |
| `accent` | 6 |
| `fg` | 6 |
| `--muted` | 6 |
| `medium` | 5 |
| `--ink` | 5 |
| `high` | 4 |

The local `--*-line`, `--*-muted`, `--*-ink` families (for example `--line` with 7 values, `--muted` with 6) are each scoped to their own component and are separate declarations.

## 8. EX-11 grouped by base colour and alpha (Aleem, EX-11 ruling)

| Base colour and painted alpha(s) | Declarations |
|---|---|
| `#367895 a=0.0941/0.251` | 7 |
| `#E8920C a=0.0941/0.251` | 6 |
| `#8256B5 a=0.0941/0.251` | 5 |
| `#FB2832 a=0.0941/0.251` | 4 |
| `#5BA63C a=0.0941/0.251` | 4 |
| `#9CA3AF a=0.1255` | 2 |
| `#6B6B6B a=0.0941/0.251` | 2 |
| `#D69E2E a=0.1255` | 1 |
| `#3B82F6 a=0.1255` | 1 |
| `#F59E0B a=0.1255` | 1 |
| `#10B981 a=0.1255` | 1 |
| `#0D6EFD a=0.0824/0.251` | 1 |
| `#6F42C1 a=0.0824/0.251` | 1 |
| `#198754 a=0.0824/0.251` | 1 |
| `#2E6A86 a=0.0941/0.251` | 1 |
| `#B5710A a=0.0941/0.251` | 1 |
| `#8A8A8A a=0.0941/0.251` | 1 |

The painted tints are parsed from the recorded description in the tracking CSV (`value_note` marks them). The recorded values are unchanged.

## 9. Evidence-backed recommendations (ordering and presentation only)

These follow from the evidence above and decide nothing for Aleem:

1. Present the list largest group first. The 25 largest groups hold 580 of the 1,726 rows (33%), so they show the shape of the gap fastest.
2. Show the three kinds apart. Missing definitions (1,631) are design-system questions. The 41 rows with an existing token outside the role family hang on the open near-versus-gap question. The 54 rows with no D3 family need a family before any match is possible.
3. Show translucent rows by base colour. White (101) and black (74) overlays are the largest part of the 380.
4. Keep every declaration as its own row, also where one value appears under several names. The count stays 1,726.

## 10. Open questions for Aleem (kept apart; not answered here)

Tagged per row in the `aleem_question` column (164 rows carry at least one tag). Counts are rows in this list.

| Question | Gap rows | Source |
|---|---|---|
| Near only to a token outside the role family: near or gap? (D-EX8-6, D-EX3-1, standing rule of 31 Dec) | 41 | `Q-principle gap: near vs gap` |
| Scope of "read in more than one role": exact-ambiguous only with an equal token, or more widely? | 60 | `Q-multi-role (D-EX1a-3)` |
| Confirm the grouping in section 8 is the one he meant | 40 | `Q-EX-11: group by base colour and alpha` |
| EX-1c fallbacks that always paint | 19 | `Q-EX-1c name declared nowhere` |
| EX-1c names declared, but not in the scope where they are read | 17 | `Q-EX-1c name declared elsewhere, not in scope` |
| Rows on the scoped-forks list | 13 | `Q-scoped fork list (decision 6)` |
| The same literal painted both opaque and as a tint | 9 | `Q-mixed use` |
| The six deliberate contrast adjustments: whether the tokens should change | 6 | `Q-contrast adjustment (decision 6)` |
| Bootstrap variable whose role cannot be verified in the clone | 1 | `Q-Bootstrap role unverified (D-EX1a-4)` |

New questions this list raises, for Aleem or the design system, not decided here:

- Should the design system define translucent tokens (overlays, tints)? 380 gap rows have alpha below 1, and R0 §3.1 can match none of them.
- Should the recurring status palettes (for example `#E53E3E`, `#D69E2E`, `#38A169`, `#2B6CB0` under names such as `error`, `warning`, `success`, `info`) get design-system status tokens? This is close to decision 8 (EX-4).
- Should fill, stroke and chart uses (54 rows) get a D3 family, or move to the dataviz line?

## 11. Limits and unverified evidence

- The baseline 1,404 comes from L1 classifications at 48fb4906 plus the recorded rulings. L1 rows were not reclassified. Their nearest-token columns were recomputed with the same matcher and contract snapshot, and no L1 gap row has a token within ΔE 2.0 in any family.
- L1 counted a multi-role occurrence once, under its least-resolved role. This list keeps that count.
- 11 L1 rows share id, file, line and literal with another row. L1 recorded each occurrence on the line separately (for example `studioKit.tsx:129`), so they stay separate rows; `gap_id` is the unique key.
- Declared names for L1 rows are read from the source line at 48fb4906. Where a literal occurs more than once on a line, rows are matched to occurrences in order. JS keys and constants are found by a pattern and labelled as such, so some may be imprecise.
- For translucent values the nearest-token columns compare the base colour only (alpha ignored), for orientation.
- Role evidence for Workstream A rows is limited to the traced files of each scope, and EX-1c scope to the render tree at 48fb4906. Reads elsewhere are not verified. Nothing in this list is globally verified beyond that evidence.
- The 23 held patch entries are not gaps and are not in this list. Their reasons stay in `substitution-patch-48fb4906-rebuilt-2026-12-31.md`.

## 12. Unchanged by this step

- Both tracking CSVs (465: `8ffb0275…`, EX-1c: `e67c70f3…`), the L1 inventory, report, run log, sign-off, `L1-substitution-patch-48fb4906.diff` and the reconciliation records.
- The rebuilt draft patch (15 substitutions, `19b3830b…`) and its review document with the 23 held entries.
- Confirmed drift 838 (821 excluding EX-1c). Nothing committed, pushed, merged, deployed or sent.
