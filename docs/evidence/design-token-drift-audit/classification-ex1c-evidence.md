# Workstream B: EX-1c evidence (80 fallback occurrences)

Baseline: platform commit `48fb4906`, read-only clone. New tracking table: `classification-ex1c-48fb4906.csv` (80 rows).
**Evidence only. No outcome, rule reference or decided-by is written.** The 465-row table, the L1 files and the
substitution patch are unchanged.

## Rule that applies

Aleem, 26 December, EX-1c: "A name declared nowhere means the fallback always paints, so it is a finding. A name
declared in scope is checked per use site. Bootstrap names are report only. List all 80 occurrences, not three samples
per pair." Painting literals are classified under R0 by the role at the use site.

## How the 80 were found

L1 kept only up to three sample sites per pair (`independent-outputs.json`, 38 pairs, 80 occurrences). Every site was
re-found in the source: all `var(--name, literal)` uses of the 38 pairs, matched by normalised colour. The result
matches L1 for every pair, in occurrences and in files, and contains every L1 sample. Five sites outside the L1 scope
were left out, as L1 left them out: `components/portal/producerStripStyles.ts` (portal only, `--surface-default`) and
four in `pages/publicV2/*.css` (public site, `--surface-raised`).

## Categories

| Category | Occurrences | Fallback paints? |
|---|---|---|
| declared nowhere | 36 | yes, always |
| declared, not in scope | 18 | yes |
| declared, in scope | 16 | no |
| Bootstrap | 9 | no (Bootstrap defines it; not verifiable in the clone) |
| in a comment | 1 | no |

**How "in scope" was decided.** For each declared name, every declaration (CSS and JS inline style) was listed and the
render tree followed from the use site up to the page:
- `--gps-line`: **in scope**. BuildEvidence (BuildArtifactCards, RepoFileCards) and StageDetail (StageBlueprint) render as {center} inside StudioShell <div className="gps"> (line 215); no portal; .gps declares the name.
- `--muted`: **not in scope**. orchestration studio panels under .orch-engine; declared only in .oc, .cc, .wf, .as, .rt, .cm-scope, .rfx, .pwk, .gck, .te-shell, none of which wrap them.
- `--line`: **not in scope**. orchestration studio (PresentationStudioPanel, ShowcaseReviewQueue in ExperienceStudioTab under .orch-engine); no ancestor declares --line (.orch-engine declares only --orch-*).
- `--adv2-warn`: **in scope**. AgentOverviewV2 and its parts render only inside AgentDetailLayout (.adv2-page), which declares the name.
- `--adv2-ok`: **in scope**. AgentOverviewV2WorkExplained renders only inside AgentDetailLayout (.adv2-page), which declares the name (agentDetailV2.css).
- `--adv2-bad`: **in scope**. AgentOverviewV2WorkExplained renders only inside AgentDetailLayout (.adv2-page), which declares the name.
- `--accent`: **not in scope**. .tl-de .cb-link (CardBody, in TimelineCard, CardDetailBody, RuntimeWorkspace); no ancestor declares --accent (declared only in .ba-render, .plc-render, .cp-room, .cdesk, .gck, .cbv2-shell and the DeliveryShell/ClientPortal brand themes, none of which wrap CardBody).
- `--surface`: **not in scope**. .cr-preview (CareerReviewPage, admin); declared only in .cm-scope, .pwk, .gck, .te-shell.
- `--berry-soft`: **not in scope**. .aint-qrow.on (admin internship page); declared only in .cc, .wf, .as, .rt, none of which wrap it.
- `--line-soft`: **not in scope**. PresentationStudioPanel under .orch-engine; declared only in .cc, .wf, .as, .rt.
- `--gps-warn-soft`: **in scope**. .gps-needchip is used only in DraftVersions, rendered as {center} inside StudioShell .gps; .gps declares the name.

**Limit of the evidence:** scope comes from the render tree at 48fb4906. Other render paths (a component reused
somewhere not found) are not verified; every row says so. Bootstrap is not installed in the clone, so its definitions
of the `--bs-*` names are not verified there.

## Per-occurrence evidence

