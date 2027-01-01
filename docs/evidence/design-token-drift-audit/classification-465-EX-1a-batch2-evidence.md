# Classification of the 465 rows: EX-1a batch 2 evidence (53 rows)

Baseline: platform commit `48fb4906`, read-only clone. Tracking table: `classification-465-48fb4906.csv`.
**Evidence only. No outcome, rule reference or decided-by is written for any EX-1a row.** Only the evidence columns of
these 53 rows changed; EX-3, EX-8, EX-11, EX-1b, the other EX-1a batches and the L1 files are unchanged.

## Rule that applies

Aleem, 26 December, EX-1a: "Count per declaration. Light rows are ratcheted ... For the role, use how the property
is read. If it is read in more than one role, record exact-ambiguous." Each row is a literal assigned to a local
custom property (not a contract name) inside a component scope.

## Files and scopes

| File | Rows | Scope | Files traced for reads |
|---|---|---|---|
| `pages/admin/careerDesk/careerDesk.css` | 18 | `.cdesk` | pages/admin/careerDesk/*.tsx, pages/admin/careerDesk/*.css |
| `pages/admin/orchestration/FeedControlTab.tsx` | 6 | `.fc-wrap` | pages/admin/orchestration/FeedControl*.tsx, pages/admin/orchestration/feedControlShared* |
| `pages/admin/system/operations/operations.css` | 23 | `.platform-ops` | pages/admin/system/operations/*.tsx, pages/admin/system/operations/*.css |
| `styles/agentDetailV2.css` | 3 | `.adv2-page` | components/admin/agentDetailV2/**/*.tsx, pages/admin/AgentDetailPage.tsx, components/admin/AgentPerformanceSettingsTab.tsx, components/admin/AgentTalkTab.tsx, components/admin/AgentWorkDecisionsTab.tsx, styles/agentDetailV2.css |
| `styles/orchestration.css` | 3 | `.orch-engine` | pages/admin/AdminOrchestrationPage.tsx, pages/admin/AdminCapeSettingsPage.tsx, pages/admin/orchestration/**/*.tsx, styles/orchestration.css |

All literals were found at their recorded line and column; none sits inside a `var(--x, literal)` fallback (EX-1c).
**Limit of the evidence:** reads in files outside the traced set are not verified. A read found later in another role
would move a single-role row towards exact-ambiguous, or change which family is checked.

### How the traced sets were chosen, and their limits

- Each scope class is applied in one place: `.platform-ops` in `PlatformOperationsLayout.tsx` (its only child route is
  `FleetTab`), `.cdesk` across `pages/admin/careerDesk/`, `.fc-wrap` in `FeedControlTab.tsx`, `.adv2-page` in
  `AgentDetailLayout.tsx` (children passed in by `AgentDetailPage.tsx`, including three components from
  `components/admin/`), `.orch-engine` in `AdminOrchestrationPage.tsx` (every tab it renders, all under
  `pages/admin/orchestration/`, plus `AdminCapeSettingsPage.tsx`). The declaring CSS file is in each traced set, because
  its own rules read the names.
- Test files are excluded from batch 2 traced sets (they do not render). Batch 1 was traced before this exclusion and
  is not re-run.
- Hand checks against the source: `--fc-sub` 23 reads; `--ops-heading` 3, `--ops-bad-fg` 2, `--ops-warn-bg` 1;
  careerDesk `--accent` 10 (background 1, border 5, text 4). All match.
- A repo-wide search finds no read of any `--ops-*`, `--fc-*`, `--adv2-nav-*` or `--orch-shadow-*` name outside its
  traced set. The careerDesk names (`--bg`, `--fg`, `--accent`, `--line`, ...) are generic and used by many other
  scopes, so a repo-wide search cannot tell their reads apart: for those, reads outside the traced set are not verified.
- Components imported by the traced files from elsewhere (beyond the ones listed) are not traced.
- `--bs-table-bg` is read by Bootstrap's stylesheet, which is not in the read-only clone: its role is not verified.

## Summary of the R0 facts

