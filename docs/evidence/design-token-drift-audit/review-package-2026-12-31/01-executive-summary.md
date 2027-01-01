# Design-token drift audit: executive summary

For: Mohammed Abdul Aleem
From: Mihret Netsereab
Baseline: platform commit 48fb4906, the same commit as your 26 December rulings
Status: draft for your review. Nothing is signed, applied or merged.

## The figures

| Measure | Figure |
|---|---|
| Confirmed colour drift, including EX-1c | **838** |
| Confirmed colour drift, excluding EX-1c | **821** |
| Ratcheted line | **2,887** |
| All lines | **3,954** |
| Gaps-first list | **1,726** |
| Exact substitution candidates | **38** |
| Safe to patch | **15** |
| Held | **23** |

Confirmed drift is exact plus exact-ambiguous, as you ruled on 21 December. Gaps are on the ratcheted line but are not confirmed drift.

## How 838 was reached

1. Your 26 December baseline: 40 exact + 631 exact-ambiguous = **671**.
2. The 465 rows you allocated to the ratcheted line are now all classified. They add 36 exact and 114 exact-ambiguous (+150), giving **821**.
3. EX-1c: 54 of the 80 fallbacks actually paint. They add 2 exact and 15 exact-ambiguous (+17), giving **838**.

Ratcheted goes from 2,368 to 2,833 after the 465 (the same as your table), then to 2,887 with EX-1c. All lines go from 3,874 to 3,954, because the 80 EX-1c occurrences were outside the inventory and are now counted on their own lines.

Depending on how you answer the open questions, confirmed drift ranges from **820 to 896** (898 if your multi-role rule also covers two EX-1b rows; see Limits).

## The substitution patch

- It is a **candidate patch, not an applied change**.
- Of the 38 exact candidates, 15 are safe: the token resolves to the same colour in light, and the component's own dark rules override it in dark mode.
- 23 are held. Applying them would change how the page looks:
  - in dark mode;
  - inside areas that are deliberately kept light, such as the Today timeline and the admin Experience Studio previews.
- The held rows are still counted as exact. Holding them is a patching judgement, not a reclassification.

## The gaps-first list

- **1,631** rows need a token that does not exist yet:
  - 1,251 have no contract token within ΔE 2.0;
  - 380 are translucent, and no contract token has alpha below 1.
- **41** sit near a token outside their role family. These depend on your near-versus-gap ruling.
- **54** are fill, stroke or chart uses, which have no D3 family.
- The 25 largest repeated values cover 580 of the 1,726 rows.

## What we need from you

The decision-request document lists each decision with what it would change. None of them has been answered for you. They fall into four groups:
- classification and scope (A1 to A6);
- three new design-system questions (B1 to B3);
- the held and safe patch entries (C1, C2);
- your sign-off on the final figure (D).

## Limits

Each classification is verified only as far as the evidence collected:
- Reads outside the traced files of each scope have not been checked.
- EX-1c render paths outside the traced render tree have not been checked.
- The patch was checked mechanically. Every literal is at its recorded location, every token is in its role family with the same light value, and `git apply --check` passes.
- **Not tested:** the patch was not rendered in a browser, and TypeScript checking (`tsc --noEmit`) was not run. The dark-mode analysis is static, from the CSS and the import tree.
- The 896 upper figure does not include two EX-1b rows read in three roles (`commsHub.css:273`, `voiceStudio.css:10`). If your multi-role rule also applies to them, the upper figure is 898.
- The scripts that produced the figures are not in the repository. The results are, along with a cross-check of every figure against the tracking files (`00-cross-check-for-mihret.md`).