| # | Site | Name | Fallback | Category | Role | Equal tokens in role | Nearest (ΔE) | R0 result | Recommendation only |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `pages/portal/projects/proposalStudio/BuildArtifactCards.tsx:72` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 2 | `pages/portal/projects/proposalStudio/BuildArtifactCards.tsx:118` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 3 | `pages/portal/projects/proposalStudio/BuildArtifactCards.tsx:196` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 4 | `pages/portal/projects/proposalStudio/BuildArtifactCards.tsx:202` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 5 | `pages/portal/projects/proposalStudio/BuildArtifactCards.tsx:205` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 6 | `pages/portal/projects/proposalStudio/BuildArtifactCards.tsx:212` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 7 | `pages/portal/projects/proposalStudio/RepoFileCards.tsx:47` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 8 | `pages/portal/projects/proposalStudio/RepoFileCards.tsx:119` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 9 | `pages/portal/projects/proposalStudio/RepoFileCards.tsx:123` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 10 | `pages/portal/projects/proposalStudio/RepoFileCards.tsx:130` | `--gps-line` | `#E2E8F2` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 11 | `pages/admin/orchestration/studio/ShowcaseReviewQueue.tsx:115` | `--muted` | `#667085` | declared, not in scope | text | text: (none) | `--color-muted` (10.17) | gap | gap |
| 12 | `pages/admin/orchestration/studio/ShowcaseReviewQueue.tsx:126` | `--muted` | `#667085` | declared, not in scope | text | text: (none) | `--color-muted` (10.17) | gap | gap |
| 13 | `pages/admin/orchestration/studio/ShowcaseReviewQueue.tsx:164` | `--muted` | `#667085` | declared, not in scope | text | text: (none) | `--color-muted` (10.17) | gap | gap |
| 14 | `pages/admin/orchestration/studio/ShowcaseReviewQueue.tsx:165` | `--muted` | `#667085` | declared, not in scope | text | text: (none) | `--color-muted` (10.17) | gap | gap |
| 15 | `pages/admin/orchestration/studio/ShowcaseReviewQueue.tsx:166` | `--muted` | `#667085` | declared, not in scope | text | text: (none) | `--color-muted` (10.17) | gap | gap |
| 16 | `pages/admin/orchestration/studio/ShowcaseReviewQueue.tsx:169` | `--muted` | `#667085` | declared, not in scope | text | text: (none) | `--color-muted` (10.17) | gap | gap |
| 17 | `pages/admin/live/studioSetup.css:154` | `--surface-default` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 18 | `pages/admin/live/studioSetup.css:192` | `--surface-default` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 19 | `pages/admin/live/studioSetup.css:206` | `--surface-default` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 20 | `pages/admin/live/studioSetup.css:239` | `--surface-default` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 21 | `pages/admin/live/studioSetup.css:264` | `--surface-default` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 22 | `pages/admin/orchestration/studio/PresentationStudioPanel.tsx:187` | `--muted` | `#5B6B7C` | declared, not in scope | text | text: (none) | `--berry-hover` (9.31) | gap | gap |
| 23 | `pages/admin/orchestration/studio/PresentationStudioPanel.tsx:219` | `--muted` | `#5B6B7C` | declared, not in scope | text | text: (none) | `--berry-hover` (9.31) | gap | gap |
| 24 | `pages/admin/orchestration/studio/PresentationStudioPanel.tsx:240` | `--muted` | `#5B6B7C` | declared, not in scope | text | text: (none) | `--berry-hover` (9.31) | gap | gap |
| 25 | `pages/admin/orchestration/studio/PresentationStudioPanel.tsx:293` | `--muted` | `#5B6B7C` | declared, not in scope | text | text: (none) | `--berry-hover` (9.31) | gap | gap |
| 26 | `pages/admin/orchestration/studio/PresentationStudioPanel.tsx:315` | `--muted` | `#5B6B7C` | declared, not in scope | text | text: (none) | `--berry-hover` (9.31) | gap | gap |
| 27 | `components/timeline/timeline.css:512` | `--tl-mut` | `#6B7280` | declared nowhere | border; text | border: (none); text: (none) | `--color-muted` (7.68) | gap | gap |
| 28 | `components/timeline/timeline.css:525` | `--tl-mut` | `#6B7280` | declared nowhere | text | text: (none) | `--color-muted` (7.68) | gap | gap |
| 29 | `components/timeline/timeline.css:559` | `--tl-mut` | `#6B7280` | declared nowhere | text | text: (none) | `--color-muted` (7.68) | gap | gap |
| 30 | `components/timeline/timeline.css:574` | `--tl-mut` | `#6B7280` | declared nowhere | text | text: (none) | `--color-muted` (7.68) | gap | gap |
| 31 | `components/timeline/timeline.css:527` | `--tl-faint` | `#9AA0AA` | declared nowhere | text | text: (none) | `--track-other` (1.26) | near | gap |
| 32 | `components/timeline/timeline.css:529` | `--tl-faint` | `#9AA0AA` | declared nowhere | text | text: (none) | `--track-other` (1.26) | near | gap |
| 33 | `components/timeline/timeline.css:553` | `--tl-faint` | `#9AA0AA` | declared nowhere | text | text: (none) | `--track-other` (1.26) | near | gap |
| 34 | `components/timeline/timeline.css:572` | `--tl-faint` | `#9AA0AA` | declared nowhere | text | text: (none) | `--track-other` (1.26) | near | gap |
| 35 | `components/admin/campaigns/journey/JourneyInsightRail.tsx:58` | `--surface-raised` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 36 | `components/admin/campaigns/journey/OutreachJourneyFlow.tsx:349` | `--surface-raised` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 37 | `components/admin/visitors/VisitorSankeyFlow.tsx:478` | `--surface-raised` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 38 | `components/timeline/timeline.css:544` | `--tl-sunk` | `#EEF0F4` | declared nowhere | background | background: (none) | `--heat-0` (0.52) | near | gap |
| 39 | `components/timeline/timeline.css:559` | `--tl-sunk` | `#EEF0F4` | declared nowhere | background | background: (none) | `--heat-0` (0.52) | near | gap |
| 40 | `components/timeline/timeline.css:568` | `--tl-sunk` | `#EEF0F4` | declared nowhere | background | background: (none) | `--heat-0` (0.52) | near | gap |
| 41 | `pages/admin/orchestration/studio/PresentationStudioPanel.tsx:185` | `--line` | `#E3E8EF` | declared, not in scope | border | border: (none) | `--heat-0` (2.46) | gap | gap |
| 42 | `pages/admin/orchestration/studio/PresentationStudioPanel.tsx:282` | `--line` | `#E3E8EF` | declared, not in scope | border | border: (none) | `--heat-0` (2.46) | gap | gap |
| 43 | `pages/admin/orchestration/studio/ShowcaseReviewQueue.tsx:136` | `--line` | `#E3E8EF` | declared, not in scope | border | border: (none) | `--heat-0` (2.46) | gap | gap |
| 44 | `components/admin/ClassKitModal.tsx:170` | `--bs-secondary-color` | `#6C757D` | Bootstrap |  |  |  |  | report only |
| 45 | `components/admin/ClassKitModal.tsx:206` | `--bs-secondary-color` | `#6C757D` | Bootstrap |  |  |  |  | report only |
| 46 | `components/admin/agentDetailV2/AgentOverviewV2BuilderAgreements.tsx:176` | `--adv2-warn` | `#9A6700` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 47 | `components/admin/agentDetailV2/AgentOverviewV2WorkExplained.tsx:109` | `--adv2-warn` | `#9A6700` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 48 | `components/admin/internship/SpokenIntake.tsx:198` | `--bs-tertiary-bg` | `#F8F9FA` | Bootstrap |  |  |  |  | report only |
| 49 | `components/admin/internship/StartProjectForStudent.tsx:306` | `--bs-tertiary-bg` | `#F8F9FA` | Bootstrap |  |  |  |  | report only |
| 50 | `components/timeline/timeline.css:535` | `--tl-border` | `#E4E6EB` | declared nowhere | background | background: (none) | `--heat-0` (2.43) | gap | gap |
| 51 | `components/timeline/timeline.css:539` | `--tl-border` | `#E4E6EB` | declared nowhere | border | border: (none) | `--heat-0` (2.43) | gap | gap |
| 52 | `components/timeline/timeline.css:539` | `--tl-surface` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 53 | `components/timeline/timeline.css:569` | `--tl-surface` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 54 | `components/timeline/timeline.css:554` | `--tl-strong` | `#1A1A1A` | declared nowhere | text | text: --text-strong |  | exact | exact |
| 55 | `components/timeline/timeline.css:573` | `--tl-strong` | `#1A1A1A` | declared nowhere | text | text: --text-strong |  | exact | exact |
| 56 | `pages/admin/components/projectDelivery/ReleaseRow.tsx:116` | `--bs-border-color` | `#DEE2E6` | Bootstrap |  |  |  |  | report only |
| 57 | `pages/admin/marketing/LandingPageDetails.tsx:110` | `--bs-border-color` | `#DEE2E6` | Bootstrap |  |  |  |  | report only |
| 58 | `pages/portal/projects/proposalStudio/BuildArtifactCards.tsx:231` | `--gps-card` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 59 | `pages/portal/projects/proposalStudio/RepoFileCards.tsx:149` | `--gps-card` | `#FFFFFF` | declared nowhere | background | background: --surface-card,--surface-page |  | exact-ambiguous | exact-ambiguous |
| 60 | `components/admin/agentDetailV2/AgentOverviewV2WorkExplained.tsx:108` | `--adv2-ok` | `#1A7F37` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 61 | `components/admin/agentDetailV2/AgentOverviewV2WorkExplained.tsx:110` | `--adv2-bad` | `#CF222E` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 62 | `components/admin/agentDetailV2/AgentOverviewV2WorkExplained.tsx:111` | `--adv2-muted` | `#6E7781` | declared nowhere | background | background: (none) | `--color-muted` (7.32) | gap | gap |
| 63 | `components/admin/agentDetailV2/AgentToolRequests.tsx:149` | `--adv2-line` | `#E2E8F0` | declared nowhere | border | border: (none) | `--heat-0` (2.82) | gap | gap |
| 64 | `components/admin/campaigns/journey/JourneySankeyChart.tsx:406` | `--surface-raised` | `#16181D` | in a comment |  |  |  |  | not counted (not code) |
| 65 | `components/admin/commsHub/commsHub.css:261` | `--bs-body-bg` | `#FFFFFF` | Bootstrap |  |  |  |  | report only |
| 66 | `components/timeline/ClaudeStudioRender.tsx:140` | `--st-muted` | `#5B6472` | declared nowhere | text | text: (none) | `--color-muted` (8.06) | gap | gap |
| 67 | `components/timeline/timeline.css:179` | `--accent` | `#367895` | declared, not in scope | text | text: (none) |  | exact-ambiguous | exact-ambiguous |
| 68 | `pages/admin/CareerReviewPage.css:98` | `--surface` | `#FFFFFF a=0.02` | declared, not in scope | background | background: (none) |  | gap | gap |
| 69 | `pages/admin/admissionsOps/admissionsOps.css:147` | `--accent-500` | `#2E6A86` | declared nowhere | border | border: (none) |  | exact-ambiguous | exact-ambiguous |
| 70 | `pages/admin/admissionsOps/admissionsOps.css:148` | `--accent-700` | `#1A3947` | declared nowhere | text | text: (none) |  | exact-ambiguous | exact-ambiguous |
| 71 | `pages/admin/govWorkspace/GovBuildGantt.tsx:70` | `--bs-tertiary-bg` | `#EEF1F5` | Bootstrap |  |  |  |  | report only |
| 72 | `pages/admin/govWorkspace/PreSubmissionGantt.tsx:62` | `--bs-tertiary-bg` | `#EEF0F3` | Bootstrap |  |  |  |  | report only |
| 73 | `pages/admin/internship/adminInternship.css:21` | `--text-faint` | `#9AA4B2` | declared nowhere | text | text: (none) | `--track-other` (1.30) | near | gap |
| 74 | `pages/admin/internship/adminInternship.css:44` | `--berry-soft` | `#E9F0F9` | declared, not in scope | background | background: (none) | `--heat-0` (2.51) | gap | gap |
| 75 | `pages/admin/internship/adminInternship.css:50` | `--red` | `#C0392B` | declared nowhere | background | background: (none) | `--cherry-deep` (4.71) | gap | gap |
| 76 | `pages/admin/orchestration/studio/PresentationStudioPanel.tsx:290` | `--line-soft` | `#F1F4F8` | declared, not in scope | border | border: (none) | `--heat-0` (0.62) | near | gap |
| 77 | `pages/admin/orchestration/studio/ShowcaseReviewQueue.tsx:177` | `--bg-alt` | `#F9FAFB` | declared nowhere | background | background: (none) | `--color-bg-alt` (1.13) | near | near |
| 78 | `pages/portal/projects/proposalStudio/StageBlueprint.tsx:39` | `--gps-line` | `#D7DCE3` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 79 | `pages/portal/projects/proposalStudio/studio.css:335` | `--gps-warn-soft` | `#D69E2E a=0.16` | declared, in scope |  |  |  |  | not counted (fallback never paints) |
| 80 | `styles/admin-shell.css:151` | `--text-primary` | `#2D3748` | declared nowhere | text | text: (none) | `--activity-black` (3.49) | gap | gap |

