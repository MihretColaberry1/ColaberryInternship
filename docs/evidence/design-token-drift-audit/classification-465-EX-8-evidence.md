# EX-8 gradient stops: source evidence for review

**Group:** EX-8, 103 rows (Workstream A, first group)  
**Source:** platform commit 48fb4906, read-only  
**Rule applied to role:** Aleem's ruling 10 of 2026-12-26, "Per stop, as background" (merged record `reconciliation-2026-12-26.md` §3 and §4)  
**Candidate families:** R0 §3.3 D3 background family after the 21 and 26 December rulings: `--surface-*`, `--status-*-bg`, `--action-*` except `--action-*-fg`  
**Status:** evidence only. `meaning_fits`, `outcome`, `rule_ref` and `decided_by` are blank for all 103 rows. Nothing below is a classification.

## 1. What was checked for every row

1. The literal was found at its recorded line and column in the source (103 of 103).
2. The property that applies the gradient was read from the source. Three cases needed a second site: the `KIND_GRADIENT` constant (`TimelineCard.tsx:169-178`, applied as `background` at line 429), the `HATCH` constant (`CurriculumCompletionTab.tsx:67`, applied as `background` at lines 125 and 228), and the two SVG gradients (`ArchitectTimeMachineParts.tsx:14-15`, used as `fill` at lines 17 and 18).
3. Theme: 45 rows are in CSS whose selector is light. 58 are inline JavaScript styles; none of their 8 files contains a theme switch (`isDark`, `data-theme`, `useTheme`, `prefers-color-scheme`, `theme ===`). The three ternaries on these lines (`allArtifactsUploaded`, `allModalFilled`, `posterUrl`) switch on state, not theme. All 103 render in the light theme.
4. Candidates: every token whose light value equals the stop (`exact_tokens_all`), the subset in the background family (`exact_tokens_in_role`), and the nearest token of the same alpha by CIEDE2000, excluding `--text-*` tokens as in the Q13 ruling (`nearest_token`, `delta_e`). Where the nearest background-family token is different, it is in `notes`.

## 2. The evidence in five bands (not outcomes)

| Band | Rows | What the evidence shows |
|---|---|---|
| A | 16 | Value equals at least one background-family token |
| B | 23 | Value equals tokens, but none in the background family |
| C | 12 | No equal token; nearest non-text token within ΔE 2.0, same alpha |
| D | 41 | No equal token; nearest non-text token beyond ΔE 2.0 |
| E | 11 | Translucent stop; no token has the same alpha, so no comparison under R0 §3.6 is possible |

### Band A: background-family tokens of equal value

| Value | Rows | Background-family candidates | Where |
|---|---|---|---|
| `#FB2832` | 12 | `--action-bg`, `--surface-brand` | ArchitectTimeMachineParts.tsx:15, AutofillButton.css:14, ConfusionRecoveryDrawer.tsx:252, ImplementationTask.tsx:582, ImplementationTask.tsx:600, ImplementationTask.tsx:773, KnowledgeChecks.tsx:237, PromptTemplate.tsx:291, PromptTemplate.tsx:431, TimelineCard.tsx:174, TimelineCard.tsx:175 |
| `#5BA63C` | 3 | `--action-green-bg` | TimelineCard.tsx:171, TimelineCard.tsx:172, TimelineCard.tsx:176 |
| `#C20E1E` | 1 | `--action-bg-press` | TimelineCard.tsx:175 |

### Band B: equal-valued tokens outside the background family

| Value | Rows | Equal-valued tokens | Where |
|---|---|---|---|
| `#367895` | 14 | `--berry`, `--blue-500`, `--border-focus`, `--brand-tertiary`, `--bs-info`, `--chart-1`, `--color-info`, `--seq-5`, `--status-info` | ConfusionRecoveryDrawer.tsx:252, ImplementationTask.tsx:582, ImplementationTask.tsx:600, ImplementationTask.tsx:773, KnowledgeChecks.tsx:237, PromptTemplate.tsx:291, PromptTemplate.tsx:431, TimelineCard.tsx:169, TimelineCard.tsx:170, TimelineCard.tsx:171, TimelineCard.tsx:172, TimelineCard.tsx:173, architectTimeMachineStyles.ts:83, timeline.css:479 |
| `#000000` | 4 | `--neutral-1000` | BuildSpecPanel.tsx:111, studio.css:414 |
| `#2E6A86` | 3 | `--berry-hover`, `--blue-600`, `--bs-link-color`, `--status-matched-text`, `--text-link` | TimelineCard.tsx:169, TimelineCard.tsx:170, TimelineCard.tsx:173 |
| `#E8920C` | 2 | `--amber`, `--amber-500`, `--bs-warning`, `--chart-4`, `--color-warning`, `--status-warning` | AutofillButton.css:14, TimelineCard.tsx:174 |

### Bands C and D: nearest tokens

