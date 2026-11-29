# Step 0.1: Capability Selection

**Domain:** Product Experience & UI/UX (`product_experience`)
**Capability:** `product_experience.design_token_drift_audit`
**Capability title:** Design-token drift audit across every styled surface
**Accountable manager:** Mohammed Abdul Aleem · **DRI:** Ali Muwwakkil
**Prepared by:** Mihret Netsereab · **Draft prepared:** 2026-11-24
**Platform story:** `product_experience.CAP.design_token_drift_audit.L0-CHOOSE` (step 0.1, "Pick one from the list")

**Status: DOCUMENTATION COMPLETE – FINAL VERIFICATION PENDING.** The capability selection, source, selection rationale, and preliminary front-door classification have been documented. Ali's clarification confirms that the board contains 25 capability records and that the selected capability is classified as `not_built`. Evidence screenshots E11 and E12 have been added and recorded. The three acceptance criteria are documented, with the front-door result based on Ali's confirmation rather than an independent product test. Final review and progress.json verification remain. Step 0.2 has not been started.

| Step 0.1 acceptance criterion | Status |
|---|---|
| One capability was selected from the Product Experience board, and its source is recorded. | **Documented.** Selected capability and source label `owner` (Ali) recorded in Sections 1 and 2. |
| The choice is written down with one paragraph explaining why this capability comes first. | **Documented.** Recorded in Section 3. |
| The capability's product front-door answer is recorded using the platform classification. | **Reported.** `not_built`, based on Ali's clarification, recorded in Sections 4 and 6. |

Labels used below: **Verified** (checked directly by the preparer, with source cited), **Reported** (stated by someone, original not in this repository), **Pending** (not yet done), and **Awaiting confirmation** (needs an answer from Ali or Aleem).
---

## 1. Capability Selection

| Field | Value |
|---|---|
| Capability ID | `product_experience.design_token_drift_audit` |
| Title | Design-token drift audit across every styled surface |
| Business outcome (capability record) | "One list of every place the UI paints a colour or spacing value outside the token contract, so brand drift is a measured number that can be driven down instead of an impression." |
| Built today (capability record) | `absent` |
| Artifact folder | `artifacts/capability/design-token-drift-audit-across-every-styled-surface/` |

**How the folder name was chosen (Verified).** `docs/agent/capability.md` and
`docs/agent/README.md` prescribe `artifacts/capability/{slug}/00-chosen.md`, where `{slug}` "is the
candidate, lower-cased with dashes". The platform builds the slug with `slugFor()` in
`backend/src/services/agentDomain/candidateFlow.ts:57-62`: lower-case the title, replace every run
of other characters with one dash, trim dashes, cap at 60 characters. Applied to the capability
title above, that gives `design-token-drift-audit-across-every-styled-surface` (52 characters).

**Assumption to confirm:** the candidate's title on the list will match the capability title. If it
differs, the folder is renamed. The platform's checklist accepts any single folder name in the
`{slug}` position (`builderPathChecklist.ts:54-68`), so the file is found either way, but it should
still match the candidate.

**Related definition (not evidence of product behaviour).** The capability's R0 audit definition is
`docs/definitions/design_token_drift_audit.R0.md`. Aleem signed its scope and exceptions in two
written, dated comments on PR #2 (13 and 17 November 2026; links in section 7). That definition says
what the audit must check. It does not show that the product can perform it.

## 2. Source of Selection

**Selection source: `owner` (Ali Muwwakkil).**

Ali Muwwakkil (DRI and capability owner) assigned the Design-Token Drift Audit as my first capability and instructed me to complete Step 0.1. His assignment email was received on 23 November 2026.

**Clarification received on 24 November 2026:**

Ali confirmed that the Product Experience domain has 25 capability records, not four candidates. The earlier reference to four candidates resulted from two different concepts being mixed together: the four autonomy steps and the capability records.