## Recommendations (not decisions; nothing written)

| Recommendation | Occurrences |
|---|---|
| gap | 36 |
| not counted (fallback never paints) | 16 |
| exact-ambiguous | 15 |
| report only | 9 |
| exact | 2 |
| not counted (not code) | 1 |
| near | 1 |
| **Total** | **80** |

## Notes for later lists (no figure changes)

- **The `--tl-*` names are declared nowhere.** `timeline.css` reads `--tl-mut`, `--tl-faint`, `--tl-sunk`, `--tl-border`,
  `--tl-surface` and `--tl-strong` with fallbacks in 17 places (`.tl-de` tile, bucket and next-step styles), so those
  fallbacks always paint. The same is true of `--surface-default` (`studioSetup.css`, 5) and `--surface-raised` (3).
  A candidate for the gaps-first list: one missing set of names, not 25 separate decisions.
- **The 16 in-scope fallbacks never paint, but none matches what the scope declares.** `--gps-line` is `#e1e6ee` in
  `.gps` (fallbacks `#E2E8F2`, `#D7DCE3`); `--gps-warn-soft` is `#fdf1dc` (fallback `rgba(214,158,46,.16)`);
  `--adv2-ok`, `--adv2-warn`, `--adv2-bad` resolve to `--green-800`, a mix of `--amber-text` and `--neutral-900`, and
  `--red-700` (fallbacks are older hex values). Dead, out-of-date fallbacks: for the "for the platform team" list.