| Band | Value | Rows | Nearest non-text token | ΔE | Nearest background-family token | Where |
|---|---|---|---|---|---|---|
| C | `#EDF2F7` | 2 | `--heat-0` | 0.92 | --status-info-bg dE 1.59 | global.css:219, global.css:565 |
| C | `#F8F9FA` | 1 | `--color-bg-alt` | 1.08 | --surface-subtle dE 1.08 | global.css:409 |
| C | `#E9ECEF` | 2 | `--heat-0` | 1.19 | --status-info-bg dE 2.41 | global.css:409 |
| C | `#1C4658` | 2 | `--blue-800` | 1.43 | --surface-inverse dE 18.43 | ArchitectTimeMachineParts.tsx:14, architectTimeMachineStyles.ts:38 |
| C | `#F0731C` | 1 | `--activity-orange` | 1.57 | --action-bg dE 19.35 | AutofillButton.css:14 |
| C | `#F8FAFC` | 1 | `--action-fg` | 1.62 | --surface-card dE 1.62 | global.css:565 |
| C | `#2B6580` | 1 | `--berry-hover` | 1.78 | --surface-inverse dE 27.69 | timeline.css:399 |
| C | `#4A97B8` | 1 | `--seq-4` | 1.89 | --status-info-bg dE 29.89 | timeline.css:479 |
| C | `#F7FAFC` | 1 | `--color-bg-alt` | 1.89 | --surface-subtle dE 1.89 | global.css:219 |
| D | `#EFEEE9` | 1 | `--div-mid` | 2.08 | --status-unmapped-bg dE 2.08 | CurriculumCompletionTab.tsx:67 |
| D | `#141011` | 1 | `--neutral-950` | 2.53 | --surface-inverse dE 3.57 | admin-shell.css:209 |
| D | `#6C5CE7` | 1 | `--chart-5` | 2.66 | --status-info-bg dE 40.19 | TimelineCard.tsx:572 |
| D | `#3A7F9E` | 1 | `--berry` | 2.72 | --surface-inverse dE 36.05 | timeline.css:399 |
| D | `#12303C` | 1 | `--blue-900` | 2.94 | --surface-inverse dE 12.57 | TimelineCard.tsx:178 |
| D | `#E2E1DA` | 1 | `--border-subtle` | 3.03 | --status-unmapped-bg dE 4.57 | CurriculumCompletionTab.tsx:67 |
| D | `#F59E0B` | 2 | `--amber` | 3.64 | --status-warning-bg dE 27.88 | ConfusionRecoveryDrawer.tsx:149, ImplementationTask.tsx:936 |
| D | `#E53E3E` | 1 | `--action-bg` | 3.89 | same (--action-bg) | global.css:571 |
| D | `#C53030` | 1 | `--action-bg-press` | 3.91 | same (--action-bg-press) | global.css:571 |
| D | `#BFE4F2` | 1 | `--seq-2` | 3.94 | --status-info-bg dE 9.87 | architectTimeMachineStyles.ts:83 |
| D | `#201A1B` | 1 | `--n900` | 4.34 | --surface-inverse dE 4.34 | admin-shell.css:209 |
| D | `#D6DCE7` | 1 | `--blue-100` | 5.03 | --status-info-bg dE 5.99 | ReflectionReview.tsx:253 |
| D | `#059669` | 3 | `--heat-4` | 5.28 | --action-green-bg-hover dE 13.08 | ImplementationTask.tsx:618, ImplementationTask.tsx:815, ImplementationTask.tsx:917 |
| D | `#10B981` | 3 | `--heat-3` | 5.56 | --action-green-bg dE 13.95 | ImplementationTask.tsx:618, ImplementationTask.tsx:815, ImplementationTask.tsx:917 |
| D | `#12060A` | 1 | `--neutral-950` | 5.62 | --surface-inverse dE 6.85 | architectTimeMachineStyles.ts:39 |
| D | `#22334F` | 1 | `--activity-black` | 5.67 | --surface-inverse dE 15.69 | TimelineCard.tsx:177 |
| D | `#3C7A26` | 1 | `--green-800` | 5.71 | --action-green-bg-hover dE 5.88 | TimelineCard.tsx:176 |
| D | `#0F2731` | 1 | `--blue-900` | 5.80 | --surface-inverse dE 10.33 | ArchitectTimeMachineParts.tsx:14 |
| D | `#1A0F0A` | 1 | `--neutral-950` | 6.16 | --surface-inverse dE 6.60 | architectTimeMachineStyles.ts:39 |
| D | `#FBBF24` | 1 | `--activity-yellow` | 6.78 | --status-warning-bg dE 24.26 | ConfusionRecoveryDrawer.tsx:149 |
| D | `#1A365D` | 1 | `--activity-black` | 7.19 | --surface-inverse dE 18.95 | global.css:435 |
| D | `#5546C9` | 1 | `--track-community` | 7.68 | --surface-inverse dE 35.55 | TimelineCard.tsx:572 |
| D | `#0A1A22` | 2 | `--n900` | 7.77 | --surface-inverse dE 7.77 | ArchitectTimeMachineParts.tsx:14, TimelineCard.tsx:178 |
| D | `#1F76B4` | 1 | `--berry` | 7.91 | --surface-inverse dE 35.98 | HirePersonFirstPreview.tsx:41 |
| D | `#D97706` | 1 | `--activity-orange` | 7.92 | --action-bg-hover dE 24.66 | ImplementationTask.tsx:936 |
| D | `#0C1322` | 1 | `--neutral-950` | 9.21 | --surface-inverse dE 9.38 | TimelineCard.tsx:177 |
| D | `#FFD9B0` | 1 | `--color-warning-bg-legacy` | 10.21 | --status-warning-bg dE 10.67 | ArchitectTimeMachineParts.tsx:15 |
| D | `#16223F` | 1 | `--activity-black` | 11.04 | --surface-inverse dE 14.82 | MissedOpportunitiesHeatMap.tsx:47 |
| D | `#2E5AAC` | 1 | `--blue-700` | 11.10 | --surface-inverse dE 32.22 | ReflectionReview.tsx:253 |
| D | `#0F172A` | 1 | `--n900` | 11.20 | --surface-inverse dE 11.20 | MissedOpportunitiesHeatMap.tsx:47 |
| D | `#D97757` | 1 | `--activity-orange` | 11.49 | --action-bg dE 13.49 | TimelineCard.tsx:571 |
| D | `#1A1F36` | 1 | `--activity-black` | 11.86 | --surface-inverse dE 12.77 | global.css:435 |
| D | `#C4633A` | 1 | `--track-project` | 12.49 | --action-bg-hover dE 12.97 | TimelineCard.tsx:571 |
| D | `#5A2F10` | 1 | `--track-certification` | 12.83 | --surface-inverse dE 22.41 | architectTimeMachineStyles.ts:39 |
| D | `#3A1D10` | 1 | `--color-text` | 15.68 | --surface-inverse dE 15.90 | architectTimeMachineStyles.ts:39 |

### Band E: translucent stops

| Value | Rows | Where |
|---|---|---|
| `#14181B a=0.42` | 1 | timeline.css:208 |
| `#1A365D a=0.9` | 1 | global.css:96 |
| `#1A365D a=0.94` | 1 | global.css:155 |
| `#2E6A86 a=0.5` | 1 | TimelineCard.tsx:425 |
| `#367895 a=0.5` | 1 | timeline.css:296 |
| `#367895 a=0.55` | 2 | TimelineEditorTab.tsx:1215, timeline.css:460 |
| `#5FB0CC a=0.07` | 2 | architectTimeMachineStyles.ts:43 |
| `#5FB0CC a=0.1` | 1 | architectTimeMachineStyles.ts:42 |
| `#FFFFFF a=0.6` | 1 | timeline.css:281 |

