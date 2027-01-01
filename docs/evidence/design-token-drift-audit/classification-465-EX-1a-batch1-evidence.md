# Classification of the 465 rows: EX-1a batch 1 evidence (66 rows)

Baseline: platform commit `48fb4906`, read-only clone. Tracking table: `classification-465-48fb4906.csv`.
**Evidence only. No outcome, rule reference or decided-by is written for any EX-1a row.** Only the evidence columns of
these 66 rows changed; EX-3, EX-8, EX-11, EX-1b, the other EX-1a batches and the L1 files are unchanged.

## Rule that applies

Aleem, 26 December, EX-1a: "Count per declaration. Light rows are ratcheted ... For the role, use how the property
is read. If it is read in more than one role, record exact-ambiguous." Each row is a literal assigned to a local
custom property (not a contract name) inside a component scope.

## Files and scopes

| File | Rows | Scope | Files traced for reads |
|---|---|---|---|
| `components/timeline/ReflectionReview.css` | 14 | `.rfx` | components/timeline/ReflectionReview.css, components/timeline/ReflectionReview.tsx |
| `components/timeline/timeline.css` | 9 | `.tl-de` | components/timeline/*.css, components/timeline/*.tsx |
| `pages/admin/orchestration/composer/composerKit.tsx` | 15 | `.cc` | pages/admin/orchestration/composer/*.tsx |
| `pages/admin/workforce/themeKit.tsx` | 14 | `.wf` | pages/admin/workforce/**/*.tsx, pages/admin/intelligence/EnterpriseIntelligencePage.tsx |
| `pages/portal/runtime/AssessmentPanel.tsx` | 14 | `.as` | pages/portal/runtime/AssessmentPanel.tsx |

All literals were found at their recorded line and column; none sits inside a `var(--x, literal)` fallback (EX-1c).
**Limit of the evidence:** reads in files outside the traced set are not verified. A read found later in another role
would move a single-role row towards exact-ambiguous, or change which family is checked.

## Summary of the R0 facts

| R0 result before any decision | Rows |
|---|---|
| gap | 38 |
| near | 18 |
| exact-ambiguous | 8 |
| no role | 2 |

| Flag | Rows |
|---|---|
| read in more than one role | 22 |
| near only to a token outside the role family | 9 |
| never read in the traced files (no role) | 2 |
| alpha below 1 | 2 |

## Per-row evidence and recommendation

