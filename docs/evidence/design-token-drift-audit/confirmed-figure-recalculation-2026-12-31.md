# Confirmed drift figure: recalculation after Workstreams A and B (2026-12-31)

**For review by Mihret. Not sent to Aleem; not signed.** Baseline: platform commit `48fb4906`. Sources: the reconciliation
record of 26 December (section 6), `classification-465-48fb4906.csv` (465 rows, all classified) and
`classification-ex1c-48fb4906.csv` (80 rows, all classified). The L1 files, the substitution patch and every outcome are
unchanged. Computed by a read-only script from the two tracking files.

Confirmed drift = exact + exact-ambiguous (Aleem, 21 December ruling 1). Ratcheted = exact + exact-ambiguous + near + gap
+ unclassified.

## Step by step

| Step | exact | exact-ambiguous | **Confirmed** | near | gap | unclassified | **Ratcheted** |
|---|---|---|---|---|---|---|---|
| 0. Aleem's baseline after the 26 Dec rulings (section 6) | 40 | 631 | **671** | 289 | 1,404 | 4 | **2,368** |
| 1. The 465 rows Aleem allocated to the ratcheted line | +36 | +114 | +150 | +25 | +286 | +4 | +465 |
| After step 1 | 76 | 745 | **821** | 314 | 1,690 | 8 | **2,833** |
| 2. EX-1c: the 54 occurrences whose fallback paints | +2 | +15 | +17 | +1 | +36 | 0 | +54 |
| **After step 2** | **78** | **760** | **838** | **315** | **1,726** | **8** | **2,887** |

Checks: 78 + 760 + 315 + 1,726 + 8 = 2,887. The 465 are exactly Aleem's allocation (EX-1a 262, EX-1b 42, EX-3 18,
EX-8 103, EX-11 40).

Where step 1 comes from: EX-8 0 / 39 / 5 / 59 / 0; EX-11 0 / 0 / 0 / 40 / 0; EX-3 0 / 15 / 0 / 3 / 0; EX-1b 7 / 22 / 0 /
13 / 0; EX-1a 29 / 38 / 20 / 171 / 4 (exact / exact-ambiguous / near / gap / unclassified).

## All lines

| Line | Aleem, 26 Dec (after allocation) | Now | Change |
|---|---|---|---|
| Ratcheted | 2,833 | 2,887 | +54 (EX-1c) |
| Dark-only | 304 | 304 | |
| Dataviz | 366 | 366 | |
| Iframe documents | 162 | 162 | |
| Deferred (shadows) | 119 | 119 | |
| D6 | 13 | 13 | |
| Allow-listed | 70 | 70 | |
| Open | 7 | 7 | |
| EX-1c not counted | (outside) | 17 | new line |
| EX-1c report only | (outside) | 9 | new line |
| **All lines** | **3,874** | **3,954** | +80 (EX-1c brought in) |

## Differences from Aleem's 26 December figures, explained

1. **Ratcheted after the 465: 2,833, exactly as Aleem's table.** Classifying the 465 moved rows between outcomes, not
   between lines. No row left the ratcheted line (the 21 "unapplied in light" rows stayed, as instructed).
2. **Confirmed rises from 671 to 821 because of the 465 (+150).** Aleem's record says their exact and exact-ambiguous
   rows "will add to 671" without a number. The 36 exact rows are 7 in EX-1b and 29 in EX-1a batch 5.
3. **EX-1c adds 54, not "up to 71".** Aleem's ceiling was 80 minus the 9 Bootstrap names. 17 fewer paint: 16 fallbacks
   whose name is declared on an ancestor (they never paint), and 1 inside a code comment (`JourneySankeyChart.tsx:406`).
4. **EX-1c was outside the 3,874.** Its 80 occurrences come from L1's separate fallback list (262 occurrences), not the
   inventory. Bringing them in makes 3,954 across all lines: 54 on the ratcheted line and 26 on two new side lines.
   The figure without EX-1c is 821 confirmed / 2,833 ratcheted; with it, 838 / 2,887. This record uses 838, because
   Aleem ruled a painting fallback "a finding".
5. **Unclassified rises from 4 to 8:** the four declarations never read anywhere (D-EX1a-1, D-EX1a-6). They count in the
   ratcheted line (R0 §3.2: unclassified is never a pass) but not in confirmed drift.

## Open questions for Aleem and what each would change

| Question | If Aleem decides the other way | Confirmed | Ratcheted |
|---|---|---|---|
| Multi-role instruction: every row read in more than one role is exact-ambiguous, even with no equal token | 57 EX-1a gaps and 1 EX-1c gap become exact-ambiguous | 838 to 896 | unchanged |
| The 21 "unapplied in light" base declarations move off the ratcheted line | 13 exact, 5 exact-ambiguous, 3 near leave | 838 to 820 | 2,887 to 2,866 |
| Near only to tokens outside the role family is near, not gap (41 rows: D-EX8-6 7, D-EX3-1 1, D-EX1b-3 7, D-EX1a-2 6, D-EX1a-3 3, D-EX1a-5 3, standing rule 5, D-EX1c-3 9) | near +41, gap −41 | unchanged | unchanged |
| The 4 never-read declarations | if moved or made gap | unchanged | unchanged, or −4 if moved |
| `JourneySankeyChart.tsx:406` (comment) | none: not drift either way | unchanged | unchanged |

Range across these questions: confirmed **820 to 896**; current figure **838**.

## Limits

- Every classification is verified only as far as the evidence collected: reads (Workstream A) and render paths
  (Workstream B) outside the traced files were not verified.
- The substitution patch is not rebuilt. Its candidates are the 38 exact rows (36 in the 465, 2 in EX-1c).
- Not signed. Aleem signs the final figure as the "can only go down" baseline.