## 3. Points that need your decision before any outcome is written

1. **Mask stops (4 rows).** `BuildSpecPanel.tsx:111` and `studio.css:414` use `#000` inside `mask-image` and `-webkit-mask-image`. A mask stop sets opacity only; its colour is never painted. Ruling 10 says "per stop, as background", but it did not look at masks. Options: (a) treat them as background, as ruling 10 reads; (b) take them off the ratchet as not a painted colour, and ask Aleem to confirm.
2. **SVG stops (6 rows).** `ArchitectTimeMachineParts.tsx:14-15` are SVG `<stop>` colours painted as the `fill` of a rect and a circle. Ruling 10 makes them background; D3 names no family for SVG fill. Options: (a) background, as ruling 10 reads; (b) fill, which has no candidate family. One of the six, the 100% stop on line 15, also has `stopOpacity="0"`, so it is fully transparent and paints nothing.
3. **Translucent stops (11 rows).** No token has these alphas, so R0 §3.6 cannot find a near match. The EX-11 ruling ("the painted tint is the finding, with the base literal as evidence") was made for EX-11. Does it also apply to translucent gradient stops? Most of them lie over images (video posters, hero photos), so the painted colour is not fixed.
4. **Meaning fit for Band A and Band B.** Equal value is not the same as the right token. `#FB2832` appears in button fills (`ImplementationTask`, `PromptTemplate`, `ConfusionRecoveryDrawer`) and also in decorative card headers and a progress bar (`TimelineCard` `KIND_GRADIENT`, `KnowledgeChecks`), with two background-family candidates (`--action-bg`, `--surface-brand`). Per R0 §3.3 D3 that is exact-ambiguous unless one candidate fits. Each row needs your call; the per-row table shows the element.
5. **Gradient stops already on the colour line.** L1 recorded 9 other stops on these same lines as background gaps on the colour line, not under EX-8 (table in section 5). That matches ruling 10, and none is double counted (the 465 rows share no key with the colour line). They are not reopened here.

## 4. Per-row evidence (103 rows)

Theme for every row: light (section 1, item 3). Role for every row: background, by ruling 10.