| # | Row; value ID | Property | Value | Read as (count) | Equal tokens in role | Nearest (ΔE) | R0 result | Recommendation only | Why |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `components/timeline/ReflectionReview.css:5:#16223c`; C0485 | `--ink` | `#16223C` | text (10) | text: (none) | `--activity-black` (10.61) | gap | gap | nothing within ΔE 2.0 |
| 2 | `components/timeline/ReflectionReview.css:5:#586a86`; C0607 | `--muted` | `#586A86` | text (5) | text: (none) | `--berry-hover` (10.50) | gap | gap | nothing within ΔE 2.0 |
| 3 | `components/timeline/ReflectionReview.css:5:#8b94a8`; C0671 | `--faint` | `#8B94A8` | text (11) | text: (none) | `--track-other` (5.78) | gap | gap | nothing within ΔE 2.0 |
| 4 | `components/timeline/ReflectionReview.css:5:#e9ecf2`; C0802 | `--line` | `#E9ECF2` | border (5) | border: (none) | `--heat-0` (1.44) | near | gap | near only to tokens outside the role family for at least one role it is read in (decision 2) |
| 5 | `components/timeline/ReflectionReview.css:5:#d6dce7`; C0378 | `--line2` | `#D6DCE7` | background (1); border (3) | background: (none); border: (none) | `--blue-100` (5.03) | gap | gap | nothing within ΔE 2.0 |
| 6 | `components/timeline/ReflectionReview.css:6:#fff`; C0001 | `--card` | `#FFFFFF` | background (6) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 7 | `components/timeline/ReflectionReview.css:6:#f6f7f9`; C0853 | `--paper` | `#F6F7F9` | background (3) | background: (none) | `--color-bg-alt` (1.57) | near | near | candidate named closest first: `--color-bg-alt` |
| 8 | `components/timeline/ReflectionReview.css:6:#2e5aac`; C0333 | `--blue` | `#2E5AAC` | background (3); border (4); text (5) | background: (none); border: (none); text: (none) | `--blue-700` (11.10) | gap | gap | nothing within ΔE 2.0 |
| 9 | `components/timeline/ReflectionReview.css:6:#4b79d4`; C0601 | `--blue2` | `#4B79D4` | border (1) | border: (none) | `--color-purple` (9.57) | gap | gap | nothing within ΔE 2.0 |
| 10 | `components/timeline/ReflectionReview.css:6:#dee6f6`; C0764 | `--bluesoft` | `#DEE6F6` | background (3) | background: (none) | `--heat-0` (5.72) | gap | gap | nothing within ΔE 2.0 |
| 11 | `components/timeline/ReflectionReview.css:7:#12855f`; C0469 | `--grow` | `#12855F` | background (1) | background: (none) | `--heat-4` (6.58) | gap | gap | nothing within ΔE 2.0 |
| 12 | `components/timeline/ReflectionReview.css:7:#0b6b4c`; C0439 | `--growink` | `#0B6B4C` | text (4) | text: (none) | `--green-800` (11.60) | gap | gap | nothing within ΔE 2.0 |
| 13 | `components/timeline/ReflectionReview.css:7:#dcf0e8`; C0755 | `--growsoft` | `#DCF0E8` | background (3) | background: (none) | `--heat-1` (4.13) | gap | gap | nothing within ΔE 2.0 |
| 14 | `components/timeline/ReflectionReview.css:7:#f7ebd6`; C0856 | `--ambersoft` | `#F7EBD6` | background (3) | background: (none) | `--color-warning-bg` (1.33) | near | near | candidate named closest first: `--color-warning-bg` |
| 15 | `components/timeline/timeline.css:9:#3c7a26`; C0026 | `--leaf-deep` | `#3C7A26` | border (2); text (1) | border: (none); text: (none) | `--green-800` (5.71) | gap | gap | nothing within ΔE 2.0 |
| 16 | `components/timeline/timeline.css:11:#b5710a`; C0055 | `--amber-deep` | `#B5710A` | text (1) | text: (none) |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 17 | `components/timeline/timeline.css:513:#c4102e`; C0721 | `--bk` | `#C4102E` | border (4); text (2) | border: (none); text: (none) | `--cherry-deep` (4.05) | gap | gap | nothing within ΔE 2.0 |
| 18 | `components/timeline/timeline.css:514:#2b4b8c`; C0541 | `--bk` | `#2B4B8C` | border (4); text (2) | border: (none); text: (none) | `--activity-black` (10.27) | gap | gap | nothing within ΔE 2.0 |
| 19 | `components/timeline/timeline.css:515:#3b5fa8`; C0587 | `--bk` | `#3B5FA8` | border (4); text (2) | border: (none); text: (none) | `--berry-hover` (11.16) | gap | gap | nothing within ΔE 2.0 |
| 20 | `components/timeline/timeline.css:516:#0e6b54`; C0205 | `--bk` | `#0E6B54` | border (4); text (2) | border: (none); text: (none) | `--green-800` (13.97) | gap | gap | nothing within ΔE 2.0 |
| 21 | `components/timeline/timeline.css:517:#7a2e68`; C0646 | `--bk` | `#7A2E68` | border (4); text (2) | border: (none); text: (none) | `--chart-7` (17.01) | gap | gap | nothing within ΔE 2.0 |
| 22 | `components/timeline/timeline.css:518:#1f5f73`; C0521 | `--bk` | `#1F5F73` | border (4); text (2) | border: (none); text: (none) | `--blue-700` (3.47) | gap | gap | nothing within ΔE 2.0 |
| 23 | `components/timeline/timeline.css:519:#8a5a0b`; C0663 | `--bk` | `#8A5A0B` | border (4); text (2) | border: (none); text: (none) | `--amber-text` (11.86) | gap | gap | nothing within ΔE 2.0 |
| 24 | `pages/admin/orchestration/composer/composerKit.tsx:163:#141719`; C0471 | `--ink` | `#141719` | background (2); text (4) | background: (none); text: (none) | `--n900` (2.41) | gap | gap | nothing within ΔE 2.0 |
| 25 | `pages/admin/orchestration/composer/composerKit.tsx:163:#fff`; C0001 | `--paper` | `#FFFFFF` | background (10) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 26 | `pages/admin/orchestration/composer/composerKit.tsx:163:#f5f7f8`; C0850 | `--mist` | `#F5F7F8` | background (5) | background: (none) | `--color-bg-alt` (1.28) | near | near | candidate named closest first: `--color-bg-alt` |
| 27 | `pages/admin/orchestration/composer/composerKit.tsx:163:#eef2f3`; C0814 | `--sunken` | `#EEF2F3` | background (3); stroke (1) | background: (none); stroke: (none) | `--heat-0` (1.77) | near | gap | near only to tokens outside the role family for at least one role it is read in (decision 2) |
| 28 | `pages/admin/orchestration/composer/composerKit.tsx:163:#2e6a86`; C0013 | `--berry-deep` | `#2E6A86` | background (1); text (3) | background: (none); text: --text-link |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 29 | `pages/admin/orchestration/composer/composerKit.tsx:163:#e4eef1`; C0775 | `--berry-soft` | `#E4EEF1` | background (3); shadow (1) | background: (none); shadow: (none) | `--color-info-bg` (1.48) | near | gap | near only to tokens outside the role family for at least one role it is read in (decision 2) |
| 30 | `pages/admin/orchestration/composer/composerKit.tsx:164:#fde7e8`; C0400 | `--cherry-soft` | `#FDE7E8` | background (2); shadow (1) | background: (none); shadow: (none) | `--color-danger-bg` (3.03) | gap | gap | nothing within ΔE 2.0 |
| 31 | `pages/admin/orchestration/composer/composerKit.tsx:164:#3c7a26`; C0026 | `--leaf-deep` | `#3C7A26` | text (3) | text: (none) | `--green-800` (5.71) | gap | gap | nothing within ΔE 2.0 |
| 32 | `pages/admin/orchestration/composer/composerKit.tsx:164:#e9f5e4`; C0268 | `--leaf-soft` | `#E9F5E4` | background (3) | background: (none) | `--color-success-bg` (2.06) | gap | gap | nothing within ΔE 2.0 |
| 33 | `pages/admin/orchestration/composer/composerKit.tsx:165:#b5710a`; C0055 | `--amber-deep` | `#B5710A` | text (3) | text: (none) |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 34 | `pages/admin/orchestration/composer/composerKit.tsx:165:#fbefd9`; C0189 | `--amber-soft` | `#FBEFD9` | background (2) | background: (none) | `--color-warning-bg` (0.83) | near | near | candidate named closest first: `--color-warning-bg` |
| 35 | `pages/admin/orchestration/composer/composerKit.tsx:165:#dce3e6`; C0753 | `--line` | `#DCE3E6` | background (1); border (14) | background: (none); border: (none) | `--color-info-bg` (3.24) | gap | gap | nothing within ΔE 2.0 |
| 36 | `pages/admin/orchestration/composer/composerKit.tsx:165:#e9eef0`; C0803 | `--line-soft` | `#E9EEF0` | background (1); border (3) | background: (none); border: (none) | `--color-info-bg` (1.58) | near | gap | near only to tokens outside the role family for at least one role it is read in (decision 2) |
| 37 | `pages/admin/orchestration/composer/composerKit.tsx:165:#5d6b72`; C0623 | `--muted` | `#5D6B72` | text (10) | text: (none) | `--color-muted` (6.74) | gap | gap | nothing within ΔE 2.0 |
| 38 | `pages/admin/orchestration/composer/composerKit.tsx:165:#8a979d`; C0170 | `--muted2` | `#8A979D` | text (4) | text: (none) | `--track-other` (6.42) | gap | gap | nothing within ΔE 2.0 |
| 39 | `pages/admin/workforce/themeKit.tsx:17:#f6f8fa`; C0855 | `--bg` | `#F6F8FA` | background (1) | background: (none) | `--color-bg-alt` (1.65) | near | near | candidate named closest first: `--color-bg-alt` |
| 40 | `pages/admin/workforce/themeKit.tsx:17:#ffffff`; C0001 | `--panel` | `#FFFFFF` | background (10) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 41 | `pages/admin/workforce/themeKit.tsx:17:#f1f4f7`; C0830 | `--panel2` | `#F1F4F7` | background (4); shadow (1) | background: (none); shadow: (none) | `--heat-0` (0.80) | near | gap | near only to tokens outside the role family for at least one role it is read in (decision 2) |
| 42 | `pages/admin/workforce/themeKit.tsx:17:#e4e9ed`; C0773 | `--line` | `#E4E9ED` | background (1); border (13) | background: (none); border: (none) | `--heat-0` (2.02) | gap | gap | nothing within ΔE 2.0 |
| 43 | `pages/admin/workforce/themeKit.tsx:17:#edf1f4`; C0811 | `--line-soft` | `#EDF1F4` | border (6) | border: (none) | `--heat-0` (0.81) | near | gap | near only to tokens outside the role family for at least one role it is read in (decision 2) |
| 44 | `pages/admin/workforce/themeKit.tsx:18:#161b20`; C0481 | `--ink` | `#161B20` | text (9) | text: (none) | `--n900` (4.01) | gap | gap | nothing within ΔE 2.0 |
| 45 | `pages/admin/workforce/themeKit.tsx:18:#647079`; C0632 | `--muted` | `#647079` | text (11) | text: (none) | `--color-muted` (6.51) | gap | gap | nothing within ΔE 2.0 |
| 46 | `pages/admin/workforce/themeKit.tsx:18:#93a0a9`; C0682 | `--muted2` | `#93A0A9` | text (6) | text: (none) | `--track-other` (3.82) | gap | gap | nothing within ΔE 2.0 |
| 47 | `pages/admin/workforce/themeKit.tsx:19:#e6f0f4`; C0789 | `--berry-soft` | `#E6F0F4` | background (2) | background: (none) | `--color-info-bg` (0.99) | near | near | candidate named closest first: `--color-info-bg` |
| 48 | `pages/admin/workforce/themeKit.tsx:19:#fce7e7`; C0883 | `--cherry-soft` | `#FCE7E7` | background (2) | background: (none) | `--color-danger-bg` (2.75) | gap | gap | nothing within ΔE 2.0 |
| 49 | `pages/admin/workforce/themeKit.tsx:19:#e9f5e4`; C0268 | `--leaf-soft` | `#E9F5E4` | (none) |  | `--color-success-bg` (2.06) | no role | gap | never read in its scope: no role, so no fitting token (decision 1) |
| 50 | `pages/admin/workforce/themeKit.tsx:19:#fbefd9`; C0189 | `--amber-soft` | `#FBEFD9` | background (1) | background: (none) | `--color-warning-bg` (0.83) | near | near | candidate named closest first: `--color-warning-bg` |
| 51 | `pages/admin/workforce/themeKit.tsx:20:rgba(20,25,30,.05)`; C0475 | `--shadow` | `#14191E a=0.05` | shadow (3) | shadow: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 52 | `pages/admin/workforce/themeKit.tsx:20:rgba(20,25,30,.04)`; C0474 | `--shadow` | `#14191E a=0.04` | shadow (3) | shadow: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 53 | `pages/portal/runtime/AssessmentPanel.tsx:325:#16191c`; C0480 | `--ink` | `#16191C` | text (7) | text: (none) | `--n900` (2.60) | gap | gap | nothing within ΔE 2.0 |
| 54 | `pages/portal/runtime/AssessmentPanel.tsx:325:#ffffff`; C0001 | `--paper` | `#FFFFFF` | background (6) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 55 | `pages/portal/runtime/AssessmentPanel.tsx:325:#f7f8fa`; C0860 | `--mist` | `#F7F8FA` | (none) |  | `--color-bg-alt` (1.56) | no role | gap | never read in its scope: no role, so no fitting token (decision 1) |
| 56 | `pages/portal/runtime/AssessmentPanel.tsx:325:#eff2f5`; C0821 | `--sunken` | `#EFF2F5` | background (5) | background: (none) | `--heat-0` (0.55) | near | gap | near only to tokens outside the role family for at least one role it is read in (decision 2) |
| 57 | `pages/portal/runtime/AssessmentPanel.tsx:325:#e6eaee`; C0785 | `--line` | `#E6EAEE` | background (1); border (7) | background: (none); border: (none) | `--heat-0` (1.60) | near | gap | near only to tokens outside the role family for at least one role it is read in (decision 2) |
| 58 | `pages/portal/runtime/AssessmentPanel.tsx:325:#eef1f4`; C0389 | `--line-soft` | `#EEF1F4` | border (1) | border: (none) | `--heat-0` (0.52) | near | gap | near only to tokens outside the role family for at least one role it is read in (decision 2) |
| 59 | `pages/portal/runtime/AssessmentPanel.tsx:326:#2e6a86`; C0013 | `--berry-deep` | `#2E6A86` | background (1); text (2) | background: (none); text: --text-link |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 60 | `pages/portal/runtime/AssessmentPanel.tsx:326:#e6f0f3`; C0788 | `--berry-soft` | `#E6F0F3` | background (2) | background: (none) | `--color-info-bg` (1.25) | near | near | candidate named closest first: `--color-info-bg` |
| 61 | `pages/portal/runtime/AssessmentPanel.tsx:326:#fde7e8`; C0400 | `--cherry-soft` | `#FDE7E8` | background (2) | background: (none) | `--color-danger-bg` (3.03) | gap | gap | nothing within ΔE 2.0 |
| 62 | `pages/portal/runtime/AssessmentPanel.tsx:327:#3c7a26`; C0026 | `--leaf-deep` | `#3C7A26` | background (1); text (8) | background: (none); text: (none) | `--green-800` (5.71) | gap | gap | nothing within ΔE 2.0 |
| 63 | `pages/portal/runtime/AssessmentPanel.tsx:327:#e9f5e4`; C0268 | `--leaf-soft` | `#E9F5E4` | background (3) | background: (none) | `--color-success-bg` (2.06) | gap | gap | nothing within ΔE 2.0 |
| 64 | `pages/portal/runtime/AssessmentPanel.tsx:327:#fbefd9`; C0189 | `--amber-soft` | `#FBEFD9` | background (1) | background: (none) | `--color-warning-bg` (0.83) | near | near | candidate named closest first: `--color-warning-bg` |
| 65 | `pages/portal/runtime/AssessmentPanel.tsx:327:#6a7680`; C0634 | `--muted` | `#6A7680` | text (8) | text: (none) | `--color-muted` (7.54) | gap | gap | nothing within ΔE 2.0 |
| 66 | `pages/portal/runtime/AssessmentPanel.tsx:327:#95a0a8`; C0683 | `--muted2` | `#95A0A8` | text (3) | text: (none) | `--track-other` (3.46) | gap | gap | nothing within ΔE 2.0 |