Ali confirmed that:
- The capability list contains 25 records on the Product Experience board.
- Each record includes its capability name, source, implementation state and autonomy information.
- `product_experience.design_token_drift_audit` is the recommended first capability.
- The capability is classified as `existing_application`, with implementation state `absent`.
- The capability's technical source is `frontend/src/styles/tokens.css` and the no-hardcoded-colour rule in `frontend/CLAUDE.md`, measured against the actual React and CSS source.

**Selection decision:** I retained the Design-Token Drift Audit as my first capability, following Ali's recommendation and assignment.

**Evidence:**
- Ali's assignment email, 23 November 2026.
- Ali's clarification email, 24 November 2026.
- Product Experience board containing the 25 capability records.
- Platform capability record: `product_experience.design_token_drift_audit`.

## 3. Why This Capability Comes First

I selected the Design-token drift audit across every styled surface (`product_experience.design_token_drift_audit`) as my first capability because it addresses a clearly identifiable problem: maintaining consistent use of approved design tokens across the platform's styled surfaces. Ali Muwwakkil recommended this capability as the first priority and assigned it to me for Step 0.1. Its technical foundation is documented in `frontend/src/styles/tokens.css` and the no-hardcoded-colour rule in `frontend/CLAUDE.md`, measured against the actual React and CSS source. I chose this capability because it provides a practical and measurable starting point for identifying design-token inconsistencies. The October 9 investigation recorded 4,492 hex colour literals in TSX files, 1,778 in CSS outside tokens.css, 488 rgb()/rgba() values, and 8,219 inline-style occurrences. These findings demonstrate the need for a structured inventory and human review. Its proposed workflow is controlled: the audit identifies violations and prepares proposed changes, while a human reviews and approves them. This makes it a suitable starting point for developing the capability through the autonomy ladder. The product front-door classification is `not_built`, because Ali confirmed that the audit functionality has not yet been implemented.

**Supporting context (Reported and Verified, as marked):**
- Ali recommended building this audit first, on the admin portal (Reported; recorded in
  `docs/discovery/04-manager-interview.md:276`).
- Aleem has signed the audit's scope and exception list (Verified on GitHub; section 7, E10).

**Comparison note:** Ali clarified that the Product Experience board contains 25 capability records, not four. I selected this capability based on his recommendation, its measurable scope, and its documented human-reviewed workflow. I have not established that the other 24 capabilities depend on this one or completed a comparative ranking of all 25.

## 4. Product Front-Door Investigation

**What the front door is (Verified, platform code).** The platform answers the front-door question
in `backend/src/services/agentDomain/productFeatureCatalog.ts`, read at platform commit `48df9c7c`
(8:35 AM CST on 2026-11-24):
- The file describes itself as a hand-written list of "what the PRODUCT can already do", each entry
  carrying the route file behind it and the date it was checked.
- The four answers are defined at lines 42-51: `in_app` (the feature works and there is a screen),
  `partly` (it exists, and whether an agent may use it needs a ruling), `api_only` (the platform has
  the endpoint but no screen) and `not_built` (a genuine build request).
- The catalog holds **17 entries across all domains**. **One** is in `product_experience`:
  `product_experience.case_study.studio` ("Build a case study", `in_app`, route
  `/admin/case-studies`, verified 2026-11-17). It matches the phrases "case study" and "case
  studies".
- `answerFrontDoor()` (line 571) matches literally. When no entry matches, it returns `not_built`
  and routes to a scope sheet (lines 597-604). The file itself says that when it is unsure it
  answers `not_built`, with Ali as the backstop (lines 562-564).

**What this does and does not establish.** This is a reading of the platform's code, not a recorded
front-door run. It describes how the front door would treat this candidate. It is not the answer
step 0.1 asks for, and it is not proof that the product cannot do the audit: the catalog is
hand-curated, and something missing from it has not necessarily been checked.

