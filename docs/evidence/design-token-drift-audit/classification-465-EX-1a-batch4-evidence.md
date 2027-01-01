# Classification of the 465 rows: EX-1a batch 4 evidence (34 rows)

Baseline: platform commit `48fb4906`, read-only clone. Tracking table: `classification-465-48fb4906.csv`.
**Evidence only. No outcome, rule reference or decided-by is written for any EX-1a row.** Only the evidence columns of
these 34 rows changed; EX-3, EX-8, EX-11, EX-1b, the other EX-1a batches and the L1 files are unchanged.

## Rule that applies

Aleem, 26 December, EX-1a: "Count per declaration. Light rows are ratcheted ... For the role, use how the property
is read. If it is read in more than one role, record exact-ambiguous." Each row is a literal assigned to a local
custom property (not a contract name) inside a component scope.

## Files and scopes

| File | Rows | Scope | Files traced for reads |
|---|---|---|---|
| `components/timeline/BuildArtifactsRender.tsx` | 8 | `.ba-render` | components/timeline/BuildArtifactsRender.tsx |
| `components/timeline/ClaudeStudioRender.tsx` | 11 | `.st-render` | components/timeline/ClaudeStudioRender.tsx |
| `components/timeline/PromptCatalogRender.tsx` | 8 | `.plc-render` | components/timeline/PromptCatalogRender.tsx |
| `components/timeline/SetupLabRender.tsx` | 7 | `.sl-render` | components/timeline/SetupLabRender.tsx |

All literals were found at their recorded line and column; none sits inside a `var(--x, literal)` fallback (EX-1c).
**Limit of the evidence:** reads in files outside the traced set are not verified. A read found later in another role
would move a single-role row towards exact-ambiguous, or change which family is checked.

### How the traced sets were chosen, and their limits

- Each renderer declares its scope in an inline `<style>` string and applies the class itself (`.st-render`,
  `.ba-render`, `.plc-render`, `.sl-render`). None renders an imported component (`claudeStudioParse` is a parser), so
  each traced set is the file alone.
- A repo-wide search finds no read of any `--st-*` or `--sl-*` name outside its file. The `.ba-render` and `.plc-render`
  names (`--line`, `--accent`, `--ink`, ...) are generic, so a repo-wide search cannot tell their reads apart: reads
  outside the file are not verified for them.
- Hand checks: `--st-mut` 9 reads, `.ba-render` `--accent` 8 reads (background 4, border 4). Both match.
- No row is within ΔE 2.0 of any token, in any family, so no reading of the role could change an outcome.
- The four renderers share one palette: `#E4E9F1`, `#1A2233`, `#5B6675`, `#0B2B4A`, `#D97757`, `#C4633A`, `#0B8A4A`,
  `#0F1830` recur under different names (ClaudeStudio uses its own accent `#5546C9` and a soft violet set). Each
  declaration is counted separately, per Aleem's instruction; the repetition is a note for the gaps-first list.

## Summary of the R0 facts

| R0 result before any decision | Rows |
|---|---|
| gap | 34 |

| Flag | Rows |
|---|---|
| read in more than one role | 9 |

## Per-row evidence and recommendation

