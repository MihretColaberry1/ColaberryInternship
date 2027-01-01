# Classification of the 465 rows: EX-1a batch 5 evidence (66 rows)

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
| `components/timeline/CardSurveyExperience.tsx` | 13 | `.svx` | components/timeline/CardSurveyExperience.tsx |
| `components/timeline/CommunityThreadPanel.tsx` | 15 | `.ct` | components/timeline/CommunityThreadPanel.tsx, components/timeline/RitualBody.tsx |
| `components/timeline/PeerWinsPanel.tsx` | 16 | `.pw` | components/timeline/PeerWinsPanel.tsx, components/timeline/CommunityThreadPanel.tsx, components/timeline/RitualBody.tsx |
| `components/timeline/architectTimeMachineStyles.ts` | 22 | `.am` | components/timeline/ArchitectTimeMachine.tsx, components/timeline/ArchitectTimeMachineParts.tsx, components/timeline/architectTimeMachineStyles.ts |

All literals were found at their recorded line and column; none sits inside a `var(--x, literal)` fallback (EX-1c).
**Limit of the evidence:** reads in files outside the traced set are not verified. A read found later in another role
would move a single-role row towards exact-ambiguous, or change which family is checked.

### How the traced sets were chosen, and their limits

- Each component injects its own `<style>`: `.am` (`AM_CSS` in `architectTimeMachineStyles.ts`, injected by
  `ArchitectTimeMachine.tsx`, with `ArchitectTimeMachineParts.tsx`), `.svx` (`CardSurveyExperience.tsx`), `.ct`
  (`CommunityThreadPanel.tsx`, with `RitualBody.tsx`), `.pw` (`PeerWinsPanel.tsx`, which renders `CommunityThreadPanel`
  inside `.pw`).
- A repo-wide search finds no read of any `--am-*`, `--svx-*`, `--ct-*` or `--pw-*` name outside these files.
  `--am-berry-deep` is read nowhere (0 reads repo-wide).
- Hand checks: `--pw-line` 15, `--ct-muted` 10, `--am-strong` 6 reads. All match.
- `PeerWinsPanel.tsx:45` is a JavaScript data value, `SAMPLE_RITUAL.accent: '#2E6A86'`, used only in the admin Studio
  preview. It reaches the page as an inline `--pw-accent` (`accentStyle`, line 265, on `.pw`), so its role is taken from
  the reads of `--pw-accent`. Resolved by hand.
- The base `--pw-accent: #367895` is overridden by that inline value in the main view; it applies in the loading and
  error states.
- Some `--pw-accent` and `--ct-accent` reads are inside `color-mix(...)` (tinted shadows and backgrounds); they are
  counted under the property that reads them.
- Test files are excluded. Components imported from outside the listed files are not traced.

## Summary of the R0 facts

| R0 result before any decision | Rows |
|---|---|
| exact | 29 |
| exact-ambiguous | 23 |
| near | 7 |
| gap | 6 |
| no role | 1 |

| Flag | Rows |
|---|---|
| unapplied in light | 21 |
| read in more than one role | 10 |
| never read in the traced files (no role) | 1 |
| near only to a token outside the role family | 1 |

## Per-row evidence and recommendation