**Front-door investigation (Verified through Ali's clarification and Product Experience board inspection).**

The Product Experience board is available at:
- https://enterprise.colaberry.ai/portal/projects
- https://enterprise.colaberry.ai/portal/today

Ali clarified on 24 November 2026 that these are the correct application paths and that I should not substitute another application.

I inspected the Product Experience build and located the 25 capability records. The selected capability, `product_experience.design_token_drift_audit`, has the following recorded information:

- Classification: `existing_application`
- Implementation state: `absent`
- Starting autonomy: `autonomy:R0`
- Recommended first capability: confirmed by Ali Muwwakkil.

**Front-door result: `not_built`.**

Ali explicitly confirmed that the answer is absent and that the design-token drift audit functionality has not been built yet. This corresponds to `not_built` in the four front-door classifications defined by the platform.

The existence of design tokens, technical scanning rules, and other quality-assurance tools does not mean that the complete design-token drift audit already exists as a working product feature.

**Clarification about the earlier 404:** The initial Enterprise Portal link returned a 404 because the supplied address did not have a page behind it. Ali subsequently provided the correct board and portal paths. This was an incorrect-path issue, not evidence that another application should be used.

**Evidence:** Ali's clarification email dated 24 November 2026 and the inspected Product Experience board showing the selected capability record.

## 5. Existing Functionality

This section separates what exists from what is missing. None of it decides the front-door answer.

**Published Colaberry Design System (E01, E02, E06).**

| Item | Exists | Not shown |
|---|---|---|
| Colour foundations: Cherry Red, Leaf Green and Berry Blue palettes, neutrals, semantic colour tokens and data-visualisation palettes (E01) | Documented on the published site | Any automated scanning of other application pages |
| Spacing and radius: a 4 px base grid, spacing from 4 px to 96 px, radius from xs to pill, elevation and shadow examples (E02) | Documented on the published site | Any automated detection of inconsistent spacing in application source files |
| Design-system documentation, tokens, components and accessibility information (E06) | The live site is accessible | That the published Design System is the Enterprise Portal, or that it audits the platform |

**Design-system repository `aleemcolaberry/Colaberry-DS-School-Final` (E05, Verified read-only at
commit `13b17e5c`, merged 10:08 AM CST on 2026-11-20).**

| Item | State | Where |
|---|---|---|
| Approved design tokens | **Exists** | `tokens/*.css`; `tokens.json`; spacing scale at `tokens/spacing.css:8-21` |
| Static lint gate for the design system's own HTML and CSS | **Exists, passed CI** on 2026-11-20 (step 3 of the deploy workflow) | `_lint.mjs`; rules in `scraps/rwd-lint.html`; `.github/workflows/deploy.yml:27-30` |
| Hard-coded colour detection | **Partial:** raw colour on the `color:` (text) property only, in the design system's own pages | `scraps/rwd-lint.html:128-134` |
| Spacing violation detection | **Not implemented** | No spacing-scale rule in `scraps/rwd-lint.html` |
| Responsive gate (19 widths, headless Chromium) | **Exists; latest CI run failed** (2026-11-20); cause not verified | `_sweep.mjs`; `deploy.yml:32-38` |
| oxlint adherence rules ("Raw hex color", "Raw px value") | **Configured, not run** by any script or workflow | `_adherence.oxlintrc.json:46, 50` |
| Design-token drift report | **None found** | `AUDIT.md` is a hand-written audit log of the design system's own pages |
| Checks on the platform's React/TSX frontend | **Not shown.** The lint reads the design system's own `.html` pages and the CSS files on its list; no tool reads `.tsx`/`.jsx` files or the platform repository | `_lint.mjs:22-31, 50`; file list at `scraps/rwd-lint.html:13-22` |

**Platform (Verified at platform commit `c96f6a68`, 2026-10-30, during the R0 investigation).**

| Item | State |
|---|---|
| `frontend/src/components/caseStudy/__tests__/caseStudyTokens.test.ts` | A test that checks token names in the case-study module only. It is not a product feature and has no screen. |
| A design-token drift audit for the admin portal | **Not found** | No complete audit feature was found during the R0 investigation. Ali subsequently confirmed that the functionality is absent from the product (Section 4). |

**This repository (not the product).** `review/review-page.mjs` is a local, review-only prototype
from 31 October 2026. It reviews one page file for hard-coded hex values. It is documented in
`docs/DESIGN-REVIEW-DEMO.md` as "Not the Product Experience agent", and it is not part of the product.

## 6. Preliminary Classification

**Classification: not_built.** Ali Muwwakkil confirmed on 24 November 2026 that the design-token drift audit functionality is absent from the product and nothing has been built yet. This is based on Ali's confirmation, not an independent product test.

| Value | What it would mean here | What would be needed to record it |
|---|---|---|
| `in_app` | The product already has a working screen that produces this audit | The feature and its route, seen working |
| `partly` | The product has it, and an agent's use needs a ruling | The feature, its route, and the ruling needed |
| `api_only` | The platform has the machinery but no screen over it | The endpoint, and the page the screen belongs on |
| `not_built` | Nothing in the product does this; it becomes a build request | A front-door run that finds no matching feature |

**Evidence and remaining limitations:**

1. Ali confirmed the capability selection and recommended the Design-Token Drift Audit as the first capability.
2. The Product Experience board contains 25 capability records, and the selected capability is recorded as `existing_application` with implementation state `absent`.
3. Ali confirmed that the product does not currently provide the complete design-token drift audit functionality. The classification is therefore `not_built`.
4. The Accessibility (E03) and Components inspections remain outstanding as supporting evidence about existing functionality. They should not be presented as completed inspections.
5. The classification records the current product state; it does not authorize implementation or changes to the product.

## 7. Evidence Register

Screenshots live in `evidence/` next to this file and are referenced by relative path. A file marked
**to be added** has not been placed in the folder yet.

| ID | Evidence | File | What it shows | What it does not show | Status |
|---|---|---|---|---|---|
| E01 | Color Foundations (published Design System) | `evidence/E01-color-foundations.png` | The approved palettes, neutrals, semantic tokens and dataviz palettes | Any scanning of other application pages | To be added |
| E02 | Spacing & Radius (published Design System) | `evidence/E02-spacing-and-radius.png` | The 4 px grid, spacing 4 to 96 px, radius scale, elevation | Any detection of inconsistent spacing in source files | To be added |
| E03 | Accessibility (published Design System) | `evidence/E03-accessibility.png` | To be recorded once inspected | To be recorded | Pending inspection |
| E04 | Enterprise Portal inspection | `evidence/E04-enterprise-portal-404.png` | The 404 returned by the supplied link | That the enterprise application lacks the capability | To be added |
| E05 | GitHub technical investigation (`Colaberry-DS-School-Final` at `13b17e5c`) | Text findings in section 5; optional `evidence/E05-ds-repo-ci-run.png` | What the design-system repository's tools do and do not do | Anything about the platform's own frontend | Findings recorded; screenshot optional |
| E06 | Published Design System overview | `evidence/E06-published-design-system-overview.png` | That the live documentation site is accessible | That it is the Enterprise Portal or audits the platform | To be added |
| E07 | Ali's assignment email (9:20 AM CST, 2026-11-23) | `evidence/E07-ali-assignment-email-2026-11-23.png` | Who assigned the Design-Token Drift Audit and instructed me to complete Step 0.1 | The subsequent clarification about the 25 capability records | To be added |
| E08 | Product Experience board capability records | `evidence/E08-board-capability-card.png` | The 25 capability records and the selected Design-Token Drift Audit record, including its implementation state | Whether the complete audit functionality is available in the product | To be added |
| E09 | Platform front-door code | `backend/src/services/agentDomain/productFeatureCatalog.ts` at platform `48df9c7c` (lines 42-51, 210-223, 562-604) | How the front door decides, and the domain's one catalog entry | A recorded front-door answer for this candidate | Recorded (section 4) |
| E10 | Aleem's sign-off of the R0 scope and exceptions | https://github.com/MihretColaberry1/ColaberryInternship/pull/2#issuecomment-6850977052 (13 Nov) and https://github.com/MihretColaberry1/ColaberryInternship/pull/2#issuecomment-6948682312 (17 Nov) | The signed rules for the audit | That the product can perform the audit | Recorded |
| E11 | Ali's clarification email (2026-11-24) | `evidence/E11-ali-clarification-2026-11-24.png` | Confirmation that the board contains 25 capability records, the selected capability is recommended first, and its implementation state is absent | Recorded |
| E12 | Product Experience board inspection | `evidence/E12-product-experience-board-inspection.png` | Inspection of the Product Experience build and its 25 capability records | The Product Experience board's 25 capability records, including the selected Design-Token Drift Audit's classification and implementation state. | Recorded |

Images, once added:

![E01 – Color Foundations](evidence/E01-color-foundations.png)
![E02 – Spacing & Radius](evidence/E02-spacing-and-radius.png)
![E03 – Accessibility](evidence/E03-accessibility.png)
![E04 – Enterprise Portal inspection](evidence/E04-enterprise-portal-404.png)
![E06 – Published Design System overview](evidence/E06-published-design-system-overview.png)
![E07 – Ali's assignment email](evidence/E07-ali-assignment-email-2026-11-23.png)
![E08 – Board capability card](evidence/E08-board-capability-card.png)
![E11 - Ali's clarification email](evidence/E11-ali-clarification-2026-11-24.png)
![E12 - Product Experience board inspection](evidence/E12-product-experience-board-inspection.png)

**Before any screenshot is added:** this repository is public. Each image must be checked for
personal or confidential details (email addresses, phone numbers, street addresses, access tokens)
before it is committed.

## 8. Resolved and Outstanding Questions

### Resolved clarifications

| # | Question | Answer and evidence |
|---|---|---|
| Q1 | Where is the four-candidate list? | Ali clarified on 24 November 2026 that there are 25 capability records, not four. The four referred to autonomy steps, not capabilities. The selected capability is `product_experience.design_token_drift_audit`. Source: Ali's clarification email and Product Experience board. |
| Q2 | Which product front door should be used? | Ali confirmed the correct application paths: the board is `https://enterprise.colaberry.ai/portal/projects` and the portal is `https://enterprise.colaberry.ai/portal/today`. No substitute application should be used. |
| Q3 | Why did the supplied Enterprise Portal link return 404? | Ali clarified that the original address had no page behind it and supplied the correct paths. The earlier 404 was an incorrect-path issue, not evidence that the capability was unavailable. |
| Q4 | Is the slug `design-token-drift-audit-across-every-styled-surface` correct? | The folder name matches the capability title and the prescribed slug format in `docs/agent/capability.md` and `docs/agent/README.md`. | Verified |

### Outstanding questions

| # | Question | Who can answer | Why it matters |
|---|---|---|---|
| Q5 | Is the R0 sign-off record on `main` consistent with Aleem's signed PR comments? | Aleem | Keeps the definition consistent with its approval record. |
| Q6 | When will the Accessibility (E03) and Components inspections be completed? | Preparer | Completes the existing-functionality evidence. |

## 9. Conclusion

The capability `product_experience.design_token_drift_audit` has been assigned by Ali Muwwakkil and selected as the first capability for the Product Experience & UI/UX domain.

Step 0.1 has been documented using Ali's written clarification and the Product Experience board inspection. The board contains 25 capability records, not four. The selected capability's source, selection rationale, and existing implementation state have been recorded in Sections 2, 3, and 4.

The existing design-system foundations and quality-assurance tools are documented in Section 5. However, these existing resources do not constitute a completed design-token drift audit across the platform's styled surfaces.

**Front-door classification: `not_built`.** Ali confirmed that the complete design-token drift audit functionality has not yet been implemented.

The audit's proposed workflow is human-reviewed: it identifies violations and prepares proposed changes, while a human reviews and approves them. No implementation or product changes are authorized by this selection.

**Remaining work:**
1. E11 and E12 evidence screenshots have been added and recorded in the Evidence Register.
2. Q5 (R0 sign-off consistency) remains subject to verification.
3. Q6 (Accessibility and Components inspections) remains supporting evidence work.
4. Complete the final documentation review and verify the Step 0.1 acceptance criteria before updating progress.json.

Step 0.2 (the scope sheet) has not been started and must wait until Step 0.1 is finalized.