| # | Row (file:line, column) | Audience | Value | Property (gradient) | Equal-valued tokens | In background family | Nearest non-text token, ΔE | Flags and notes |
|---|---|---|---|---|---|---|---|---|
| 1 | `components/admin/missedOpportunities/MissedOpportunitiesHeatMap.tsx:47`, col 47 | admin-only | `#0F172A` | background (linear-gradient) | - | - | `--n900` 11.20 | nearest background-family token: --surface-inverse dE 11.20 |
| 2 | `components/admin/missedOpportunities/MissedOpportunitiesHeatMap.tsx:47`, col 58 | admin-only | `#16223F` | background (linear-gradient) | - | - | `--activity-black` 11.04 | nearest background-family token: --surface-inverse dE 14.82 |
| 3 | `components/common/AutofillButton.css:14`, col 39 | admin-only | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 4 | `components/common/AutofillButton.css:14`, col 51 | admin-only | `#F0731C` | background (linear-gradient) | - | - | `--activity-orange` 1.57 | nearest background-family token: --action-bg dE 19.35 |
| 5 | `components/common/AutofillButton.css:14`, col 64 | admin-only | `#E8920C` | background (linear-gradient) | --amber, --amber-500, --bs-warning, --chart-4, --color-warning, --status-warning | - | `--amber` 0.00 | nearest background-family token: --status-warning-bg dE 29.50 |
| 6 | `components/portal/lesson/ConfusionRecoveryDrawer.tsx:149`, col 57 | shared | `#FBBF24` | background (linear-gradient) | - | - | `--activity-yellow` 6.78 | nearest background-family token: --status-warning-bg dE 24.26 |
| 7 | `components/portal/lesson/ConfusionRecoveryDrawer.tsx:149`, col 69 | shared | `#F59E0B` | background (linear-gradient) | - | - | `--amber` 3.64 | nearest background-family token: --status-warning-bg dE 27.88 |
| 8 | `components/portal/lesson/ConfusionRecoveryDrawer.tsx:252`, col 52 | shared | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 9 | `components/portal/lesson/ConfusionRecoveryDrawer.tsx:252`, col 64 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 10 | `components/portal/lesson/ImplementationTask.tsx:582`, col 60 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 11 | `components/portal/lesson/ImplementationTask.tsx:582`, col 72 | shared | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 12 | `components/portal/lesson/ImplementationTask.tsx:600`, col 60 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 13 | `components/portal/lesson/ImplementationTask.tsx:600`, col 72 | shared | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 14 | `components/portal/lesson/ImplementationTask.tsx:618`, col 62 | shared | `#10B981` | background (linear-gradient) | - | - | `--heat-3` 5.56 | nearest background-family token: --action-green-bg dE 13.95 |
| 15 | `components/portal/lesson/ImplementationTask.tsx:618`, col 74 | shared | `#059669` | background (linear-gradient) | - | - | `--heat-4` 5.28 | nearest background-family token: --action-green-bg-hover dE 13.08 |
| 16 | `components/portal/lesson/ImplementationTask.tsx:773`, col 83 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 17 | `components/portal/lesson/ImplementationTask.tsx:773`, col 95 | shared | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 18 | `components/portal/lesson/ImplementationTask.tsx:815`, col 58 | shared | `#10B981` | background (linear-gradient) | - | - | `--heat-3` 5.56 | nearest background-family token: --action-green-bg dE 13.95 |
| 19 | `components/portal/lesson/ImplementationTask.tsx:815`, col 70 | shared | `#059669` | background (linear-gradient) | - | - | `--heat-4` 5.28 | nearest background-family token: --action-green-bg-hover dE 13.08 |
| 20 | `components/portal/lesson/ImplementationTask.tsx:917`, col 56 | shared | `#10B981` | background (linear-gradient) | - | - | `--heat-3` 5.56 | nearest background-family token: --action-green-bg dE 13.95 |
| 21 | `components/portal/lesson/ImplementationTask.tsx:917`, col 68 | shared | `#059669` | background (linear-gradient) | - | - | `--heat-4` 5.28 | nearest background-family token: --action-green-bg-hover dE 13.08 |
| 22 | `components/portal/lesson/ImplementationTask.tsx:936`, col 56 | shared | `#F59E0B` | background (linear-gradient) | - | - | `--amber` 3.64 | nearest background-family token: --status-warning-bg dE 27.88 |
| 23 | `components/portal/lesson/ImplementationTask.tsx:936`, col 68 | shared | `#D97706` | background (linear-gradient) | - | - | `--activity-orange` 7.92 | nearest background-family token: --action-bg-hover dE 24.66 |
| 24 | `components/portal/lesson/KnowledgeChecks.tsx:237`, col 51 | shared | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 25 | `components/portal/lesson/KnowledgeChecks.tsx:237`, col 60 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 26 | `components/portal/lesson/PromptTemplate.tsx:291`, col 54 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 27 | `components/portal/lesson/PromptTemplate.tsx:291`, col 66 | shared | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 28 | `components/portal/lesson/PromptTemplate.tsx:431`, col 48 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 29 | `components/portal/lesson/PromptTemplate.tsx:431`, col 60 | shared | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 30 | `components/timeline/ArchitectTimeMachineParts.tsx:14`, col 89 | shared | `#1C4658` | stop-color (SVG radialGradient) | - | - | `--blue-800` 1.43 | svg-stop: painted as SVG fill, not a CSS background; nearest background-family token: --surface-inverse dE 18.43 |
| 31 | `components/timeline/ArchitectTimeMachineParts.tsx:14`, col 130 | shared | `#0F2731` | stop-color (SVG radialGradient) | - | - | `--blue-900` 5.80 | svg-stop: painted as SVG fill, not a CSS background; nearest background-family token: --surface-inverse dE 10.33 |
| 32 | `components/timeline/ArchitectTimeMachineParts.tsx:14`, col 172 | shared | `#0A1A22` | stop-color (SVG radialGradient) | - | - | `--n900` 7.77 | svg-stop: painted as SVG fill, not a CSS background; nearest background-family token: --surface-inverse dE 7.77 |
| 33 | `components/timeline/ArchitectTimeMachineParts.tsx:15`, col 89 | shared | `#FFD9B0` | stop-color (SVG radialGradient) | - | - | `--color-warning-bg-legacy` 10.21 | svg-stop: painted as SVG fill, not a CSS background; nearest background-family token: --status-warning-bg dE 10.67 |
| 34 | `components/timeline/ArchitectTimeMachineParts.tsx:15`, col 130 | shared | `#FB2832` | stop-color (SVG radialGradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | svg-stop: painted as SVG fill, not a CSS background |
| 35 | `components/timeline/ArchitectTimeMachineParts.tsx:15`, col 172 | shared | `#FB2832` | stop-color (SVG radialGradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | svg-stop: painted as SVG fill, not a CSS background; stop also carries stopOpacity |
| 36 | `components/timeline/ReflectionReview.tsx:253`, col 57 | shared | `#2E5AAC` | background (linear-gradient) | - | - | `--blue-700` 11.10 | nearest background-family token: --surface-inverse dE 32.22 |
| 37 | `components/timeline/ReflectionReview.tsx:253`, col 81 | shared | `#D6DCE7` | background (linear-gradient) | - | - | `--blue-100` 5.03 | nearest background-family token: --status-info-bg dE 5.99 |
| 38 | `components/timeline/TimelineCard.tsx:169`, col 34 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 39 | `components/timeline/TimelineCard.tsx:169`, col 42 | shared | `#2E6A86` | background (linear-gradient) | --berry-hover, --blue-600, --bs-link-color, --status-matched-text, --text-link | - | `--berry-hover` 0.00 | nearest background-family token: --surface-inverse dE 29.25 |
| 40 | `components/timeline/TimelineCard.tsx:170`, col 37 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 41 | `components/timeline/TimelineCard.tsx:170`, col 45 | shared | `#2E6A86` | background (linear-gradient) | --berry-hover, --blue-600, --bs-link-color, --status-matched-text, --text-link | - | `--berry-hover` 0.00 | nearest background-family token: --surface-inverse dE 29.25 |
| 42 | `components/timeline/TimelineCard.tsx:171`, col 32 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 43 | `components/timeline/TimelineCard.tsx:171`, col 40 | shared | `#5BA63C` | background (linear-gradient) | --action-green-bg, --activity-green, --chart-3, --color-accent, --color-success, --green-600, --leaf-action, --status-success | --action-green-bg | `--action-green-bg` 0.00 | - |
| 44 | `components/timeline/TimelineCard.tsx:172`, col 33 | shared | `#5BA63C` | background (linear-gradient) | --action-green-bg, --activity-green, --chart-3, --color-accent, --color-success, --green-600, --leaf-action, --status-success | --action-green-bg | `--action-green-bg` 0.00 | - |
| 45 | `components/timeline/TimelineCard.tsx:172`, col 41 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 46 | `components/timeline/TimelineCard.tsx:173`, col 36 | shared | `#2E6A86` | background (linear-gradient) | --berry-hover, --blue-600, --bs-link-color, --status-matched-text, --text-link | - | `--berry-hover` 0.00 | nearest background-family token: --surface-inverse dE 29.25 |
| 47 | `components/timeline/TimelineCard.tsx:173`, col 44 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 48 | `components/timeline/TimelineCard.tsx:174`, col 35 | shared | `#E8920C` | background (linear-gradient) | --amber, --amber-500, --bs-warning, --chart-4, --color-warning, --status-warning | - | `--amber` 0.00 | nearest background-family token: --status-warning-bg dE 29.50 |
| 49 | `components/timeline/TimelineCard.tsx:174`, col 43 | shared | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 50 | `components/timeline/TimelineCard.tsx:175`, col 34 | shared | `#FB2832` | background (linear-gradient) | --action-bg, --border-brand, --brand-accent, --brand-primary, --bs-primary, --chart-2, --cherry, --color-primary, --red-500, --surface-brand | --action-bg, --surface-brand | `--action-bg` 0.00 | - |
| 51 | `components/timeline/TimelineCard.tsx:175`, col 42 | shared | `#C20E1E` | background (linear-gradient) | --action-bg-press, --cherry-deep, --div-neg-2, --red-700 | --action-bg-press | `--action-bg-press` 0.00 | - |
| 52 | `components/timeline/TimelineCard.tsx:176`, col 38 | shared | `#5BA63C` | background (linear-gradient) | --action-green-bg, --activity-green, --chart-3, --color-accent, --color-success, --green-600, --leaf-action, --status-success | --action-green-bg | `--action-green-bg` 0.00 | - |
| 53 | `components/timeline/TimelineCard.tsx:176`, col 46 | shared | `#3C7A26` | background (linear-gradient) | - | - | `--green-800` 5.71 | nearest background-family token: --action-green-bg-hover dE 5.88 |
| 54 | `components/timeline/TimelineCard.tsx:177`, col 37 | shared | `#22334F` | background (linear-gradient) | - | - | `--activity-black` 5.67 | nearest background-family token: --surface-inverse dE 15.69 |
| 55 | `components/timeline/TimelineCard.tsx:177`, col 45 | shared | `#0C1322` | background (linear-gradient) | - | - | `--neutral-950` 9.21 | nearest background-family token: --surface-inverse dE 9.38 |
| 56 | `components/timeline/TimelineCard.tsx:178`, col 40 | shared | `#12303C` | background (linear-gradient) | - | - | `--blue-900` 2.94 | nearest background-family token: --surface-inverse dE 12.57 |
| 57 | `components/timeline/TimelineCard.tsx:178`, col 48 | shared | `#0A1A22` | background (linear-gradient) | - | - | `--n900` 7.77 | nearest background-family token: --surface-inverse dE 7.77 |
| 58 | `components/timeline/TimelineCard.tsx:425`, col 50 | shared | `#2E6A86 a=0.5` | backgroundImage (linear-gradient) | - | - | - | stop alpha 0.5; composited colour depends on what lies beneath \| no token with alpha 0.5; no same-alpha comparison possible |
| 59 | `components/timeline/TimelineCard.tsx:571`, col 116 | shared | `#D97757` | background (linear-gradient) | - | - | `--activity-orange` 11.49 | nearest background-family token: --action-bg dE 13.49 |
| 60 | `components/timeline/TimelineCard.tsx:571`, col 124 | shared | `#C4633A` | background (linear-gradient) | - | - | `--track-project` 12.49 | nearest background-family token: --action-bg-hover dE 12.97 |
| 61 | `components/timeline/TimelineCard.tsx:572`, col 114 | shared | `#6C5CE7` | background (linear-gradient) | - | - | `--chart-5` 2.66 | nearest background-family token: --status-info-bg dE 40.19 |
| 62 | `components/timeline/TimelineCard.tsx:572`, col 122 | shared | `#5546C9` | background (linear-gradient) | - | - | `--track-community` 7.68 | nearest background-family token: --surface-inverse dE 35.55 |
| 63 | `components/timeline/architectTimeMachineStyles.ts:38`, col 52 | shared | `#1C4658` | background (radial-gradient) | - | - | `--blue-800` 1.43 | nearest background-family token: --surface-inverse dE 18.43 |
| 64 | `components/timeline/architectTimeMachineStyles.ts:39`, col 88 | shared | `#5A2F10` | background (radial-gradient) | - | - | `--track-certification` 12.83 | nearest background-family token: --surface-inverse dE 22.41 |
| 65 | `components/timeline/architectTimeMachineStyles.ts:39`, col 136 | shared | `#1A0F0A` | background (linear-gradient) | - | - | `--neutral-950` 6.16 | nearest background-family token: --surface-inverse dE 6.60 |
| 66 | `components/timeline/architectTimeMachineStyles.ts:39`, col 144 | shared | `#3A1D10` | background (linear-gradient) | - | - | `--color-text` 15.68 | nearest background-family token: --surface-inverse dE 15.90 |
| 67 | `components/timeline/architectTimeMachineStyles.ts:39`, col 156 | shared | `#12060A` | background (linear-gradient) | - | - | `--neutral-950` 5.62 | nearest background-family token: --surface-inverse dE 6.85 |
| 68 | `components/timeline/architectTimeMachineStyles.ts:42`, col 76 | shared | `#5FB0CC a=0.1` | background (repeating-radial-gradient) | - | - | - | stop alpha 0.1; composited colour depends on what lies beneath \| no token with alpha 0.1; no same-alpha comparison possible |
| 69 | `components/timeline/architectTimeMachineStyles.ts:43`, col 69 | shared | `#5FB0CC a=0.07` | background-image (linear-gradient) | - | - | - | stop alpha 0.07; composited colour depends on what lies beneath \| no token with alpha 0.07; no same-alpha comparison possible |
| 70 | `components/timeline/architectTimeMachineStyles.ts:43`, col 133 | shared | `#5FB0CC a=0.07` | background-image (linear-gradient) | - | - | - | stop alpha 0.07; composited colour depends on what lies beneath \| no token with alpha 0.07; no same-alpha comparison possible |
| 71 | `components/timeline/architectTimeMachineStyles.ts:83`, col 106 | shared | `#BFE4F2` | background (radial-gradient) | - | - | `--seq-2` 3.94 | nearest background-family token: --status-info-bg dE 9.87 |
| 72 | `components/timeline/architectTimeMachineStyles.ts:83`, col 114 | shared | `#367895` | background (radial-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 73 | `components/timeline/timeline.css:208`, col 63 | shared | `#14181B a=0.42` | background (linear-gradient) | - | - | - | stop alpha 0.42; composited colour depends on what lies beneath \| no token with alpha 0.42; no same-alpha comparison possible |
| 74 | `components/timeline/timeline.css:281`, col 51 | shared | `#FFFFFF a=0.6` | background (linear-gradient) | - | - | - | stop alpha 0.6; composited colour depends on what lies beneath \| no token with alpha 0.6; no same-alpha comparison possible |
| 75 | `components/timeline/timeline.css:296`, col 133 | shared | `#367895 a=0.5` | background (linear-gradient) | - | - | - | stop alpha 0.5; composited colour depends on what lies beneath \| no token with alpha 0.5; no same-alpha comparison possible |
| 76 | `components/timeline/timeline.css:399`, col 37 | shared | `#3A7F9E` | background (linear-gradient) | - | - | `--berry` 2.72 | nearest background-family token: --surface-inverse dE 36.05 |
| 77 | `components/timeline/timeline.css:399`, col 45 | shared | `#2B6580` | background (linear-gradient) | - | - | `--berry-hover` 1.78 | nearest background-family token: --surface-inverse dE 27.69 |
| 78 | `components/timeline/timeline.css:460`, col 77 | shared | `#367895 a=0.55` | background (linear-gradient) | - | - | - | stop alpha 0.55; composited colour depends on what lies beneath \| no token with alpha 0.55; no same-alpha comparison possible |
| 79 | `components/timeline/timeline.css:479`, col 96 | shared | `#367895` | background (linear-gradient) | --berry, --blue-500, --border-focus, --brand-tertiary, --bs-info, --chart-1, --color-info, --seq-5, --status-info | - | `--berry` 0.00 | nearest background-family token: --surface-inverse dE 33.66 |
| 80 | `components/timeline/timeline.css:479`, col 104 | shared | `#4A97B8` | background (linear-gradient) | - | - | `--seq-4` 1.89 | nearest background-family token: --status-info-bg dE 29.89 |
| 81 | `pages/admin/HirePersonFirstPreview.tsx:41`, col 79 | admin-only | `#1F76B4` | background (conic-gradient) | - | - | `--berry` 7.91 | nearest background-family token: --surface-inverse dE 35.98 |
| 82 | `pages/admin/components/CurriculumCompletionTab.tsx:67`, col 49 | admin-only | `#EFEEE9` | background (repeating-linear-gradient) | - | - | `--div-mid` 2.08 | nearest background-family token: --status-unmapped-bg dE 2.08 |
| 83 | `pages/admin/components/CurriculumCompletionTab.tsx:67`, col 63 | admin-only | `#E2E1DA` | background (repeating-linear-gradient) | - | - | `--border-subtle` 3.03 | nearest background-family token: --status-unmapped-bg dE 4.57 |
| 84 | `pages/admin/govWorkspace/BuildSpecPanel.tsx:111`, col 140 | shared | `#000000` | WebkitMaskImage (linear-gradient) | --neutral-1000 | - | `--neutral-1000` 0.00 | mask-image: the stop sets mask opacity only, its colour is never painted; nearest background-family token: --surface-inverse dE 5.52 |
| 85 | `pages/admin/govWorkspace/BuildSpecPanel.tsx:111`, col 204 | shared | `#000000` | maskImage (linear-gradient) | --neutral-1000 | - | `--neutral-1000` 0.00 | mask-image: the stop sets mask opacity only, its colour is never painted; nearest background-family token: --surface-inverse dE 5.52 |
| 86 | `pages/admin/orchestration/TimelineEditorTab.tsx:1215`, col 95 | admin-only | `#367895 a=0.55` | background (linear-gradient) | - | - | - | stop alpha 0.55; composited colour depends on what lies beneath \| no token with alpha 0.55; no same-alpha comparison possible |
| 87 | `pages/portal/projects/proposalStudio/studio.css:414`, col 191 | shared | `#000000` | -webkit-mask-image (linear-gradient) | --neutral-1000 | - | `--neutral-1000` 0.00 | mask-image: the stop sets mask opacity only, its colour is never painted; nearest background-family token: --surface-inverse dE 5.52 |
| 88 | `pages/portal/projects/proposalStudio/studio.css:414`, col 250 | shared | `#000000` | mask-image (linear-gradient) | --neutral-1000 | - | `--neutral-1000` 0.00 | mask-image: the stop sets mask opacity only, its colour is never painted; nearest background-family token: --surface-inverse dE 5.52 |
| 89 | `styles/admin-shell.css:209`, col 39 | shared | `#201A1B` | background (linear-gradient) | - | - | `--n900` 4.34 | nearest background-family token: --surface-inverse dE 4.34 |
| 90 | `styles/admin-shell.css:209`, col 51 | shared | `#141011` | background (linear-gradient) | - | - | `--neutral-950` 2.53 | nearest background-family token: --surface-inverse dE 3.57 |
| 91 | `styles/global.css:96`, col 39 | shared | `#1A365D a=0.9` | background (linear-gradient) | - | - | - | stop alpha 0.9; composited colour depends on what lies beneath \| no token with alpha 0.9; no same-alpha comparison possible |
| 92 | `styles/global.css:155`, col 39 | shared | `#1A365D a=0.94` | background (linear-gradient) | - | - | - | stop alpha 0.94; composited colour depends on what lies beneath \| no token with alpha 0.94; no same-alpha comparison possible |
| 93 | `styles/global.css:219`, col 39 | shared | `#F7FAFC` | background (linear-gradient) | - | - | `--color-bg-alt` 1.89 | nearest background-family token: --surface-subtle dE 1.89 |
| 94 | `styles/global.css:219`, col 51 | shared | `#EDF2F7` | background (linear-gradient) | - | - | `--heat-0` 0.92 | nearest background-family token: --status-info-bg dE 1.59 |
| 95 | `styles/global.css:409`, col 38 | shared | `#E9ECEF` | background (linear-gradient) | - | - | `--heat-0` 1.19 | nearest background-family token: --status-info-bg dE 2.41 |
| 96 | `styles/global.css:409`, col 51 | shared | `#F8F9FA` | background (linear-gradient) | - | - | `--color-bg-alt` 1.08 | nearest background-family token: --surface-subtle dE 1.08 |
| 97 | `styles/global.css:409`, col 64 | shared | `#E9ECEF` | background (linear-gradient) | - | - | `--heat-0` 1.19 | nearest background-family token: --status-info-bg dE 2.41 |
| 98 | `styles/global.css:435`, col 39 | shared | `#1A1F36` | background (linear-gradient) | - | - | `--activity-black` 11.86 | nearest background-family token: --surface-inverse dE 12.77 |
| 99 | `styles/global.css:435`, col 51 | shared | `#1A365D` | background (linear-gradient) | - | - | `--activity-black` 7.19 | nearest background-family token: --surface-inverse dE 18.95 |
| 100 | `styles/global.css:565`, col 39 | shared | `#F8FAFC` | background (linear-gradient) | - | - | `--action-fg` 1.62 | nearest background-family token: --surface-card dE 1.62 |
| 101 | `styles/global.css:565`, col 51 | shared | `#EDF2F7` | background (linear-gradient) | - | - | `--heat-0` 0.92 | nearest background-family token: --status-info-bg dE 1.59 |
| 102 | `styles/global.css:571`, col 39 | shared | `#E53E3E` | background (linear-gradient) | - | - | `--action-bg` 3.89 | - |
| 103 | `styles/global.css:571`, col 51 | shared | `#C53030` | background (linear-gradient) | - | - | `--action-bg-press` 3.91 | - |

## 5. Source lines (52 distinct)

| Line | Source (trimmed) |
|---|---|
| `components/admin/missedOpportunities/MissedOpportunitiesHeatMap.tsx:47` | `background: 'linear-gradient(135deg,#0f172a 0%,#16223f 100%)',` |
| `components/common/AutofillButton.css:14` | `background: linear-gradient(135deg, #FB2832 0%, #F0731C 55%, #E8920C 100%);` |
| `components/portal/lesson/ConfusionRecoveryDrawer.tsx:149` | `style={{ background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)', flexShrink: 0 }}` |
| `components/portal/lesson/ConfusionRecoveryDrawer.tsx:252` | `background: 'linear-gradient(135deg, #FB2832 0%, #367895 100%)',` |
| `components/portal/lesson/ImplementationTask.tsx:582` | `background: 'linear-gradient(135deg, #367895 0%, #FB2832 100%)',` |
| `components/portal/lesson/ImplementationTask.tsx:600` | `background: 'linear-gradient(135deg, #367895 0%, #FB2832 100%)',` |
| `components/portal/lesson/ImplementationTask.tsx:618` | `background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',` |
| `components/portal/lesson/ImplementationTask.tsx:773` | `background: allArtifactsUploaded ? 'linear-gradient(135deg, #367895 0%, #FB2832 100%)' : '#94a3b8',` |
| `components/portal/lesson/ImplementationTask.tsx:815` | `background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',` |
| `components/portal/lesson/ImplementationTask.tsx:917` | `background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',` |
| `components/portal/lesson/ImplementationTask.tsx:936` | `background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',` |
| `components/portal/lesson/KnowledgeChecks.tsx:237` | `background: 'linear-gradient(90deg, #FB2832, #367895)',` |
| `components/portal/lesson/PromptTemplate.tsx:291` | `background: 'linear-gradient(135deg, #367895 0%, #FB2832 100%)',` |
| `components/portal/lesson/PromptTemplate.tsx:431` | `? 'linear-gradient(135deg, #367895 0%, #FB2832 100%)'` |
| `components/timeline/ArchitectTimeMachineParts.tsx:14` | `<radialGradient id="amh" cx="22%" cy="50%" r="80%"><stop offset="0%" stopColor="#1c4658" /><stop offset="60%" stopColor="#0f2731" /><stop offset="100%" stopColor="#0a1a22" /></radi …` |
| `components/timeline/ArchitectTimeMachineParts.tsx:15` | `<radialGradient id="amc" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffd9b0" /><stop offset="40%" stopColor="#FB2832" /><stop offset="100%" stopColor="#FB2832" stopOpac …` |
| `components/timeline/ReflectionReview.tsx:253` | `style={{ background: `linear-gradient(90deg,#2e5aac 0 ${readyPct}%, #d6dce7 ${readyPct}% 100%)` }}` |
| `components/timeline/TimelineCard.tsx:169` | `video: 'linear-gradient(135deg,#367895,#2E6A86)',` |
| `components/timeline/TimelineCard.tsx:170` | `skilljar: 'linear-gradient(135deg,#367895,#2E6A86)',` |
| `components/timeline/TimelineCard.tsx:171` | `lab: 'linear-gradient(135deg,#367895,#5BA63C)',` |
| `components/timeline/TimelineCard.tsx:172` | `test: 'linear-gradient(135deg,#5BA63C,#367895)',` |
| `components/timeline/TimelineCard.tsx:173` | `reading: 'linear-gradient(135deg,#2E6A86,#367895)',` |
| `components/timeline/TimelineCard.tsx:174` | `survey: 'linear-gradient(135deg,#E8920C,#FB2832)',` |
| `components/timeline/TimelineCard.tsx:175` | `event: 'linear-gradient(135deg,#FB2832,#C20E1E)',` |
| `components/timeline/TimelineCard.tsx:176` | `milestone: 'linear-gradient(135deg,#5BA63C,#3C7A26)',` |
| `components/timeline/TimelineCard.tsx:177` | `setuplab: 'linear-gradient(135deg,#22334f,#0c1322)',` |
| `components/timeline/TimelineCard.tsx:178` | `timemachine: 'linear-gradient(135deg,#12303c,#0a1a22)',` |
| `components/timeline/TimelineCard.tsx:425` | `backgroundImage: `linear-gradient(135deg,rgba(46,106,134,.5),rgba(20,24,27,.66)), url(${posterUrl})`,` |
| `components/timeline/TimelineCard.tsx:571` | `{CLAUDE_CODE_TYPES.has(card.type) && <span className="mt-ribbon" style={{ background: 'linear-gradient(90deg,#D97757,#C4633A)' }}>Claude Code</span>}` |
| `components/timeline/TimelineCard.tsx:572` | `{CLAUDE_AI_TYPES.has(card.type) && <span className="mt-ribbon" style={{ background: 'linear-gradient(90deg,#6C5CE7,#5546C9)' }}>Claude.ai</span>}` |
| `components/timeline/architectTimeMachineStyles.ts:38` | `background:radial-gradient(900px 480px at 22% 0%,#1c4658,transparent 60%),linear-gradient(160deg,var(--am-stage1),var(--am-stage2) 62%,#0a1a22)}` |
| `components/timeline/architectTimeMachineStyles.ts:39` | `.am-ws[data-reveal="true"] .am-stage{background:radial-gradient(800px 460px at 60% -5%,#5a2f10,transparent 60%),linear-gradient(160deg,#1a0f0a,#3a1d10 70%,#12060a)}` |
| `components/timeline/architectTimeMachineStyles.ts:42` | `background:repeating-radial-gradient(circle at center,transparent 0 26px,rgba(95,176,204,.10) 26px 28px);opacity:.6}` |
| `components/timeline/architectTimeMachineStyles.ts:43` | `.am-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(95,176,204,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(95,176,204,.07) 1px,transparent 1px);backgr …` |
| `components/timeline/architectTimeMachineStyles.ts:83` | `.am-orb{flex:none;width:42px;height:42px;border-radius:99px;background:radial-gradient(circle at 35% 30%,#bfe4f2,#367895 70%);box-shadow:0 0 22px #367895aa}` |
| `components/timeline/timeline.css:208` | `border-radius:var(--r-12);background:linear-gradient(180deg,rgba(20,24,27,.42),rgba(20,24,27,.66));color:#fff;text-align:center;padding:16px;cursor:not-allowed}` |
| `components/timeline/timeline.css:281` | `background:linear-gradient(120deg,transparent,rgba(255,255,255,.6),transparent);animation:cbRibbonGloss 3.6s ease-in-out infinite}` |
| `components/timeline/timeline.css:296` | `.tl-de .vframe .poster{position:absolute;inset:0} .tl-de .vframe .vgrad{position:absolute;inset:0;background:linear-gradient(135deg,rgba(54,120,149,.5),rgba(26,26,26,.72))}` |
| `components/timeline/timeline.css:399` | `background:linear-gradient(150deg,#3a7f9e,#2b6580);color:#fff;border-radius:var(--r-16);border:2px solid rgba(255,255,255,.16);` |
| `components/timeline/timeline.css:460` | `.tlv-postergrad{position:absolute;inset:0;background:linear-gradient(135deg,rgba(54,120,149,.55),rgba(20,24,27,.78));z-index:1}` |
| `components/timeline/timeline.css:479` | `.tlv-watchbar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#367895,#4a97b8);` |
| `pages/admin/HirePersonFirstPreview.tsx:41` | `style={{ inset: -4, background: `conic-gradient(from 210deg, ${GOLD}, #1F76B4, ${GOLD})` }}` |
| `pages/admin/components/CurriculumCompletionTab.tsx:67` | `const HATCH = 'repeating-linear-gradient(135deg,#efeee9 0 4px,#e2e1da 4px 8px)';` |
| `pages/admin/govWorkspace/BuildSpecPanel.tsx:111` | `<div ref={contentRef} style={!expanded ? { maxHeight: CLAMP_PX, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent)', maskImage: 'linear-gradien …` |
| `pages/admin/orchestration/TimelineEditorTab.tsx:1215` | `.tl-vwrap .tlv-postergrad{position:absolute;inset:0;background:linear-gradient(135deg,rgba(54,120,149,.55),rgba(20,24,27,.78));z-index:1}` |
| `pages/portal/projects/proposalStudio/studio.css:414` | `.gps .gps-ag-log{position:relative;flex:none;max-height:220px;overflow-y:auto;padding:12px 14px;gap:10px;border-bottom:1px solid var(--gps-line);-webkit-mask-image:linear-gradient( …` |
| `styles/admin-shell.css:209` | `background: linear-gradient(180deg, #201a1b 0%, #141011 100%);` |
| `styles/global.css:96` | `background: linear-gradient(135deg, rgba(26, 54, 93, 0.90) 0%, rgba(26, 54, 93, 0.78) 50%, rgba(45, 55, 72, 0.84) 100%);` |
| `styles/global.css:155` | `background: linear-gradient(135deg, rgba(26, 54, 93, 0.94) 0%, rgba(45, 55, 72, 0.90) 100%);` |
| `styles/global.css:219` | `background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);` |
| `styles/global.css:409` | `background: linear-gradient(90deg, #e9ecef 25%, #f8f9fa 50%, #e9ecef 75%);` |
| `styles/global.css:435` | `background: linear-gradient(180deg, #1a1f36 0%, #1a365d 100%);` |
| `styles/global.css:565` | `background: linear-gradient(135deg, #f8fafc 0%, #edf2f7 100%);` |
| `styles/global.css:571` | `background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);` |

Applying sites read for the indirect cases: `TimelineCard.tsx:429` `: { background: KIND_GRADIENT[v.kind] };`; `CurriculumCompletionTab.tsx:125` `background: hatched ? HATCH : 'transparent',`; `ArchitectTimeMachineParts.tsx:17` `<rect width="440" height="150" fill="url(#amh)" />`.

**Other stops on these lines that L1 already recorded on the colour line (not EX-8, not reopened):**

| Line | Literal | L1 outcome | L1 role |
|---|---|---|---|
| `components/timeline/TimelineCard.tsx:425` | `rgba(20,24,27,.66)` | gap | background |
| `components/timeline/architectTimeMachineStyles.ts:38` | `#0a1a22` | gap | background |
| `components/timeline/timeline.css:208` | `rgba(20,24,27,.66)` | gap | background |
| `components/timeline/timeline.css:296` | `rgba(26,26,26,.72)` | gap | background |
| `components/timeline/timeline.css:460` | `rgba(20,24,27,.78)` | gap | background |
| `pages/admin/orchestration/TimelineEditorTab.tsx:1215` | `rgba(20,24,27,.78)` | gap | background |
| `styles/global.css:96` | `rgba(26, 54, 93, 0.78)` | gap | background |
| `styles/global.css:96` | `rgba(45, 55, 72, 0.84)` | gap | background |
| `styles/global.css:155` | `rgba(45, 55, 72, 0.90)` | gap | background |

Not gradient stops, and correctly elsewhere: `ImplementationTask.tsx:773` `#94a3b8` (the plain background of the ternary), `timeline.css:399` `rgba(255,255,255,.16)` (border), `#fff` on `timeline.css:208` and `:399` (text), and `architectTimeMachineStyles.ts:83` `#367895aa` (box-shadow, EX-7).