| # | Row; value ID | Property | Value | Read as (count) | Equal tokens in role | Nearest (ΔE) | R0 result | Recommendation only | Why |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `components/timeline/CardSurveyExperience.tsx:85:#367895`; C0002 | `--svx-accent` | `#367895` | background (4); border (4); text (4) | background: (none); border: --border-focus; text: (none) |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 2 | `components/timeline/CardSurveyExperience.tsx:85:#2e6a86`; C0013 | `--svx-accent-deep` | `#2E6A86` | background (1) | background: (none) |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 3 | `components/timeline/CardSurveyExperience.tsx:85:#5ba63c`; C0004 | `--svx-good` | `#5BA63C` | background (2) | background: --action-green-bg |  | exact | exact | one in-role token |
| 4 | `components/timeline/CardSurveyExperience.tsx:85:#1a1a1a`; C0012 | `--svx-ink` | `#1A1A1A` | text (3) | text: --text-strong |  | exact | exact | one in-role token |
| 5 | `components/timeline/CardSurveyExperience.tsx:85:#6b6b6b`; C0023 | `--svx-muted` | `#6B6B6B` | text (8) | text: --text-muted |  | exact | exact | one in-role token |
| 6 | `components/timeline/CardSurveyExperience.tsx:85:#e4e4e3`; C0065 | `--svx-line` | `#E4E4E3` | border (4) | border: --border-subtle |  | exact | exact | one in-role token |
| 7 | `components/timeline/CardSurveyExperience.tsx:85:#ffffff`; C0001 | `--svx-panel` | `#FFFFFF` | background (3) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 8 | `components/timeline/CardSurveyExperience.tsx:85:#f6f7f8`; C0128 | `--svx-sunken` | `#F6F7F8` | background (2) | background: (none) | `--color-bg-alt` (1.09) | near | near | in-family candidate within ΔE 2.0: `--surface-subtle` (background, 1.09) |
| 9 | `components/timeline/CardSurveyExperience.tsx:88:#1a1a1a`; C0012 | `--svx-ink` | `#1A1A1A` | text (3) | text: --text-strong |  | exact | exact | one in-role token |
| 10 | `components/timeline/CardSurveyExperience.tsx:88:#6b6b6b`; C0023 | `--svx-muted` | `#6B6B6B` | text (8) | text: --text-muted |  | exact | exact | one in-role token |
| 11 | `components/timeline/CardSurveyExperience.tsx:88:#e4e4e3`; C0065 | `--svx-line` | `#E4E4E3` | border (4) | border: --border-subtle |  | exact | exact | one in-role token |
| 12 | `components/timeline/CardSurveyExperience.tsx:88:#ffffff`; C0001 | `--svx-panel` | `#FFFFFF` | background (3) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 13 | `components/timeline/CardSurveyExperience.tsx:88:#f6f7f8`; C0128 | `--svx-sunken` | `#F6F7F8` | background (2) | background: (none) | `--color-bg-alt` (1.09) | near | near | in-family candidate within ΔE 2.0: `--surface-subtle` (background, 1.09) |
| 14 | `components/timeline/CommunityThreadPanel.tsx:224:#367895`; C0002 | `--ct-accent` | `#367895` | background (1); border (3); shadow (1); text (6) | background: (none); border: --border-focus; shadow: (none); text: (none) |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 15 | `components/timeline/CommunityThreadPanel.tsx:224:#e8920c`; C0008 | `--ct-gold` | `#E8920C` | background (1); border (1); text (3) | background: (none); border: (none); text: (none) |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 16 | `components/timeline/CommunityThreadPanel.tsx:224:#fb2832`; C0003 | `--ct-cherry` | `#FB2832` | background (1) | background: --action-bg,--surface-brand |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 17 | `components/timeline/CommunityThreadPanel.tsx:224:#c20e1e`; C0014 | `--ct-cherry-deep` | `#C20E1E` | background (1) | background: --action-bg-press |  | exact | exact | one in-role token |
| 18 | `components/timeline/CommunityThreadPanel.tsx:224:#3f7a2e`; C0343 | `--ct-leaf` | `#3F7A2E` | text (1) | text: (none) | `--green-800` (5.58) | gap | gap | nothing within ΔE 2.0 |
| 19 | `components/timeline/CommunityThreadPanel.tsx:224:#1a1a1a`; C0012 | `--ct-ink` | `#1A1A1A` | text (4) | text: --text-strong |  | exact | exact | one in-role token |
| 20 | `components/timeline/CommunityThreadPanel.tsx:224:#6b6b6b`; C0023 | `--ct-muted` | `#6B6B6B` | text (10) | text: --text-muted |  | exact | exact | one in-role token |
| 21 | `components/timeline/CommunityThreadPanel.tsx:224:#e4e4e3`; C0065 | `--ct-line` | `#E4E4E3` | border (8) | border: --border-subtle |  | exact | exact | one in-role token |
| 22 | `components/timeline/CommunityThreadPanel.tsx:224:#ffffff`; C0001 | `--ct-panel` | `#FFFFFF` | background (5) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 23 | `components/timeline/CommunityThreadPanel.tsx:224:#f6f7f8`; C0128 | `--ct-sunken` | `#F6F7F8` | background (1) | background: (none) | `--color-bg-alt` (1.09) | near | near | in-family candidate within ΔE 2.0: `--surface-subtle` (background, 1.09) |
| 24 | `components/timeline/CommunityThreadPanel.tsx:227:#1a1a1a`; C0012 | `--ct-ink` | `#1A1A1A` | text (4) | text: --text-strong |  | exact | exact | one in-role token |
| 25 | `components/timeline/CommunityThreadPanel.tsx:227:#6b6b6b`; C0023 | `--ct-muted` | `#6B6B6B` | text (10) | text: --text-muted |  | exact | exact | one in-role token |
| 26 | `components/timeline/CommunityThreadPanel.tsx:227:#e4e4e3`; C0065 | `--ct-line` | `#E4E4E3` | border (8) | border: --border-subtle |  | exact | exact | one in-role token |
| 27 | `components/timeline/CommunityThreadPanel.tsx:227:#ffffff`; C0001 | `--ct-panel` | `#FFFFFF` | background (5) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 28 | `components/timeline/CommunityThreadPanel.tsx:227:#f6f7f8`; C0128 | `--ct-sunken` | `#F6F7F8` | background (1) | background: (none) | `--color-bg-alt` (1.09) | near | near | in-family candidate within ΔE 2.0: `--surface-subtle` (background, 1.09) |
| 29 | `components/timeline/PeerWinsPanel.tsx:45:#2e6a86`; C0013 | `--pw-accent` | `#2E6A86` | background (6); border (7); shadow (2); text (10) | background: (none); border: (none); shadow: (none); text: --text-link |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 30 | `components/timeline/PeerWinsPanel.tsx:164:#367895`; C0002 | `--pw-accent` | `#367895` | background (6); border (7); shadow (2); text (10) | background: (none); border: --border-focus; shadow: (none); text: (none) |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 31 | `components/timeline/PeerWinsPanel.tsx:164:#e8920c`; C0008 | `--pw-gold` | `#E8920C` | background (2); border (2); text (3) | background: (none); border: (none); text: (none) |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 32 | `components/timeline/PeerWinsPanel.tsx:164:#fb2832`; C0003 | `--pw-cherry` | `#FB2832` | background (1) | background: --action-bg,--surface-brand |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 33 | `components/timeline/PeerWinsPanel.tsx:164:#c20e1e`; C0014 | `--pw-cherry-deep` | `#C20E1E` | background (1) | background: --action-bg-press |  | exact | exact | one in-role token |
| 34 | `components/timeline/PeerWinsPanel.tsx:164:#3f7a2e`; C0343 | `--pw-leaf` | `#3F7A2E` | text (1) | text: (none) | `--green-800` (5.58) | gap | gap | nothing within ΔE 2.0 |
| 35 | `components/timeline/PeerWinsPanel.tsx:164:#1a1a1a`; C0012 | `--pw-ink` | `#1A1A1A` | text (13) | text: --text-strong |  | exact | exact | one in-role token |
| 36 | `components/timeline/PeerWinsPanel.tsx:164:#6b6b6b`; C0023 | `--pw-muted` | `#6B6B6B` | text (14) | text: --text-muted |  | exact | exact | one in-role token |
| 37 | `components/timeline/PeerWinsPanel.tsx:164:#e4e4e3`; C0065 | `--pw-line` | `#E4E4E3` | border (15) | border: --border-subtle |  | exact | exact | one in-role token |
| 38 | `components/timeline/PeerWinsPanel.tsx:164:#ffffff`; C0001 | `--pw-panel` | `#FFFFFF` | background (8) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 39 | `components/timeline/PeerWinsPanel.tsx:164:#f6f7f8`; C0128 | `--pw-sunken` | `#F6F7F8` | background (4) | background: (none) | `--color-bg-alt` (1.09) | near | near | in-family candidate within ΔE 2.0: `--surface-subtle` (background, 1.09) |
| 40 | `components/timeline/PeerWinsPanel.tsx:167:#1a1a1a`; C0012 | `--pw-ink` | `#1A1A1A` | text (13) | text: --text-strong |  | exact | exact | one in-role token |
| 41 | `components/timeline/PeerWinsPanel.tsx:167:#6b6b6b`; C0023 | `--pw-muted` | `#6B6B6B` | text (14) | text: --text-muted |  | exact | exact | one in-role token |
| 42 | `components/timeline/PeerWinsPanel.tsx:167:#e4e4e3`; C0065 | `--pw-line` | `#E4E4E3` | border (15) | border: --border-subtle |  | exact | exact | one in-role token |
| 43 | `components/timeline/PeerWinsPanel.tsx:167:#ffffff`; C0001 | `--pw-panel` | `#FFFFFF` | background (8) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 44 | `components/timeline/PeerWinsPanel.tsx:167:#f6f7f8`; C0128 | `--pw-sunken` | `#F6F7F8` | background (4) | background: (none) | `--color-bg-alt` (1.09) | near | near | in-family candidate within ΔE 2.0: `--surface-subtle` (background, 1.09) |
| 45 | `components/timeline/architectTimeMachineStyles.ts:3:#367895`; C0002 | `--am-berry` | `#367895` | background (1); border (5); text (2) | background: (none); border: --border-focus; text: (none) |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 46 | `components/timeline/architectTimeMachineStyles.ts:3:#2e6a86`; C0013 | `--am-berry-deep` | `#2E6A86` | (none) |  | `--berry-hover` (0.00) | no role | unclassified | never read in its scope: role cannot be established (precedent D-EX1a-1) |
| 47 | `components/timeline/architectTimeMachineStyles.ts:3:#fb2832`; C0003 | `--am-cherry` | `#FB2832` | background (2); border (2) | background: --action-bg,--surface-brand; border: --border-brand |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 48 | `components/timeline/architectTimeMachineStyles.ts:3:#c81e26`; C0725 | `--am-cherry-deep` | `#C81E26` | background (1) | background: (none) | `--cherry-deep` (2.15) | gap | gap | nothing within ΔE 2.0 |
| 49 | `components/timeline/architectTimeMachineStyles.ts:3:#5ba63c`; C0004 | `--am-leaf` | `#5BA63C` | background (2); border (1); text (1) | background: --action-green-bg; border: (none); text: (none) |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 50 | `components/timeline/architectTimeMachineStyles.ts:3:#e8920c`; C0008 | `--am-amber` | `#E8920C` | background (1); border (3); text (1) | background: (none); border: (none); text: (none) |  | exact-ambiguous | exact-ambiguous | read in more than one role (EX-1a instruction) |
| 51 | `components/timeline/architectTimeMachineStyles.ts:4:#e7eef1`; C0791 | `--am-ink` | `#E7EEF1` | text (1) | text: (none) | `--color-info-bg` (0.98) | near | gap | no in-family token within ΔE 2.0 (standing rule, D-EX1a-5) |
| 52 | `components/timeline/architectTimeMachineStyles.ts:4:#9fbcc7`; C0054 | `--am-sub` | `#9FBCC7` | text (2) | text: (none) | `--blue-200` (3.09) | gap | gap | nothing within ΔE 2.0 |
| 53 | `components/timeline/architectTimeMachineStyles.ts:4:#0e1a20`; C0204 | `--am-stage1` | `#0E1A20` | background (1) | background: (none) | `--n900` (6.47) | gap | gap | nothing within ΔE 2.0 |
| 54 | `components/timeline/architectTimeMachineStyles.ts:4:#12303c`; C0310 | `--am-stage2` | `#12303C` | background (1) | background: (none) | `--blue-900` (2.94) | gap | gap | nothing within ΔE 2.0 |
| 55 | `components/timeline/architectTimeMachineStyles.ts:5:#fff`; C0001 | `--am-page` | `#FFFFFF` | background (3) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 56 | `components/timeline/architectTimeMachineStyles.ts:5:#1a1a1a`; C0012 | `--am-strong` | `#1A1A1A` | text (6) | text: --text-strong |  | exact | exact | one in-role token |
| 57 | `components/timeline/architectTimeMachineStyles.ts:5:#2b2b2b`; C0160 | `--am-body` | `#2B2B2B` | text (6) | text: --text-body |  | exact | exact | one in-role token |
| 58 | `components/timeline/architectTimeMachineStyles.ts:5:#6b6b6b`; C0023 | `--am-muted` | `#6B6B6B` | text (6) | text: --text-muted |  | exact | exact | one in-role token |
| 59 | `components/timeline/architectTimeMachineStyles.ts:5:#e4e4e3`; C0065 | `--am-line` | `#E4E4E3` | border (3) | border: --border-subtle |  | exact | exact | one in-role token |
| 60 | `components/timeline/architectTimeMachineStyles.ts:5:#f1f1f0`; C0144 | `--am-sunken` | `#F1F1F0` | background (4) | background: --status-unmapped-bg,--surface-sunken |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 61 | `components/timeline/architectTimeMachineStyles.ts:10:#fff`; C0001 | `--am-page` | `#FFFFFF` | background (3) | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |
| 62 | `components/timeline/architectTimeMachineStyles.ts:10:#1a1a1a`; C0012 | `--am-strong` | `#1A1A1A` | text (6) | text: --text-strong |  | exact | exact | one in-role token |
| 63 | `components/timeline/architectTimeMachineStyles.ts:10:#2b2b2b`; C0160 | `--am-body` | `#2B2B2B` | text (6) | text: --text-body |  | exact | exact | one in-role token |
| 64 | `components/timeline/architectTimeMachineStyles.ts:10:#6b6b6b`; C0023 | `--am-muted` | `#6B6B6B` | text (6) | text: --text-muted |  | exact | exact | one in-role token |
| 65 | `components/timeline/architectTimeMachineStyles.ts:10:#e4e4e3`; C0065 | `--am-line` | `#E4E4E3` | border (3) | border: --border-subtle |  | exact | exact | one in-role token |
| 66 | `components/timeline/architectTimeMachineStyles.ts:10:#f1f1f0`; C0144 | `--am-sunken` | `#F1F1F0` | background (4) | background: --status-unmapped-bg,--surface-sunken |  | exact-ambiguous | exact-ambiguous | equal tokens, none in the role family (D3 step 2) |