## Recommendations (not decisions; nothing written)

| Recommendation | Rows |
|---|---|
| exact | 0 |
| exact-ambiguous | 8 |
| near | 9 |
| gap | 49 |
| **Total** | **66** |

## Decisions that need your judgment

1. **Declarations never read in their own scope (2 rows).** `pages/admin/workforce/themeKit.tsx:19:#e9f5e4` `--leaf-soft` `#E9F5E4`; `pages/portal/runtime/AssessmentPanel.tsx:325:#f7f8fa` `--mist` `#F7F8FA`.
   The name is read only under other scopes, so this declaration is never applied. Recommended: keep it counted, tagged
   "never read in its scope", as the overridden EX-8 sidebar rows and Aleem's "unapplied" tag were kept; with no role
   there is no fitting token, so gap. Alternative: classify against all tokens with no role (near or gap by ΔE alone).
2. **Near only to tokens outside the role family (9 rows).** Recommended: gap, as in D-EX8-6, D-EX3-1 and
   D-EX1b-3. For a row read in more than one role, this applies when at least one of its roles has no family token
   within ΔE 2.0. You may want to make this a standing rule for the remaining EX-1a batches, so it is not asked again.

   The 9 rows split in two:
   - **Fully outside (6):** no family token within ΔE 2.0 for any role they are read in: `ReflectionReview.css:5`
     `--line #E9ECF2` (border), `themeKit.tsx:17` `--panel2 #F1F4F7` (background, shadow) and `--line-soft #EDF1F4`
     (border), `AssessmentPanel.tsx:325` `--sunken #EFF2F5` (background), `--line #E6EAEE` (background, border) and
     `--line-soft #EEF1F4` (border).
   - **Partly outside (3):** a background token is within ΔE 2.0, but another role is not covered:
     `composerKit.tsx:163` `--sunken #EEF2F3` (background `--status-unmapped-bg` 1.96; also read once as SVG
     `stroke`, a role with no token family), `composerKit.tsx:163` `--berry-soft #E4EEF1` (background
     `--status-matched-bg` 1.48; also read once in a `box-shadow`, no token family), `composerKit.tsx:165`
     `--line-soft #E9EEF0` (background `--status-matched-bg` 1.58; border nearest `--border-subtle` 3.20).
     Recommended: gap as well, because the candidate does not fit every use. Alternative: near, if a role with no
     token family (stroke, shadow) should not count against a row, which would make the first two near and leave
     the third a gap.

