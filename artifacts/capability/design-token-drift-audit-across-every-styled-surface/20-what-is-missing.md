# Step 0.3: Waiting on the platform: what is missing

**Domain:** Product Experience & UI/UX (`product_experience`)
**Capability:** `product_experience.design_token_drift_audit`
**Platform story:** `product_experience.CAP.design_token_drift_audit.L0-ASK-FOR-A-SCREEN` (step 0.3)
**Accountable manager:** Mohammed Abdul Aleem · **DRI (whose move this is):** Ali Muwwakkil
**Prepared by:** Mihret Netsereab · **Drafted:** 2026-12-07

**Status: REQUEST FILED, WAITING ON ALI.** Filed on the Tab Board (Enterprise tab) as change request
`b9701a76-fd5b-4950-b051-88c7ea5673f6` at 3:12 PM CST on 2026-12-07, with supporting evidence posted
in its thread at 3:25 PM CST (section 5). This step is not mine to clear: the next move is Ali's.

Labels: **Verified** (read directly, source cited), **Reported** (stated by a person, recorded
elsewhere in this repository), **Proposal** (my request, waiting on Ali).

---

## 1. Why this step applies even though step 0.1 recorded `not_built`

Step 0.1 recorded the front-door answer `not_built` on Ali's word (24 Nov), and that is still true of
the **full** audit: nothing in the product scans the React and CSS source against `tokens.css`.

Reading the platform again on 2026-12-07 found something step 0.1 did not cover: the platform
already has machinery that does **part** of this job, and its screen was taken away. That is the
"half does it, no screen" state this step exists for. I am saying so here rather than quietly
working ahead, as the story asks.

## 2. What the product already has (Verified, platform `origin/main` at `9e496853b`, read 2026-12-07)

| Machinery | Where | What it does for this capability |
|---|---|---|
| Visual-review sessions and critiques, including a `color` critique kind | `backend/src/routes/projectRoutes.ts` (`/api/portal/project/visual-review/*`) | Records colour, typography and theme findings per page route, with severity and lifecycle (open, accepted, resolved) |
| One-shot visual scan | `backend/src/services/visualScanService.ts:1-21` (`POST .../visual-review/session/:id/scan`) | gpt-4o reads a page screenshot and writes 5 to 15 findings; `comprehensive` preset covers colour and spacing |
| UX debt score with a `consistency_debt` dimension | `backend/src/intelligence/systemStateEngine/visual/uxDebtScorer.ts:41-56` | `color`, `typography` and `theme` critiques roll up into one `consistency_debt` number |
| UX debt summary endpoint | `projectRoutes.ts:4093` (`GET /api/portal/project/visual-review/ux-debt`) | Returns the debt score and open / resolved critique counts |
| Frontend hooks | `frontend/src/hooks/useUXDebt.ts`, `useVisualReviewSession.ts` | Still in the tree. **No component imports either one** (`git grep` finds no consumer) |

**The screen that used to sit on top of it is gone.** `/portal/visual-workspace` (the Critique
workspace) was removed from the frontend on 2026-07-18 "so students only ever see the Design E
student platform" (`frontend/src/routes/portalRoutes.tsx:61-66`). The endpoints are also
participant-scoped (`requireParticipant`), so no admin screen can call them as they stand.

## 3. The change request (paste into the Tab Board, Enterprise tab)

**Domain:** `product_experience` · **Kind:** change

**Title:** Ruling + admin screen: design-token drift over the existing visual-review machinery

**Description:**

> Ali, I need a ruling first and then, only if the answer is yes, one screen.
>
> **Ruling.** The platform already records colour, typography and theme critiques per route and
> rolls them into a `consistency_debt` score (`uxDebtScorer.ts`, `/api/portal/project/visual-review/*`).
> Its screen, `/portal/visual-workspace`, was retired on 2026-07-18. Does that machinery count as
> "the product does part of the design-token drift audit"? It's a screenshot critique from gpt-4o,
> so it's judgment, and in Q2/Q1 you said drift detection should hold none.
> - **Yes:** please build the screen below.
> - **No:** then this rung doesn't apply, the path goes from the signed scope sheet to doing it by
>   hand (L1-BY-HAND), and I'll record your ruling on the story.
>
> **Screen (only if yes).** "Design-token drift", read-only, at **`/admin/product-experience/token-drift`**.
> - A list of open critiques of kind `color`, `typography` and `theme`, each with page route,
>   severity and description, filterable by route.
> - The current `consistency_debt` number at the top, with open and resolved counts.
> - No edit, accept or remediation buttons. Nothing on it changes the product.
> - Needs admin-side versions of the `ux-debt` and session-list reads, since today they're
>   participant-only.
>
> **Who reads it:** Aleem. He has an `org_members` row but no `admin_users` row, so he can't open
> an `/admin` page today. That access is part of the ask, or tell me where you'd rather the screen live.
>
> Write-up with file and line evidence:
> `artifacts/capability/design-token-drift-audit-across-every-styled-surface/20-what-is-missing.md`

## 4. What this request does not do

- It does **not** argue that a design-token drift audit should exist. That case was made and signed
  in step 0.2 (scope sheet, Aleem's review 30 Nov 2026). This asks only whether existing machinery
  counts, and for a window onto it.
- It does not ask anyone to judge or replace colours. Ali's concern on 16 Nov ("what good is judging
  50 colors... are we replacing them?", recorded in the platform at
  `backend/src/services/agentDomain/actorRoster.ts:6-14`) is answered by the screen being read-only
  with a named reader.
- It does not ask to restore `/portal/visual-workspace` for students, which would undo Ali's
  2026-07-18 decision.

## 5. Filing record

| Field | Value |
|---|---|
| Change request id | `b9701a76-fd5b-4950-b051-88c7ea5673f6` |
| Filed title | Design-token drift audit: ruling and admin screen request |
| Domain / kind | `product_experience` / `change` |
| Filed on | 3:12 PM CST on 2026-12-07 |
| Evidence reply | Posted in the request thread at 3:25 PM CST on 2026-12-07: source links pinned to platform commit `9e496853bf3183a231c50d3803719d37d838d83d`, covering the critique kinds, `consistency_debt` scoring, the scan and UX-debt endpoints, the retired screen, participant-only access, Aleem's missing admin login and Ali's 16 Nov concern |
| Status | `submitted`; turn: approver (Ali) |
| Ali's ruling | _Pending. Nothing has been built and nothing will be until he rules._ |

**How the id was confirmed.** The Brief page opened locally at `127.0.0.1:60690/p/34a4f218...`. That
hex string is the address of the local page, not the request. The page's own request record carries
`"id": "b9701a76-fd5b-4950-b051-88c7ea5673f6"`, which matches the platform's change-request key
(`id UUID PRIMARY KEY` in `backend/src/db/ensureAgentDomainChangeRequestSchema.ts:114`). The filed
text was compared with section 3: it names the same ruling and the route
`/admin/product-experience/token-drift`, and does not argue that the audit should exist.

## 6. While this waits: second candidate started

Per the story, a second candidate is started rather than waiting on a decision that is not mine:
**`product_experience.color_contrast_regression_check`** (Rendered colour-contrast regression
check), the next one in Ali's own order (`docs/discovery/04-manager-interview.md`, Q1). Its step 0.1
file is `artifacts/capability/rendered-colour-contrast-regression-check/00-chosen.md`, started
2026-12-07, with the front-door answer still pending.
