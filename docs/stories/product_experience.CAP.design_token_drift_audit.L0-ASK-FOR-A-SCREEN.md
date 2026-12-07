# product_experience.CAP.design_token_drift_audit.L0-ASK-FOR-A-SCREEN — Design-token drift audit across every styled surface · 0.3 · waiting on the platform

**Waiting on the platform.** The app has the machinery and no screen, or it half does this. Ali owes you a screen or a ruling. You are not blocked on yourself.

This is the fork that was missing. The app has the endpoints for this and nobody built the page, or it does part of the job and whether the part it does is enough is not yours to settle. Either way the next move belongs to Ali, and you are not blocked on yourself.

What you owe is a request that is BUILDABLE, which means naming the screen and the route it would live at, not describing a frustration. Once it is approved Ali builds the page, you test it until it does the job, and only then are you doing this by hand.

For `product_experience.design_token_drift_audit`. Do NOT write a scope sheet for this: a scope sheet argues that something should exist, and most of this already does.

While you wait, start another candidate. Four run in parallel for exactly this reason.

This step belongs to one capability and runs in its place in the path. A later step opened before its predecessor is finished is the thing the path exists to prevent -- say so and go back rather than working ahead.

**Release:** autonomy:R0 · Legacy migration plan (weeks 0–0)
**Owner:** 
**Blocked by:** nothing — you can start this now

## Request: ruling, then a screen (2026-12-07)

The full write-up, with file and line evidence and the paste-ready Tab Board text, is
`artifacts/capability/design-token-drift-audit-across-every-styled-surface/20-what-is-missing.md`.

- **Ruling asked of Ali:** the platform already records `color`, `typography` and `theme` critiques
  and a `consistency_debt` score (`/api/portal/project/visual-review/*`), but its screen
  (`/portal/visual-workspace`) was retired on 2026-07-18. Does that count as the product doing part
  of this audit? If not, this rung doesn't apply and the path goes to L1-BY-HAND.
- **Screen, if yes:** read-only "Design-token drift" at `/admin/product-experience/token-drift`,
  with Aleem given access to read it.
- **Not argued:** that the audit should exist (signed in step 0.2).
- **Filed:** change request `b9701a76-fd5b-4950-b051-88c7ea5673f6`, 3:12 PM CST on 2026-12-07, with the evidence reply at 3:25 PM CST. Ali's ruling is pending.
- **Second candidate:** `product_experience.color_contrast_regression_check`, started 2026-12-07
  (`artifacts/capability/rendered-colour-contrast-regression-check/00-chosen.md`).

## The requirement this satisfies

_No requirement linked._

## How to build it

This story is human work, not a Claude Code build, and it carries no prompt on purpose.

It is research or a conversation with the accountable manager. Record what you find in the story body. Nothing here authorizes an outbound message: do not send an invitation, and do not record a meeting as booked. A capability stays `draft` until the manager has actually reviewed it, and that review is the output of this story.

## Failure paths you must handle


## Acceptance — your stop condition

Tick each box as it genuinely passes. This file is yours — the platform reads
the same criteria out of `.colaberry/progress.json`, which Claude Code keeps in
step (see the managed block in CLAUDE.md). Ticking something you have not
actually met only misleads you.

- [x] A change request exists against this domain naming the screen or the ruling needed, and the route it would live at.
- [x] The request does NOT argue that the capability should exist, because the product already does most of it.
- [x] A second candidate was started while this one waits, so the builder is not idle on a decision that is not theirs.

When every box above is ticked, stop and show the demo.
