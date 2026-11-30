# product_experience.CAP.design_token_drift_audit.L0-SCOPE-SHEET — Design-token drift audit across every styled surface · 0.2 · write the scope sheet

**Write the scope sheet.** The product cannot do this at all. Before anybody builds anything, write down what the thing is, who acts on its output, and what number would say it worked.

The front door said the product cannot do this. That is the ONLY state that is a build request, and it is also the state where the most expensive mistake is available: arguing for a tool nobody can tell whether worked.

So the scope sheet answers three questions before anybody writes code:

1. **Who acts on the output.** A person, by name, in the people record's own spelling. Not a role, not "the team".
2. **What number decides it worked.** One threshold, stated so somebody else could check it.
3. **What the system already records that would produce that number.** If nothing does, the measurement is part of the build, not an afterthought.

For `product_experience.design_token_drift_audit`. If you cannot answer the third question, say so plainly here rather than inventing a metric that happens to be available.

This step belongs to one capability and runs in its place in the path. A later step opened before its predecessor is finished is the thing the path exists to prevent -- say so and go back rather than working ahead.

**Release:** autonomy:R0 · Legacy migration plan (weeks 0–0)
**Owner:** 
**Blocked by:** nothing — you can start this now

## Scope Sheet — Design-Token Drift Audit

### 1. Who acts on the output?

Mohammed Abdul Aleem is the named accountable human who will review the audit results and decide what action should follow.

### 2. What number decides whether the capability worked?

**Success threshold: 100% audit coverage of the agreed in-scope styled surfaces.**

**Definition of an in-scope styled surface:**

A styled application page or component included in the approved audit scope, where design-system tokens such as colors, typography, spacing, and other applicable styling values are implemented.

Every agreed in-scope styled surface must receive a recorded audit result identifying whether it conforms to the approved Colaberry Design System or contains design-token drift.

For each detected mismatch, the report should identify:
- The affected source file and location.
- The actual implementation value.
- The expected design-system token.
- The proposed correction.


### 3. What does the system already record?

The existing product does not currently provide a persistent record of design-token audit coverage or drift results.

Therefore, recording audit coverage must be included in the future capability implementation. No existing measurement is assumed to be available.

### Related UX inspection context

Aleem's UX audit instructions include spacing and layout review. This will inform the spacing-related portion of this capability, particularly inconsistent margins, padding, and spacing values that do not follow the approved design-system tokens.

**Design-system reference:** Colaberry-DS-School-Final.


## Manager Review — Aleem

**Reviewer:** Mohammed Abdul Aleem

**Review date:** November 30, 2026

**Review outcome:** Aleem reviewed the scope-sheet decisions and confirmed that they look good. He confirmed that the six UX tasks are the objectives and Ali's ladder is the framework for developing the agent.

### Confirmed UX audit structure

**Stage 1 — Combined review (one pass)**
- Heuristic analysis.
- Information architecture and hierarchy.
- Senior UX writing review.

**Stage 2 — Spacing and layout**

**Stage 3 — Responsive and cross-browser testing**
- Establish automated breakpoint tests.
- Identify and fix a specific CSS layout or overflow issue.
- Give particular attention to mobile responsiveness, as over 95% of users access the platform through mobile devices.

**Stage 4 — Usability testing**

**Additional direction:** Aleem confirmed that the current approach is consistent with his expectations and instructed me to proceed with this structure.

**Review evidence:** Aleem's written email response dated November 30, 2026.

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

- [x] The scope sheet names the person who will act on the output, by name rather than by role.
- [x] It states one threshold that decides whether the capability worked.
- [x] It names what the system already records that would produce that number, or says plainly that nothing does and that the measurement is part of the build.



When every box above is ticked, stop and show the demo.