| R0 result before any decision | Rows |
|---|---|
| gap | 42 |
| near | 6 |
| exact-ambiguous | 4 |
| no role | 1 |

| Flag | Rows |
|---|---|
| read in more than one role | 7 |
| alpha below 1 | 6 |
| near only to a token outside the role family | 3 |
| Bootstrap variable: read by the Bootstrap stylesheet, which is not in the clone | 1 |
| role not verified | 1 |

## Per-row evidence and recommendation

| # | Row; value ID | Property | Value | Read as (count) | Equal tokens in role | Nearest (ΔE) | R0 result | Recommendation only | Why |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `pages/admin/careerDesk/careerDesk.css:5:#f7fafc`; C0031 | `--bg` | `#F7FAFC` | background (1) | background: (none) | `--color-bg-alt` (1.89) | near | near | candidate named closest first: `--color-bg-alt` |
| 2 | `pages/admin/careerDesk/careerDesk.css:5:#ffffff`; C0001 | `--bg-elevated` | `#FFFFFF` | background (3) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 3 | `pages/admin/careerDesk/careerDesk.css:5:#edf3f8`; C0812 | `--bg-sunk` | `#EDF3F8` | background (3) | background: (none) | `--color-info-bg` (1.20) | near | near | candidate named closest first: `--color-info-bg` |
| 4 | `pages/admin/careerDesk/careerDesk.css:5:#16222c`; C0484 | `--fg` | `#16222C` | text (9) | text: (none) | `--n900` (7.63) | gap | gap | nothing within ΔE 2.0 |
| 5 | `pages/admin/careerDesk/careerDesk.css:5:#4e6172`; C0603 | `--fg-muted` | `#4E6172` | text (7) | text: (none) | `--blue-700` (7.75) | gap | gap | nothing within ΔE 2.0 |
| 6 | `pages/admin/careerDesk/careerDesk.css:5:#5f7282`; C0625 | `--fg-faint` | `#5F7282` | text (4) | text: (none) | `--color-info` (8.91) | gap | gap | nothing within ΔE 2.0 |
| 7 | `pages/admin/careerDesk/careerDesk.css:5:#1f76b4`; C0326 | `--accent` | `#1F76B4` | background (1); border (5); text (4) | background: (none); border: (none); text: (none) | `--color-info` (7.91) | gap | gap | nothing within ΔE 2.0 |
| 8 | `pages/admin/careerDesk/careerDesk.css:5:#ffffff`; C0001 | `--accent-contrast` | `#FFFFFF` | text (1) | text: --text-on-accent,--text-on-inverse |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 9 | `pages/admin/careerDesk/careerDesk.css:6:#ddeef9`; C0761 | `--accent-soft` | `#DDEEF9` | background (4) | background: (none) | `--blue-100` (3.23) | gap | gap | nothing within ΔE 2.0 |
| 10 | `pages/admin/careerDesk/careerDesk.css:6:#185f92`; C0493 | `--accent-hover` | `#185F92` | background (1) | background: (none) | `--berry-hover` (7.50) | gap | gap | nothing within ΔE 2.0 |
| 11 | `pages/admin/careerDesk/careerDesk.css:6:#d5e0e8`; C0741 | `--line` | `#D5E0E8` | border (7) | border: (none) | `--blue-100` (2.22) | gap | gap | nothing within ΔE 2.0 |
| 12 | `pages/admin/careerDesk/careerDesk.css:6:#b9cad8`; C0715 | `--line-strong` | `#B9CAD8` | border (4); text (1) | border: (none); text: (none) | `--seq-2` (4.58) | gap | gap | nothing within ΔE 2.0 |
| 13 | `pages/admin/careerDesk/careerDesk.css:6:#1b7a4b`; C0509 | `--ok` | `#1B7A4B` | border (1); text (2) | border: (none); text: (none) | `--heat-4` (8.00) | gap | gap | nothing within ΔE 2.0 |
| 14 | `pages/admin/careerDesk/careerDesk.css:6:#dcf2e6`; C0756 | `--ok-soft` | `#DCF2E6` | background (1) | background: (none) | `--heat-1` (3.50) | gap | gap | nothing within ΔE 2.0 |
| 15 | `pages/admin/careerDesk/careerDesk.css:6:#8a5806`; C0661 | `--warn` | `#8A5806` | border (1); text (1) | border: (none); text: (none) | `--amber-text` (12.15) | gap | gap | nothing within ΔE 2.0 |
| 16 | `pages/admin/careerDesk/careerDesk.css:6:#fbeed2`; C0880 | `--warn-soft` | `#FBEED2` | background (2) | background: (none) | `--color-warning-bg` (2.79) | gap | gap | nothing within ΔE 2.0 |
| 17 | `pages/admin/careerDesk/careerDesk.css:7:#a82c2c`; C0701 | `--bad` | `#A82C2C` | border (2); text (3) | border: (none); text: (none) | `--red-800` (5.18) | gap | gap | nothing within ΔE 2.0 |
| 18 | `pages/admin/careerDesk/careerDesk.css:7:#f8e0e0`; C0864 | `--bad-soft` | `#F8E0E0` | background (2) | background: (none) | `--red-100` (3.98) | gap | gap | nothing within ΔE 2.0 |
| 19 | `pages/admin/orchestration/FeedControlTab.tsx:340:#fff`; C0001 | `--fc-bg` | `#FFFFFF` | background (9) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 20 | `pages/admin/orchestration/FeedControlTab.tsx:340:#6b7280`; C0119 | `--fc-sub` | `#6B7280` | text (23) | text: (none) | `--color-muted` (7.68) | gap | gap | nothing within ΔE 2.0 |
| 21 | `pages/admin/orchestration/FeedControlTab.tsx:340:#e5e7eb`; C0179 | `--fc-bd` | `#E5E7EB` | border (22) | border: (none) | `--heat-0` (2.14) | gap | gap | nothing within ΔE 2.0 |
| 22 | `pages/admin/orchestration/FeedControlTab.tsx:340:#f8fafc`; C0187 | `--fc-soft` | `#F8FAFC` | background (8) | background: (none) | `--color-bg` (1.62) | near | near | candidate named closest first: `--color-bg` |
| 23 | `pages/admin/orchestration/FeedControlTab.tsx:340:#111827`; C0211 | `--fc-ink` | `#111827` | text (8) | text: (none) | `--n900` (9.27) | gap | gap | nothing within ΔE 2.0 |
| 24 | `pages/admin/orchestration/FeedControlTab.tsx:340:#2563eb`; C0327 | `--fc-acc` | `#2563EB` | background (3); border (7); shadow (1); text (1) | background: (none); border: (none); shadow: (none); text: (none) | `--color-purple` (6.94) | gap | gap | nothing within ΔE 2.0 |
| 25 | `pages/admin/system/operations/operations.css:32:#fbf6f6`; C0398 | `--ops-page` | `#FBF6F6` | background (1) | background: (none) | `--color-bg-alt` (2.65) | gap | gap | nothing within ΔE 2.0 |
| 26 | `pages/admin/system/operations/operations.css:33:#ffffff`; C0001 | `--ops-card` | `#FFFFFF` | background (4) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 27 | `pages/admin/system/operations/operations.css:34:#f3eaeb`; C0839 | `--ops-strip` | `#F3EAEB` | background (1) | background: (none) | `--color-danger-bg` (2.86) | gap | gap | nothing within ΔE 2.0 |
| 28 | `pages/admin/system/operations/operations.css:35:#2c2326`; C0552 | `--ops-bar` | `#2C2326` | background (1) | background: (none) | `--color-text` (6.57) | gap | gap | nothing within ΔE 2.0 |
| 29 | `pages/admin/system/operations/operations.css:36:#fbf6f6`; C0398 | `--ops-bar-ink` | `#FBF6F6` | text (1) | text: (none) | `--color-bg-alt` (2.65) | gap | gap | nothing within ΔE 2.0 |
| 30 | `pages/admin/system/operations/operations.css:37:#45383c`; C0595 | `--ops-chip` | `#45383C` | background (1) | background: (none) | `--n700` (9.40) | gap | gap | nothing within ΔE 2.0 |
| 31 | `pages/admin/system/operations/operations.css:38:#8c7b80`; C0672 | `--ops-chip-border` | `#8C7B80` | border (1) | border: (none) | `--neutral-500` (10.05) | gap | gap | nothing within ΔE 2.0 |
| 32 | `pages/admin/system/operations/operations.css:39:#261a1c`; C0535 | `--ops-ink` | `#261A1C` | text (4) | text: (none) | `--n900` (7.95) | gap | gap | nothing within ΔE 2.0 |
| 33 | `pages/admin/system/operations/operations.css:40:#5e5054`; C0351 | `--ops-muted` | `#5E5054` | text (10) | text: (none) | `--n700` (8.71) | gap | gap | nothing within ΔE 2.0 |
| 34 | `pages/admin/system/operations/operations.css:41:#e5d8da`; C0783 | `--ops-border` | `#E5D8DA` | border (3) | border: (none) | `--color-danger-bg` (5.34) | gap | gap | nothing within ΔE 2.0 |
| 35 | `pages/admin/system/operations/operations.css:42:#efe4e5`; C0818 | `--ops-divider` | `#EFE4E5` | border (2) | border: (none) | `--color-danger-bg` (3.14) | gap | gap | nothing within ΔE 2.0 |
| 36 | `pages/admin/system/operations/operations.css:43:#d9c8cb`; C0748 | `--ops-btn-border` | `#D9C8CB` | border (2) | border: (none) | `--red-100` (8.11) | gap | gap | nothing within ΔE 2.0 |
| 37 | `pages/admin/system/operations/operations.css:44:#c98a12`; C0729 | `--ops-propose` | `#C98A12` | border (1) | border: (none) | `--color-warning` (6.59) | gap | gap | nothing within ΔE 2.0 |
| 38 | `pages/admin/system/operations/operations.css:45:#b00d1c`; C0705 | `--ops-action` | `#B00D1C` | background (2); border (4) | background: (none); border: (none) | `--cherry-deep` (3.68) | gap | gap | nothing within ΔE 2.0 |
| 39 | `pages/admin/system/operations/operations.css:46:#a30b19`; C0367 | `--ops-heading` | `#A30B19` | text (3) | text: (none) | `--red-800` (1.51) | near | gap | near only to tokens outside the role family (decision 2; precedent D-EX1a-2) |
| 40 | `pages/admin/system/operations/operations.css:48:#256b0c`; C0534 | `--ops-ok-fg` | `#256B0C` | text (2) | text: (none) | `--green-800` (3.41) | gap | gap | nothing within ΔE 2.0 |
| 41 | `pages/admin/system/operations/operations.css:48:#e6f3dc`; C0790 | `--ops-ok-bg` | `#E6F3DC` | background (1) | background: (none) | `--color-success-bg` (3.90) | gap | gap | nothing within ΔE 2.0 |
| 42 | `pages/admin/system/operations/operations.css:49:#a30b19`; C0367 | `--ops-bad-fg` | `#A30B19` | text (2) | text: (none) | `--red-800` (1.51) | near | gap | near only to tokens outside the role family (decision 2; precedent D-EX1a-2) |
| 43 | `pages/admin/system/operations/operations.css:49:#ffe3e5`; C0903 | `--ops-bad-bg` | `#FFE3E5` | background (1) | background: (none) | `--red-100` (2.80) | gap | gap | nothing within ΔE 2.0 |
| 44 | `pages/admin/system/operations/operations.css:50:#7a4e00`; C0647 | `--ops-warn-fg` | `#7A4E00` | text (1) | text: (none) | `--track-certification` (12.62) | gap | gap | nothing within ΔE 2.0 |
| 45 | `pages/admin/system/operations/operations.css:50:#fff0cc`; C0908 | `--ops-warn-bg` | `#FFF0CC` | background (1) | background: (none) | `--color-warning-bg-legacy` (1.57) | near | gap | near only to tokens outside the role family (decision 2; precedent D-EX1a-2) |
| 46 | `pages/admin/system/operations/operations.css:51:#5e5054`; C0351 | `--ops-off-fg` | `#5E5054` | text (1) | text: (none) | `--n700` (8.71) | gap | gap | nothing within ΔE 2.0 |
| 47 | `pages/admin/system/operations/operations.css:51:#efe7e8`; C0819 | `--ops-off-bg` | `#EFE7E8` | background (1) | background: (none) | `--color-danger-bg` (3.60) | gap | gap | nothing within ΔE 2.0 |
| 48 | `styles/agentDetailV2.css:120:rgba(255, 255, 255, 0.74)`; C0931 | `--adv2-nav-ink-2` | `#FFFFFF a=0.74` | text (4) | text: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 49 | `styles/agentDetailV2.css:121:rgba(255, 255, 255, 0.56)`; C0929 | `--adv2-nav-ink-3` | `#FFFFFF a=0.56` | text (3) | text: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 50 | `styles/agentDetailV2.css:122:rgba(255, 255, 255, 0.34)`; C0926 | `--adv2-nav-hairline` | `#FFFFFF a=0.34` | border (1) | border: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 51 | `styles/orchestration.css:38:rgba(0, 0, 0, 0.04)`; C0132 | `--orch-shadow-card` | `#000000 a=0.04` | shadow (4) | shadow: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 52 | `styles/orchestration.css:39:rgba(0, 0, 0, 0.06)`; C0067 | `--orch-shadow-hover` | `#000000 a=0.06` | shadow (3) | shadow: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 53 | `styles/orchestration.css:481:rgba(251, 40, 50, 0.04)`; C0870 | `--bs-table-bg` | `#FB2832 a=0.04` | (none) |  |  | no role | gap | role not verified (Bootstrap reads it), but alpha below 1 fits no token in any role (R0 §3.1) (decision 1) |

