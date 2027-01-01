# Classification of the 465 rows: EX-11 evidence (40 translucent colour occurrences)

Baseline: platform commit `48fb4906`, read-only clone. Tracking table: `classification-465-48fb4906.csv`.
**Evidence only. No outcome, rule reference or decided-by is written for any EX-11 row.** EX-8 results and
the L1 inventory, report and run log are unchanged.

## What EX-11 is, and the ruling that applies

Each of these 40 literals is an opaque six-digit colour at the line where it is written. Its consumer appends
two hex digits at the point of use (`` `${color}20` ``), so what is painted is an eight-digit colour with alpha.
Aleem, 26 December: "The painted tint is the finding, with the base literal as evidence. In the gap list, group
these by base colour and alpha." R0 §3.1: alpha must match exactly for an exact match, and §3.6 compares only
equal alpha. The contract snapshot has **no token with alpha below 1**, so no tint can be exact or near.

## Summary

| File | Rows | Consumer | What each literal paints |
|---|---|---|---|
| `pages/admin/orchestration/TimelineEditorTab.tsx` | 31 | `bandColor()` (:70) into `TypeThumb` (:84), used at :143 and :396 | background tint `18` (a=0.0941) and border tint `40` (a=0.2510). No opaque use. |
| `components/admin/intelligence/tabs/BusinessProcessesTab.tsx` | 5 | `AUTONOMY_COLORS` (:5) and fallback (:55) into `color` | opaque 4px card left border (:59); badge background tint `20` (a=0.1255) and opaque badge text (:67) |
| `components/campaign/StrategyPromptsTab.tsx` | 3 | `channelColor` ternary (:474) | badge background tint `15` (a=0.0824) (:484), opaque badge text (:485), border tint `40` (:486) |
| `components/admin/intelligence/CoryPanel.tsx` | 1 | `SEVERITY_ICONS.impact.color` (:240) | card border tint `20` (:258); opaque icon-circle background (:269) |

All 40 are admin-only and render in the light theme (the three ternaries switch on data, not theme). All 40 literals
were found at their recorded line and column.

## Painted tints, grouped by base colour and alpha (as the ruling asks for the gap list)

A row that paints two tints appears in two groups; it is still one row.

| Base | Alpha byte | Alpha | Painted as | Rows | Where |
|---|---|---|---|---|---|
| `#0D6EFD` | `15` | 0.0824 | background-color | 1 | `StrategyPromptsTab.tsx` ×1 |
| `#0D6EFD` | `40` | 0.2510 | border | 1 | `StrategyPromptsTab.tsx` ×1 |
| `#10B981` | `20` | 0.1255 | background | 1 | `BusinessProcessesTab.tsx` ×1 |
| `#198754` | `15` | 0.0824 | background-color | 1 | `StrategyPromptsTab.tsx` ×1 |
| `#198754` | `40` | 0.2510 | border | 1 | `StrategyPromptsTab.tsx` ×1 |
| `#2E6A86` | `18` | 0.0941 | background | 1 | `TimelineEditorTab.tsx` ×1 |
| `#2E6A86` | `40` | 0.2510 | border | 1 | `TimelineEditorTab.tsx` ×1 |
| `#367895` | `18` | 0.0941 | background | 7 | `TimelineEditorTab.tsx` ×7 |
| `#367895` | `40` | 0.2510 | border | 7 | `TimelineEditorTab.tsx` ×7 |
| `#3B82F6` | `20` | 0.1255 | background | 1 | `BusinessProcessesTab.tsx` ×1 |
| `#5BA63C` | `18` | 0.0941 | background | 4 | `TimelineEditorTab.tsx` ×4 |
| `#5BA63C` | `40` | 0.2510 | border | 4 | `TimelineEditorTab.tsx` ×4 |
| `#6B6B6B` | `18` | 0.0941 | background | 2 | `TimelineEditorTab.tsx` ×2 |
| `#6B6B6B` | `40` | 0.2510 | border | 2 | `TimelineEditorTab.tsx` ×2 |
| `#6F42C1` | `15` | 0.0824 | background-color | 1 | `StrategyPromptsTab.tsx` ×1 |
| `#6F42C1` | `40` | 0.2510 | border | 1 | `StrategyPromptsTab.tsx` ×1 |
| `#8256B5` | `18` | 0.0941 | background | 5 | `TimelineEditorTab.tsx` ×5 |
| `#8256B5` | `40` | 0.2510 | border | 5 | `TimelineEditorTab.tsx` ×5 |
| `#8A8A8A` | `18` | 0.0941 | background | 1 | `TimelineEditorTab.tsx` ×1 |
| `#8A8A8A` | `40` | 0.2510 | border | 1 | `TimelineEditorTab.tsx` ×1 |
| `#9CA3AF` | `20` | 0.1255 | background | 2 | `BusinessProcessesTab.tsx` ×2 |
| `#B5710A` | `18` | 0.0941 | background | 1 | `TimelineEditorTab.tsx` ×1 |
| `#B5710A` | `40` | 0.2510 | border | 1 | `TimelineEditorTab.tsx` ×1 |
| `#D69E2E` | `20` | 0.1255 | border | 1 | `CoryPanel.tsx` ×1 |
| `#E8920C` | `18` | 0.0941 | background | 6 | `TimelineEditorTab.tsx` ×6 |
| `#E8920C` | `40` | 0.2510 | border | 6 | `TimelineEditorTab.tsx` ×6 |
| `#F59E0B` | `20` | 0.1255 | background | 1 | `BusinessProcessesTab.tsx` ×1 |
| `#FB2832` | `18` | 0.0941 | background | 4 | `TimelineEditorTab.tsx` ×4 |
| `#FB2832` | `40` | 0.2510 | border | 4 | `TimelineEditorTab.tsx` ×4 |