## Recommendations (not decisions; nothing written)

| Recommendation | Rows |
|---|---|
| exact | 29 |
| exact-ambiguous | 23 |
| near | 6 |
| gap | 7 |
| unclassified | 1 |
| **Total** | **66** |

## Decisions that need your judgment

None that new rulings are needed for. Every recommendation follows R0, the standing rule or an existing precedent:

- **29 exact** (one in-role token each): `#1A1A1A` text `--text-strong`, `#2B2B2B` text `--text-body`, `#6B6B6B` text
  `--text-muted`, `#E4E4E3` border `--border-subtle`, `#5BA63C` background `--action-green-bg`, `#C20E1E` background
  `--action-bg-press`. Each would add a proposed substitution, literal to `var(<token>)`, to the patch.
- **`--am-berry-deep #2E6A86`: unclassified**, flag `never read` (D-EX1a-1, D-EX1a-6). It equals `--berry-hover`, but
  with no read there is no role.
- **`--am-ink #E7EEF1`: gap** under the standing rule (near `--color-info-bg` 0.98, outside the text family; nearest
  text token `--text-on-accent` 4.94).
- **6 near** (`--svx-sunken`, `--ct-sunken`, `--pw-sunken`, base and light, `#F6F7F8`): in-family `--surface-subtle` 1.09.

