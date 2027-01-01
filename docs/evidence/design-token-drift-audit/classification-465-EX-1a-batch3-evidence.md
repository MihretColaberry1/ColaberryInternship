# Classification of the 465 rows: EX-1a batch 3 evidence (43 rows)

Baseline: platform commit `48fb4906`, read-only clone. Tracking table: `classification-465-48fb4906.csv`.
**Evidence only. No outcome, rule reference or decided-by is written for any EX-1a row.** Only the evidence columns of
these 43 rows changed; EX-3, EX-8, EX-11, EX-1b, the other EX-1a batches and the L1 files are unchanged.

## Rule that applies

Aleem, 26 December, EX-1a: "Count per declaration. Light rows are ratcheted ... For the role, use how the property
is read. If it is read in more than one role, record exact-ambiguous." Each row is a literal assigned to a local
custom property (not a contract name) inside a component scope.

## Files and scopes

| File | Rows | Scope | Files traced for reads |
|---|---|---|---|
| `components/portfolio/portfolio.css` | 13 | `.pf` | components/portfolio/*.tsx, components/portfolio/*.css, pages/portal/portfolio/PortfolioPreviewPage.tsx, pages/PublicWorkPage.tsx, pages/publicWorkPage.css, pages/portal/portfolio/PortfolioPage.css, pages/portal/portfolio/myWork/PieceViewer.tsx, pages/portal/portfolio/myWork/WrittenWorkReader.tsx, pages/portal/portfolio/myWork/MyWork.css, components/artifactViewer/*.tsx, components/artifactViewer/*.css |
| `pages/portal/projects/proposalStudio/studio.css` | 30 | `.gps` | pages/portal/projects/proposalStudio/*.tsx, pages/portal/projects/proposalStudio/*.css |

All literals were found at their recorded line and column; none sits inside a `var(--x, literal)` fallback (EX-1c).
**Limit of the evidence:** reads in files outside the traced set are not verified. A read found later in another role
would move a single-role row towards exact-ambiguous, or change which family is checked.

### How the traced sets were chosen, and their limits

- `.gps` is applied across `pages/portal/projects/proposalStudio/`; `--gps-*` names are read only in that folder (checked
  repo-wide). `studio.css` re-points no other name to a `--gps-*` name, so components the folder imports from elsewhere
  cannot read these values indirectly. `.gps-dark-tokens` (which would override the light values) is defined in
  `studio.css` but applied by no component at 48fb4906.
- `.pf` is applied in `PortfolioBody.tsx`, `PortfolioPreviewPage.tsx` and `PublicWorkPage.tsx` (`pf pwk`).
  `publicWorkPage.css` re-points `--surface`, `--sunken`, `--border`, `--strong`, `--body`, `--muted`, `--cherry`,
  `--cherry-deep`, `--cherry-text`, `--berry` and `--shadow-md` to `--pf-*` names under `.pwk`, so the public page's
  viewer (`PieceViewer`, `WrittenWorkReader`, `MyWork.css`, `PortfolioPage.css`, `components/artifactViewer/`) is in the
  traced set and those chains are followed. Reads of the re-pointed names in traced files are counted even where they
  sit outside `.pwk`, which can overstate a role count; no outcome depends on a count.
- Values held in JavaScript, resolved by hand from their uses: `Blueprint.tsx` `FACTOR_COLORS` (background),
  `ReviewGatesView.tsx` `TEAM_VAR` (top border), `studioHelpers.tsx` `colr()` (text, SVG stroke and bar background),
  `NeedsInbox.tsx` `border` (left border). No R0 result changed: all nine names involved are gap with or without them.
- `--gps-line-strong` is also read as `scrollbar-color`, a property with no token family.
- Test files are excluded. Components imported from outside the listed files are not traced.

## Summary of the R0 facts

| R0 result before any decision | Rows |
|---|---|
| gap | 33 |
| near | 6 |
| exact-ambiguous | 3 |
| no role | 1 |

| Flag | Rows |
|---|---|
| read in more than one role | 22 |
| alpha below 1 | 5 |
| near only to a token outside the role family | 4 |
| never read in the traced files (no role) | 1 |

## Per-row evidence and recommendation

| # | Row; value ID | Property | Value | Read as (count) | Equal tokens in role | Nearest (ΔE) | R0 result | Recommendation only | Why |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `components/portfolio/portfolio.css:17:#4f46e5`; C0605 | `--pf-a` | `#4F46E5` | background (8); border (19); text (23) | background: (none); border: (none); text: (none) | `--track-community` (6.47) | gap | gap | nothing within ΔE 2.0 |
| 2 | `components/portfolio/portfolio.css:18:#7c3aed`; C0168 | `--pf-a2` | `#7C3AED` | background (3) | background: (none) |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 3 | `components/portfolio/portfolio.css:19:#eef2ff`; C0816 | `--pf-al` | `#EEF2FF` | background (2) | background: (none) | `--heat-0` (4.11) | gap | gap | nothing within ΔE 2.0 |
| 4 | `components/portfolio/portfolio.css:20:#0f172a`; C0206 | `--pf-ink` | `#0F172A` | fill (1); text (30) | fill: (none); text: (none) | `--n900` (11.20) | gap | gap | nothing within ΔE 2.0 |
| 5 | `components/portfolio/portfolio.css:21:#475569`; C0034 | `--pf-body` | `#475569` | text (37) | text: (none) | `--activity-black` (6.76) | gap | gap | nothing within ΔE 2.0 |
| 6 | `components/portfolio/portfolio.css:22:#94a3b8`; C0021 | `--pf-mut` | `#94A3B8` | fill (1); text (44) | fill: (none); text: (none) | `--track-other` (3.95) | gap | gap | nothing within ΔE 2.0 |
| 7 | `components/portfolio/portfolio.css:23:#e2e8f0`; C0016 | `--pf-bd` | `#E2E8F0` | background (2); border (41); text (1) | background: (none); border: (none); text: (none) | `--heat-0` (2.82) | gap | gap | nothing within ΔE 2.0 |
| 8 | `components/portfolio/portfolio.css:24:#f6f7fb`; C0854 | `--pf-bg` | `#F6F7FB` | background (21); stroke (1) | background: (none); stroke: (none) | `--heat-0` (1.65) | near | gap | no in-family token within ΔE 2.0 (standing rule, D-EX1a-5) |
| 9 | `components/portfolio/portfolio.css:25:#ffffff`; C0001 | `--pf-card` | `#FFFFFF` | background (20) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 10 | `components/portfolio/portfolio.css:26:#15803d`; C0030 | `--pf-good` | `#15803D` | text (4) | text: (none) | `--heat-4` (6.26) | gap | gap | nothing within ΔE 2.0 |
| 11 | `components/portfolio/portfolio.css:27:#dcfce7`; C0076 | `--pf-goodbg` | `#DCFCE7` | background (3) | background: (none) | `--heat-1` (6.21) | gap | gap | nothing within ΔE 2.0 |
| 12 | `components/portfolio/portfolio.css:28:rgba(15, 23, 42, .04)`; C0450 | `--pf-sh` | `#0F172A a=0.04` | shadow (7) | shadow: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 13 | `components/portfolio/portfolio.css:28:rgba(15, 23, 42, .06)`; C0451 | `--pf-sh` | `#0F172A a=0.06` | shadow (7) | shadow: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 14 | `pages/portal/projects/proposalStudio/studio.css:9:#f4f6f9`; C0844 | `--gps-bg` | `#F4F6F9` | background (1); text (1) | background: (none); text: (none) | `--heat-0` (1.21) | near | gap | no in-family token within ΔE 2.0 (standing rule, D-EX1a-5) |
| 15 | `pages/portal/projects/proposalStudio/studio.css:9:#ffffff`; C0001 | `--gps-surface` | `#FFFFFF` | background (32); shadow (1); text (14) | background: --surface-card,--surface-page; shadow: (none); text: --text-on-accent,--text-on-inverse |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 16 | `pages/portal/projects/proposalStudio/studio.css:9:#eef1f6`; C0813 | `--gps-sunk` | `#EEF1F6` | background (17); stroke (1) | background: (none); stroke: (none) | `--heat-0` (0.51) | near | gap | no in-family token within ΔE 2.0 (standing rule, D-EX1a-5) |
| 17 | `pages/portal/projects/proposalStudio/studio.css:9:#e1e6ee`; C0767 | `--gps-line` | `#E1E6EE` | background (2); border (50); text (1) | background: (none); border: (none); text: (none) | `--heat-0` (3.04) | gap | gap | nothing within ΔE 2.0 |
| 18 | `pages/portal/projects/proposalStudio/studio.css:9:#c9d1dd`; C0731 | `--gps-line-strong` | `#C9D1DD` | background (1); border (6); other:scrollbar-color (1) | background: (none); border: (none); other:scrollbar-color: (none) | `--blue-100` (5.36) | gap | gap | nothing within ΔE 2.0 |
| 19 | `pages/portal/projects/proposalStudio/studio.css:9:#111a2b`; C0462 | `--gps-fg` | `#111A2B` | background (1); text (16) | background: (none); text: (none) | `--n900` (10.12) | gap | gap | nothing within ΔE 2.0 |
| 20 | `pages/portal/projects/proposalStudio/studio.css:9:#5b6779`; C0613 | `--gps-muted` | `#5B6779` | text (35) | text: (none) | `--color-muted` (9.37) | gap | gap | nothing within ΔE 2.0 |
| 21 | `pages/portal/projects/proposalStudio/studio.css:10:#1f3f8f`; C0520 | `--gps-accent` | `#1F3F8F` | background (12); border (19); shadow (1); stroke (1); text (13) | background: (none); border: (none); shadow: (none); stroke: (none); text: (none) | `--activity-black` (10.40) | gap | gap | nothing within ΔE 2.0 |
| 22 | `pages/portal/projects/proposalStudio/studio.css:10:#e9eefa`; C0804 | `--gps-accent-soft` | `#E9EEFA` | background (3); shadow (1) | background: (none); shadow: (none) | `--heat-0` (3.65) | gap | gap | nothing within ΔE 2.0 |
| 23 | `pages/portal/projects/proposalStudio/studio.css:10:#fdfdfb`; C0890 | `--gps-paper` | `#FDFDFB` | background (1) | background: (none) | `--color-bg-alt` (1.12) | near | near | in-family candidate within ΔE 2.0: `--surface-subtle` (background, 1.12) |
| 24 | `pages/portal/projects/proposalStudio/studio.css:10:#1d2430`; C0513 | `--gps-paper-ink` | `#1D2430` | text (1) | text: (none) | `--color-text` (7.80) | gap | gap | nothing within ΔE 2.0 |
| 25 | `pages/portal/projects/proposalStudio/studio.css:11:#17794a`; C0492 | `--gps-ok` | `#17794A` | background (9); border (5); stroke (1); text (11) | background: (none); border: (none); stroke: (none); text: (none) | `--heat-4` (8.40) | gap | gap | nothing within ΔE 2.0 |
| 26 | `pages/portal/projects/proposalStudio/studio.css:11:#e3f4eb`; C0770 | `--gps-ok-soft` | `#E3F4EB` | background (6) | background: (none) | `--color-success-bg` (4.19) | gap | gap | nothing within ΔE 2.0 |
| 27 | `pages/portal/projects/proposalStudio/studio.css:11:#9a5800`; C0686 | `--gps-warn` | `#9A5800` | background (5); border (8); stroke (1); text (12) | background: (none); border: (none); stroke: (none); text: (none) | `--amber-text` (10.02) | gap | gap | nothing within ΔE 2.0 |
| 28 | `pages/portal/projects/proposalStudio/studio.css:11:#fdf1dc`; C0889 | `--gps-warn-soft` | `#FDF1DC` | background (9) | background: (none) | `--color-warning-bg` (0.47) | near | near | in-family candidate within ΔE 2.0: `--status-warning-bg` (background, 0.47) |
| 29 | `pages/portal/projects/proposalStudio/studio.css:11:#b42d26`; C0707 | `--gps-bad` | `#B42D26` | background (4); border (5); stroke (1); text (5) | background: (none); border: (none); stroke: (none); text: (none) | `--cherry-deep` (3.03) | gap | gap | nothing within ΔE 2.0 |
| 30 | `pages/portal/projects/proposalStudio/studio.css:11:#fbe6e4`; C0879 | `--gps-bad-soft` | `#FBE6E4` | background (3) | background: (none) | `--color-danger-bg` (3.06) | gap | gap | nothing within ΔE 2.0 |
| 31 | `pages/portal/projects/proposalStudio/studio.css:12:#c43f7c`; C0723 | `--gps-pink` | `#C43F7C` | background (1); border (1); text (1) | background: (none); border: (none); text: (none) | `--chart-7` (7.86) | gap | gap | nothing within ΔE 2.0 |
| 32 | `pages/portal/projects/proposalStudio/studio.css:12:#f8e3ed`; C0865 | `--gps-pink-soft` | `#F8E3ED` | background (1) | background: (none) | `--color-danger-bg` (5.24) | gap | gap | nothing within ΔE 2.0 |
| 33 | `pages/portal/projects/proposalStudio/studio.css:12:#b4302a`; C0251 | `--gps-red` | `#B4302A` | background (1); border (1); text (2) | background: (none); border: (none); text: (none) | `--cherry-deep` (3.36) | gap | gap | nothing within ΔE 2.0 |
| 34 | `pages/portal/projects/proposalStudio/studio.css:12:#f9e1df`; C0867 | `--gps-red-soft` | `#F9E1DF` | background (2) | background: (none) | `--color-danger-bg` (4.38) | gap | gap | nothing within ΔE 2.0 |
| 35 | `pages/portal/projects/proposalStudio/studio.css:12:#9a6f00`; C0687 | `--gps-gold` | `#9A6F00` | background (1); border (2); text (2) | background: (none); border: (none); text: (none) | `--amber-text` (7.99) | gap | gap | nothing within ΔE 2.0 |
| 36 | `pages/portal/projects/proposalStudio/studio.css:12:#f6ecd0`; C0852 | `--gps-gold-soft` | `#F6ECD0` | background (1) | background: (none) | `--color-warning-bg-legacy` (3.22) | gap | gap | nothing within ΔE 2.0 |
| 37 | `pages/portal/projects/proposalStudio/studio.css:12:#4b5568`; C0600 | `--gps-glove` | `#4B5568` | border (1); text (1) | border: (none); text: (none) | `--activity-black` (7.12) | gap | gap | nothing within ΔE 2.0 |
| 38 | `pages/portal/projects/proposalStudio/studio.css:12:#e8ebf0`; C0799 | `--gps-glove-soft` | `#E8EBF0` | background (1) | background: (none) | `--heat-0` (1.35) | near | gap | no in-family token within ΔE 2.0 (standing rule, D-EX1a-5) |
| 39 | `pages/portal/projects/proposalStudio/studio.css:13:#5b3fb5`; C0612 | `--gps-agent` | `#5B3FB5` | background (6); border (6); text (8) | background: (none); border: (none); text: (none) | `--track-community` (8.96) | gap | gap | nothing within ΔE 2.0 |
| 40 | `pages/portal/projects/proposalStudio/studio.css:13:#f0ecfc`; C0823 | `--gps-agent-soft` | `#F0ECFC` | background (8); border (1); shadow (1) | background: (none); border: (none); shadow: (none) | `--heat-0` (6.99) | gap | gap | nothing within ΔE 2.0 |
| 41 | `pages/portal/projects/proposalStudio/studio.css:13:rgba(17,26,43,.06)`; C0309 | `--gps-shadow-sm` | `#111A2B a=0.06` | shadow (3) | shadow: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 42 | `pages/portal/projects/proposalStudio/studio.css:13:rgba(17,26,43,.04)`; C0463 | `--gps-shadow-sm` | `#111A2B a=0.04` | shadow (3) | shadow: (none) |  | gap | gap | alpha below 1; no token has alpha below 1 (R0 §3.1) |
| 43 | `pages/portal/projects/proposalStudio/studio.css:13:rgba(17,26,43,.08)`; C0464 | `--gps-shadow-md` | `#111A2B a=0.08` | (none) |  |  | no role | unclassified | never read in its scope: role cannot be established (precedent D-EX1a-1) |

## Recommendations (not decisions; nothing written)

| Recommendation | Rows |
|---|---|
| exact | 0 |
| exact-ambiguous | 3 |
| near | 2 |
| gap | 37 |
| unclassified | 1 |
| **Total** | **43** |

## Decisions that need your judgment

1. **Declaration never read, with alpha below 1 (pages/portal/projects/proposalStudio/studio.css:13:rgba(17,26,43,.08)).** `--gps-shadow-md` `#111A2B a=0.08`.
   No file reads this name, in the traced set or anywhere in the repository (checked repo-wide), so the declaration is
   never applied. Two of your precedents point different ways:
   - D-EX1a-1 (never read: unclassified, flagged `never read`, because the UI role cannot be established).
   - D-EX1a-4 (role unknown but alpha below 1: gap, because no token fits in any role).
   Recommended: **unclassified**, flagged `never read`, following D-EX1a-1. It is the closer case: D-EX1a-4 was a
   variable that is read (by Bootstrap) with an unverified role; this one is not read at all. Alternative: gap, on
   the alpha reasoning of D-EX1a-4.
2. **Standing rule applied, no decision needed (4 rows).** No token in the role family is within ΔE 2.0, so the
   recommendation is gap, although an outside-family token is within ΔE 2.0. Listed for checking:
   - `components/portfolio/portfolio.css:24:#f6f7fb` `--pf-bg` `#F6F7FB`, background (21); stroke (1): nearest `--heat-0` ΔE 1.65; background-family nearest `--surface-subtle` ΔE 2.56
   - `pages/portal/projects/proposalStudio/studio.css:9:#f4f6f9` `--gps-bg` `#F4F6F9`, background (1); text (1): nearest `--heat-0` ΔE 1.21; background-family nearest `--surface-subtle` ΔE 2.14; text-family nearest `--text-on-accent` ΔE 2.46
   - `pages/portal/projects/proposalStudio/studio.css:9:#eef1f6` `--gps-sunk` `#EEF1F6`, background (17); stroke (1): nearest `--heat-0` ΔE 0.51; background-family nearest `--status-matched-bg` ΔE 2.50
   - `pages/portal/projects/proposalStudio/studio.css:12:#e8ebf0` `--gps-glove-soft` `#E8EBF0`, background (1): nearest `--heat-0` ΔE 1.35; background-family nearest `--status-matched-bg` ΔE 2.79