## Recommendations (not decisions; nothing written)

| Recommendation | Rows |
|---|---|
| exact | 0 |
| exact-ambiguous | 4 |
| near | 3 |
| gap | 46 |
| unclassified | 0 |
| **Total** | **53** |

## Decisions that need your judgment

1. **Bootstrap variable, role not verified (1 row).** `styles/orchestration.css:481:rgba(251, 40, 50, 0.04)` `--bs-table-bg` `#FB2832 a=0.04`, declared
   under `.orch-engine .table-active`. No file in the clone reads it: Bootstrap 5.3 (`bootstrap.min.css`, imported in
   `index.tsx`) does, and Bootstrap is not installed in the read-only clone, so its role cannot be verified here.
   Recommended: gap. Its alpha is 0.04 and no token has alpha below 1 (R0 §3.1), so no token fits it in any role and the
   unverified role cannot change the outcome; the flag "role not verified" stays on the row. Alternative: unclassified,
   as in D-EX1a-1. The difference from D-EX1a-1: there the role decided the outcome; here it does not.
2. **Near only to tokens outside the role family (3 rows, each read in one role).** Recommended: gap, the same
   case as D-EX1a-2 (and D-EX8-6, D-EX3-1, D-EX1b-3). Rows:
   - `pages/admin/system/operations/operations.css:46:#a30b19` `--ops-heading` `#A30B19`, text (3): nearest `--red-800` ΔE 1.51; text-family nearest `--text-muted` ΔE 28.65
   - `pages/admin/system/operations/operations.css:49:#a30b19` `--ops-bad-fg` `#A30B19`, text (2): nearest `--red-800` ΔE 1.51; text-family nearest `--text-muted` ΔE 28.65
   - `pages/admin/system/operations/operations.css:50:#fff0cc` `--ops-warn-bg` `#FFF0CC`, background (1): nearest `--color-warning-bg-legacy` ΔE 1.57; background-family nearest `--status-warning-bg` ΔE 5.07
   You may confirm this as a standing rule for batches 3 to 5; every affected row would still be listed.

