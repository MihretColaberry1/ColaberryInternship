# Proposed Basecamp message (draft, not sent)

To: Mohammed Abdul Aleem
Subject: Design-token drift audit: review package and decisions needed

---

Hi Aleem,

The design-token drift audit is ready for your review. Everything is still on 48fb4906, the same commit as your 26 December rulings.

Where it stands:

- Confirmed colour drift is 838, or 821 without EX-1c. That's your baseline of 671, plus 150 from the 465 rows and 17 from the EX-1c fallbacks that actually paint.
- The ratcheted line is 2,887 and all lines total 3,954.
- The gaps-first list has 1,726 rows. 1,631 of them need a token that doesn't exist yet.
- Of the 38 exact substitution candidates, 15 are safe to patch. The other 23 would change how pages look in dark mode or in areas kept light on purpose, so I've held them. The patch is a candidate only. Nothing has been applied.

I need your decisions on these:

1. Multi-role declarations. Does your EX-1a rule apply only when an equal token exists, or to every multi-role declaration? This moves confirmed drift from 838 to 896, or 898 if it also covers two EX-1b rows.
2. The 21 "unapplied in light" declarations: keep them on the ratcheted line or move them?
3. Near versus gap when the only close token is outside the role family (41 rows).
4. EX-1c scope, and the occurrence inside a code comment.
5. Whether the design system should add translucent tokens, status-colour tokens, and a D3 family for fill, stroke and chart.
6. What to do with the 23 held patch entries, and whether to approve the 15 safe ones.
7. Your sign-off on the final figure once these are settled.

The decision document explains what each answer would change. Across all of them, confirmed drift ranges from 820 to 896 (898 with those two EX-1b rows). I haven't decided any of them for you.

The package is in `docs/evidence/design-token-drift-audit/review-package-2026-12-31/`: a short summary, the full evidence report, the decision requests, this message, and a cross-check of all 47 figures. The candidate patch, its review notes and the gaps list are in the folder above it. [GitHub link to add once pushed]

A few limits to know. The patch was checked against the code, but not rendered in a browser, and TypeScript checking wasn't run. The scripts that produced the figures aren't in the repo, but the cross-check lets you verify every figure from the files.

Thanks, Aleem.

Mihret
