# Classification of the 465 rows: EX-3 evidence (18 chart tooltip rows)

Baseline: platform commit `48fb4906`, read-only clone. Tracking table: `classification-465-48fb4906.csv`.
**Evidence only. No outcome, rule reference or decided-by is written for any EX-3 row.** EX-8, EX-11 and the
L1 inventory, report and run log are unchanged.

## The ruling that applies

Aleem, 26 December, EX-3: "the 18 tooltip rows are ordinary UI, but the `LabelList` fill at `AnalyticsTab.tsx:207`
goes to dataviz." The `LabelList` row is not one of these 18 (it is on the dataviz line). So the 18 are classified as
ordinary UI under R0: the role comes from the CSS property, and D3 picks a token only from that role's family.

All 18 literals were found at their recorded line and column. All are admin-only and render in the light theme.

## Summary

| Group | Rows | Where | Property, role | Value | R0 result before any decision |
|---|---|---|---|---|---|
| Recharts tooltip panels | 14 | `<Tooltip contentStyle={{ background: '#fff', ... }}>` in `IntelligenceAnalyticsGrid.tsx` (:256, :310, :341, :425, :468) and 9 `charts/Intel*.tsx` files | background | `#FFFFFF` | exact-ambiguous: `--surface-card`, `--surface-page` |
| Sankey HTML tooltip | 4 | Hand-built `<div>` tooltip over the Sankey, `JourneySankeyChart.tsx:407-431` (own `tip` state, not recharts) | see below | see below | see below |

The Sankey tooltip, row by row:

| Row | Property, role | Value | Tokens within ΔE 2.0 (equal alpha) | Closest token in the role's family | R0 result before any decision |
|---|---|---|---|---|---|
| `:419` | background, background | `#16181D` (dark panel) | none | `--surface-inverse` ΔE 3.63 | gap |
| `:420` | color, text | `#F5F6F8` (body text) | `--surface-subtle`, `--color-bg-alt`, `--n50`, `--neutral-50` (1.61); `--heat-0` (1.62); `--surface-sunken`, `--status-unmapped-bg`, `--div-mid`, `--n100`, `--neutral-100` (1.87). None is a text token. | `--text-on-accent` ΔE 2.10 (just outside 2.0) | near `--color-bg-alt` (not a role-family token) |
| `:421` | border, border | `#343842` | none | `--border-focus` ΔE 25.05 (nearest of any name: `--activity-black` 5.69) | gap |
| `:428` | color, text (title `<strong>`) | `#FFFFFF` | equal: `--text-on-accent`, `--text-on-inverse` (and non-text whites) | both, ΔE 0 | exact-ambiguous |

**Platform comment at `JourneySankeyChart.tsx:412-417`:** the tooltip's colour pair is deliberately "pinned here
rather than assembled from tokens", because a floating tooltip over a chart needs guaranteed contrast. R0 has no
allow-list entry for intentionally pinned colours, and Aleem ruled these rows ordinary UI, so the comment is recorded
as evidence and flagged for him. It changes no outcome.

## Signed L1 precedent for the same values and roles

| Value, role | L1 rows | L1 outcome |
|---|---|---|
| `#FFFFFF` background (C0001) | 88 | exact-ambiguous (`--surface-card`, `--surface-page`; `--action-fg` and `--action-green-fg` were listed in L1 and are excluded for backgrounds since Aleem's 21 December ruling) |
| `#FFFFFF` text (C0001) | 231 | exact-ambiguous (`--text-on-accent`, `--text-on-inverse`) |
| `#16181D`, `#F5F6F8`, `#343842` | none as colour rows | no precedent |

## Recommendations (not decisions; nothing written)

| Rows | Recommendation only | Basis |
|---|---|---|
| 14 recharts tooltip backgrounds `#FFFFFF` | exact-ambiguous | R0 §3.2 and §3.3 (two background-family tokens, D3 picks none); L1 precedent C0001 background; Aleem's EX-3 ruling |
| `JourneySankeyChart.tsx:428` `#FFFFFF` text | exact-ambiguous | R0 §3.2 and §3.3 (two text-family tokens); L1 precedent C0001 text |
| `JourneySankeyChart.tsx:419` `#16181D` background | gap | R0 §3.2 (nothing within ΔE 2.0) |
| `JourneySankeyChart.tsx:421` `#343842` border | gap | R0 §3.2 (nothing within ΔE 2.0) |
| `JourneySankeyChart.tsx:420` `#F5F6F8` text | gap | Open: see decision 1. R0 §3.6 alone gives near; your EX-8 decision B principle gives gap. |

If accepted as recommended: **EX-3 = exact 0, exact-ambiguous 15, near 0, gap 3.** All 18 stay in the ratcheted 465.
EX-3 adds nothing to the substitution patch.

## Decision that needs your judgment

1. **`JourneySankeyChart.tsx:420`, `#F5F6F8` used as text (1 row).** Every token within ΔE 2.0 is a surface,
   background or ramp name; the nearest text token, `--text-on-accent`, is at ΔE 2.10. This is the situation of your
   EX-8 decision B ("A colour match within ΔE 2.0 is not sufficient when the candidate token's semantic role does not
   fit the actual use"), but in a text role, and decision B was recorded for the seven EX-8 rows only.
   - **A. Gap**, applying the same principle, and reported to Aleem with the EX-8 seven. *(Recommended, for
     consistency with decision B.)*
   - **B. Near `--color-bg-alt` (not a role-family token)**, as R0 §3.6 gives on its own and as L1 recorded similar
     rows (for example C0331 `#2B6580` as text, near `--berry-hover`).

   Either way the figure changes by one row only (gap 3 or near 1, gap 2).

## For Aleem's attention (no figure changes)

The pinned-colour comment on the Sankey tooltip (4 rows): if he wants intentionally pinned tooltip colours treated
differently, that is a new rule for him to make; under current R0 they are ordinary UI.