29 groups, 17 base colours.

## The 9 mixed-use rows: the same literal is also painted opaque

These literals paint a tint **and** an opaque colour. The opaque uses, classified on their own under R0 with the
role they are read in, give the results below. This is evidence for the decision, not an outcome.

| Row | Base | Opaque uses | Equal tokens (a=1) | Opaque result alone |
|---|---|---|---|---|
| `components/admin/intelligence/CoryPanel.tsx:240:#d69e2e#1` | `#D69E2E` | background | (none) | background opaque: gap --activity-yellow dE 3.86 |
| `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5:#9ca3af#1` | `#9CA3AF` | border-left, color | --track-other | border opaque: exact-ambiguous; text opaque: exact-ambiguous |
| `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5:#3b82f6#1` | `#3B82F6` | border-left, color | (none) | border opaque: gap --color-purple dE 11.95; text opaque: gap --color-purple dE 11.95 |
| `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5:#f59e0b#1` | `#F59E0B` | border-left, color | (none) | border opaque: gap --color-warning dE 3.64; text opaque: gap --color-warning dE 3.64 |
| `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5:#10b981#1` | `#10B981` | border-left, color | (none) | border opaque: gap --heat-3 dE 5.56; text opaque: gap --heat-3 dE 5.56 |
| `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:55:#9ca3af#1` | `#9CA3AF` | border-left, color | --track-other | border opaque: exact-ambiguous; text opaque: exact-ambiguous |
| `components/campaign/StrategyPromptsTab.tsx:474:#0d6efd#1` | `#0D6EFD` | color | (none) | text opaque: gap --color-purple dE 7.95 |
| `components/campaign/StrategyPromptsTab.tsx:474:#6f42c1#1` | `#6F42C1` | color | (none) | text opaque: gap --track-community dE 6.06 |
| `components/campaign/StrategyPromptsTab.tsx:474:#198754#1` | `#198754` | color | (none) | text opaque: gap --heat-4 dE 3.73 |

## Per-row evidence (40)

