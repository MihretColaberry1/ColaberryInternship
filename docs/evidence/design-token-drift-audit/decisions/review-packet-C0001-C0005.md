# Review packet: C0001 to C0005

Platform commit `48fb4906af0a737bcaa9101ce4d411645f5adaa7`. Each occurrence has a **status** (Mihret's categories, 2026-12-12); **no outcome is assigned**. `confirmed` = a signed rule or Aleem ruling governs the occurrence's context. `working` = role established; D3 can be applied without a new policy reading. `pending-investigation` = a mechanical fact (role or consumer) is not established yet. `unresolved` = R0 insufficient; see the exception register (EX-n).

D3 role families (R0 §3.3): text → `--text-*`; background → `--surface-*`, `--status-*-bg`, `--action-*`; border → `--border-*`; no family is named for fill/stroke. ⚑ = token flagged by Aleem ruling 3 C as out of date compared with DS PR #1 (baseline is the vendored value).


## C0001 · `#FFFFFF` · 413 occurrences (admin-only 207, shared 206)

All tokens with this effective light value: `--action-fg`, `--action-green-fg`, `--color-bg`, `--neutral-0`, `--surface-card`, `--surface-page`, `--text-on-accent`, `--text-on-inverse`

| Status | Occurrences |
|---|---|
| confirmed | 38 |
| working | 289 |
| pending-investigation | 9 |
| unresolved | 77 |

**confirmed · D6 admin preview string (own line, report only)** · 29 (admin-only 29, shared 0)
- Files: `pages/admin/orchestration/studio/studioKit.tsx` 28; `components/admin/agentDetailV2/OutboundBodyView.tsx` 1
  - `components/admin/agentDetailV2/OutboundBodyView.tsx:69` [admin-only] `return '<!DOCTYPE html><html><body style="margin:0;padding:12px;background:#ffffff">'`
  - `pages/admin/orchestration/studio/studioKit.tsx:55` [admin-only] `body{font-family:Roboto,system-ui,sans-serif;margin:0;padding:16px;color:#1A1A1A;background:#fff}`
  - `pages/admin/orchestration/studio/studioKit.tsx:58` [admin-only] `.cta{display:inline-block;background:#FB2832;color:#fff;padding:8px 14px;border-radius:8px;font-weight:600;font-size:13px;margin-t`

**confirmed · R0 §2.2 brand-bridge class-rule literal (in scope, cited at :96)** · 7 (admin-only 0, shared 7)
- Files: `styles/brand-bridge.css` 7
  - `styles/brand-bridge.css:96` [shared] `--bs-btn-color: #fff;`
  - `styles/brand-bridge.css:97` [shared] `--bs-btn-hover-color: #fff;`
  - `styles/brand-bridge.css:98` [shared] `--bs-btn-active-color: #fff;`

**confirmed · A1 recharts series element (dataviz line)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/charts/IntelForecastChart.tsx` 1
  - `components/admin/intelligence/charts/IntelForecastChart.tsx:65` [admin-only] `fill="#ffffff"`

**confirmed · A3 comment (allow-list rule A3)** · 1 (admin-only 1, shared 0)
- Files: `utils/agentAvatarColor.ts` 1
  - `utils/agentAvatarColor.ts:18` [admin-only] `// (.wf-av { color:#fff }, themeKit.tsx) — several are already used with white text`

**working · D3 role: text** · 212 (admin-only 99, shared 113)
- D3 `text` family tokens equal to this value: `--text-on-accent`, `--text-on-inverse`
- More than one family token matches (2); D3 does not say which.
- Files: `components/timeline/timeline.css` 22; `components/portal/lesson/ImplementationTask.tsx` 10; `components/timeline/architectTimeMachineStyles.ts` 10; `styles/admin-shell.css` 9; `pages/admin/orchestration/composer/composerKit.tsx` 8; `pages/admin/intelligence/IntelligenceOSPage.tsx` 7 …
  - `components/EmailPreview.tsx:76` [admin-only] `backgroundColor: '#1a365d', color: '#fff',`
  - `components/admin/AdminPreviewStackPanel.tsx:100` [admin-only] `<span className="badge" style={{ background: STATUS_COLORS[stack.status] || '#6b7280', color: '#fff', fontSize: 10 }}>`
  - `components/admin/commsHub/commsHub.css:277` [admin-only] `.ch-featured .ch-featured-title { color: #fff; }`

**working · D3 role: background** · 72 (admin-only 32, shared 40)
- D3 `background` family tokens equal to this value: `--action-fg`, `--action-green-fg`, `--surface-card`, `--surface-page`
- More than one family token matches (4); D3 does not say which.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 14; `components/timeline/ClaudeStudioRender.tsx` 6; `components/timeline/BuildArtifactsRender.tsx` 5; `styles/global.css` 5; `components/portal/lesson/ImplementationTask.tsx` 4; `components/timeline/PromptCatalogRender.tsx` 4 …
  - `components/EmailPreview.tsx:67` [admin-only] `<div className="border rounded" style={{ backgroundColor: '#fff', overflow: 'hidden' }}>`
  - `components/admin/ClassKitModal.tsx:239` [admin-only] `.class-kit-modal{ position:absolute !important; inset:0 !important; background:#fff !important; padding:0 !important; }`
  - `components/admin/PersonHistoryDrawer.tsx:134` [admin-only] `background: '#fff', zIndex: 1091, boxShadow: '-8px 0 32px rgba(0,0,0,0.18)',`

**working · D3 role: border** · 5 (admin-only 3, shared 2)
- D3 `border` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/timeline/architectTimeMachineStyles.ts` 2; `components/admin/intelligence/CoryOrb.tsx` 1; `components/admin/intelligence/tabs/DeptTimelineTab.tsx` 1; `pages/admin/HirePersonFirstPreview.tsx` 1
  - `components/admin/intelligence/CoryOrb.tsx:58` [admin-only] `border: '2px solid #fff',`
  - `components/admin/intelligence/tabs/DeptTimelineTab.tsx:121` [admin-only] `border: '2px solid #fff',`
  - `components/timeline/architectTimeMachineStyles.ts:112` [shared] `.am-lrow{display:flex;justify-content:space-between;font-size:13px;padding:7px 0;border-bottom:1px solid #ffffff14;color:#cfe0e6}.`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 5 (admin-only 3, shared 2)
- Files: `components/portal/lesson/ImplementationTask.tsx` 2; `components/admin/agentDetailV2/AgentWorkV2.tsx` 1; `pages/admin/governance/SkillCoverageHeatmap.tsx` 1; `pages/admin/orchestration/builder/ObjectConfigEngine.tsx` 1
  - `components/admin/agentDetailV2/AgentWorkV2.tsx:155` [admin-only] `style={activeBucket === b.key ? { background: 'var(--adv2-ink)', color: '#fff', borderColor: 'var(--adv2-ink)' } : undefined}`
  - `components/portal/lesson/ImplementationTask.tsx:587` [shared] `<CorySpark size={16} color="#fff" /> Ask Cory`
  - `components/portal/lesson/ImplementationTask.tsx:605` [shared] `<CorySpark size={16} color="#fff" /> Preparing briefing...`

**pending-investigation · in a recharts file; chart element not established (trace needed)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/campaigns/journey/JourneySankeyChart.tsx` 1
  - `components/admin/campaigns/journey/JourneySankeyChart.tsx:428` [admin-only] `<strong style={{ display: 'block', marginBottom: 3, color: '#ffffff' }}>`

**pending-investigation · key `background` inside a data object, not a style object; consumer not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryOverlay.tsx` 1
  - `components/admin/intelligence/CoryOverlay.tsx:84` [admin-only] `background: '#fff',`

**pending-investigation · key `bg` inside a data object, not a style object; consumer not traced** · 1 (admin-only 0, shared 1)
- Files: `components/portal/lesson/KnowledgeChecks.tsx` 1
  - `components/portal/lesson/KnowledgeChecks.tsx:264` [shared] `let bg = '#fff';`

**pending-investigation · map value or non-CSS key `undefined`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/orchestration/builder/QualityScoreSection.tsx` 1
  - `pages/admin/orchestration/builder/QualityScoreSection.tsx:75` [admin-only] `style={{ width: 52, height: 52, fontSize: 18, fontWeight: 700, color: overall >= 40 && overall < 70 ? undefined : '#fff' }}`

**unresolved · EX-1a component-local custom property** · 24 (admin-only 6, shared 18)
- Files: `components/timeline/CardSurveyExperience.tsx` 4; `components/timeline/CommunityThreadPanel.tsx` 4; `components/timeline/PeerWinsPanel.tsx` 4; `components/timeline/architectTimeMachineStyles.ts` 2; `pages/admin/careerDesk/careerDesk.css` 2; `components/portfolio/portfolio.css` 1 …
  - `components/portfolio/portfolio.css:25` [shared] `--pf-card: #ffffff;`
  - `components/timeline/CardSurveyExperience.tsx:85` [shared] `.svx{--svx-accent:#367895;--svx-accent-deep:#2E6A86;--svx-good:#5BA63C;--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;--svx-line:#E4E4E3;--`
  - `components/timeline/CardSurveyExperience.tsx:86` [shared] `@media (prefers-color-scheme:dark){.svx{--svx-ink:#FFFFFF;--svx-muted:#B4B4B4;--svx-line:rgba(255,255,255,.14);--svx-panel:#141414`

**unresolved · EX-6 learner lesson iframe: D6 scope** · 21 (admin-only 0, shared 21)
- Files: `components/timeline/cardDocs.ts` 21
  - `components/timeline/cardDocs.ts:60` [shared] `@media(prefers-color-scheme:dark){body{background:#231f1b;color:#ece7e0}.eyebrow,.src a{color:#ff6b83}strong{color:#fff}a{color:#7`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`

**unresolved · EX-3 recharts chart chrome (axis/grid/tooltip/legend)** · 15 (admin-only 15, shared 0)
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 5; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1; `components/admin/intelligence/charts/IntelComboChart.tsx` 1; `components/admin/intelligence/charts/IntelForecastChart.tsx` 1; `components/admin/intelligence/charts/IntelLineChart.tsx` 1 …
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:256` [admin-only] `background: '#fff',`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:310` [admin-only] `<Tooltip contentStyle={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 6, fontSize: 11 }} />`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:341` [admin-only] `<Tooltip contentStyle={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 6, fontSize: 11 }} />`

**unresolved · EX-2 non-recharts chart file (force-graph)** · 10 (admin-only 10, shared 0)
- Files: `components/admin/marketing/MarketingFunnelGraph.tsx` 5; `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 3; `components/admin/intelligence/entityPanel/BusinessMapTab.tsx` 1; `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 1
  - `components/admin/intelligence/entityPanel/BusinessMapTab.tsx:194` [admin-only] `ctx.fillStyle = '#fff';`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:730` [admin-only] `ctx.fillStyle = '#fff';`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:291` [admin-only] `background: 'white', border: '1px solid #e2e8f0', borderRadius: 6,`

**unresolved · EX-2 non-recharts chart file (global d3)** · 3 (admin-only 3, shared 0)
- Files: `components/admin/JourneyTimeline.tsx` 3
  - `components/admin/JourneyTimeline.tsx:208` [admin-only] `color: reached ? '#fff' : '#a0aec0',`
  - `components/admin/JourneyTimeline.tsx:448` [admin-only] `.attr('stroke', '#fff')`
  - `components/admin/JourneyTimeline.tsx:495` [admin-only] `background: '#1a202c', color: '#fff', padding: '8px 12px',`

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/charts/IntelHeatmap.tsx` 1; `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelHeatmap.tsx:107` [admin-only] `fill={val > (min + max) / 2 ? '#fff' : 'var(--color-text)'}`
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:112` [admin-only] `stroke="#fff"`

**unresolved · EX-1b contract name re-declared locally (same value)** · 1 (admin-only 0, shared 1)
- Files: `components/timeline/timeline.css` 1
  - `components/timeline/timeline.css:12` [shared] `--surface-page:#FFFFFF; --surface-subtle:#F8F8F7; --surface-sunken:#F1F1F0;`

**unresolved · EX-1b contract name re-declared locally (different value)** · 1 (admin-only 0, shared 1)
- Files: `components/timeline/timeline.css` 1
  - `components/timeline/timeline.css:30` [shared] `--text-strong:#FFFFFF; --text-body:#E4E4E3; --text-muted:#B4B4B4;`

**Mihret's classification:** _not yet given_

## C0002 · `#367895` · 118 occurrences (admin-only 60, shared 58)

All tokens with this effective light value: `--berry`, `--blue-500`, `--border-focus`, `--brand-tertiary`, `--bs-info`, `--chart-1`, `--color-info`, `--seq-5`, `--status-info`

| Status | Occurrences |
|---|---|
| confirmed | 30 |
| working | 40 |
| pending-investigation | 25 |
| unresolved | 23 |

**confirmed · D6 admin preview string (own line, report only)** · 28 (admin-only 28, shared 0)
- Files: `pages/admin/orchestration/studio/studioKit.tsx` 28
  - `pages/admin/orchestration/studio/studioKit.tsx:57` [admin-only] `.card{border:1px solid #E4E4E4;border-left:3px solid #367895;border-radius:10px;padding:12px;margin-bottom:10px}`
  - `pages/admin/orchestration/studio/studioKit.tsx:117` [admin-only] `.es-nameedit:focus-within{border-color:#367895;background:#fff;box-shadow:0 0 0 3px rgba(54,120,149,.12)}`
  - `pages/admin/orchestration/studio/studioKit.tsx:123` [admin-only] `.es-card:hover{border-color:#367895;box-shadow:0 4px 14px rgba(26,26,26,.08);transform:translateY(-1px)}`

**confirmed · A3 comment (allow-list rule A3)** · 2 (admin-only 1, shared 1)
- Files: `components/admin/revenueFlow/flowTokens.ts` 1; `styles/brand-bridge.css` 1
  - `components/admin/revenueFlow/flowTokens.ts:24` [admin-only] `*       light  #367895 / #FB2832 — CVD ΔE 14.1 protan, normal-vision 32.9, contrast both ≥3:1`
  - `styles/brand-bridge.css:15` [shared] `Brand: cherry #FB2832 primary, leaf #77BB4A, berry #367895,`

**working · D3 role: text** · 21 (admin-only 5, shared 16)
- D3 `text` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/portal/lesson/ImplementationTask.tsx` 13; `pages/admin/orchestration/TimelineEditorTab.tsx` 5; `components/portal/lesson/PromptTemplate.tsx` 3
  - `components/portal/lesson/ImplementationTask.tsx:417` [shared] `<i className="bi bi-rocket" style={{ color: '#367895', fontSize: 14 }}></i>`
  - `components/portal/lesson/ImplementationTask.tsx:420` [shared] `<span className="badge" style={{ background: 'rgba(54,120,149,0.10)', color: '#367895', fontSize: 10 }}>Hands-On</span>`
  - `components/portal/lesson/ImplementationTask.tsx:435` [shared] `<span className="text-uppercase fw-bold d-block mb-2" style={{ fontSize: 10, color: '#367895', letterSpacing: 1 }}>Requirements</s`

**working · D3 role: border** · 11 (admin-only 6, shared 5)
- D3 `border` family tokens equal to this value: `--border-focus`
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 6; `components/portal/lesson/ImplementationTask.tsx` 3; `components/portal/lesson/PromptTemplate.tsx` 1; `components/timeline/timeline.css` 1
  - `components/portal/lesson/ImplementationTask.tsx:410` [shared] `<div className="card border-0 shadow-sm mb-4" style={{ borderLeft: '4px solid #367895' }}>`
  - `components/portal/lesson/ImplementationTask.tsx:564` [shared] `border: step2Done ? 'none' : '2px solid #367895',`
  - `components/portal/lesson/ImplementationTask.tsx:688` [shared] `border: taskCompleted ? 'none' : `2px solid ${step3Active ? '#367895' : '#cbd5e1'}`,`

**working · D3 role: background** · 8 (admin-only 4, shared 4)
- D3 `background` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 3; `components/timeline/CardDetailBody.tsx` 2; `components/timeline/cardComments.css` 2; `pages/admin/workforce/WorkforceOSPage.tsx` 1
  - `components/timeline/CardDetailBody.tsx:467` [shared] `<i style={{ display: 'block', height: '100%', width: `${blogReadPct}%`, background: '#367895', transition: 'width .5s ease' }} />`
  - `components/timeline/CardDetailBody.tsx:488` [shared] `<i style={{ display: 'block', height: '100%', width: `${dwellPct}%`, background: '#367895', transition: 'width .5s ease' }} />`
  - `components/timeline/cardComments.css:7` [shared] `.tlc-av{width:28px;height:28px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-size:12px;f`

**pending-investigation · map value or non-CSS key `media`; painting role not traced** · 11 (admin-only 11, shared 0)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 7; `pages/admin/orchestration/composer/composerKit.tsx` 4
  - `pages/admin/orchestration/TimelineEditorTab.tsx:62` [admin-only] `media: '#367895', live_class: '#367895', video_feedback: '#367895', demo: '#367895', interview: '#367895', presentation: '#367895'`
  - `pages/admin/orchestration/TimelineEditorTab.tsx:62` [admin-only] `media: '#367895', live_class: '#367895', video_feedback: '#367895', demo: '#367895', interview: '#367895', presentation: '#367895'`
  - `pages/admin/orchestration/TimelineEditorTab.tsx:62` [admin-only] `media: '#367895', live_class: '#367895', video_feedback: '#367895', demo: '#367895', interview: '#367895', presentation: '#367895'`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 8 (admin-only 0, shared 8)
- Files: `components/timeline/TimelineCard.tsx` 8
  - `components/timeline/TimelineCard.tsx:115` [shared] `media: { kind: 'video', color: '#367895' },`
  - `components/timeline/TimelineCard.tsx:122` [shared] `question: { kind: 'reading', color: '#367895' },`
  - `components/timeline/TimelineCard.tsx:123` [shared] `announcement: { kind: 'reading', color: '#367895' },`

**pending-investigation · key `stroke` inside a data object, not a style object; consumer not traced** · 1 (admin-only 0, shared 1)
- Files: `components/timeline/ArchitectTimeMachineParts.tsx` 1
  - `components/timeline/ArchitectTimeMachineParts.tsx:18` [shared] `<g className="am-drift" transform="translate(95,75)"><circle r="64" fill="none" stroke="#367895" strokeOpacity=".5" strokeWidth="1`

**pending-investigation · map value or non-CSS key `lineColor`; painting role not traced** · 1 (admin-only 0, shared 1)
- Files: `components/visuals/MermaidDiagram.tsx` 1
  - `components/visuals/MermaidDiagram.tsx:30` [shared] `lineColor: '#367895',`

**pending-investigation · map value or non-CSS key `learn`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 1
  - `pages/admin/orchestration/TimelineEditorTab.tsx:38` [admin-only] `pre_class: '#6B6B6B', learn: '#367895', practice: '#E8920C', build: '#FB2832',`

**pending-investigation · key `borderColor` inside a data object, not a style object; consumer not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 1
  - `pages/admin/orchestration/TimelineEditorTab.tsx:273` [admin-only] `style={hasGating ? { borderColor: '#367895', color: '#1F5266', background: '#EAF3F6' } : undefined}>`

**pending-investigation · map value or non-CSS key `band`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 1
  - `pages/admin/orchestration/composer/composerKit.tsx:228` [admin-only] `export const bandTone = (band: string): string => ICON_TONE[band] || '#367895';`

**pending-investigation · no key on the line; role not established** · 1 (admin-only 1, shared 0)
- Files: `utils/agentAvatarColor.ts` 1
  - `utils/agentAvatarColor.ts:21` [admin-only] `'#367895', // chart-1 — berry blue`

**unresolved · EX-8 gradient stop (D3 names no role)** · 14 (admin-only 0, shared 14)
- Files: `components/timeline/TimelineCard.tsx` 5; `components/portal/lesson/ImplementationTask.tsx` 3; `components/portal/lesson/PromptTemplate.tsx` 2; `components/portal/lesson/ConfusionRecoveryDrawer.tsx` 1; `components/portal/lesson/KnowledgeChecks.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1 …
  - `components/portal/lesson/ConfusionRecoveryDrawer.tsx:252` [shared] `background: 'linear-gradient(135deg, #FB2832 0%, #367895 100%)',`
  - `components/portal/lesson/ImplementationTask.tsx:582` [shared] `background: 'linear-gradient(135deg, #367895 0%, #FB2832 100%)',`
  - `components/portal/lesson/ImplementationTask.tsx:600` [shared] `background: 'linear-gradient(135deg, #367895 0%, #FB2832 100%)',`

**unresolved · EX-1a component-local custom property** · 4 (admin-only 0, shared 4)
- Files: `components/timeline/CardSurveyExperience.tsx` 1; `components/timeline/CommunityThreadPanel.tsx` 1; `components/timeline/PeerWinsPanel.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1
  - `components/timeline/CardSurveyExperience.tsx:85` [shared] `.svx{--svx-accent:#367895;--svx-accent-deep:#2E6A86;--svx-good:#5BA63C;--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;--svx-line:#E4E4E3;--`
  - `components/timeline/CommunityThreadPanel.tsx:224` [shared] `.ct{--ct-accent:#367895;--ct-gold:#E8920C;--ct-cherry:#FB2832;--ct-cherry-deep:#C20E1E;--ct-leaf:#3F7A2E;--ct-ink:#1A1A1A;--ct-mut`
  - `components/timeline/PeerWinsPanel.tsx:164` [shared] `.pw{--pw-accent:#367895;--pw-gold:#E8920C;--pw-cherry:#FB2832;--pw-cherry-deep:#C20E1E;--pw-leaf:#3F7A2E;--pw-ink:#1A1A1A;--pw-mut`

**unresolved · EX-1b contract name re-declared locally (same value)** · 3 (admin-only 1, shared 2)
- Files: `components/timeline/timeline.css` 1; `pages/admin/orchestration/composer/composerKit.tsx` 1; `pages/portal/runtime/AssessmentPanel.tsx` 1
  - `components/timeline/timeline.css:10` [shared] `--berry:#367895; --berry-hover:#2E6A86;`
  - `pages/admin/orchestration/composer/composerKit.tsx:163` [admin-only] `.cc{--ink:#141719;--paper:#fff;--mist:#F5F7F8;--sunken:#EEF2F3;--berry:#367895;--berry-deep:#2E6A86;--berry-soft:#E4EEF1;`
  - `pages/portal/runtime/AssessmentPanel.tsx:326` [shared] `--berry:#367895;--berry-deep:#2E6A86;--berry-soft:#E6F0F3;--cherry:#FB2832;--cherry-deep:#C20E1E;--cherry-soft:#FDE7E8;`

**unresolved · EX-6 learner lesson iframe: D6 scope** · 2 (admin-only 0, shared 2)
- Files: `components/timeline/cardDocs.ts` 2
  - `components/timeline/cardDocs.ts:22` [shared] `p{margin:0 0 10px} ul,ol{padding-left:20px;margin:0 0 10px} li{margin-bottom:4px} a{color:#367895} img{max-width:100%}`
  - `components/timeline/cardDocs.ts:56` [shared] `a{color:#367895}img{max-width:100%;height:auto;border-radius:10px}strong{color:#111}`

**Mihret's classification:** _not yet given_

## C0003 · `#FB2832` · 102 occurrences (admin-only 36, shared 66)

All tokens with this effective light value: `--action-bg`⚑, `--border-brand`, `--brand-accent`, `--brand-primary`, `--bs-primary`, `--chart-2`, `--cherry`, `--color-primary`, `--red-500`, `--surface-brand`

| Status | Occurrences |
|---|---|
| confirmed | 16 |
| working | 22 |
| pending-investigation | 34 |
| unresolved | 30 |

**confirmed · A3 comment (allow-list rule A3)** · 10 (admin-only 8, shared 2)
- Files: `pages/admin/live/studioSetup.css` 3; `components/admin/commsHub/commsHub.css` 1; `components/admin/revenueFlow/flowTokens.ts` 1; `components/admin/shell/EmptyState.tsx` 1; `components/admin/voiceStudio/voiceStudio.css` 1; `pages/admin/system/operations/operations.css` 1 …
  - `components/admin/commsHub/commsHub.css:266` [admin-only] `- the shared button colors measured under 4.5:1 here (white on #fb2832 3.85, #e5121d outline 4.45,`
  - `components/admin/revenueFlow/flowTokens.ts:24` [admin-only] `*       light  #367895 / #FB2832 — CVD ΔE 14.1 protan, normal-vision 32.9, contrast both ≥3:1`
  - `components/admin/shell/EmptyState.tsx:28` [shared] `* Second, the accent comes from `--color-primary` rather than a hardcoded `#FB2832`. The old`

**confirmed · D6 admin preview string (own line, report only)** · 6 (admin-only 6, shared 0)
- Files: `pages/admin/orchestration/studio/studioKit.tsx` 6
  - `pages/admin/orchestration/studio/studioKit.tsx:58` [admin-only] `.cta{display:inline-block;background:#FB2832;color:#fff;padding:8px 14px;border-radius:8px;font-weight:600;font-size:13px;margin-t`
  - `pages/admin/orchestration/studio/studioKit.tsx:186` [admin-only] `.es-video .tlv-bigplay svg{width:28px;height:28px;color:#FB2832;margin-left:3px}`
  - `pages/admin/orchestration/studio/studioKit.tsx:212` [admin-only] `.es-lifedot.done{background:#367895;border-color:#367895;color:#fff}.es-lifedot.cur{background:#FB2832;border-color:#FB2832;color:`

**working · D3 role: text** · 17 (admin-only 2, shared 15)
- D3 `text` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/portal/lesson/ImplementationTask.tsx` 2; `components/portal/lesson/KnowledgeChecks.tsx` 2; `components/portal/lesson/PromptTemplate.tsx` 2; `components/portal/lesson/ReflectionQuestions.tsx` 2; `components/portal/lesson/SectionOutputPanel.tsx` 2; `components/portal/lesson/AIStrategy.tsx` 1 …
  - `components/portal/lesson/AIStrategy.tsx:74` [shared] `<i className="bi bi-robot" style={{ color: '#FB2832', fontSize: 14 }}></i>`
  - `components/portal/lesson/ConfusionRecoveryDrawer.tsx:200` [shared] `color: '#FB2832',`
  - `components/portal/lesson/ImplementationTask.tsx:439` [shared] `style={{ width: 18, height: 18, background: 'rgba(251,40,50,0.08)', color: '#FB2832', fontSize: 10, fontWeight: 700, marginTop: 1 `

**working · D3 role: background** · 4 (admin-only 1, shared 3)
- D3 `background` family tokens equal to this value: `--action-bg`⚑, `--surface-brand`
- More than one family token matches (2); D3 does not say which.
- Files: `components/portal/lesson/KnowledgeChecks.tsx` 2; `components/portal/lesson/LessonStepTracker.tsx` 1; `components/ui/ErrorBoundary.tsx` 1
  - `components/portal/lesson/KnowledgeChecks.tsx:193` [shared] `background: '#FB2832',`
  - `components/portal/lesson/KnowledgeChecks.tsx:376` [shared] `background: '#FB2832',`
  - `components/portal/lesson/LessonStepTracker.tsx:36` [shared] `background: isCompleted ? 'var(--color-accent)' : isActive ? '#FB2832' : '#f1f5f9',`

**working · D3 role: border** · 1 (admin-only 0, shared 1)
- D3 `border` family tokens equal to this value: `--border-brand`
- Files: `components/portal/lesson/AIStrategy.tsx` 1
  - `components/portal/lesson/AIStrategy.tsx:71` [shared] `<div className="card border-0 shadow-sm mb-4" style={{ borderLeft: '4px solid #FB2832' }}>`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 9 (admin-only 1, shared 8)
- Files: `components/timeline/TimelineCard.tsx` 8; `components/admin/campaigns/journey/JourneyInsightRail.tsx` 1
  - `components/admin/campaigns/journey/JourneyInsightRail.tsx:20` [admin-only] `leak: { label: 'Largest leak', color: '#FB2832' },`
  - `components/timeline/TimelineCard.tsx:116` [shared] `live_class: { kind: 'video', color: '#FB2832' },`
  - `components/timeline/TimelineCard.tsx:118` [shared] `event: { kind: 'event', color: '#FB2832' },`

**pending-investigation · map value or non-CSS key `live_class`; painting role not traced** · 7 (admin-only 7, shared 0)
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 7
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C', promptlab: '#FB283`
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C', promptlab: '#FB283`
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C', promptlab: '#FB283`

**pending-investigation · map value or non-CSS key `task`; painting role not traced** · 4 (admin-only 4, shared 0)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 4
  - `pages/admin/orchestration/TimelineEditorTab.tsx:66` [admin-only] `task: '#FB2832', build_story: '#FB2832', github: '#FB2832', artifact: '#FB2832',`
  - `pages/admin/orchestration/TimelineEditorTab.tsx:66` [admin-only] `task: '#FB2832', build_story: '#FB2832', github: '#FB2832', artifact: '#FB2832',`
  - `pages/admin/orchestration/TimelineEditorTab.tsx:66` [admin-only] `task: '#FB2832', build_story: '#FB2832', github: '#FB2832', artifact: '#FB2832',`

**pending-investigation · no key on the line; role not established** · 3 (admin-only 1, shared 2)
- Files: `components/portal/lesson/LessonStepTracker.tsx` 1; `components/portal/lesson/SectionStepLabel.tsx` 1; `utils/agentAvatarColor.ts` 1
  - `components/portal/lesson/LessonStepTracker.tsx:45` [shared] `? '#FB2832'`
  - `components/portal/lesson/SectionStepLabel.tsx:14` [shared] `? '#FB2832'`
  - `utils/agentAvatarColor.ts:22` [admin-only] `'#FB2832', // chart-2 — cherry red`

**pending-investigation · key `stopColor` inside a data object, not a style object; consumer not traced** · 2 (admin-only 0, shared 2)
- Files: `components/timeline/ArchitectTimeMachineParts.tsx` 2
  - `components/timeline/ArchitectTimeMachineParts.tsx:15` [shared] `<radialGradient id="amc" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffd9b0" /><stop offset="40%" stopColor="#FB2832" `
  - `components/timeline/ArchitectTimeMachineParts.tsx:15` [shared] `<radialGradient id="amc" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffd9b0" /><stop offset="40%" stopColor="#FB2832" `

**pending-investigation · map value or non-CSS key `outreach`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/campaigns/journey/journeyPalette.ts` 1
  - `components/admin/campaigns/journey/journeyPalette.ts:29` [admin-only] `outreach: '#FB2832',`

**pending-investigation · in a recharts file; chart element not established (trace needed)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/visitors/VisitorSankeyFlow.tsx` 1
  - `components/admin/visitors/VisitorSankeyFlow.tsx:39` [admin-only] `const SOURCE_COLORS_LIGHT = ['#FB2832', '#2BA39A', '#E8920C', '#7A5AF0', '#5BA63C', '#C2185B', '#6B6B6B'];`

**pending-investigation · key `borderColor` inside a data object, not a style object; consumer not traced** · 1 (admin-only 0, shared 1)
- Files: `components/portal/lesson/KnowledgeChecks.tsx` 1
  - `components/portal/lesson/KnowledgeChecks.tsx:265` [shared] `if (isSelected && !showAnswered) { borderColor = '#FB2832'; bg = 'rgba(251,40,50,0.08)'; }`

**pending-investigation · map value or non-CSS key `accentColor`; painting role not traced** · 1 (admin-only 0, shared 1)
- Files: `components/portal/lesson/KnowledgeChecks.tsx` 1
  - `components/portal/lesson/KnowledgeChecks.tsx:287` [shared] `style={{ accentColor: '#FB2832' }}`

**pending-investigation · map value or non-CSS key `r`; painting role not traced** · 1 (admin-only 0, shared 1)
- Files: `components/timeline/ArchitectTimeMachineParts.tsx` 1
  - `components/timeline/ArchitectTimeMachineParts.tsx:61` [shared] `const col = (r: number) => (r > 60 ? '#FB2832' : r > 36 ? '#E8920C' : '#77BB4A');`

**pending-investigation · map value or non-CSS key `primaryBorderColor`; painting role not traced** · 1 (admin-only 0, shared 1)
- Files: `components/visuals/MermaidDiagram.tsx` 1
  - `components/visuals/MermaidDiagram.tsx:31` [shared] `primaryBorderColor: '#FB2832',`

**pending-investigation · map value or non-CSS key `red`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/AdminVisitorsPage.tsx` 1
  - `pages/admin/AdminVisitorsPage.tsx:303` [admin-only] `red: '#FB2832',`

**pending-investigation · key `stroke` inside a data object, not a style object; consumer not traced** · 1 (admin-only 0, shared 1)
- Files: `pages/admin/govBidAssessment.ts` 1
  - `pages/admin/govBidAssessment.ts:294` [shared] `'  classDef current stroke:#FB2832,stroke-width:4px,font-weight:bold;',`

**pending-investigation · map value or non-CSS key `build`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 1
  - `pages/admin/orchestration/TimelineEditorTab.tsx:38` [admin-only] `pre_class: '#6B6B6B', learn: '#367895', practice: '#E8920C', build: '#FB2832',`

**unresolved · EX-6 learner lesson iframe: D6 scope** · 14 (admin-only 0, shared 14)
- Files: `components/timeline/cardDocs.ts` 14
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`

**unresolved · EX-8 gradient stop (D3 names no role)** · 10 (admin-only 1, shared 9)
- Files: `components/portal/lesson/ImplementationTask.tsx` 3; `components/portal/lesson/PromptTemplate.tsx` 2; `components/timeline/TimelineCard.tsx` 2; `components/common/AutofillButton.css` 1; `components/portal/lesson/ConfusionRecoveryDrawer.tsx` 1; `components/portal/lesson/KnowledgeChecks.tsx` 1
  - `components/common/AutofillButton.css:14` [admin-only] `background: linear-gradient(135deg, #FB2832 0%, #F0731C 55%, #E8920C 100%);`
  - `components/portal/lesson/ConfusionRecoveryDrawer.tsx:252` [shared] `background: 'linear-gradient(135deg, #FB2832 0%, #367895 100%)',`
  - `components/portal/lesson/ImplementationTask.tsx:582` [shared] `background: 'linear-gradient(135deg, #367895 0%, #FB2832 100%)',`

**unresolved · EX-1a component-local custom property** · 3 (admin-only 0, shared 3)
- Files: `components/timeline/CommunityThreadPanel.tsx` 1; `components/timeline/PeerWinsPanel.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1
  - `components/timeline/CommunityThreadPanel.tsx:224` [shared] `.ct{--ct-accent:#367895;--ct-gold:#E8920C;--ct-cherry:#FB2832;--ct-cherry-deep:#C20E1E;--ct-leaf:#3F7A2E;--ct-ink:#1A1A1A;--ct-mut`
  - `components/timeline/PeerWinsPanel.tsx:164` [shared] `.pw{--pw-accent:#367895;--pw-gold:#E8920C;--pw-cherry:#FB2832;--pw-cherry-deep:#C20E1E;--pw-leaf:#3F7A2E;--pw-ink:#1A1A1A;--pw-mut`
  - `components/timeline/architectTimeMachineStyles.ts:3` [shared] `.am{--am-berry:#367895;--am-berry-deep:#2E6A86;--am-cherry:#FB2832;--am-cherry-deep:#c81e26;--am-leaf:#5BA63C;--am-amber:#E8920C;`

**unresolved · EX-1b contract name re-declared locally (same value)** · 3 (admin-only 1, shared 2)
- Files: `components/timeline/timeline.css` 1; `pages/admin/orchestration/composer/composerKit.tsx` 1; `pages/portal/runtime/AssessmentPanel.tsx` 1
  - `components/timeline/timeline.css:8` [shared] `--cherry:#FB2832; --cherry-text:#E5121D; --cherry-deep:#C20E1E;`
  - `pages/admin/orchestration/composer/composerKit.tsx:164` [admin-only] `--cherry:#FB2832;--cherry-deep:#C20E1E;--cherry-soft:#FDE7E8;--leaf:#5BA63C;--leaf-deep:#3C7A26;--leaf-soft:#E9F5E4;`
  - `pages/portal/runtime/AssessmentPanel.tsx:326` [shared] `--berry:#367895;--berry-deep:#2E6A86;--berry-soft:#E6F0F3;--cherry:#FB2832;--cherry-deep:#C20E1E;--cherry-soft:#FDE7E8;`

**Mihret's classification:** _not yet given_

## C0004 · `#5BA63C` · 63 occurrences (admin-only 26, shared 37)

All tokens with this effective light value: `--action-green-bg`⚑, `--activity-green`, `--chart-3`, `--color-accent`, `--color-success`, `--green-600`, `--leaf-action`, `--status-success`

| Status | Occurrences |
|---|---|
| confirmed | 4 |
| working | 10 |
| pending-investigation | 26 |
| unresolved | 23 |

**confirmed · A3 comment (allow-list rule A3)** · 4 (admin-only 4, shared 0)
- Files: `components/admin/revenueFlow/flowTokens.ts` 2; `pages/admin/live/workspace/workspace.css` 1; `utils/agentAvatarColor.ts` 1
  - `components/admin/revenueFlow/flowTokens.ts:38` [admin-only] `*     light  --chart-3 #5BA63C ↔ --chart-4 #E8920C   ΔE  1.8 (protan)`
  - `components/admin/revenueFlow/flowTokens.ts:49` [admin-only] `*     good  #5BA63C  2.94:1`
  - `pages/admin/live/workspace/workspace.css:6` [admin-only] `/* --status-success (#5BA63C) is about 2.9:1 on white, too light for 11px labels; green-800 is about 6.3:1.`

**working · D3 role: background** · 7 (admin-only 4, shared 3)
- D3 `background` family tokens equal to this value: `--action-green-bg`⚑
- Files: `pages/admin/orchestration/studio/Sandbox.tsx` 2; `components/timeline/PeerWinsPanel.tsx` 1; `components/timeline/TimelineCard.tsx` 1; `components/timeline/cardComments.css` 1; `pages/admin/orchestration/TimelineEditorTab.tsx` 1; `pages/admin/orchestration/studio/RendererEngine.tsx` 1
  - `components/timeline/PeerWinsPanel.tsx:226` [shared] `.pw-ba .af{background:color-mix(in srgb,#5BA63C 14%,transparent);color:var(--pw-ink);font-weight:600}`
  - `components/timeline/TimelineCard.tsx:669` [shared] `<i style={{ display: 'block', height: '100%', width: `${Math.min(100, watch.watched_pct)}%`, background: watch.met ? '#5BA63C' : v`
  - `components/timeline/cardComments.css:8` [shared] `.tlc-item.mine .tlc-av{background:#5BA63C}`

**working · D3 role: text** · 2 (admin-only 0, shared 2)
- D3 `text` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/timeline/CardDetailBody.tsx` 1; `components/timeline/TimelineCard.tsx` 1
  - `components/timeline/CardDetailBody.tsx:461` [shared] `? <span style={{ color: '#5BA63C', fontWeight: 600 }}>✓ Read — collect your points below</span>`
  - `components/timeline/TimelineCard.tsx:671` [shared] `<span style={{ fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', color: watch.met ? '#5BA63C' : 'var(--text-muted,#6B6B6B)' }}>`

**working · D3 role: border** · 1 (admin-only 0, shared 1)
- D3 `border` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/timeline/timeline.css` 1
  - `components/timeline/timeline.css:384` [shared] `.tl-de .ssgen-orb span:nth-child(3){inset:18px;border-top-color:#5BA63C;animation-duration:1.9s}`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 9 (admin-only 0, shared 9)
- Files: `components/timeline/TimelineCard.tsx` 9
  - `components/timeline/TimelineCard.tsx:126` [shared] `peer_wins: { kind: 'reading', color: '#5BA63C' },   // Cohort Wins grid — green = growth/celebration`
  - `components/timeline/TimelineCard.tsx:133` [shared] `quiz: { kind: 'test', color: '#5BA63C' },`
  - `components/timeline/TimelineCard.tsx:134` [shared] `exam: { kind: 'test', color: '#5BA63C' },`

**pending-investigation · map value or non-CSS key `quiz`; painting role not traced** · 5 (admin-only 5, shared 0)
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 5
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C', promptlab: '#FB283`
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C', promptlab: '#FB283`
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C', promptlab: '#FB283`

**pending-investigation · in a recharts file; chart element not established (trace needed)** · 4 (admin-only 4, shared 0)
- Files: `components/admin/visitors/VisitorSankeyFlow.tsx` 4
  - `components/admin/visitors/VisitorSankeyFlow.tsx:39` [admin-only] `const SOURCE_COLORS_LIGHT = ['#FB2832', '#2BA39A', '#E8920C', '#7A5AF0', '#5BA63C', '#C2185B', '#6B6B6B'];`
  - `components/admin/visitors/VisitorSankeyFlow.tsx:174` [admin-only] `Identified: '#5BA63C',`
  - `components/admin/visitors/VisitorSankeyFlow.tsx:399` [admin-only] `<div className="h-100 p-2 rounded" style={{ background: 'var(--surface-sunken, #f7f7f6)', borderLeft: '4px solid #5BA63C' }}>`

**pending-investigation · map value or non-CSS key `milestone`; painting role not traced** · 4 (admin-only 4, shared 0)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 4
  - `pages/admin/orchestration/TimelineEditorTab.tsx:67` [admin-only] `event: '#B5710A', milestone: '#5BA63C', achievement: '#5BA63C', badge: '#5BA63C', streak: '#5BA63C',`
  - `pages/admin/orchestration/TimelineEditorTab.tsx:67` [admin-only] `event: '#B5710A', milestone: '#5BA63C', achievement: '#5BA63C', badge: '#5BA63C', streak: '#5BA63C',`
  - `pages/admin/orchestration/TimelineEditorTab.tsx:67` [admin-only] `event: '#B5710A', milestone: '#5BA63C', achievement: '#5BA63C', badge: '#5BA63C', streak: '#5BA63C',`

**pending-investigation · map value or non-CSS key `outcome`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/campaigns/journey/journeyPalette.ts` 1
  - `components/admin/campaigns/journey/journeyPalette.ts:32` [admin-only] `outcome: '#5BA63C',`

**pending-investigation · map value or non-CSS key `green`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/AdminVisitorsPage.tsx` 1
  - `pages/admin/AdminVisitorsPage.tsx:307` [admin-only] `green: '#5BA63C',`

**pending-investigation · map value or non-CSS key `share`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 1
  - `pages/admin/orchestration/TimelineEditorTab.tsx:39` [admin-only] `reflect: '#8256B5', share: '#5BA63C', advance: '#B5710A',`

**pending-investigation · no key on the line; role not established** · 1 (admin-only 1, shared 0)
- Files: `utils/agentAvatarColor.ts` 1
  - `utils/agentAvatarColor.ts:23` [admin-only] `'#5BA63C', // chart-3 — leaf green`

**unresolved · EX-6 learner lesson iframe: D6 scope** · 15 (admin-only 0, shared 15)
- Files: `components/timeline/cardDocs.ts` 15
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`

**unresolved · EX-8 gradient stop (D3 names no role)** · 3 (admin-only 0, shared 3)
- Files: `components/timeline/TimelineCard.tsx` 3
  - `components/timeline/TimelineCard.tsx:171` [shared] `lab: 'linear-gradient(135deg,#367895,#5BA63C)',`
  - `components/timeline/TimelineCard.tsx:172` [shared] `test: 'linear-gradient(135deg,#5BA63C,#367895)',`
  - `components/timeline/TimelineCard.tsx:176` [shared] `milestone: 'linear-gradient(135deg,#5BA63C,#3C7A26)',`

**unresolved · EX-1a component-local custom property** · 2 (admin-only 0, shared 2)
- Files: `components/timeline/CardSurveyExperience.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1
  - `components/timeline/CardSurveyExperience.tsx:85` [shared] `.svx{--svx-accent:#367895;--svx-accent-deep:#2E6A86;--svx-good:#5BA63C;--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;--svx-line:#E4E4E3;--`
  - `components/timeline/architectTimeMachineStyles.ts:3` [shared] `.am{--am-berry:#367895;--am-berry-deep:#2E6A86;--am-cherry:#FB2832;--am-cherry-deep:#c81e26;--am-leaf:#5BA63C;--am-amber:#E8920C;`

**unresolved · EX-1b contract name re-declared locally (different value)** · 2 (admin-only 1, shared 1)
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 1; `pages/portal/runtime/AssessmentPanel.tsx` 1
  - `pages/admin/orchestration/composer/composerKit.tsx:164` [admin-only] `--cherry:#FB2832;--cherry-deep:#C20E1E;--cherry-soft:#FDE7E8;--leaf:#5BA63C;--leaf-deep:#3C7A26;--leaf-soft:#E9F5E4;`
  - `pages/portal/runtime/AssessmentPanel.tsx:327` [shared] `--leaf:#5BA63C;--leaf-deep:#3C7A26;--leaf-soft:#E9F5E4;--amber:#E8920C;--amber-soft:#FBEFD9;--muted:#6A7680;--muted2:#95A0A8;`

**unresolved · EX-1b contract name re-declared locally (same value)** · 1 (admin-only 0, shared 1)
- Files: `components/timeline/timeline.css` 1
  - `components/timeline/timeline.css:9` [shared] `--leaf:#77BB4A; --leaf-action:#5BA63C; --leaf-text:#468A2E; --leaf-deep:#3C7A26;`

**Mihret's classification:** _not yet given_

## C0005 · `#718096` · 54 occurrences (admin-only 54, shared 0)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| working | 27 |
| pending-investigation | 17 |
| unresolved | 10 |

**working · D3 role: background** · 14 (admin-only 14, shared 0)
- D3 `background` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 5; `components/admin/intelligence/tabs/openclaw/DashboardSubTab.tsx` 3; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 2; `components/admin/intelligence/AgentDetailDrawer.tsx` 1; `components/admin/intelligence/tabs/DepartmentStrategyTab.tsx` 1; `components/admin/intelligence/tabs/openclaw/ResponseDetailModal.tsx` 1 …
  - `components/admin/intelligence/AgentDetailDrawer.tsx:550` [admin-only] `backgroundColor: DOT_COLORS[step.result] || '#718096',`
  - `components/admin/intelligence/CoryCenterTabs.tsx:162` [admin-only] `style={{ width: 10, height: 10, background: DEPT_COLORS[dept] || '#718096' }}`
  - `components/admin/intelligence/CoryCenterTabs.tsx:194` [admin-only] `background: STATUS_COLORS[agent.status] || '#718096',`

**working · D3 role: text** · 12 (admin-only 12, shared 0)
- D3 `text` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 6; `components/admin/intelligence/tabs/AlertsTab.tsx` 6
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:131` [admin-only] `<small className="fw-semibold text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.5px', color: '#718096' }}>`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:165` [admin-only] `<small className="fw-semibold text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.5px', color: '#718096' }}>`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:201` [admin-only] `<small className="fw-semibold text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.5px', color: '#718096' }}>`

**working · D3 role: border** · 1 (admin-only 1, shared 0)
- D3 `border` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:141` [admin-only] `<li key={a.id} className="px-3 py-2 border-bottom" style={{ borderLeftWidth: '3px', borderLeftStyle: 'solid', borderLeftColor: SEV`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 3 (admin-only 3, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1; `components/admin/intelligence/entityPanel/businessEntityConfig.ts` 1; `components/admin/intelligence/entityPanel/departmentConfig.ts` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:139` [admin-only] `{ label: 'Idle', value: idle, color: '#718096' },`
  - `components/admin/intelligence/entityPanel/businessEntityConfig.ts:15` [admin-only] `system:     { label: 'System',     color: '#718096', bgLight: '#f7fafc' },`
  - `components/admin/intelligence/entityPanel/departmentConfig.ts:13` [admin-only] `infrastructure:  { label: 'Infrastructure',    color: '#718096', bgLight: '#f7fafc' },`

**pending-investigation · map value or non-CSS key `Platform`; painting role not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:68` [admin-only] `Platform: '#718096',`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:82` [admin-only] `Platform: '#718096',`

**pending-investigation · key `stroke` inside a data object, not a style object; consumer not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 2
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:58` [admin-only] `'classDef status_pending fill:#e2e8f0,stroke:#718096,color:#2d3748',`
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:64` [admin-only] `'classDef status_cancelled fill:#e2e8f0,stroke:#718096,color:#2d3748',`

**pending-investigation · map value or non-CSS key `skipped`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/AgentDetailDrawer.tsx` 1
  - `components/admin/intelligence/AgentDetailDrawer.tsx:84` [admin-only] `skipped: '#718096',`

**pending-investigation · map value or non-CSS key `idle`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:45` [admin-only] `idle: '#718096',`

**pending-investigation · map value or non-CSS key `unknown`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:56` [admin-only] `unknown: '#718096',`

**pending-investigation · map value or non-CSS key `Operations`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:73` [admin-only] `Operations: '#718096',`

**pending-investigation · map value or non-CSS key `Maintenance`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:75` [admin-only] `Maintenance: '#718096',`

**pending-investigation · map value or non-CSS key `Infrastructure`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:78` [admin-only] `Infrastructure: '#718096',`

**pending-investigation · no key on the line; role not established** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:93` [admin-only] `return riskColors[label?.toLowerCase()] || '#718096';`

**pending-investigation · in a recharts file; chart element not established (trace needed)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/charts/IntelScatterChart.tsx` 1
  - `components/admin/intelligence/charts/IntelScatterChart.tsx:27` [admin-only] `if (item.risk_level) return RISK_COLORS[item.risk_level.toLowerCase()] || '#718096';`

**pending-investigation · map value or non-CSS key `infrastructure`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/tabs/ActivityTab.tsx` 1
  - `components/admin/intelligence/tabs/ActivityTab.tsx:36` [admin-only] `infrastructure: '#718096',`

**pending-investigation · map value or non-CSS key `trendColor`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:328` [admin-only] `const trendColor = good === null ? '#718096' : good ? 'var(--color-accent)' : 'var(--color-secondary)';`

**unresolved · EX-2 non-recharts chart file (force-graph)** · 6 (admin-only 6, shared 0)
- Files: `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 2; `components/admin/marketing/MarketingFunnelGraph.tsx` 2; `components/admin/intelligence/entityPanel/BusinessMapTab.tsx` 1; `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 1
  - `components/admin/intelligence/entityPanel/BusinessMapTab.tsx:182` [admin-only] `ctx.fillStyle = '#718096';`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:713` [admin-only] `ctx.fillStyle = '#718096';`
  - `components/admin/intelligence/entityPanel/DeptMapTab.tsx:133` [admin-only] `const config = DEPARTMENT_CATEGORIES[d.slug] || { label: d.name, color: '#718096', bgLight: '#f7fafc' };`

**unresolved · EX-2 non-recharts chart file (global d3)** · 3 (admin-only 3, shared 0)
- Files: `components/admin/JourneyTimeline.tsx` 3
  - `components/admin/JourneyTimeline.tsx:407` [admin-only] `.call((g: any) => g.selectAll('.tick text').attr('fill', '#718096').attr('font-size', '10px'));`
  - `components/admin/JourneyTimeline.tsx:456` [admin-only] `tooltip.innerHTML = `<strong>${d.title}</strong><br/><span style="color:${d.color}">${d.category}</span> &middot; ${d.stage}<br/><`
  - `components/admin/JourneyTimeline.tsx:474` [admin-only] `g.append('text').attr('x', 12).attr('y', 0).attr('dominant-baseline', 'middle').attr('font-size', '9px').attr('fill', '#718096').t`

**unresolved · EX-7 colour inside a shadow (shadows out of scope R0 §2.3)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/AgentDetailDrawer.tsx` 1
  - `components/admin/intelligence/AgentDetailDrawer.tsx:552` [admin-only] `boxShadow: '0 0 0 1px ' + (DOT_COLORS[step.result] || '#718096'),`

**Mihret's classification:** _not yet given_