- **Effect on the figure, if accepted:** 54 painting occurrences would join the colour drift count (Aleem's estimate was
  "up to +71"). Recalculating the confirmed figure is a separate later step.

## Decisions that need your judgment

1. **How to record the 26 occurrences that do not paint** (16 in scope, 9 Bootstrap, 1 comment). R0 §3.2 has six
   outcomes, all for painted values. Recommended: record outcome `not counted`, with the reason in `rule_ref`
   (fallback never paints / Bootstrap, report only / not code), and keep them out of the drift count, as Aleem's rule
   implies. Alternative: leave the outcome blank and carry the reason only in `category`.
2. **`JourneySankeyChart.tsx:406` is inside a code comment.** L1 counted it among the 80. It is not code and paints
   nothing (the live tooltip below it pins `#16181d`, already an EX-3 row). Recommended: not counted, and listed for
   Aleem, since it means 79 live occurrences, not 80.
3. **Near only to tokens outside the role family (9 occurrences).** The standing rule was set for EX-1a batches 3 to 5.
   Recommended: apply the same principle to EX-1c, as in every group so far: gap. Rows: `--tl-faint #9AA0AA` x4 (near
   `--track-other` 1.26; nearest text token 8.23), `--tl-sunk #EEF0F4` x3 (near `--heat-0` 0.52; nearest background
   token 2.58), `adminInternship.css:21` `--text-faint #9AA4B2` (near `--track-other` 1.30; text 10.29),
   `PresentationStudioPanel.tsx:290` `--line-soft #F1F4F8` (near `--heat-0` 0.62; border 4.27).