## Question set aside for Aleem (not decided here)

**The 21 base declarations re-declared under a light-theme selector** (`--am-page`, `--am-strong`, `--am-body`,
`--am-muted`, `--am-line`, `--am-sunken`; `--svx-`, `--ct-` and `--pw-` `ink`, `muted`, `line`, `panel`, `sunken`).
Kept counted in the ratcheted 465 and tagged "unapplied in light", as instructed; classified like any other row.

Evidence for the question:
- The light rule (`:root[data-theme="light"] .x`, `.tl-de[data-theme="light"] .x`, and `.rt[...]` for `.am`) repeats
  each base value exactly. Where `data-theme="light"` is set, it wins on specificity and the base declaration is not used.
- `data-theme` is set on `<html>` by the runtime workspace and PortalShell pages (default light), and by a saved portal
  theme (`portalTheme.ts`, `/portal` only). It is **not** set in the admin previews that render these components
  (`TimelineEditorTab`, `StudentPreview`), nor on legacy portal pages for a learner with no saved theme. There the base
  declaration is what applies in light.
- So the base declarations are unapplied in light in some contexts and applied in others. The rendered colour is the same
  either way, because the values are identical.

Question: should the 21 base declarations stay on the ratcheted (light) line, or move with a note, given that they are
applied in light wherever no theme attribute is set? If they stay, the 21 light re-declarations are duplicates that the
patch could remove once both point to the same token.
