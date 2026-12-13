# Validation, step 21: C0001–C0010 review packets (2026-12-12, about 9:45 PM CST)

Requested by Mihret before any classification. Validation only: **no classification made, decision sheet untouched,
v2 packet and all earlier evidence unchanged, nothing committed.** Corrected figures below come from a scratch copy
(`segmented_v3.json`, helpers `validate_keys.py`, `apply_corrections.py`, `packet3.py`; not committed, ruling 1 B).
They become the working figures only if Mihret approves the corrections.

## 1. Numerical checks

- **v2 packet file:** for every value C0001–C0010, total = status table = sum of groups = decidable + needs-Aleem. No mismatch.
- **Whole scope (v2):** 3,883 value occurrences = confirmed 332 + working 2,252 + unresolved 1,290 + inventory-correction 9. Verified
  from the occurrence records (262 `var()` fallbacks are separate and not in the 3,883).
- **C0001 "299":** not in the packet file. It was in Claude's chat summary, which listed "2 mixed-role" occurrences. Only one
  exists (`KnowledgeChecks.tsx:264`). The second, `JourneySankeyChart.tsx:428`, had been moved into the text group
  (216) by a packet fix and was then counted a second time in the chat. Packet: 216 + 73 + 5 + 3 + 1 = 298.
- **Inventory corrections (9):** `#0000FF` (C0153) 4, `#008000` (C0199) 3, `#FFFF00` (C0406) 2. Each has exactly one status,
  so none is counted twice; none falls in C0001–C0040. If confirmed, the classification universe is **3,874** occurrences
  and **936** distinct values (from 939).

## 2. Fact errors found, with source evidence (corrections required)

| # | Error | Occurrences | Evidence | Effect |
|---|---|---|---|---|
| C1 | `segment.py` took each occurrence's property key from the **first** match of its raw text on the line (`ln.find(raw)`). Where a literal repeats on a line, or `#fff` is the prefix of a longer hex such as `#ffffff14`, later copies got the wrong key | 25 working (21 role changes, 2 same role, 2 become shadow); 88 others were also mis-keyed, but their status does not depend on the key (EX-6 35, EX-11 22, D6 10, `composerKit` map 18, EX-8 2, EX-1a 1) | e.g. `architectTimeMachineStyles.ts:112` `.am-lrow b{…color:#fff}` (was border, is text); `:80`, `:98` `color:#fff` (were background); `:115` `outline:3px solid #fff` on `:focus-visible` (key outline, not border); `:62` `box-shadow:inset 0 0 0 1px #8fc7db` (C0025) and `box-shadow:0 0 0 1px #ff7a80` (C0283), which are shadows, so EX-7; `TimelineEditorTab.tsx:1170`, `:1220` (border and background swapped); `commsHub.css:280-283`, `voiceStudio.css:14-17` | 2 working → unresolved (EX-7) |
| C2 | Hand-trace rule applied to the whole of `KnowledgeChecks.tsx` gave every value "background; border" | 8 | `:263-267` two variables: `borderColor` → `:274 border`; `bg` → `:275 background` | role per variable |
| C3 | `riskColors` traced to the KPI border only | 4 | `ExecutiveInsightHeader.tsx:197` badge `background: getRiskBadgeColor(...)` as well as `:145 borderLeft` | border → border + background |
| C4 | Dead-end grey given the stage palette's three roles | 2 | `deadEndColor` (`journeyPalette.ts:53`) is used only at `JourneySankeyChart.tsx:141` and `:296` | chart-series only |

After the corrections, the whole scope is **confirmed 332, working 2,250, unresolved 1,292 (EX-7 112 → 114), inventory-correction 9**, total 3,883.
Effect on C0001–C0010:

| Value | Before (v2) | After |
|---|---|---|
| C0001 `#FFFFFF` | text 216, background 73, border 5, fill/stroke 3, mixed 1 | **text 219, background 72, border 4, fill/stroke 3** |
| C0002 `#367895` | unchanged totals (two occurrences swap border and background) | the same |
| C0003 `#FB2832` | border 1, mixed 12 | border 2, mixed 11 |
| C0006 `#E53E3E` | border 5, mixed 10 | border 4, mixed 11 |
| C0007 `#38A169` | border 4, mixed 9 | border 3, mixed 10 |
| C0010 `#D69E2E` | border 2, mixed 10 | border 1, mixed 11 |

## 3. Rule-basis check (signed R0 and Aleem's rulings)

No classification has been proposed. The "confirmed" groups and the "Rule text says" lines were checked against R0:

- **A3** (comments, doc strings): an allow-list rule (§4). The only `confirmed` context that is an exclusion.
- **D6** (preview strings): R0 §4 and Aleem 2026-11-17: "in scope … Classify them like any other style", "report only, not
  ratcheted". **Correction to the packet wording:** `confirmed` here fixes the *reporting line*; each occurrence still needs
  a D3 value classification.
- **A1** (recharts series): R0 §4 A1 (revised): "classified, not excluded", matched against `--chart-*`, `--seq-*`, `--div-*`,
  separate dataviz line; a chart literal with no chart token is a dataviz gap, and chart gaps are Aleem's (D7, 2026-11-17).
  **Correction:** v2 listed no chart-palette candidates; they are given below.
- **R0 §2.2 bridge literals** (`brand-bridge.css` `--bs-btn-*`): in scope only; still need a D3 classification.
- **D3 / D4 / outcome table** quotes in "Rule text says": wording matches R0 §3.2–§3.3 and D4 (ΔE2000 ≤ 2.0, alpha equal).
  Where the rule text reads `gap`, **D7 makes the gap itself Aleem's design decision**; recording the finding is not.

## 4. Verified C0001–C0010 summary (after corrections C1–C4)

| ID | Value | Total | Confirmed (rule) | Working by role | Unresolved | Check |
|---|---|---|---|---|---|---|
| C0001 | `#FFFFFF` | 413 | 38: D6 29, A1 1, §2.2 bridge 7, A3 1 | 298: text 219, background 72, border 4, fill/stroke 3 | 77: EX-1a 24, EX-1b 2, EX-2 15, EX-3 15, EX-6 21 | reconciles |
| C0002 | `#367895` | 118 | 30: A3 2, D6 28 | 57: text 21, background 15, border 12, mixed 8, fill/stroke 1 | 31: EX-11 7, EX-1a 4, EX-1b 3, EX-2 1, EX-6 2, EX-8 14 | reconciles |
| C0003 | `#FB2832` | 102 | 16: A3 10, D6 6 | 48: text 20, background 13, mixed 11, border 2, chart-series 1, fill/stroke 1 | 38: EX-11 4, EX-1a 3, EX-1b 3, EX-2 2, EX-6 14, EX-8 12 | reconciles |
| C0004 | `#5BA63C` | 63 | 4: A3 4 | 32: background 14, mixed 11, text 3, chart-series 2, fill/stroke 1, border 1 | 27: EX-11 4, EX-1a 2, EX-1b 3, EX-6 15, EX-8 3 | reconciles |
| C0005 | `#718096` | 54 | 0:  | 42: background 23, text 14, mixed 4, border 1 | 12: EX-2 11, EX-7 1 | reconciles |
| C0006 | `#E53E3E` | 52 | 3: A1 3 | 39: mixed 11, background 10, text 8, border 4, chart-series 3, fill/stroke 3 | 10: EX-2 9, EX-8 1 | reconciles |
| C0007 | `#38A169` | 51 | 1: A1 1 | 38: background 11, mixed 10, text 8, border 3, chart-series 3, fill/stroke 3 | 12: EX-2 12 | reconciles |
| C0008 | `#E8920C` | 48 | 3: A3 3 | 19: mixed 8, background 6, chart-series 2, fill/stroke 2, text 1 | 26: EX-11 6, EX-1a 3, EX-1b 3, EX-6 12, EX-8 2 | reconciles |
| C0009 | `#2B6CB0` | 47 | 8: D6 1, A1 7 | 28: mixed 9, text 9, background 7, border 2, fill/stroke 1 | 11: EX-2 11 | reconciles |
| C0010 | `#D69E2E` | 46 | 0:  | 39: background 16, mixed 11, text 7, chart-series 3, border 1, fill/stroke 1 | 7: EX-11 1, EX-2 6 | reconciles |

| ID | Tokens equal to the value, by D3 family and chart palette | Tokens of any kind equal to it |
|---|---|---|
| C0001 | text: --text-on-accent, --text-on-inverse; background: --action-fg, --action-green-fg, --surface-card, --surface-page; border: none; chart: none | 8 |
| C0002 | text: none; background: none; border: --border-focus; chart: --chart-1, --seq-5 | 9 |
| C0003 | text: none; background: --action-bg⚑, --surface-brand; border: --border-brand; chart: --chart-2 | 10 |
| C0004 | text: none; background: --action-green-bg⚑; border: none; chart: --chart-3 | 8 |
| C0005 | text: none; background: none; border: none; chart: none | 0 |
| C0006 | text: none; background: none; border: none; chart: none | 0 |
| C0007 | text: none; background: none; border: none; chart: none | 0 |
| C0008 | text: none; background: none; border: none; chart: --chart-4 | 6 |
| C0009 | text: none; background: none; border: none; chart: none | 0 |
| C0010 | text: none; background: none; border: none; chart: none | 0 |