| # | Row key; value ID | Base | Tints painted (alpha) | Opaque uses | Equal tokens at a=1 | Nearest opaque token to base |
|---|---|---|---|---|---|---|
| 1 | `components/admin/intelligence/CoryPanel.tsx:240:#d69e2e#1`; C0010 | `#D69E2E` | border `20` (0.1255) | background | (none) | --activity-yellow dE 3.86 |
| 2 | `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5:#9ca3af#1`; C0243 | `#9CA3AF` | background `20` (0.1255) | border-left, color | --track-other | --track-other dE 0.00 |
| 3 | `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5:#3b82f6#1`; C0163 | `#3B82F6` | background `20` (0.1255) | border-left, color | (none) | --color-purple dE 11.95 |
| 4 | `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5:#f59e0b#1`; C0032 | `#F59E0B` | background `20` (0.1255) | border-left, color | (none) | --color-warning dE 3.64 |
| 5 | `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5:#10b981#1`; C0022 | `#10B981` | background `20` (0.1255) | border-left, color | (none) | --heat-3 dE 5.56 |
| 6 | `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:55:#9ca3af#1`; C0243 | `#9CA3AF` | background `20` (0.1255) | border-left, color | --track-other | --track-other dE 0.00 |
| 7 | `components/campaign/StrategyPromptsTab.tsx:474:#0d6efd#1`; C0053 | `#0D6EFD` | background-color `15` (0.0824), border `40` (0.2510) | color | (none) | --color-purple dE 7.95 |
| 8 | `components/campaign/StrategyPromptsTab.tsx:474:#6f42c1#1`; C0043 | `#6F42C1` | background-color `15` (0.0824), border `40` (0.2510) | color | (none) | --track-community dE 6.06 |
| 9 | `components/campaign/StrategyPromptsTab.tsx:474:#198754#1`; C0041 | `#198754` | background-color `15` (0.0824), border `40` (0.2510) | color | (none) | --heat-4 dE 3.73 |
| 10 | `pages/admin/orchestration/TimelineEditorTab.tsx:62:#367895#1`; C0002 | `#367895` | background `18` (0.0941), border `40` (0.2510) | none | --berry;--blue-500;--border-focus;--brand-tertiary;--bs-info;--chart-1;--color-info;--seq-5;--status-info | --color-info dE 0.00 |
| 11 | `pages/admin/orchestration/TimelineEditorTab.tsx:62:#367895#2`; C0002 | `#367895` | background `18` (0.0941), border `40` (0.2510) | none | --berry;--blue-500;--border-focus;--brand-tertiary;--bs-info;--chart-1;--color-info;--seq-5;--status-info | --color-info dE 0.00 |
| 12 | `pages/admin/orchestration/TimelineEditorTab.tsx:62:#367895#3`; C0002 | `#367895` | background `18` (0.0941), border `40` (0.2510) | none | --berry;--blue-500;--border-focus;--brand-tertiary;--bs-info;--chart-1;--color-info;--seq-5;--status-info | --color-info dE 0.00 |
| 13 | `pages/admin/orchestration/TimelineEditorTab.tsx:62:#367895#4`; C0002 | `#367895` | background `18` (0.0941), border `40` (0.2510) | none | --berry;--blue-500;--border-focus;--brand-tertiary;--bs-info;--chart-1;--color-info;--seq-5;--status-info | --color-info dE 0.00 |
| 14 | `pages/admin/orchestration/TimelineEditorTab.tsx:62:#367895#5`; C0002 | `#367895` | background `18` (0.0941), border `40` (0.2510) | none | --berry;--blue-500;--border-focus;--brand-tertiary;--bs-info;--chart-1;--color-info;--seq-5;--status-info | --color-info dE 0.00 |
| 15 | `pages/admin/orchestration/TimelineEditorTab.tsx:62:#367895#6`; C0002 | `#367895` | background `18` (0.0941), border `40` (0.2510) | none | --berry;--blue-500;--border-focus;--brand-tertiary;--bs-info;--chart-1;--color-info;--seq-5;--status-info | --color-info dE 0.00 |
| 16 | `pages/admin/orchestration/TimelineEditorTab.tsx:62:#367895#7`; C0002 | `#367895` | background `18` (0.0941), border `40` (0.2510) | none | --berry;--blue-500;--border-focus;--brand-tertiary;--bs-info;--chart-1;--color-info;--seq-5;--status-info | --color-info dE 0.00 |
| 17 | `pages/admin/orchestration/TimelineEditorTab.tsx:63:#e8920c#1`; C0008 | `#E8920C` | background `18` (0.0941), border `40` (0.2510) | none | --amber;--amber-500;--bs-warning;--chart-4;--color-warning;--status-warning | --color-warning dE 0.00 |
| 18 | `pages/admin/orchestration/TimelineEditorTab.tsx:63:#e8920c#2`; C0008 | `#E8920C` | background `18` (0.0941), border `40` (0.2510) | none | --amber;--amber-500;--bs-warning;--chart-4;--color-warning;--status-warning | --color-warning dE 0.00 |
| 19 | `pages/admin/orchestration/TimelineEditorTab.tsx:63:#2e6a86#1`; C0013 | `#2E6A86` | background `18` (0.0941), border `40` (0.2510) | none | --berry-hover;--blue-600;--bs-link-color;--status-matched-text;--text-link | --berry-hover dE 0.00 |
| 20 | `pages/admin/orchestration/TimelineEditorTab.tsx:63:#e8920c#3`; C0008 | `#E8920C` | background `18` (0.0941), border `40` (0.2510) | none | --amber;--amber-500;--bs-warning;--chart-4;--color-warning;--status-warning | --color-warning dE 0.00 |
| 21 | `pages/admin/orchestration/TimelineEditorTab.tsx:63:#e8920c#4`; C0008 | `#E8920C` | background `18` (0.0941), border `40` (0.2510) | none | --amber;--amber-500;--bs-warning;--chart-4;--color-warning;--status-warning | --color-warning dE 0.00 |
| 22 | `pages/admin/orchestration/TimelineEditorTab.tsx:63:#e8920c#5`; C0008 | `#E8920C` | background `18` (0.0941), border `40` (0.2510) | none | --amber;--amber-500;--bs-warning;--chart-4;--color-warning;--status-warning | --color-warning dE 0.00 |
| 23 | `pages/admin/orchestration/TimelineEditorTab.tsx:63:#e8920c#6`; C0008 | `#E8920C` | background `18` (0.0941), border `40` (0.2510) | none | --amber;--amber-500;--bs-warning;--chart-4;--color-warning;--status-warning | --color-warning dE 0.00 |
| 24 | `pages/admin/orchestration/TimelineEditorTab.tsx:64:#8256b5#1`; C0121 | `#8256B5` | background `18` (0.0941), border `40` (0.2510) | none | (none) | --purple-500 dE 9.56 |
| 25 | `pages/admin/orchestration/TimelineEditorTab.tsx:64:#8256b5#2`; C0121 | `#8256B5` | background `18` (0.0941), border `40` (0.2510) | none | (none) | --purple-500 dE 9.56 |
| 26 | `pages/admin/orchestration/TimelineEditorTab.tsx:64:#8256b5#3`; C0121 | `#8256B5` | background `18` (0.0941), border `40` (0.2510) | none | (none) | --purple-500 dE 9.56 |
| 27 | `pages/admin/orchestration/TimelineEditorTab.tsx:64:#8256b5#4`; C0121 | `#8256B5` | background `18` (0.0941), border `40` (0.2510) | none | (none) | --purple-500 dE 9.56 |
| 28 | `pages/admin/orchestration/TimelineEditorTab.tsx:64:#8256b5#5`; C0121 | `#8256B5` | background `18` (0.0941), border `40` (0.2510) | none | (none) | --purple-500 dE 9.56 |
| 29 | `pages/admin/orchestration/TimelineEditorTab.tsx:65:#6b6b6b#1`; C0023 | `#6B6B6B` | background `18` (0.0941), border `40` (0.2510) | none | --chart-8;--color-muted;--color-text-light;--neutral-600;--status-unmapped-text;--text-muted | --color-muted dE 0.00 |
| 30 | `pages/admin/orchestration/TimelineEditorTab.tsx:65:#6b6b6b#2`; C0023 | `#6B6B6B` | background `18` (0.0941), border `40` (0.2510) | none | --chart-8;--color-muted;--color-text-light;--neutral-600;--status-unmapped-text;--text-muted | --color-muted dE 0.00 |
| 31 | `pages/admin/orchestration/TimelineEditorTab.tsx:66:#fb2832#1`; C0003 | `#FB2832` | background `18` (0.0941), border `40` (0.2510) | none | --action-bg;--border-brand;--brand-accent;--brand-primary;--bs-primary;--chart-2;--cherry;--color-primary;--red-500;--surface-brand | --color-primary dE 0.00 |
| 32 | `pages/admin/orchestration/TimelineEditorTab.tsx:66:#fb2832#2`; C0003 | `#FB2832` | background `18` (0.0941), border `40` (0.2510) | none | --action-bg;--border-brand;--brand-accent;--brand-primary;--bs-primary;--chart-2;--cherry;--color-primary;--red-500;--surface-brand | --color-primary dE 0.00 |
| 33 | `pages/admin/orchestration/TimelineEditorTab.tsx:66:#fb2832#3`; C0003 | `#FB2832` | background `18` (0.0941), border `40` (0.2510) | none | --action-bg;--border-brand;--brand-accent;--brand-primary;--bs-primary;--chart-2;--cherry;--color-primary;--red-500;--surface-brand | --color-primary dE 0.00 |
| 34 | `pages/admin/orchestration/TimelineEditorTab.tsx:66:#fb2832#4`; C0003 | `#FB2832` | background `18` (0.0941), border `40` (0.2510) | none | --action-bg;--border-brand;--brand-accent;--brand-primary;--bs-primary;--chart-2;--cherry;--color-primary;--red-500;--surface-brand | --color-primary dE 0.00 |
| 35 | `pages/admin/orchestration/TimelineEditorTab.tsx:67:#b5710a#1`; C0055 | `#B5710A` | background `18` (0.0941), border `40` (0.2510) | none | --amber-text;--status-partial-text | --amber-text dE 0.00 |
| 36 | `pages/admin/orchestration/TimelineEditorTab.tsx:67:#5ba63c#1`; C0004 | `#5BA63C` | background `18` (0.0941), border `40` (0.2510) | none | --action-green-bg;--activity-green;--chart-3;--color-accent;--color-success;--green-600;--leaf-action;--status-success | --color-accent dE 0.00 |
| 37 | `pages/admin/orchestration/TimelineEditorTab.tsx:67:#5ba63c#2`; C0004 | `#5BA63C` | background `18` (0.0941), border `40` (0.2510) | none | --action-green-bg;--activity-green;--chart-3;--color-accent;--color-success;--green-600;--leaf-action;--status-success | --color-accent dE 0.00 |
| 38 | `pages/admin/orchestration/TimelineEditorTab.tsx:67:#5ba63c#3`; C0004 | `#5BA63C` | background `18` (0.0941), border `40` (0.2510) | none | --action-green-bg;--activity-green;--chart-3;--color-accent;--color-success;--green-600;--leaf-action;--status-success | --color-accent dE 0.00 |
| 39 | `pages/admin/orchestration/TimelineEditorTab.tsx:67:#5ba63c#4`; C0004 | `#5BA63C` | background `18` (0.0941), border `40` (0.2510) | none | --action-green-bg;--activity-green;--chart-3;--color-accent;--color-success;--green-600;--leaf-action;--status-success | --color-accent dE 0.00 |
| 40 | `pages/admin/orchestration/TimelineEditorTab.tsx:70:#8a8a8a#1`; C0015 | `#8A8A8A` | background `18` (0.0941), border `40` (0.2510) | none | (none) | --neutral-500 dE 0.70 |

