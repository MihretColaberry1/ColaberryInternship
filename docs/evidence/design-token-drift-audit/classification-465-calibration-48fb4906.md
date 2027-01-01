# Step 0: 465-row tracking table and matcher calibration (2026-12-29)

> **Status: Step 0 only. No row of the 465 has been classified.** Every classification column in
> `classification-465-48fb4906.csv` is blank. The L1 evidence is unchanged.

**Platform commit:** `48fb4906af0a737bcaa9101ce4d411645f5adaa7` (unchanged baseline)
**Inputs (read-only):** `L1-inventory-48fb4906.csv`, `contract-snapshot.json`, the platform source at 48fb4906
**Rules:** R0 §3.1 to §3.6 as they stood at L1, for calibration only, except runtime-built colours, which follow Aleem's ruling 2 of 2026-12-21 (section 2)

## 1. Tracking table

File: `classification-465-48fb4906.csv` (465 rows, 25 columns).

| Check | Result |
|---|---|
| Unresolved rows in the five groups (L1) | 668 (EX-1a 446, EX-1b 60, EX-3 19, EX-8 103, EX-11 40) |
| Left out, with reason | EX-1a active dark 155, EX-1a unapplied `.gps-dark-tokens` 29, EX-1b active dark 18 (dark-only line); EX-3 `AnalyticsTab.tsx:207` 1 (dataviz, Aleem 2026-12-26) |
| **Tracked** | **465**: EX-1a 262, EX-1b 42, EX-3 18, EX-8 103, EX-11 40 |
| Row keys | 465 unique (`file:line:literal#n`, n = order among inventory rows with the same file, line and literal) |
| Already classified in L1 | 0 of the 465 have `line_kind = colour` |
| Literal found on its source line | 465 of 465 (column recorded) |
| Theme context | 348 inside CSS or a CSS template string with no dark selector; 117 in JavaScript style objects (`light (js-context)`), checked per row during classification |
| Audience | admin-only 164, shared 301 |
| Agreement with the 2026-12-25 theme split | EX-1a 261 light + 1 JS = 262; EX-1b 42 light (matches) |

**Columns filled now (source fields):** `row_key`, `l1_value_id` (the L1 `id`, which is a value id, not unique per row), `ex`, `file`, `line`, `source_col`, `raw`, `value`, `tag`, `theme_context`, `selector_stack`.

**Columns left blank for classification:** `property`, `role`, `role_evidence`, `painted_value`, `exact_tokens_all`, `exact_tokens_in_role`, `meaning_fits`, `nearest_token`, `delta_e`, `outcome`, `rule_ref`, `decided_by`, `flags`, `notes`.

## 2. Matcher calibration against the L1 classified rows

The matcher applies R0 §3.1 normalisation (hex, alpha notation `#RRGGBB a=x`, equal alpha for any match), exact and exact-ambiguous by D3 family per role (L1 rule set, `--action-*` including `-fg`), and CIEDE2000 ≤ 2.0 with equal alpha for near. It was run on all 2,154 L1 rows with `line_kind = colour`, and compared per row with L1's recorded outcome. 181 of the 330 contract tokens have a static colour value.

| Outcome | L1 recorded | Matcher | Same? |
|---|---|---|---|
| exact | 21 | 21 | yes |
| exact-ambiguous | 513 | 513 | yes |
| near | 211 | 211 | yes |
| gap | 1,407 | 1,405 | 2 rows differ |
| unclassified | 2 | 4 | 2 rows differ |

**Per row: 2,152 of 2,154 agree.** The matcher agrees with L1 on all 2,150 static values. The two differences are the two runtime-built colours that L1 recorded as `gap`:

| Row | L1 value id | Value | Role | L1 outcome (unchanged in the inventory) | Outcome under Aleem's ruling 2 (2026-12-21) |
|---|---|---|---|---|---|
| `CoryOverlay.tsx:118` | C0938 | `rgba(255,255,255,${isFullscreen ? 0.4 : 0.3})` | border | gap | unclassified (switches between two fixed whites, 40% and 30%; both noted) |
| `TimelineCard.tsx:35` | C0933 | `hsl(${h % 360} 48% 42%)` | background | gap | unclassified |

**Why they differ.** L1 handled runtime-built colours inconsistently. It recorded C0417 (`CommunityThreadPanel.tsx:54` and `PeerWinsPanel.tsx:32`, `hsl(${h % 360} 46% 42%)`) as unclassified under R0 §3.2, but C0933 and C0938 as gaps. The design_token_drift_scan build report raised these two rows ("R0 3.2 makes them unclassified, but your inventory lists them as gaps"), and Aleem ruled on 2026-12-21: "Both computed colours are unclassified: gaps 1,405, unclassified 4." The matcher applies R0 §3.2 to every runtime-built colour, so it gives the ruled outcome for both rows.

**Resulting figures.** Gaps 1,407 − 2 = **1,405**; unclassified 2 + 2 = **4**. The two rows change outcome only; the colour line still holds 2,154 rows, and the inventory still holds 3,874. Confirmed drift (exact + exact-ambiguous) is not affected.

**What this calibration is.** It is not a pure reproduction of L1's rules: it reproduces L1 on the 2,150 static colours, and Aleem's ruling 2 on the 4 runtime-built colours. Matching L1's 1,407 exactly would mean copying L1's inconsistency, because no single rule gives `gap` for C0933 and C0938 and `unclassified` for C0417.

**Records.** The L1 inventory, report and run log still show C0933 and C0938 as gaps, as recorded at the time. The merged record `reconciliation-2026-12-26.md` (§1, item 2) records the ruling and names `CoryOverlay.tsx:118`; it does not name `TimelineCard.tsx:35`. This note names both. None of those files is edited.

**Deeper checks on the agreeing rows:**

- exact (21): the matcher's token is the token L1 named, in every row.
- exact-ambiguous (513): every candidate L1 listed has the same effective value in the contract.
- near (211): every ΔE agrees with L1's to within 0.01. In 80 rows L1 names a different token at the same distance (two names sharing one value); the distance and outcome are the same.

**Conclusion:** the matcher reproduces L1's exact 21, exact-ambiguous 513 and near 211 exactly, and gives gaps 1,405 and unclassified 4, the figures of Aleem's ruling 2, because C0938 and C0933 move from gap to unclassified. It is fit to use on the 465 rows once Mihret approves, with the rule set switched to the post-ruling rules (no `-fg` for backgrounds, EX-5 meaning check, multi-role exact-ambiguous).