| # | Row; value ID | Property | Value | Read as (count) | Equal tokens in role | Nearest (ΔE) | R0 result | Recommendation only | Why |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `components/timeline/BuildArtifactsRender.tsx:54:#e4e9f1`; C0178 | `--line` | `#E4E9F1` | border (7) | border: (none) | `--heat-0` (2.56) | gap | gap | nothing within ΔE 2.0 |
| 2 | `components/timeline/BuildArtifactsRender.tsx:54:#1a2233`; C0156 | `--tx` | `#1A2233` | text (2) | text: (none) | `--activity-black` (10.01) | gap | gap | nothing within ΔE 2.0 |
| 3 | `components/timeline/BuildArtifactsRender.tsx:54:#5b6675`; C0165 | `--mut` | `#5B6675` | text (5) | text: (none) | `--color-muted` (8.38) | gap | gap | nothing within ΔE 2.0 |
| 4 | `components/timeline/BuildArtifactsRender.tsx:54:#0b2b4a`; C0112 | `--ink` | `#0B2B4A` | text (4) | text: (none) | `--activity-black` (8.58) | gap | gap | nothing within ΔE 2.0 |
| 5 | `components/timeline/BuildArtifactsRender.tsx:54:#d97757`; C0087 | `--accent` | `#D97757` | background (4); border (4) | background: (none); border: (none) | `--activity-orange` (11.49) | gap | gap | nothing within ΔE 2.0 |
| 6 | `components/timeline/BuildArtifactsRender.tsx:54:#c4633a`; C0100 | `--accent2` | `#C4633A` | background (1); text (2) | background: (none); text: (none) | `--track-project` (12.49) | gap | gap | nothing within ΔE 2.0 |
| 7 | `components/timeline/BuildArtifactsRender.tsx:54:#0b8a4a`; C0202 | `--green` | `#0B8A4A` | border (1); text (2) | border: (none); text: (none) | `--heat-4` (2.91) | gap | gap | nothing within ΔE 2.0 |
| 8 | `components/timeline/BuildArtifactsRender.tsx:54:#0f1830`; C0208 | `--code` | `#0F1830` | background (2) | background: (none) | `--n900` (13.23) | gap | gap | nothing within ΔE 2.0 |
| 9 | `components/timeline/ClaudeStudioRender.tsx:65:#e4e9f1`; C0178 | `--st-line` | `#E4E9F1` | border (9) | border: (none) | `--heat-0` (2.56) | gap | gap | nothing within ΔE 2.0 |
| 10 | `components/timeline/ClaudeStudioRender.tsx:65:#1a2233`; C0156 | `--st-tx` | `#1A2233` | text (3) | text: (none) | `--activity-black` (10.01) | gap | gap | nothing within ΔE 2.0 |
| 11 | `components/timeline/ClaudeStudioRender.tsx:65:#5b6675`; C0165 | `--st-mut` | `#5B6675` | text (9) | text: (none) | `--color-muted` (8.38) | gap | gap | nothing within ΔE 2.0 |
| 12 | `components/timeline/ClaudeStudioRender.tsx:65:#0b2b4a`; C0112 | `--st-ink` | `#0B2B4A` | text (8) | text: (none) | `--activity-black` (8.58) | gap | gap | nothing within ΔE 2.0 |
| 13 | `components/timeline/ClaudeStudioRender.tsx:65:#5546c9`; C0349 | `--st-accent2` | `#5546C9` | background (1); text (6) | background: (none); text: (none) | `--track-community` (7.68) | gap | gap | nothing within ΔE 2.0 |
| 14 | `components/timeline/ClaudeStudioRender.tsx:66:#f3f1fe`; C0841 | `--st-soft` | `#F3F1FE` | background (4) | background: (none) | `--heat-0` (5.35) | gap | gap | nothing within ΔE 2.0 |
| 15 | `components/timeline/ClaudeStudioRender.tsx:66:#ded8fb`; C0762 | `--st-softline` | `#DED8FB` | border (4) | border: (none) | `--color-danger-bg` (13.70) | gap | gap | nothing within ΔE 2.0 |
| 16 | `components/timeline/ClaudeStudioRender.tsx:66:#0b6e3f`; C0304 | `--st-green` | `#0B6E3F` | text (4) | text: (none) | `--green-800` (7.88) | gap | gap | nothing within ΔE 2.0 |
| 17 | `components/timeline/ClaudeStudioRender.tsx:66:#eafaf1`; C0142 | `--st-greenbg` | `#EAFAF1` | background (3) | background: (none) | `--color-success-bg` (3.69) | gap | gap | nothing within ΔE 2.0 |
| 18 | `components/timeline/ClaudeStudioRender.tsx:66:#bfe6cd`; C0174 | `--st-greenline` | `#BFE6CD` | border (4) | border: (none) | `--heat-1` (6.22) | gap | gap | nothing within ΔE 2.0 |
| 19 | `components/timeline/ClaudeStudioRender.tsx:66:#b3261e`; C0370 | `--st-err` | `#B3261E` | text (1) | text: (none) | `--cherry-deep` (3.02) | gap | gap | nothing within ΔE 2.0 |
| 20 | `components/timeline/PromptCatalogRender.tsx:45:#e4e9f1`; C0178 | `--line` | `#E4E9F1` | border (3) | border: (none) | `--heat-0` (2.56) | gap | gap | nothing within ΔE 2.0 |
| 21 | `components/timeline/PromptCatalogRender.tsx:45:#1a2233`; C0156 | `--tx` | `#1A2233` | text (1) | text: (none) | `--activity-black` (10.01) | gap | gap | nothing within ΔE 2.0 |
| 22 | `components/timeline/PromptCatalogRender.tsx:45:#5b6675`; C0165 | `--mut` | `#5B6675` | border (1); text (3) | border: (none); text: (none) | `--color-muted` (8.38) | gap | gap | nothing within ΔE 2.0 |
| 23 | `components/timeline/PromptCatalogRender.tsx:45:#0b2b4a`; C0112 | `--ink` | `#0B2B4A` | text (3) | text: (none) | `--activity-black` (8.58) | gap | gap | nothing within ΔE 2.0 |
| 24 | `components/timeline/PromptCatalogRender.tsx:45:#d97757`; C0087 | `--accent` | `#D97757` | background (2); border (2) | background: (none); border: (none) | `--activity-orange` (11.49) | gap | gap | nothing within ΔE 2.0 |
| 25 | `components/timeline/PromptCatalogRender.tsx:45:#c4633a`; C0100 | `--accent2` | `#C4633A` | text (2) | text: (none) | `--track-project` (12.49) | gap | gap | nothing within ΔE 2.0 |
| 26 | `components/timeline/PromptCatalogRender.tsx:45:#0b8a4a`; C0202 | `--green` | `#0B8A4A` | border (1); text (2) | border: (none); text: (none) | `--heat-4` (2.91) | gap | gap | nothing within ΔE 2.0 |
| 27 | `components/timeline/PromptCatalogRender.tsx:45:#0f1830`; C0208 | `--code` | `#0F1830` | background (1) | background: (none) | `--n900` (13.23) | gap | gap | nothing within ΔE 2.0 |
| 28 | `components/timeline/SetupLabRender.tsx:27:#e4e9f1`; C0178 | `--sl-line` | `#E4E9F1` | border (1) | border: (none) | `--heat-0` (2.56) | gap | gap | nothing within ΔE 2.0 |
| 29 | `components/timeline/SetupLabRender.tsx:27:#1a2233`; C0156 | `--sl-tx` | `#1A2233` | text (1) | text: (none) | `--activity-black` (10.01) | gap | gap | nothing within ΔE 2.0 |
| 30 | `components/timeline/SetupLabRender.tsx:27:#5b6675`; C0165 | `--sl-mut` | `#5B6675` | text (1) | text: (none) | `--color-muted` (8.38) | gap | gap | nothing within ΔE 2.0 |
| 31 | `components/timeline/SetupLabRender.tsx:27:#d97757`; C0087 | `--sl-accent` | `#D97757` | background (3); border (2) | background: (none); border: (none) | `--activity-orange` (11.49) | gap | gap | nothing within ΔE 2.0 |
| 32 | `components/timeline/SetupLabRender.tsx:27:#c4633a`; C0100 | `--sl-accent2` | `#C4633A` | text (3) | text: (none) | `--track-project` (12.49) | gap | gap | nothing within ΔE 2.0 |
| 33 | `components/timeline/SetupLabRender.tsx:27:#0b8a4a`; C0202 | `--sl-green` | `#0B8A4A` | border (1); text (1) | border: (none); text: (none) | `--heat-4` (2.91) | gap | gap | nothing within ΔE 2.0 |
| 34 | `components/timeline/SetupLabRender.tsx:27:#0f1830`; C0208 | `--sl-code` | `#0F1830` | background (1) | background: (none) | `--n900` (13.23) | gap | gap | nothing within ΔE 2.0 |

## Recommendations (not decisions; nothing written)

| Recommendation | Rows |
|---|---|
| exact | 0 |
| exact-ambiguous | 0 |
| near | 0 |
| gap | 34 |
| unclassified | 0 |
| **Total** | **34** |

## Decisions that need your judgment

None. Every row is gap under R0 (nothing within ΔE 2.0); the standing rule is not needed in this batch.