## Recommendations (not decisions; nothing written)

| Rows | Recommendation only | Basis |
|---|---|---|
| 31 `TimelineEditorTab.tsx` (tint only) | gap | Aleem's EX-11 ruling (the painted tint is the finding); R0 §3.1 and §3.6 (alpha must match; no token has alpha below 1). |
| 7 mixed-use rows whose opaque use is also a gap (`#3B82F6`, `#F59E0B`, `#10B981`, `#0D6EFD`, `#6F42C1`, `#198754`, `#D69E2E`) | gap | Same; the opaque use gives the same outcome, so no figure depends on it. Opaque uses recorded as evidence. |
| 2 mixed-use rows `#9CA3AF` (`BusinessProcessesTab.tsx:5` and `:55`) | gap, opaque use recorded as evidence | The ruling names the tint as the finding. Open: see decision 1. |

If accepted as recommended: **EX-11 = gap 40** (exact 0, exact-ambiguous 0, near 0). All 40 stay in the ratcheted
465, as Aleem allocated them. EX-11 adds nothing to the substitution patch.

## Decisions that need your judgment

1. **Mixed-use literals (9 rows; changes a figure for 2).** Aleem ruled on the question as asked: "base literal or
   painted tint?". He was not told that 9 of the 40 literals are also painted opaque in the same component. For 7 of
   them the opaque use is a gap too, so nothing changes. For the 2 `#9CA3AF` rows, the opaque border and text equal
   `--track-other` (a category token, not a border or text token), which on its own would be exact-ambiguous
   (as L1 recorded `#000` background, C0039, D3 step 2).
   - **A.** The tint is the finding, per the ruling: gap; the opaque use is recorded as evidence, and the 9 rows go on
     the list for Aleem. *(Recommended: it follows the ruling's words and changes no allocation.)*
   - **B.** A literal read in more than one role is exact-ambiguous, by analogy with Aleem's EX-1a instruction ("If it
     is read in more than one role, record exact-ambiguous"): the 2 `#9CA3AF` rows become exact-ambiguous (gap 38,
     exact-ambiguous 2). The analogy is imperfect: the tint role has no equal token at all.
2. **Gap-list grouping for rows that paint two tints (34 rows).** Proposed: list the row under each tint it paints
   (29 groups), counted once in every total. Confirm, or name one tint (the background) as the row's group.
