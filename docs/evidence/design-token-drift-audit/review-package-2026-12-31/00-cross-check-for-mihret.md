# Cross-check of every figure in the package (for Mihret, not for Aleem)

Computed by a read-only script from the tracking files, the patch entries, the gaps list and the recalculation record.

| Figure | Found | Expected | Result | Source |
|---|---|---|---|---|
| Confirmed incl EX-1c | 838 | 838 | OK | tracking CSVs + reconciliation §6 |
| Confirmed excl EX-1c | 821 | 821 | OK | tracking CSV 465 + §6 |
| Ratcheted | 2887 | 2887 | OK | tracking CSVs + §6 |
| Ratcheted after 465 | 2833 | 2833 | OK | §6 table |
| All lines | 3954 | 3954 | OK | recalculation all-lines table |
| Gap total | 1726 | 1726 | OK | tracking CSVs + §6 |
| Gaps list rows | 1726 | 1726 | OK | gaps CSV |
| Exact candidates | 38 | 38 | OK | patch entries |
| Safe | 15 | 15 | OK | patch entries |
| Held | 23 | 23 | OK | patch entries |
| Held light pins | 13 | 13 | OK | patch entries |
| Held removals | 6 | 6 | OK | patch entries |
| Held fallbacks | 2 | 2 | OK | patch entries |
| 465 adds exact/ea | (36, 114) | (36, 114) | OK | tracking CSV 465 |
| EX-1c adds exact/ea/near/gap | (2, 15, 1, 36) | (2, 15, 1, 36) | OK | tracking CSV EX-1c |
| EX-1c not counted / report only | (17, 9) | (17, 9) | OK | tracking CSV EX-1c |
| Unapplied in light outcomes | {'exact': 13, 'exact-ambiguous': 5, 'near': 3} | {'exact': 13, 'exact-ambiguous': 5, 'near': 3} | OK | tracking CSV 465 |
| Unapplied rows among safe patch | 13 | 13 | OK | patch entries |
| Multi-role gaps (flagged) | (57, 1) | (57, 1) | OK | tracking CSVs |
| Multi-role sensitivity | 896 | 896 | OK | arithmetic |
| With 2 EX-1b rows | 898 | 898 | OK | arithmetic (flagged, not in recalculation) |
| Unapplied sensitivity | (820, 2866) | (820, 2866) | OK | arithmetic |
| Missing no token | 1251 | 1251 | OK | gaps CSV |
| Missing translucent | 380 | 380 | OK | gaps CSV |
| Outside family | 36 | 36 | OK | gaps CSV |
| Multi-role in-family one role | 5 | 5 | OK | gaps CSV |
| No D3 family | 54 | 54 | OK | gaps CSV |
| Principle tag rows | 41 | 41 | OK | gaps CSV; recalculation lists 41 |
| 41 in recalc doc | True | True | OK | recalculation doc |
| Multi-role gap rows | 177 | 177 | OK | gaps CSV |
| Multi-role L1 | 81 | 81 | OK | gaps CSV |
| Q-multi tag | 60 | 60 | OK | gaps CSV |
| Family split | (512, 709, 260, 177, 68) | (512, 709, 260, 177, 68) | OK | gaps CSV |
| Groups / repeated / rows | (602, 246, 1370) | (602, 246, 1370) | OK | gaps summary |
| Top 25 coverage | 580 | 580 | OK | gaps summary |
| Values under several names | 46 | 46 | OK | gaps summary |
| White / black translucent | (101, 74) | (101, 74) | OK | gaps summary |
| Top values | (42, 39, 37, 36, 35, 28, 27) | (42, 39, 37, 36, 35, 28, 27) | OK | gaps CSV |
| 465 allocation | {'EX-3': 18, 'EX-1b': 42, 'EX-11': 40, 'EX-8': 103, 'EX-1a': 262} | {'EX-1a': 262, 'EX-1b': 42, 'EX-3': 18, 'EX-8': 103, 'EX-11': 40} | OK | tracking CSV 465 |
| Range 820 to 896 in recalc doc | True | True | OK | recalculation doc |
| EX-1c paints / live | (54, 79) | (54, 79) | OK | tracking CSV EX-1c |
| EX-1c in-scope non-painting | 16 | 16 | OK | tracking CSV EX-1c |
| Patch SHA | ecfdc62e | ecfdc62e | OK | file |
| Gaps SHA | d91cb574 | d91cb574 | OK | file |
| 465 CSV SHA | 8ffb0275 | 8ffb0275 | OK | file |
| EX-1c CSV SHA | e67c70f3 | e67c70f3 | OK | file |
| Status colour counts | (37, 36, 35, 28) | (37, 36, 35, 28) | OK | gaps CSV |
