# Review packet v3 (corrections C1–C4 approved by Mihret, 2026-12-12): C0001 to C0010

Platform commit `48fb4906`. Supersedes nothing: v1 packets are kept unchanged. **No outcome is assigned.** Statuses: `confirmed` (a signed rule or ruling governs the context), `working` (painting role established from source), `pending-investigation` (a mechanical fact still missing), `inventory-correction` (not a colour value), `unresolved` (needs Aleem, EX-n). The "Rule text says" line is a mechanical reading of D3 / R0, never a choice.

D3 families (R0 §3.3): text → `--text-*`; background → `--surface-*`, `--status-*-bg`, `--action-*`; border → `--border-*`. ⚑ = flagged by Aleem ruling 3 C. Flags in *italics* are source facts that may matter to your reading (hover, dark-theme branch, new window …).


## C0001 · `#FFFFFF` · 413 occurrences (admin-only 207, shared 206)

All tokens with this effective light value: `--action-fg`, `--action-green-fg`, `--color-bg`, `--neutral-0`, `--surface-card`, `--surface-page`, `--text-on-accent`, `--text-on-inverse`

| Status | Occurrences |
|---|---|
| confirmed | 38 |
| working | 297 |
| unresolved | 78 |

**confirmed · D6 admin preview string (own line, report only)** · 29 (admin-only 29, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `pages/admin/orchestration/studio/studioKit.tsx` 28; `components/admin/agentDetailV2/OutboundBodyView.tsx` 1
  - `components/admin/agentDetailV2/OutboundBodyView.tsx:69` [admin-only] `return '<!DOCTYPE html><html><body style="margin:0;padding:12px;background:#ffffff">'`
  - `pages/admin/orchestration/studio/studioKit.tsx:55` [admin-only] `body{font-family:Roboto,system-ui,sans-serif;margin:0;padding:16px;color:#1A1A1A;background:#fff}`
  - `pages/admin/orchestration/studio/studioKit.tsx:58` [admin-only] `.cta{display:inline-block;background:#FB2832;color:#fff;padding:8px 14px;border-radius:8px;font-weight:600;fon`

**confirmed · R0 §2.2 brand-bridge class-rule literal (in scope, cited at :96)** · 7 (admin-only 0, shared 7)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `styles/brand-bridge.css` 7
  - `styles/brand-bridge.css:96` [shared] `--bs-btn-color: #fff;`
  - `styles/brand-bridge.css:97` [shared] `--bs-btn-hover-color: #fff;`
  - `styles/brand-bridge.css:98` [shared] `--bs-btn-active-color: #fff;`

**confirmed · A1 recharts series element (dataviz line)** · 1 (admin-only 1, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `components/admin/intelligence/charts/IntelForecastChart.tsx` 1
  - `components/admin/intelligence/charts/IntelForecastChart.tsx:65` [admin-only] `fill="#ffffff"`

**confirmed · A3 comment (allow-list rule A3)** · 1 (admin-only 1, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `utils/agentAvatarColor.ts` 1
  - `utils/agentAvatarColor.ts:18` [admin-only] `// (.wf-av { color:#fff }, themeKit.tsx) — several are already used with white text`

**working · role: text** · 218 (admin-only 102, shared 116)
- Exact text-family tokens: `--text-on-accent`, `--text-on-inverse`
- Rule text says: 2 text-family tokens equal the value and D3 does not order them; the outcome table reads `exact-ambiguous` ("two or more tokens match and no signed rule picks one"). Not applied: your classification.
- Files: `components/timeline/timeline.css` 22; `components/timeline/architectTimeMachineStyles.ts` 13; `components/portal/lesson/ImplementationTask.tsx` 10; `styles/admin-shell.css` 9; `pages/admin/orchestration/composer/composerKit.tsx` 8 …
  - `components/EmailPreview.tsx:76` [admin-only] `backgroundColor: '#1a365d', color: '#fff',`
  - `components/admin/AdminPreviewStackPanel.tsx:100` [admin-only] `<span className="badge" style={{ background: STATUS_COLORS[stack.status] || '#6b7280', color: '#fff', fontSize`
  - `components/admin/agentDetailV2/AgentWorkV2.tsx:155` [admin-only] `style={activeBucket === b.key ? { background: 'var(--adv2-ink)', color: '#fff', borderColor: 'var(--adv2-ink)'` ← AgentWorkV2.tsx:155 inline style ternary { color: '#fff' }

**working · role: background** · 72 (admin-only 33, shared 39)
- Exact background-family tokens: `--action-fg`, `--action-green-fg`, `--surface-card`, `--surface-page`
- EX-5 open: whether `--action-fg` and `--action-green-fg` (DS foreground tokens) count for background. The rule text reads `exact-ambiguous` either way; only the candidate list depends on EX-5.
- Rule text says: 4 background-family tokens equal the value and D3 does not order them; the outcome table reads `exact-ambiguous` ("two or more tokens match and no signed rule picks one"). Not applied: your classification.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 14; `components/timeline/ClaudeStudioRender.tsx` 6; `components/timeline/BuildArtifactsRender.tsx` 5; `styles/global.css` 5; `components/portal/lesson/ImplementationTask.tsx` 4 …
  - `components/EmailPreview.tsx:67` [admin-only] `<div className="border rounded" style={{ backgroundColor: '#fff', overflow: 'hidden' }}>`
  - `components/admin/ClassKitModal.tsx:239` [admin-only] `.class-kit-modal{ position:absolute !important; inset:0 !important; background:#fff !important; padding:0 !imp`
  - `components/admin/PersonHistoryDrawer.tsx:134` [admin-only] `background: '#fff', zIndex: 1091, boxShadow: '-8px 0 32px rgba(0,0,0,0.18)',`

**working · role: border** · 4 (admin-only 3, shared 1)
- Exact border-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No border-family token equals the value, but other tokens do; D3 step 2 reads `exact-ambiguous`. Not applied: your classification.
- Files: `components/admin/intelligence/CoryOrb.tsx` 1; `components/admin/intelligence/tabs/DeptTimelineTab.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1; `pages/admin/HirePersonFirstPreview.tsx` 1
  - `components/admin/intelligence/CoryOrb.tsx:58` [admin-only] `border: '2px solid #fff',`
  - `components/admin/intelligence/tabs/DeptTimelineTab.tsx:121` [admin-only] `border: '2px solid #fff',`
  - `components/timeline/architectTimeMachineStyles.ts:115` [shared] `.am-btn.ghost{background:transparent;color:#cfe0e6;border:1px solid #ffffff33}.am-btn:focus-visible{outline:3p`

**working · traced role: fill/stroke** · 3 (admin-only 1, shared 2)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/portal/lesson/ImplementationTask.tsx` 2; `pages/admin/orchestration/builder/ObjectConfigEngine.tsx` 1
  - `components/portal/lesson/ImplementationTask.tsx:587` [shared] `<CorySpark size={16} color="#fff" /> Ask Cory` ← CoryMark.tsx:9,:11,:24 CorySpark color prop -> <path fill={color}>
  - `components/portal/lesson/ImplementationTask.tsx:605` [shared] `<CorySpark size={16} color="#fff" /> Preparing briefing...` ← CoryMark.tsx:9,:11,:24 CorySpark color prop -> <path fill={color}>
  - `pages/admin/orchestration/builder/ObjectConfigEngine.tsx:20` [admin-only] `const PreviewMentorFace = ({ size = 40 }: { size?: number }) => <CorySpark size={Math.round(size * 0.62)} colo` ← CoryMark.tsx:24 CorySpark <path fill={color}>

**unresolved · EX-1a component-local custom property** · 24 (admin-only 6, shared 18)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/CardSurveyExperience.tsx` 4; `components/timeline/CommunityThreadPanel.tsx` 4; `components/timeline/PeerWinsPanel.tsx` 4; `components/timeline/architectTimeMachineStyles.ts` 2; `pages/admin/careerDesk/careerDesk.css` 2 …
  - `components/portfolio/portfolio.css:25` [shared] `--pf-card: #ffffff;`
  - `components/timeline/CardSurveyExperience.tsx:85` [shared] `.svx{--svx-accent:#367895;--svx-accent-deep:#2E6A86;--svx-good:#5BA63C;--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;-`
  - `components/timeline/CardSurveyExperience.tsx:86` [shared] `@media (prefers-color-scheme:dark){.svx{--svx-ink:#FFFFFF;--svx-muted:#B4B4B4;--svx-line:rgba(255,255,255,.14)`

**unresolved · EX-6 learner lesson iframe: D6 scope** · 21 (admin-only 0, shared 21)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/cardDocs.ts` 21
  - `components/timeline/cardDocs.ts:60` [shared] `@media(prefers-color-scheme:dark){body{background:#231f1b;color:#ece7e0}.eyebrow,.src a{color:#ff6b83}strong{c`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`

**unresolved · EX-3 recharts chart chrome (axis/grid/tooltip/legend)** · 16 (admin-only 16, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- *Flags: Sankey hover tooltip (setTip :175, from :224/:343), plain HTML, not recharts <Tooltip> ×1*
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 5; `components/admin/campaigns/journey/JourneySankeyChart.tsx` 1; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1; `components/admin/intelligence/charts/IntelComboChart.tsx` 1 …
  - `components/admin/campaigns/journey/JourneySankeyChart.tsx:428` [admin-only] `<strong style={{ display: 'block', marginBottom: 3, color: '#ffffff' }}>` ← JourneySankeyChart.tsx:419-428 plain HTML <div style={{...}}> tooltip (own `tip` state, not recharts <Tooltip>)
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:256` [admin-only] `background: '#fff',`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:310` [admin-only] `<Tooltip contentStyle={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 6, fontSiz`

**unresolved · EX-2 non-recharts chart file (force-graph)** · 10 (admin-only 10, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/marketing/MarketingFunnelGraph.tsx` 5; `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 3; `components/admin/intelligence/entityPanel/BusinessMapTab.tsx` 1; `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 1
  - `components/admin/intelligence/entityPanel/BusinessMapTab.tsx:194` [admin-only] `ctx.fillStyle = '#fff';`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:730` [admin-only] `ctx.fillStyle = '#fff';`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:291` [admin-only] `background: 'white', border: '1px solid #e2e8f0', borderRadius: 6,`

**unresolved · EX-2 non-recharts chart file (global d3)** · 3 (admin-only 3, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/JourneyTimeline.tsx` 3
  - `components/admin/JourneyTimeline.tsx:208` [admin-only] `color: reached ? '#fff' : '#a0aec0',`
  - `components/admin/JourneyTimeline.tsx:448` [admin-only] `.attr('stroke', '#fff')`
  - `components/admin/JourneyTimeline.tsx:495` [admin-only] `background: '#1a202c', color: '#fff', padding: '8px 12px',`

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 2 (admin-only 2, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/charts/IntelHeatmap.tsx` 1; `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelHeatmap.tsx:107` [admin-only] `fill={val > (min + max) / 2 ? '#fff' : 'var(--color-text)'}`
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:112` [admin-only] `stroke="#fff"`

**unresolved · EX-1b contract name re-declared locally (same value)** · 1 (admin-only 0, shared 1)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/timeline.css` 1
  - `components/timeline/timeline.css:12` [shared] `--surface-page:#FFFFFF; --surface-subtle:#F8F8F7; --surface-sunken:#F1F1F0;`

**unresolved · EX-1b contract name re-declared locally (different value)** · 1 (admin-only 0, shared 1)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/timeline.css` 1
  - `components/timeline/timeline.css:30` [shared] `--text-strong:#FFFFFF; --text-body:#E4E4E3; --text-muted:#B4B4B4;`

Decidable by you under existing authority: **335**; needs Aleem (open exceptions): **78**.

**Mihret's classification:** _not yet given_

## C0002 · `#367895` · 118 occurrences (admin-only 60, shared 58)

All tokens with this effective light value: `--berry`, `--blue-500`, `--border-focus`, `--brand-tertiary`, `--bs-info`, `--chart-1`, `--color-info`, `--seq-5`, `--status-info`

| Status | Occurrences |
|---|---|
| confirmed | 30 |
| working | 57 |
| unresolved | 31 |

**confirmed · D6 admin preview string (own line, report only)** · 28 (admin-only 28, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `pages/admin/orchestration/studio/studioKit.tsx` 28
  - `pages/admin/orchestration/studio/studioKit.tsx:57` [admin-only] `.card{border:1px solid #E4E4E4;border-left:3px solid #367895;border-radius:10px;padding:12px;margin-bottom:10p`
  - `pages/admin/orchestration/studio/studioKit.tsx:117` [admin-only] `.es-nameedit:focus-within{border-color:#367895;background:#fff;box-shadow:0 0 0 3px rgba(54,120,149,.12)}`
  - `pages/admin/orchestration/studio/studioKit.tsx:123` [admin-only] `.es-card:hover{border-color:#367895;box-shadow:0 4px 14px rgba(26,26,26,.08);transform:translateY(-1px)}`

**confirmed · A3 comment (allow-list rule A3)** · 2 (admin-only 1, shared 1)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `components/admin/revenueFlow/flowTokens.ts` 1; `styles/brand-bridge.css` 1
  - `components/admin/revenueFlow/flowTokens.ts:24` [admin-only] `*       light  #367895 / #FB2832 — CVD ΔE 14.1 protan, normal-vision 32.9, contrast both ≥3:1`
  - `styles/brand-bridge.css:15` [shared] `Brand: cherry #FB2832 primary, leaf #77BB4A, berry #367895,`

**working · role: text** · 21 (admin-only 5, shared 16)
- Exact text-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No text-family token equals the value, but other tokens do; D3 step 2 reads `exact-ambiguous`. Not applied: your classification.
- Files: `components/portal/lesson/ImplementationTask.tsx` 13; `pages/admin/orchestration/TimelineEditorTab.tsx` 5; `components/portal/lesson/PromptTemplate.tsx` 3
  - `components/portal/lesson/ImplementationTask.tsx:417` [shared] `<i className="bi bi-rocket" style={{ color: '#367895', fontSize: 14 }}></i>`
  - `components/portal/lesson/ImplementationTask.tsx:420` [shared] `<span className="badge" style={{ background: 'rgba(54,120,149,0.10)', color: '#367895', fontSize: 10 }}>Hands-`
  - `components/portal/lesson/ImplementationTask.tsx:435` [shared] `<span className="text-uppercase fw-bold d-block mb-2" style={{ fontSize: 10, color: '#367895', letterSpacing: `

**working · role: background** · 15 (admin-only 10, shared 5)
- Exact background-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No background-family token equals the value, but other tokens do; D3 step 2 reads `exact-ambiguous`. Not applied: your classification.
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 5; `pages/admin/orchestration/TimelineEditorTab.tsx` 3; `components/timeline/CardDetailBody.tsx` 2; `components/timeline/cardComments.css` 2; `components/timeline/TimelineCard.tsx` 1 …
  - `components/timeline/CardDetailBody.tsx:467` [shared] `<i style={{ display: 'block', height: '100%', width: `${blogReadPct}%`, background: '#367895', transition: 'wi`
  - `components/timeline/CardDetailBody.tsx:488` [shared] `<i style={{ display: 'block', height: '100%', width: `${dwellPct}%`, background: '#367895', transition: 'width`
  - `components/timeline/TimelineCard.tsx:155` [shared] `export const visualFor = (band: string): Visual => BAND[band] || { kind: 'reading', color: '#367895' };` ← components/timeline/TimelineCard.tsx:473 <span className="mt-chip"><span className="sw" style={{ background: v.color }} />{card.student_label}</span>;

**working · role: border** · 12 (admin-only 7, shared 5)
- Exact border-family tokens: `--border-focus`
- Rule text says: D3 step 1 names one border-family token (`--border-focus`); the outcome table reads `exact` for that. Not applied: your classification (EX-5 if the token's meaning differs from the use).
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 7; `components/portal/lesson/ImplementationTask.tsx` 3; `components/portal/lesson/PromptTemplate.tsx` 1; `components/timeline/timeline.css` 1
  - `components/portal/lesson/ImplementationTask.tsx:410` [shared] `<div className="card border-0 shadow-sm mb-4" style={{ borderLeft: '4px solid #367895' }}>`
  - `components/portal/lesson/ImplementationTask.tsx:564` [shared] `border: step2Done ? 'none' : '2px solid #367895',`
  - `components/portal/lesson/ImplementationTask.tsx:688` [shared] `border: taskCompleted ? 'none' : `2px solid ${step3Active ? '#367895' : '#cbd5e1'}`,`

**working · traced role: background; border (top)** · 7 (admin-only 0, shared 7)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/timeline/TimelineCard.tsx` 7
  - `components/timeline/TimelineCard.tsx:115` [shared] `media: { kind: 'video', color: '#367895' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua
  - `components/timeline/TimelineCard.tsx:122` [shared] `question: { kind: 'reading', color: '#367895' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua
  - `components/timeline/TimelineCard.tsx:123` [shared] `announcement: { kind: 'reading', color: '#367895' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua

**working · traced role: fill/stroke** · 1 (admin-only 0, shared 1)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- *Flags: decorative illustration ×1*
- Files: `components/timeline/ArchitectTimeMachineParts.tsx` 1
  - `components/timeline/ArchitectTimeMachineParts.tsx:18` [shared] `<g className="am-drift" transform="translate(95,75)"><circle r="64" fill="none" stroke="#367895" strokeOpacity` ← ArchitectTimeMachineParts.tsx:18 decorative SVG <circle fill/stroke> attributes

**working · traced role: multiple roles (background, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 1
  - `pages/admin/orchestration/TimelineEditorTab.tsx:38` [admin-only] `pre_class: '#6B6B6B', learn: '#367895', practice: '#E8920C', build: '#FB2832',` ← pages/admin/orchestration/TimelineEditorTab.tsx:262 <span aria-hidden style={{ display: 'inline-block', width: 10, fontSize: 10, color: BUCKET_COLOR[b

**unresolved · EX-8 gradient stop (D3 names no role)** · 14 (admin-only 0, shared 14)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/TimelineCard.tsx` 5; `components/portal/lesson/ImplementationTask.tsx` 3; `components/portal/lesson/PromptTemplate.tsx` 2; `components/portal/lesson/ConfusionRecoveryDrawer.tsx` 1; `components/portal/lesson/KnowledgeChecks.tsx` 1 …
  - `components/portal/lesson/ConfusionRecoveryDrawer.tsx:252` [shared] `background: 'linear-gradient(135deg, #FB2832 0%, #367895 100%)',`
  - `components/portal/lesson/ImplementationTask.tsx:582` [shared] `background: 'linear-gradient(135deg, #367895 0%, #FB2832 100%)',`
  - `components/portal/lesson/ImplementationTask.tsx:600` [shared] `background: 'linear-gradient(135deg, #367895 0%, #FB2832 100%)',`

**unresolved · EX-11 (traced consumer)** · 7 (admin-only 7, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 7
  - `pages/admin/orchestration/TimelineEditorTab.tsx:62` [admin-only] `media: '#367895', live_class: '#367895', video_feedback: '#367895', demo: '#367895', interview: '#367895', pre` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so
  - `pages/admin/orchestration/TimelineEditorTab.tsx:62` [admin-only] `media: '#367895', live_class: '#367895', video_feedback: '#367895', demo: '#367895', interview: '#367895', pre` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so
  - `pages/admin/orchestration/TimelineEditorTab.tsx:62` [admin-only] `media: '#367895', live_class: '#367895', video_feedback: '#367895', demo: '#367895', interview: '#367895', pre` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so

**unresolved · EX-1a component-local custom property** · 4 (admin-only 0, shared 4)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/CardSurveyExperience.tsx` 1; `components/timeline/CommunityThreadPanel.tsx` 1; `components/timeline/PeerWinsPanel.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1
  - `components/timeline/CardSurveyExperience.tsx:85` [shared] `.svx{--svx-accent:#367895;--svx-accent-deep:#2E6A86;--svx-good:#5BA63C;--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;-`
  - `components/timeline/CommunityThreadPanel.tsx:224` [shared] `.ct{--ct-accent:#367895;--ct-gold:#E8920C;--ct-cherry:#FB2832;--ct-cherry-deep:#C20E1E;--ct-leaf:#3F7A2E;--ct-`
  - `components/timeline/PeerWinsPanel.tsx:164` [shared] `.pw{--pw-accent:#367895;--pw-gold:#E8920C;--pw-cherry:#FB2832;--pw-cherry-deep:#C20E1E;--pw-leaf:#3F7A2E;--pw-`

**unresolved · EX-1b contract name re-declared locally (same value)** · 3 (admin-only 1, shared 2)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/timeline.css` 1; `pages/admin/orchestration/composer/composerKit.tsx` 1; `pages/portal/runtime/AssessmentPanel.tsx` 1
  - `components/timeline/timeline.css:10` [shared] `--berry:#367895; --berry-hover:#2E6A86;`
  - `pages/admin/orchestration/composer/composerKit.tsx:163` [admin-only] `.cc{--ink:#141719;--paper:#fff;--mist:#F5F7F8;--sunken:#EEF2F3;--berry:#367895;--berry-deep:#2E6A86;--berry-so`
  - `pages/portal/runtime/AssessmentPanel.tsx:326` [shared] `--berry:#367895;--berry-deep:#2E6A86;--berry-soft:#E6F0F3;--cherry:#FB2832;--cherry-deep:#C20E1E;--cherry-soft`

**unresolved · EX-6 learner lesson iframe: D6 scope** · 2 (admin-only 0, shared 2)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/cardDocs.ts` 2
  - `components/timeline/cardDocs.ts:22` [shared] `p{margin:0 0 10px} ul,ol{padding-left:20px;margin:0 0 10px} li{margin-bottom:4px} a{color:#367895} img{max-wid`
  - `components/timeline/cardDocs.ts:56` [shared] `a{color:#367895}img{max-width:100%;height:auto;border-radius:10px}strong{color:#111}`

**unresolved · EX-2 (traced consumer)** · 1 (admin-only 0, shared 1)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/visuals/MermaidDiagram.tsx` 1
  - `components/visuals/MermaidDiagram.tsx:30` [shared] `lineColor: '#367895',` ← MermaidDiagram.tsx:28-31 Mermaid themeVariables (primaryColor, lineColor ...)

Decidable by you under existing authority: **87**; needs Aleem (open exceptions): **31**.

**Mihret's classification:** _not yet given_

## C0003 · `#FB2832` · 102 occurrences (admin-only 36, shared 66)

All tokens with this effective light value: `--action-bg`⚑, `--border-brand`, `--brand-accent`, `--brand-primary`, `--bs-primary`, `--chart-2`, `--cherry`, `--color-primary`, `--red-500`, `--surface-brand`

| Status | Occurrences |
|---|---|
| confirmed | 16 |
| working | 48 |
| unresolved | 38 |

**confirmed · A3 comment (allow-list rule A3)** · 10 (admin-only 8, shared 2)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `pages/admin/live/studioSetup.css` 3; `components/admin/commsHub/commsHub.css` 1; `components/admin/revenueFlow/flowTokens.ts` 1; `components/admin/shell/EmptyState.tsx` 1; `components/admin/voiceStudio/voiceStudio.css` 1 …
  - `components/admin/commsHub/commsHub.css:266` [admin-only] `- the shared button colors measured under 4.5:1 here (white on #fb2832 3.85, #e5121d outline 4.45,`
  - `components/admin/revenueFlow/flowTokens.ts:24` [admin-only] `*       light  #367895 / #FB2832 — CVD ΔE 14.1 protan, normal-vision 32.9, contrast both ≥3:1`
  - `components/admin/shell/EmptyState.tsx:28` [shared] `* Second, the accent comes from `--color-primary` rather than a hardcoded `#FB2832`. The old`

**confirmed · D6 admin preview string (own line, report only)** · 6 (admin-only 6, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `pages/admin/orchestration/studio/studioKit.tsx` 6
  - `pages/admin/orchestration/studio/studioKit.tsx:58` [admin-only] `.cta{display:inline-block;background:#FB2832;color:#fff;padding:8px 14px;border-radius:8px;font-weight:600;fon`
  - `pages/admin/orchestration/studio/studioKit.tsx:186` [admin-only] `.es-video .tlv-bigplay svg{width:28px;height:28px;color:#FB2832;margin-left:3px}`
  - `pages/admin/orchestration/studio/studioKit.tsx:212` [admin-only] `.es-lifedot.done{background:#367895;border-color:#367895;color:#fff}.es-lifedot.cur{background:#FB2832;border-`

**working · role: text** · 20 (admin-only 3, shared 17)
- Exact text-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No text-family token equals the value, but other tokens do; D3 step 2 reads `exact-ambiguous`. Not applied: your classification.
- Files: `components/portal/lesson/ImplementationTask.tsx` 2; `components/portal/lesson/KnowledgeChecks.tsx` 2; `components/portal/lesson/LessonStepTracker.tsx` 2; `components/portal/lesson/PromptTemplate.tsx` 2; `components/portal/lesson/ReflectionQuestions.tsx` 2 …
  - `components/portal/lesson/AIStrategy.tsx:74` [shared] `<i className="bi bi-robot" style={{ color: '#FB2832', fontSize: 14 }}></i>`
  - `components/portal/lesson/ConfusionRecoveryDrawer.tsx:200` [shared] `color: '#FB2832',`
  - `components/portal/lesson/ImplementationTask.tsx:439` [shared] `style={{ width: 18, height: 18, background: 'rgba(251,40,50,0.08)', color: '#FB2832', fontSize: 10, fontWeight`

**working · role: background** · 13 (admin-only 9, shared 4)
- Exact background-family tokens: `--action-bg`⚑, `--surface-brand`
- Rule text says: 2 background-family tokens equal the value and D3 does not order them; the outcome table reads `exact-ambiguous` ("two or more tokens match and no signed rule picks one"). Not applied: your classification.
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 7; `components/portal/lesson/KnowledgeChecks.tsx` 3; `components/portal/lesson/LessonStepTracker.tsx` 1; `components/ui/ErrorBoundary.tsx` 1; `utils/agentAvatarColor.ts` 1
  - `components/portal/lesson/KnowledgeChecks.tsx:193` [shared] `background: '#FB2832',`
  - `components/portal/lesson/KnowledgeChecks.tsx:287` [shared] `style={{ accentColor: '#FB2832' }}` ← components/portal/lesson/KnowledgeChecks.tsx:275 background: bg,
  - `components/portal/lesson/KnowledgeChecks.tsx:376` [shared] `background: '#FB2832',`

**working · traced role: background; border (top)** · 8 (admin-only 0, shared 8)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/timeline/TimelineCard.tsx` 8
  - `components/timeline/TimelineCard.tsx:116` [shared] `live_class: { kind: 'video', color: '#FB2832' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua
  - `components/timeline/TimelineCard.tsx:118` [shared] `event: { kind: 'event', color: '#FB2832' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua
  - `components/timeline/TimelineCard.tsx:136` [shared] `promptlab: { kind: 'lab', color: '#FB2832' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua

**working · role: border** · 2 (admin-only 0, shared 2)
- Exact border-family tokens: `--border-brand`
- Rule text says: D3 step 1 names one border-family token (`--border-brand`); the outcome table reads `exact` for that. Not applied: your classification (EX-5 if the token's meaning differs from the use).
- Files: `components/portal/lesson/AIStrategy.tsx` 1; `components/portal/lesson/KnowledgeChecks.tsx` 1
  - `components/portal/lesson/AIStrategy.tsx:71` [shared] `<div className="card border-0 shadow-sm mb-4" style={{ borderLeft: '4px solid #FB2832' }}>`
  - `components/portal/lesson/KnowledgeChecks.tsx:265` [shared] `if (isSelected && !showAnswered) { borderColor = '#FB2832'; bg = 'rgba(251,40,50,0.08)'; }` ← KnowledgeChecks.tsx:263-267 let borderColor/bg (reassigned per state) -> :274 border: `1.5px solid ${borderColor}`, :275 background: bg

**working · traced role: multiple roles (border, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/campaigns/journey/JourneyInsightRail.tsx` 1
  - `components/admin/campaigns/journey/JourneyInsightRail.tsx:20` [admin-only] `leak: { label: 'Largest leak', color: '#FB2832' },` ← components/admin/campaigns/journey/JourneyInsightRail.tsx:59 borderLeft: `3px solid ${insight.sufficient ? tone.color : '#8C8C8C'}`,; components/admin

**working · traced role: multiple roles (chart-series recharts Sankey; background; border)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/campaigns/journey/journeyPalette.ts` 1
  - `components/admin/campaigns/journey/journeyPalette.ts:29` [admin-only] `outreach: '#FB2832',` ← journeyPalette.ts:49 stageColor/:53 deadEndColor -> JourneySankeyChart.tsx:139-141 colorForNode -> :195,:204 node fill, :296 link stroke; OutreachJour

**working · traced role: chart-series (recharts Sankey node fill / link stroke)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/visitors/VisitorSankeyFlow.tsx` 1
  - `components/admin/visitors/VisitorSankeyFlow.tsx:39` [admin-only] `const SOURCE_COLORS_LIGHT = ['#FB2832', '#2BA39A', '#E8920C', '#7A5AF0', '#5BA63C', '#C2185B', '#6B6B6B'];` ← VisitorSankeyFlow.tsx:114 palette, :161 map, :254 fill -> :266 <Rectangle fill> in custom Sankey node; :299 stroke -> :304 link path; :174-185 light/d

**working · traced role: fill/stroke** · 1 (admin-only 0, shared 1)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/timeline/ArchitectTimeMachineParts.tsx` 1
  - `components/timeline/ArchitectTimeMachineParts.tsx:61` [shared] `const col = (r: number) => (r > 60 ? '#FB2832' : r > 36 ? '#E8920C' : '#77BB4A');` ← components/timeline/ArchitectTimeMachineParts.tsx:68 {horizon.map((h, i) => { const x = 40 + i * step; const y = 112 - h.risk; return (<g key={i}><cir

**working · traced role: multiple roles (background, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 1
  - `pages/admin/orchestration/TimelineEditorTab.tsx:38` [admin-only] `pre_class: '#6B6B6B', learn: '#367895', practice: '#E8920C', build: '#FB2832',` ← pages/admin/orchestration/TimelineEditorTab.tsx:262 <span aria-hidden style={{ display: 'inline-block', width: 10, fontSize: 10, color: BUCKET_COLOR[b

**unresolved · EX-6 learner lesson iframe: D6 scope** · 14 (admin-only 0, shared 14)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/cardDocs.ts` 14
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`

**unresolved · EX-8 gradient stop (D3 names no role)** · 10 (admin-only 1, shared 9)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/portal/lesson/ImplementationTask.tsx` 3; `components/portal/lesson/PromptTemplate.tsx` 2; `components/timeline/TimelineCard.tsx` 2; `components/common/AutofillButton.css` 1; `components/portal/lesson/ConfusionRecoveryDrawer.tsx` 1 …
  - `components/common/AutofillButton.css:14` [admin-only] `background: linear-gradient(135deg, #FB2832 0%, #F0731C 55%, #E8920C 100%);`
  - `components/portal/lesson/ConfusionRecoveryDrawer.tsx:252` [shared] `background: 'linear-gradient(135deg, #FB2832 0%, #367895 100%)',`
  - `components/portal/lesson/ImplementationTask.tsx:582` [shared] `background: 'linear-gradient(135deg, #367895 0%, #FB2832 100%)',`

**unresolved · EX-11 (traced consumer)** · 4 (admin-only 4, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 4
  - `pages/admin/orchestration/TimelineEditorTab.tsx:66` [admin-only] `task: '#FB2832', build_story: '#FB2832', github: '#FB2832', artifact: '#FB2832',` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so
  - `pages/admin/orchestration/TimelineEditorTab.tsx:66` [admin-only] `task: '#FB2832', build_story: '#FB2832', github: '#FB2832', artifact: '#FB2832',` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so
  - `pages/admin/orchestration/TimelineEditorTab.tsx:66` [admin-only] `task: '#FB2832', build_story: '#FB2832', github: '#FB2832', artifact: '#FB2832',` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so

**unresolved · EX-1a component-local custom property** · 3 (admin-only 0, shared 3)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/CommunityThreadPanel.tsx` 1; `components/timeline/PeerWinsPanel.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1
  - `components/timeline/CommunityThreadPanel.tsx:224` [shared] `.ct{--ct-accent:#367895;--ct-gold:#E8920C;--ct-cherry:#FB2832;--ct-cherry-deep:#C20E1E;--ct-leaf:#3F7A2E;--ct-`
  - `components/timeline/PeerWinsPanel.tsx:164` [shared] `.pw{--pw-accent:#367895;--pw-gold:#E8920C;--pw-cherry:#FB2832;--pw-cherry-deep:#C20E1E;--pw-leaf:#3F7A2E;--pw-`
  - `components/timeline/architectTimeMachineStyles.ts:3` [shared] `.am{--am-berry:#367895;--am-berry-deep:#2E6A86;--am-cherry:#FB2832;--am-cherry-deep:#c81e26;--am-leaf:#5BA63C;`

**unresolved · EX-1b contract name re-declared locally (same value)** · 3 (admin-only 1, shared 2)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/timeline.css` 1; `pages/admin/orchestration/composer/composerKit.tsx` 1; `pages/portal/runtime/AssessmentPanel.tsx` 1
  - `components/timeline/timeline.css:8` [shared] `--cherry:#FB2832; --cherry-text:#E5121D; --cherry-deep:#C20E1E;`
  - `pages/admin/orchestration/composer/composerKit.tsx:164` [admin-only] `--cherry:#FB2832;--cherry-deep:#C20E1E;--cherry-soft:#FDE7E8;--leaf:#5BA63C;--leaf-deep:#3C7A26;--leaf-soft:#E`
  - `pages/portal/runtime/AssessmentPanel.tsx:326` [shared] `--berry:#367895;--berry-deep:#2E6A86;--berry-soft:#E6F0F3;--cherry:#FB2832;--cherry-deep:#C20E1E;--cherry-soft`

**unresolved · EX-8 (traced consumer)** · 2 (admin-only 0, shared 2)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/ArchitectTimeMachineParts.tsx` 2
  - `components/timeline/ArchitectTimeMachineParts.tsx:15` [shared] `<radialGradient id="amc" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffd9b0" /><stop offset="40%" ` ← ArchitectTimeMachineParts.tsx:14-15 SVG <radialGradient><stop stopColor> - gradient stops
  - `components/timeline/ArchitectTimeMachineParts.tsx:15` [shared] `<radialGradient id="amc" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffd9b0" /><stop offset="40%" ` ← ArchitectTimeMachineParts.tsx:14-15 SVG <radialGradient><stop stopColor> - gradient stops

**unresolved · EX-2 (traced consumer)** · 2 (admin-only 0, shared 2)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/visuals/MermaidDiagram.tsx` 1; `pages/admin/govBidAssessment.ts` 1
  - `components/visuals/MermaidDiagram.tsx:31` [shared] `primaryBorderColor: '#FB2832',` ← MermaidDiagram.tsx:28-31 Mermaid themeVariables (primaryColor, lineColor ...)
  - `pages/admin/govBidAssessment.ts:294` [shared] `'  classDef current stroke:#FB2832,stroke-width:4px,font-weight:bold;',` ← govBidAssessment.ts:294 Mermaid `classDef current stroke:` string

Decidable by you under existing authority: **64**; needs Aleem (open exceptions): **38**.

**Mihret's classification:** _not yet given_

## C0004 · `#5BA63C` · 63 occurrences (admin-only 26, shared 37)

All tokens with this effective light value: `--action-green-bg`⚑, `--activity-green`, `--chart-3`, `--color-accent`, `--color-success`, `--green-600`, `--leaf-action`, `--status-success`

| Status | Occurrences |
|---|---|
| confirmed | 4 |
| working | 32 |
| unresolved | 27 |

**confirmed · A3 comment (allow-list rule A3)** · 4 (admin-only 4, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `components/admin/revenueFlow/flowTokens.ts` 2; `pages/admin/live/workspace/workspace.css` 1; `utils/agentAvatarColor.ts` 1
  - `components/admin/revenueFlow/flowTokens.ts:38` [admin-only] `*     light  --chart-3 #5BA63C ↔ --chart-4 #E8920C   ΔE  1.8 (protan)`
  - `components/admin/revenueFlow/flowTokens.ts:49` [admin-only] `*     good  #5BA63C  2.94:1`
  - `pages/admin/live/workspace/workspace.css:6` [admin-only] `/* --status-success (#5BA63C) is about 2.9:1 on white, too light for 11px labels; green-800 is about 6.3:1.`

**working · role: background** · 14 (admin-only 11, shared 3)
- Exact background-family tokens: `--action-green-bg`⚑
- Rule text says: D3 step 1 names one background-family token (`--action-green-bg`⚑); the outcome table reads `exact` for that. Not applied: your classification (EX-5 if the token's meaning differs from the use).
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 5; `pages/admin/orchestration/studio/Sandbox.tsx` 2; `components/admin/visitors/VisitorSankeyFlow.tsx` 1; `components/timeline/PeerWinsPanel.tsx` 1; `components/timeline/TimelineCard.tsx` 1 …
  - `components/admin/visitors/VisitorSankeyFlow.tsx:563` [admin-only] `background: c.conversion_rate >= best * 0.6 ? '#5BA63C' : c.conversion_rate > 0 ? '#E8920C' : '#8C8C8C',` ← components/admin/visitors/VisitorSankeyFlow.tsx:563 background: c.conversion_rate >= best * 0.6 ? '#5BA63C' : c.conversion_rate > 0 ? '#E8920C' : '#8C
  - `components/timeline/PeerWinsPanel.tsx:226` [shared] `.pw-ba .af{background:color-mix(in srgb,#5BA63C 14%,transparent);color:var(--pw-ink);font-weight:600}`
  - `components/timeline/TimelineCard.tsx:669` [shared] `<i style={{ display: 'block', height: '100%', width: `${Math.min(100, watch.watched_pct)}%`, background: watch`

**working · traced role: background; border (top)** · 9 (admin-only 0, shared 9)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/timeline/TimelineCard.tsx` 9
  - `components/timeline/TimelineCard.tsx:126` [shared] `peer_wins: { kind: 'reading', color: '#5BA63C' },   // Cohort Wins grid — green = growth/celebration` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua
  - `components/timeline/TimelineCard.tsx:133` [shared] `quiz: { kind: 'test', color: '#5BA63C' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua
  - `components/timeline/TimelineCard.tsx:134` [shared] `exam: { kind: 'test', color: '#5BA63C' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua

**working · role: text** · 3 (admin-only 1, shared 2)
- Exact text-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No text-family token equals the value, but other tokens do; D3 step 2 reads `exact-ambiguous`. Not applied: your classification.
- Files: `components/timeline/CardDetailBody.tsx` 1; `components/timeline/TimelineCard.tsx` 1; `pages/admin/AdminVisitorsPage.tsx` 1
  - `components/timeline/CardDetailBody.tsx:461` [shared] `? <span style={{ color: '#5BA63C', fontWeight: 600 }}>✓ Read — collect your points below</span>`
  - `components/timeline/TimelineCard.tsx:671` [shared] `<span style={{ fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', color: watch.met ? '#5BA63C' : 'var(--text`
  - `pages/admin/AdminVisitorsPage.tsx:307` [admin-only] `green: '#5BA63C',` ← pages/admin/AdminVisitorsPage.tsx:930 { label: 'Visitors', value: allTotal, color: TILE.violet, sub: 'crawlers excluded' },; pages/admin/AdminVisitors

**working · traced role: chart-series (recharts Sankey node fill / link stroke)** · 2 (admin-only 2, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/visitors/VisitorSankeyFlow.tsx` 2
  - `components/admin/visitors/VisitorSankeyFlow.tsx:39` [admin-only] `const SOURCE_COLORS_LIGHT = ['#FB2832', '#2BA39A', '#E8920C', '#7A5AF0', '#5BA63C', '#C2185B', '#6B6B6B'];` ← VisitorSankeyFlow.tsx:114 palette, :161 map, :254 fill -> :266 <Rectangle fill> in custom Sankey node; :299 stroke -> :304 link path; :174-185 light/d
  - `components/admin/visitors/VisitorSankeyFlow.tsx:174` [admin-only] `Identified: '#5BA63C',` ← VisitorSankeyFlow.tsx:114 palette, :161 map, :254 fill -> :266 <Rectangle fill> in custom Sankey node; :299 stroke -> :304 link path; :174-185 light/d

**working · traced role: multiple roles (chart-series recharts Sankey; background; border)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/campaigns/journey/journeyPalette.ts` 1
  - `components/admin/campaigns/journey/journeyPalette.ts:32` [admin-only] `outcome: '#5BA63C',` ← journeyPalette.ts:49 stageColor/:53 deadEndColor -> JourneySankeyChart.tsx:139-141 colorForNode -> :195,:204 node fill, :296 link stroke; OutreachJour

**working · traced role: fill/stroke** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/visitors/VisitorSankeyFlow.tsx` 1
  - `components/admin/visitors/VisitorSankeyFlow.tsx:399` [admin-only] `<div className="h-100 p-2 rounded" style={{ background: 'var(--surface-sunken, #f7f7f6)', borderLeft: '4px sol` ← components/admin/visitors/VisitorSankeyFlow.tsx:304 stroke={stroke}

**working · role: border** · 1 (admin-only 0, shared 1)
- Exact border-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No border-family token equals the value, but other tokens do; D3 step 2 reads `exact-ambiguous`. Not applied: your classification.
- Files: `components/timeline/timeline.css` 1
  - `components/timeline/timeline.css:384` [shared] `.tl-de .ssgen-orb span:nth-child(3){inset:18px;border-top-color:#5BA63C;animation-duration:1.9s}`

**working · traced role: multiple roles (background, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 1
  - `pages/admin/orchestration/TimelineEditorTab.tsx:39` [admin-only] `reflect: '#8256B5', share: '#5BA63C', advance: '#B5710A',` ← pages/admin/orchestration/TimelineEditorTab.tsx:262 <span aria-hidden style={{ display: 'inline-block', width: 10, fontSize: 10, color: BUCKET_COLOR[b

**unresolved · EX-6 learner lesson iframe: D6 scope** · 15 (admin-only 0, shared 15)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/cardDocs.ts` 15
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`

**unresolved · EX-11 (traced consumer)** · 4 (admin-only 4, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 4
  - `pages/admin/orchestration/TimelineEditorTab.tsx:67` [admin-only] `event: '#B5710A', milestone: '#5BA63C', achievement: '#5BA63C', badge: '#5BA63C', streak: '#5BA63C',` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so
  - `pages/admin/orchestration/TimelineEditorTab.tsx:67` [admin-only] `event: '#B5710A', milestone: '#5BA63C', achievement: '#5BA63C', badge: '#5BA63C', streak: '#5BA63C',` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so
  - `pages/admin/orchestration/TimelineEditorTab.tsx:67` [admin-only] `event: '#B5710A', milestone: '#5BA63C', achievement: '#5BA63C', badge: '#5BA63C', streak: '#5BA63C',` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so

**unresolved · EX-8 gradient stop (D3 names no role)** · 3 (admin-only 0, shared 3)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/TimelineCard.tsx` 3
  - `components/timeline/TimelineCard.tsx:171` [shared] `lab: 'linear-gradient(135deg,#367895,#5BA63C)',`
  - `components/timeline/TimelineCard.tsx:172` [shared] `test: 'linear-gradient(135deg,#5BA63C,#367895)',`
  - `components/timeline/TimelineCard.tsx:176` [shared] `milestone: 'linear-gradient(135deg,#5BA63C,#3C7A26)',`

**unresolved · EX-1a component-local custom property** · 2 (admin-only 0, shared 2)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/CardSurveyExperience.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1
  - `components/timeline/CardSurveyExperience.tsx:85` [shared] `.svx{--svx-accent:#367895;--svx-accent-deep:#2E6A86;--svx-good:#5BA63C;--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;-`
  - `components/timeline/architectTimeMachineStyles.ts:3` [shared] `.am{--am-berry:#367895;--am-berry-deep:#2E6A86;--am-cherry:#FB2832;--am-cherry-deep:#c81e26;--am-leaf:#5BA63C;`

**unresolved · EX-1b contract name re-declared locally (different value)** · 2 (admin-only 1, shared 1)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 1; `pages/portal/runtime/AssessmentPanel.tsx` 1
  - `pages/admin/orchestration/composer/composerKit.tsx:164` [admin-only] `--cherry:#FB2832;--cherry-deep:#C20E1E;--cherry-soft:#FDE7E8;--leaf:#5BA63C;--leaf-deep:#3C7A26;--leaf-soft:#E`
  - `pages/portal/runtime/AssessmentPanel.tsx:327` [shared] `--leaf:#5BA63C;--leaf-deep:#3C7A26;--leaf-soft:#E9F5E4;--amber:#E8920C;--amber-soft:#FBEFD9;--muted:#6A7680;--`

**unresolved · EX-1b contract name re-declared locally (same value)** · 1 (admin-only 0, shared 1)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/timeline.css` 1
  - `components/timeline/timeline.css:9` [shared] `--leaf:#77BB4A; --leaf-action:#5BA63C; --leaf-text:#468A2E; --leaf-deep:#3C7A26;`

Decidable by you under existing authority: **36**; needs Aleem (open exceptions): **27**.

**Mihret's classification:** _not yet given_

## C0005 · `#718096` · 54 occurrences (admin-only 54, shared 0)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| working | 42 |
| unresolved | 12 |

**working · role: background** · 23 (admin-only 23, shared 0)
- Exact background-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 11; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 3; `components/admin/intelligence/tabs/openclaw/DashboardSubTab.tsx` 3; `components/admin/intelligence/AgentDetailDrawer.tsx` 1; `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1 …
  - `components/admin/intelligence/AgentDetailDrawer.tsx:550` [admin-only] `backgroundColor: DOT_COLORS[step.result] || '#718096',`
  - `components/admin/intelligence/CoryCenterTabs.tsx:45` [admin-only] `idle: '#718096',` ← components/admin/intelligence/CoryCenterTabs.tsx:194 background: STATUS_COLORS[agent.status] || '#718096',
  - `components/admin/intelligence/CoryCenterTabs.tsx:56` [admin-only] `unknown: '#718096',` ← components/admin/intelligence/CoryCenterTabs.tsx:266 background: RISK_COLORS[entry.risk_tier] || '#718096',; components/admin/intelligence/CoryCenterT

**working · role: text** · 14 (admin-only 14, shared 0)
- Exact text-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 6; `components/admin/intelligence/tabs/AlertsTab.tsx` 6; `components/admin/intelligence/CoryCenterTabs.tsx` 1; `components/admin/intelligence/entityPanel/departmentConfig.ts` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:139` [admin-only] `{ label: 'Idle', value: idle, color: '#718096' },` ← CoryCenterTabs.tsx:145 and :375 style color: kpi.color
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:131` [admin-only] `<small className="fw-semibold text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.5px', color: '#7180`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:165` [admin-only] `<small className="fw-semibold text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.5px', color: '#7180`

**working · traced role: multiple roles (background, shadow)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/AgentDetailDrawer.tsx` 1
  - `components/admin/intelligence/AgentDetailDrawer.tsx:84` [admin-only] `skipped: '#718096',` ← components/admin/intelligence/AgentDetailDrawer.tsx:550 backgroundColor: DOT_COLORS[step.result] || '#718096',; components/admin/intelligence/AgentDet

**working · role: border** · 1 (admin-only 1, shared 0)
- Exact border-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:141` [admin-only] `<li key={a.id} className="px-3 py-2 border-bottom" style={{ borderLeftWidth: '3px', borderLeftStyle: 'solid', `

**working · traced role: multiple roles (chart-series, fill/stroke)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/charts/IntelScatterChart.tsx` 1
  - `components/admin/intelligence/charts/IntelScatterChart.tsx:27` [admin-only] `if (item.risk_level) return RISK_COLORS[item.risk_level.toLowerCase()] || '#718096';` ← components/admin/intelligence/charts/IntelScatterChart.tsx:72 <Cell key={i} fill={getPointColor(item)} />; components/admin/intelligence/charts/IntelS

**working · traced role: multiple roles (background, border, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/entityPanel/businessEntityConfig.ts` 1
  - `components/admin/intelligence/entityPanel/businessEntityConfig.ts:15` [admin-only] `system:     { label: 'System',     color: '#718096', bgLight: '#f7fafc' },` ← components/admin/intelligence/entityPanel/EntityBrowserTab.tsx:88 backgroundColor: isActive ? config.color : 'transparent',; components/admin/intellig

**working · traced role: multiple roles (border, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:328` [admin-only] `const trendColor = good === null ? '#718096' : good ? 'var(--color-accent)' : 'var(--color-secondary)';` ← pages/admin/intelligence/IntelligenceOSPage.tsx:336 style={{ borderLeft: `3px solid ${trendColor}` }}; pages/admin/intelligence/IntelligenceOSPage.tsx

**unresolved · EX-2 non-recharts chart file (force-graph)** · 6 (admin-only 6, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 2; `components/admin/marketing/MarketingFunnelGraph.tsx` 2; `components/admin/intelligence/entityPanel/BusinessMapTab.tsx` 1; `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 1
  - `components/admin/intelligence/entityPanel/BusinessMapTab.tsx:182` [admin-only] `ctx.fillStyle = '#718096';`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:713` [admin-only] `ctx.fillStyle = '#718096';`
  - `components/admin/intelligence/entityPanel/DeptMapTab.tsx:133` [admin-only] `const config = DEPARTMENT_CATEGORIES[d.slug] || { label: d.name, color: '#718096', bgLight: '#f7fafc' };`

**unresolved · EX-2 non-recharts chart file (global d3)** · 3 (admin-only 3, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/JourneyTimeline.tsx` 3
  - `components/admin/JourneyTimeline.tsx:407` [admin-only] `.call((g: any) => g.selectAll('.tick text').attr('fill', '#718096').attr('font-size', '10px'));`
  - `components/admin/JourneyTimeline.tsx:456` [admin-only] `tooltip.innerHTML = `<strong>${d.title}</strong><br/><span style="color:${d.color}">${d.category}</span> &midd`
  - `components/admin/JourneyTimeline.tsx:474` [admin-only] `g.append('text').attr('x', 12).attr('y', 0).attr('dominant-baseline', 'middle').attr('font-size', '9px').attr(`

**unresolved · EX-2 (traced consumer)** · 2 (admin-only 2, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 2
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:58` [admin-only] `'classDef status_pending fill:#e2e8f0,stroke:#718096,color:#2d3748',` ← WorkGraphTab.tsx:58-64 Mermaid `classDef` strings (fill/stroke/color) - painted by Mermaid, a non-recharts diagram library
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:64` [admin-only] `'classDef status_cancelled fill:#e2e8f0,stroke:#718096,color:#2d3748',` ← WorkGraphTab.tsx:58-64 Mermaid `classDef` strings (fill/stroke/color) - painted by Mermaid, a non-recharts diagram library

**unresolved · EX-7 colour inside a shadow (shadows out of scope R0 §2.3)** · 1 (admin-only 1, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/AgentDetailDrawer.tsx` 1
  - `components/admin/intelligence/AgentDetailDrawer.tsx:552` [admin-only] `boxShadow: '0 0 0 1px ' + (DOT_COLORS[step.result] || '#718096'),`

Decidable by you under existing authority: **42**; needs Aleem (open exceptions): **12**.

**Mihret's classification:** _not yet given_

## C0006 · `#E53E3E` · 52 occurrences (admin-only 51, shared 1)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| confirmed | 3 |
| working | 39 |
| unresolved | 10 |

**confirmed · A1 recharts series element (dataviz line)** · 3 (admin-only 3, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `components/admin/intelligence/charts/IntelComboChart.tsx` 1; `components/admin/intelligence/charts/IntelRootCausePanel.tsx` 1; `components/admin/intelligence/charts/IntelWaterfallChart.tsx` 1
  - `components/admin/intelligence/charts/IntelComboChart.tsx:54` [admin-only] `stroke={i === 0 ? '#e53e3e' : '#dd6b20'}`
  - `components/admin/intelligence/charts/IntelRootCausePanel.tsx:62` [admin-only] `fill={Number(d[valueKey]) >= 0 ? '#e53e3e' : '#2b6cb0'}`
  - `components/admin/intelligence/charts/IntelWaterfallChart.tsx:71` [admin-only] `fill={d.isTotal ? '#1a365d' : d.value >= 0 ? '#38a169' : '#e53e3e'}`

**working · role: background** · 10 (admin-only 10, shared 0)
- Exact background-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 3; `components/admin/intelligence/InvestigationPanel.tsx` 2; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 2; `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 1; `components/admin/intelligence/tabs/ActivityTab.tsx` 1 …
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:45` [admin-only] `outreach_email: { color: '#e53e3e', bg: '#fff5f5' },` ← CampaignNodeDetailsPanel.tsx:68 getColors -> rows .color -> :102/:108 style background: item.color; :576,:585 background: colors.bg
  - `components/admin/intelligence/CoryCenterTabs.tsx:48` [admin-only] `error: '#e53e3e',` ← components/admin/intelligence/CoryCenterTabs.tsx:194 background: STATUS_COLORS[agent.status] || '#718096',
  - `components/admin/intelligence/CoryCenterTabs.tsx:55` [admin-only] `dangerous: '#e53e3e',` ← components/admin/intelligence/CoryCenterTabs.tsx:266 background: RISK_COLORS[entry.risk_tier] || '#718096',; components/admin/intelligence/CoryCenterT

**working · role: text** · 8 (admin-only 8, shared 0)
- Exact text-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 3; `components/admin/intelligence/ChartRenderer.tsx` 1; `components/admin/intelligence/entityPanel/departmentConfig.ts` 1; `components/admin/intelligence/tabs/AlertsTab.tsx` 1; `components/admin/intelligence/tabs/openclaw/AgentDetailModal.tsx` 1 …
  - `components/admin/intelligence/ChartRenderer.tsx:82` [admin-only] `if (cfg.weakest) kpis.push({ label: `Weakest: ${cfg.weakest}`, value: '', color: '#e53e3e' });`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:216` [admin-only] `<div style={{ fontWeight: 600, color: '#e53e3e' }}>{systemHealth.agentsErrored}</div>`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:225` [admin-only] `<div className="mt-2" style={{ fontSize: '11px', color: '#e53e3e' }}>`

**working · traced role: multiple roles (chart-series, fill/stroke)** · 5 (admin-only 5, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 3; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:302` [admin-only] `const COLORS = ['#1a365d', '#e53e3e', '#38a169', '#805ad5', '#dd6b20'];` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:317 stroke={COLORS[i % COLORS.length]}; components/admin/intelligence/IntelligenceAnalytic
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:404` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#805ad5', '#dd6b20', '#e53e3e'];` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:317 stroke={COLORS[i % COLORS.length]}; components/admin/intelligence/IntelligenceAnalytic
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:459` [admin-only] `critical: '#e53e3e',` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:471 <Bar key={sev} dataKey={sev} stackId="a" fill={sevColors[sev]} name={sev} radius={0} /

**working · role: border** · 4 (admin-only 4, shared 0)
- Exact border-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 2; `components/admin/intelligence/InvestigationPanel.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:217` [admin-only] `<KPICard label={lbl('active_alerts', 'Active Alerts')} accent="#e53e3e"` ← ExecutiveInsightHeader.tsx:85-93 riskColors -> getRiskBadgeColor -> KPICard accent; literal accents :217/:251/:267/:288 -> :145 borderLeft: `4px solid
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:251` [admin-only] `accent={system_health.score >= 80 ? '#38a169' : system_health.score >= 50 ? '#d69e2e' : '#e53e3e'}` ← ExecutiveInsightHeader.tsx:85-93 riskColors -> getRiskBadgeColor -> KPICard accent; literal accents :217/:251/:267/:288 -> :145 borderLeft: `4px solid
  - `components/admin/intelligence/InvestigationPanel.tsx:84` [admin-only] `borderLeft: `4px solid ${anomaly.severity === 'critical' ? '#e53e3e' : anomaly.severity === 'error' ? '#dd6b20`

**working · traced role: chart-series (recharts <Cell fill>)** · 3 (admin-only 3, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/charts/IntelScatterChart.tsx` 2; `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:35` [admin-only] `critical: '#e53e3e',` ← IntelligenceAnalyticsGrid.tsx:41-45 getRiskBarColor -> :264 <Cell fill={getRiskBarColor(...)}> in <BarChart>
  - `components/admin/intelligence/charts/IntelScatterChart.tsx:20` [admin-only] `critical: '#e53e3e',` ← IntelScatterChart.tsx:26-33 getPointColor -> :72 <Cell fill={getPointColor(item)}> inside <Scatter>
  - `components/admin/intelligence/charts/IntelScatterChart.tsx:30` [admin-only] `if (score >= 75) return '#e53e3e';` ← IntelScatterChart.tsx:26-33 getPointColor -> :72 <Cell fill={getPointColor(item)}> inside <Scatter>

**working · traced role: fill/stroke** · 3 (admin-only 3, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 1; `components/admin/intelligence/charts/IntelLineChart.tsx` 1; `components/admin/intelligence/charts/IntelRadarChart.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:175` [admin-only] `const colors = ['#f7fafc', '#38a169', '#d69e2e', '#dd6b20', '#e53e3e'];` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:213 fill={colors[val]}
  - `components/admin/intelligence/charts/IntelLineChart.tsx:18` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5'];` ← components/admin/intelligence/charts/IntelLineChart.tsx:50 stroke={COLORS[i % COLORS.length]}
  - `components/admin/intelligence/charts/IntelRadarChart.tsx:18` [admin-only] `const COLORS = ['#1a365d', '#e53e3e', '#38a169', '#805ad5'];` ← components/admin/intelligence/charts/IntelRadarChart.tsx:46 stroke={COLORS[i % COLORS.length]}; components/admin/intelligence/charts/IntelRadarChart.t

**working · traced role: multiple roles (background, shadow)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/AgentDetailDrawer.tsx` 1
  - `components/admin/intelligence/AgentDetailDrawer.tsx:83` [admin-only] `failed: '#e53e3e',` ← components/admin/intelligence/AgentDetailDrawer.tsx:550 backgroundColor: DOT_COLORS[step.result] || '#718096',; components/admin/intelligence/AgentDet

**working · traced role: multiple roles (background, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 1
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:23` [admin-only] `outreach:   { color: '#e53e3e', bg: '#fff5f5' },` ← components/admin/intelligence/CampaignNodeDetailsPanel.tsx:245 return { label: target?.label || e.to, volume: e.volume || 0, color: NODE_COLORS[target

**working · traced role: multiple roles (border; background)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:86` [admin-only] `critical: '#e53e3e',` ← ExecutiveInsightHeader.tsx:85-93 riskColors -> getRiskBadgeColor -> KPICard accent; literal accents :217/:251/:267/:288 -> :145 borderLeft: `4px solid

**working · traced role: multiple roles (border, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:70` [admin-only] `return '#e53e3e';` ← components/admin/intelligence/SituationalAwarenessPanel.tsx:199 <div className="card border-0 shadow-sm h-100" style={{ borderTop: `3px solid ${health

**working · traced role: multiple roles (background, border, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/entityPanel/businessEntityConfig.ts` 1
  - `components/admin/intelligence/entityPanel/businessEntityConfig.ts:14` [admin-only] `agents:     { label: 'AI Agents',  color: '#e53e3e', bgLight: '#fff5f5' },` ← components/admin/intelligence/entityPanel/EntityBrowserTab.tsx:88 backgroundColor: isActive ? config.color : 'transparent',; components/admin/intellig

**working · traced role: multiple roles (background, border)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/tabs/RoadmapTab.tsx` 1
  - `components/admin/intelligence/tabs/RoadmapTab.tsx:14` [admin-only] `cancelled: '#e53e3e',` ← components/admin/intelligence/tabs/RoadmapTab.tsx:154 border: `1px solid ${STATUS_COLORS[init.status] || '#a0aec0'}`,; components/admin/intelligence/t

**unresolved · EX-2 non-recharts chart file (force-graph)** · 6 (admin-only 6, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 3; `components/admin/marketing/MarketingFunnelGraph.tsx` 2; `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 1
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:40` [admin-only] `outreach:   { color: '#e53e3e', bg: '#fff5f5' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:63` [admin-only] `outreach_email: { color: '#e53e3e', bg: '#fff5f5' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:1185` [admin-only] `height: '100%', background: '#e53e3e', borderRadius: 2, transition: 'width 0.4s',`

**unresolved · EX-2 (traced consumer)** · 2 (admin-only 2, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 2
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:61` [admin-only] `'classDef status_blocked fill:#fed7d7,stroke:#e53e3e,color:#2d3748',` ← WorkGraphTab.tsx:58-64 Mermaid `classDef` strings (fill/stroke/color) - painted by Mermaid, a non-recharts diagram library
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:63` [admin-only] `'classDef status_failed fill:#fed7d7,stroke:#e53e3e,color:#2d3748',` ← WorkGraphTab.tsx:58-64 Mermaid `classDef` strings (fill/stroke/color) - painted by Mermaid, a non-recharts diagram library

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 1 (admin-only 1, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:21` [admin-only] `const GROUP_COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];`

**unresolved · EX-8 gradient stop (D3 names no role)** · 1 (admin-only 0, shared 1)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `styles/global.css` 1
  - `styles/global.css:571` [shared] `background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);`

Decidable by you under existing authority: **42**; needs Aleem (open exceptions): **10**.

**Mihret's classification:** _not yet given_

## C0007 · `#38A169` · 51 occurrences (admin-only 50, shared 1)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| confirmed | 1 |
| working | 38 |
| unresolved | 12 |

**confirmed · A1 recharts series element (dataviz line)** · 1 (admin-only 1, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `components/admin/intelligence/charts/IntelWaterfallChart.tsx` 1
  - `components/admin/intelligence/charts/IntelWaterfallChart.tsx:71` [admin-only] `fill={d.isTotal ? '#1a365d' : d.value >= 0 ? '#38a169' : '#e53e3e'}`

**working · role: background** · 11 (admin-only 10, shared 1)
- Exact background-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 2; `components/admin/intelligence/CoryCenterTabs.tsx` 2; `components/admin/intelligence/InvestigationPanel.tsx` 2; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 2; `components/admin/intelligence/tabs/ActivityTab.tsx` 1 …
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:32` [admin-only] `engagement_engaged: { color: '#38a169', bg: '#f0fff4' },` ← CampaignNodeDetailsPanel.tsx:68 getColors -> rows .color -> :102/:108 style background: item.color; :576,:585 background: colors.bg
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:40` [admin-only] `src_alumni:         { color: '#38a169', bg: '#f0fff4' },` ← CampaignNodeDetailsPanel.tsx:68 getColors -> rows .color -> :102/:108 style background: item.color; :576,:585 background: colors.bg
  - `components/admin/intelligence/CoryCenterTabs.tsx:52` [admin-only] `safe: '#38a169',` ← components/admin/intelligence/CoryCenterTabs.tsx:266 background: RISK_COLORS[entry.risk_tier] || '#718096',; components/admin/intelligence/CoryCenterT

**working · role: text** · 8 (admin-only 8, shared 0)
- Exact text-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 3; `components/admin/intelligence/ChartRenderer.tsx` 2; `components/admin/intelligence/entityPanel/departmentConfig.ts` 2; `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 1
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:329` [admin-only] `return { label: target?.label || e.to, volume: e.volume || 0, color: NODE_COLORS[target?.type || 'outcome']?.c` ← components/admin/intelligence/CampaignNodeDetailsPanel.tsx:245 return { label: target?.label || e.to, volume: e.volume || 0, color: NODE_COLORS[target
  - `components/admin/intelligence/ChartRenderer.tsx:78` [admin-only] `if (cfg.items_count) kpis.push({ label: `Items: ${cfg.items_count}`, value: '', color: '#38a169' });`
  - `components/admin/intelligence/ChartRenderer.tsx:81` [admin-only] `if (cfg.best) kpis.push({ label: `Best: ${cfg.best}`, value: '', color: '#38a169' });`

**working · traced role: multiple roles (chart-series, fill/stroke)** · 4 (admin-only 4, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 2; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:302` [admin-only] `const COLORS = ['#1a365d', '#e53e3e', '#38a169', '#805ad5', '#dd6b20'];` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:317 stroke={COLORS[i % COLORS.length]}; components/admin/intelligence/IntelligenceAnalytic
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:404` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#805ad5', '#dd6b20', '#e53e3e'];` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:317 stroke={COLORS[i % COLORS.length]}; components/admin/intelligence/IntelligenceAnalytic
  - `components/admin/intelligence/charts/IntelBarChart.tsx:19` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];` ← components/admin/intelligence/charts/IntelBarChart.tsx:69 <Bar key={key} dataKey={key} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]}>; compon

**working · role: border** · 3 (admin-only 3, shared 0)
- Exact border-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 2; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:251` [admin-only] `accent={system_health.score >= 80 ? '#38a169' : system_health.score >= 50 ? '#d69e2e' : '#e53e3e'}` ← ExecutiveInsightHeader.tsx:85-93 riskColors -> getRiskBadgeColor -> KPICard accent; literal accents :217/:251/:267/:288 -> :145 borderLeft: `4px solid
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:267` [admin-only] `accent={agent_health.errored > 0 ? '#dd6b20' : '#38a169'}` ← ExecutiveInsightHeader.tsx:85-93 riskColors -> getRiskBadgeColor -> KPICard accent; literal accents :217/:251/:267/:288 -> :145 borderLeft: `4px solid
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:163` [admin-only] `<div className="card border-0 shadow-sm h-100" style={{ borderTop: '3px solid #38a169' }}>`

**working · traced role: chart-series (recharts <Cell fill>)** · 3 (admin-only 3, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/charts/IntelScatterChart.tsx` 2; `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:38` [admin-only] `low: '#38a169',` ← IntelligenceAnalyticsGrid.tsx:41-45 getRiskBarColor -> :264 <Cell fill={getRiskBarColor(...)}> in <BarChart>
  - `components/admin/intelligence/charts/IntelScatterChart.tsx:23` [admin-only] `low: '#38a169',` ← IntelScatterChart.tsx:26-33 getPointColor -> :72 <Cell fill={getPointColor(item)}> inside <Scatter>
  - `components/admin/intelligence/charts/IntelScatterChart.tsx:33` [admin-only] `return '#38a169';` ← IntelScatterChart.tsx:26-33 getPointColor -> :72 <Cell fill={getPointColor(item)}> inside <Scatter>

**working · traced role: fill/stroke** · 3 (admin-only 3, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 1; `components/admin/intelligence/charts/IntelLineChart.tsx` 1; `components/admin/intelligence/charts/IntelRadarChart.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:175` [admin-only] `const colors = ['#f7fafc', '#38a169', '#d69e2e', '#dd6b20', '#e53e3e'];` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:213 fill={colors[val]}
  - `components/admin/intelligence/charts/IntelLineChart.tsx:18` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5'];` ← components/admin/intelligence/charts/IntelLineChart.tsx:50 stroke={COLORS[i % COLORS.length]}
  - `components/admin/intelligence/charts/IntelRadarChart.tsx:18` [admin-only] `const COLORS = ['#1a365d', '#e53e3e', '#38a169', '#805ad5'];` ← components/admin/intelligence/charts/IntelRadarChart.tsx:46 stroke={COLORS[i % COLORS.length]}; components/admin/intelligence/charts/IntelRadarChart.t

**working · traced role: multiple roles (background, shadow)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/AgentDetailDrawer.tsx` 1
  - `components/admin/intelligence/AgentDetailDrawer.tsx:82` [admin-only] `success: '#38a169',` ← components/admin/intelligence/AgentDetailDrawer.tsx:550 backgroundColor: DOT_COLORS[step.result] || '#718096',; components/admin/intelligence/AgentDet

**working · traced role: multiple roles (background, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 1
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:28` [admin-only] `outcome:    { color: '#38a169', bg: '#f0fff4' },` ← components/admin/intelligence/CampaignNodeDetailsPanel.tsx:245 return { label: target?.label || e.to, volume: e.volume || 0, color: NODE_COLORS[target

**working · traced role: multiple roles (border; background)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:89` [admin-only] `low: '#38a169',` ← ExecutiveInsightHeader.tsx:85-93 riskColors -> getRiskBadgeColor -> KPICard accent; literal accents :217/:251/:267/:288 -> :145 borderLeft: `4px solid

**working · traced role: multiple roles (border, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:68` [admin-only] `if (score >= 80) return '#38a169';` ← components/admin/intelligence/SituationalAwarenessPanel.tsx:199 <div className="card border-0 shadow-sm h-100" style={{ borderTop: `3px solid ${health

**working · traced role: multiple roles (background, border, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/entityPanel/businessEntityConfig.ts` 1
  - `components/admin/intelligence/entityPanel/businessEntityConfig.ts:10` [admin-only] `students:   { label: 'Students',   color: '#38a169', bgLight: '#f0fff4' },` ← components/admin/intelligence/entityPanel/EntityBrowserTab.tsx:88 backgroundColor: isActive ? config.color : 'transparent',; components/admin/intellig

**working · traced role: multiple roles (background, border)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/tabs/RoadmapTab.tsx` 1
  - `components/admin/intelligence/tabs/RoadmapTab.tsx:12` [admin-only] `completed: '#38a169',` ← components/admin/intelligence/tabs/RoadmapTab.tsx:154 border: `1px solid ${STATUS_COLORS[init.status] || '#a0aec0'}`,; components/admin/intelligence/t

**unresolved · EX-2 non-recharts chart file (force-graph)** · 10 (admin-only 10, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/marketing/MarketingFunnelGraph.tsx` 5; `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 4; `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 1
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:45` [admin-only] `outcome:    { color: '#38a169', bg: '#f0fff4' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:52` [admin-only] `src_alumni:        { color: '#38a169', bg: '#f0fff4' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:70` [admin-only] `engagement_engaged: { color: '#38a169', bg: '#f0fff4' },  // strong green — they acted`

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 1 (admin-only 1, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:21` [admin-only] `const GROUP_COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];`

**unresolved · EX-2 (traced consumer)** · 1 (admin-only 1, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 1
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:62` [admin-only] `'classDef status_done fill:#c6f6d5,stroke:#38a169,color:#2d3748',` ← WorkGraphTab.tsx:58-64 Mermaid `classDef` strings (fill/stroke/color) - painted by Mermaid, a non-recharts diagram library

Decidable by you under existing authority: **39**; needs Aleem (open exceptions): **12**.

**Mihret's classification:** _not yet given_

## C0008 · `#E8920C` · 48 occurrences (admin-only 24, shared 24)

All tokens with this effective light value: `--amber`, `--amber-500`, `--bs-warning`, `--chart-4`, `--color-warning`, `--status-warning`

| Status | Occurrences |
|---|---|
| confirmed | 3 |
| working | 19 |
| unresolved | 26 |

**confirmed · A3 comment (allow-list rule A3)** · 3 (admin-only 3, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `components/admin/revenueFlow/flowTokens.ts` 2; `styles/agentDetailV2.css` 1
  - `components/admin/revenueFlow/flowTokens.ts:38` [admin-only] `*     light  --chart-3 #5BA63C ↔ --chart-4 #E8920C   ΔE  1.8 (protan)`
  - `components/admin/revenueFlow/flowTokens.ts:50` [admin-only] `*     warn  #E8920C  2.39:1`
  - `styles/agentDetailV2.css:96` [admin-only] `* only a 500 (#E8920C, 2.20:1 here) and a 50, and styles/tokens.css's`

**working · role: background** · 6 (admin-only 6, shared 0)
- Exact background-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No background-family token equals the value, but other tokens do; D3 step 2 reads `exact-ambiguous`. Not applied: your classification.
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 4; `components/admin/visitors/VisitorSankeyFlow.tsx` 1; `utils/agentAvatarColor.ts` 1
  - `components/admin/visitors/VisitorSankeyFlow.tsx:563` [admin-only] `background: c.conversion_rate >= best * 0.6 ? '#5BA63C' : c.conversion_rate > 0 ? '#E8920C' : '#8C8C8C',` ← components/admin/visitors/VisitorSankeyFlow.tsx:563 background: c.conversion_rate >= best * 0.6 ? '#5BA63C' : c.conversion_rate > 0 ? '#E8920C' : '#8C
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C'` ← composerKit.tsx:228 bandTone() -> CurriculumComposerTab.tsx:373 style background: bandTone(...)
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C'` ← composerKit.tsx:228 bandTone() -> CurriculumComposerTab.tsx:373 style background: bandTone(...)

**working · traced role: background; border (top)** · 5 (admin-only 0, shared 5)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/timeline/TimelineCard.tsx` 5
  - `components/timeline/TimelineCard.tsx:117` [shared] `video_feedback: { kind: 'video', color: '#E8920C' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua
  - `components/timeline/TimelineCard.tsx:131` [shared] `survey: { kind: 'survey', color: '#E8920C' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua
  - `components/timeline/TimelineCard.tsx:132` [shared] `reflection: { kind: 'survey', color: '#E8920C' },` ← TimelineCard.tsx:249 v = visualFor(band) -> :473/:526/:576/:596/:669 style background: v.color; ClassroomNextStepHero.tsx:76,:80 borderTopColor: visua

**working · traced role: chart-series (recharts Sankey node fill / link stroke)** · 2 (admin-only 2, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/visitors/VisitorSankeyFlow.tsx` 2
  - `components/admin/visitors/VisitorSankeyFlow.tsx:39` [admin-only] `const SOURCE_COLORS_LIGHT = ['#FB2832', '#2BA39A', '#E8920C', '#7A5AF0', '#5BA63C', '#C2185B', '#6B6B6B'];` ← VisitorSankeyFlow.tsx:114 palette, :161 map, :254 fill -> :266 <Rectangle fill> in custom Sankey node; :299 stroke -> :304 link path; :174-185 light/d
  - `components/admin/visitors/VisitorSankeyFlow.tsx:177` [admin-only] `Bounced: '#E8920C',` ← VisitorSankeyFlow.tsx:114 palette, :161 map, :254 fill -> :266 <Rectangle fill> in custom Sankey node; :299 stroke -> :304 link path; :174-185 light/d

**working · traced role: fill/stroke** · 2 (admin-only 1, shared 1)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/visitors/VisitorSankeyFlow.tsx` 1; `components/timeline/ArchitectTimeMachineParts.tsx` 1
  - `components/admin/visitors/VisitorSankeyFlow.tsx:392` [admin-only] `<div className="h-100 p-2 rounded" style={{ background: 'var(--surface-sunken, #f7f7f6)', borderLeft: '4px sol` ← components/admin/visitors/VisitorSankeyFlow.tsx:304 stroke={stroke}
  - `components/timeline/ArchitectTimeMachineParts.tsx:61` [shared] `const col = (r: number) => (r > 60 ? '#FB2832' : r > 36 ? '#E8920C' : '#77BB4A');` ← components/timeline/ArchitectTimeMachineParts.tsx:68 {horizon.map((h, i) => { const x = 40 + i * step; const y = 112 - h.risk; return (<g key={i}><cir

**working · traced role: multiple roles (border, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/campaigns/journey/JourneyInsightRail.tsx` 1
  - `components/admin/campaigns/journey/JourneyInsightRail.tsx:22` [admin-only] `quality: { label: 'Data quality', color: '#E8920C' },` ← components/admin/campaigns/journey/JourneyInsightRail.tsx:59 borderLeft: `3px solid ${insight.sufficient ? tone.color : '#8C8C8C'}`,; components/admin

**working · traced role: multiple roles (chart-series recharts Sankey; background; border)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/campaigns/journey/journeyPalette.ts` 1
  - `components/admin/campaigns/journey/journeyPalette.ts:31` [admin-only] `journey: '#E8920C',` ← journeyPalette.ts:49 stageColor/:53 deadEndColor -> JourneySankeyChart.tsx:139-141 colorForNode -> :195,:204 node fill, :296 link stroke; OutreachJour

**working · role: text** · 1 (admin-only 1, shared 0)
- Exact text-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No text-family token equals the value, but other tokens do; D3 step 2 reads `exact-ambiguous`. Not applied: your classification.
- Files: `pages/admin/AdminVisitorsPage.tsx` 1
  - `pages/admin/AdminVisitorsPage.tsx:305` [admin-only] `amber: '#E8920C',` ← pages/admin/AdminVisitorsPage.tsx:930 { label: 'Visitors', value: allTotal, color: TILE.violet, sub: 'crawlers excluded' },; pages/admin/AdminVisitors

**working · traced role: multiple roles (background, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 1
  - `pages/admin/orchestration/TimelineEditorTab.tsx:38` [admin-only] `pre_class: '#6B6B6B', learn: '#367895', practice: '#E8920C', build: '#FB2832',` ← pages/admin/orchestration/TimelineEditorTab.tsx:262 <span aria-hidden style={{ display: 'inline-block', width: 10, fontSize: 10, color: BUCKET_COLOR[b

**unresolved · EX-6 learner lesson iframe: D6 scope** · 12 (admin-only 0, shared 12)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/cardDocs.ts` 12
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" he`

**unresolved · EX-11 (traced consumer)** · 6 (admin-only 6, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 6
  - `pages/admin/orchestration/TimelineEditorTab.tsx:63` [admin-only] `promptlab: '#E8920C', quiz: '#E8920C', warmup: '#2E6A86', exam: '#E8920C', evaluation: '#E8920C', skills_jar: ` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so
  - `pages/admin/orchestration/TimelineEditorTab.tsx:63` [admin-only] `promptlab: '#E8920C', quiz: '#E8920C', warmup: '#2E6A86', exam: '#E8920C', evaluation: '#E8920C', skills_jar: ` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so
  - `pages/admin/orchestration/TimelineEditorTab.tsx:63` [admin-only] `promptlab: '#E8920C', quiz: '#E8920C', warmup: '#2E6A86', exam: '#E8920C', evaluation: '#E8920C', skills_jar: ` ← pages/admin/orchestration/TimelineEditorTab.tsx:84 justifyContent: 'center', fontSize: size * 0.5, background: `${bandColor(band)}18`, border: `1px so

**unresolved · EX-1a component-local custom property** · 3 (admin-only 0, shared 3)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/CommunityThreadPanel.tsx` 1; `components/timeline/PeerWinsPanel.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1
  - `components/timeline/CommunityThreadPanel.tsx:224` [shared] `.ct{--ct-accent:#367895;--ct-gold:#E8920C;--ct-cherry:#FB2832;--ct-cherry-deep:#C20E1E;--ct-leaf:#3F7A2E;--ct-`
  - `components/timeline/PeerWinsPanel.tsx:164` [shared] `.pw{--pw-accent:#367895;--pw-gold:#E8920C;--pw-cherry:#FB2832;--pw-cherry-deep:#C20E1E;--pw-leaf:#3F7A2E;--pw-`
  - `components/timeline/architectTimeMachineStyles.ts:3` [shared] `.am{--am-berry:#367895;--am-berry-deep:#2E6A86;--am-cherry:#FB2832;--am-cherry-deep:#c81e26;--am-leaf:#5BA63C;`

**unresolved · EX-1b contract name re-declared locally (same value)** · 3 (admin-only 1, shared 2)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/timeline/timeline.css` 1; `pages/admin/orchestration/composer/composerKit.tsx` 1; `pages/portal/runtime/AssessmentPanel.tsx` 1
  - `components/timeline/timeline.css:11` [shared] `--amber:#E8920C; --amber-deep:#B5710A;`
  - `pages/admin/orchestration/composer/composerKit.tsx:165` [admin-only] `--amber:#E8920C;--amber-deep:#B5710A;--amber-soft:#FBEFD9;--line:#DCE3E6;--line-soft:#E9EEF0;--muted:#5D6B72;-`
  - `pages/portal/runtime/AssessmentPanel.tsx:327` [shared] `--leaf:#5BA63C;--leaf-deep:#3C7A26;--leaf-soft:#E9F5E4;--amber:#E8920C;--amber-soft:#FBEFD9;--muted:#6A7680;--`

**unresolved · EX-8 gradient stop (D3 names no role)** · 2 (admin-only 1, shared 1)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/common/AutofillButton.css` 1; `components/timeline/TimelineCard.tsx` 1
  - `components/common/AutofillButton.css:14` [admin-only] `background: linear-gradient(135deg, #FB2832 0%, #F0731C 55%, #E8920C 100%);`
  - `components/timeline/TimelineCard.tsx:174` [shared] `survey: 'linear-gradient(135deg,#E8920C,#FB2832)',`

Decidable by you under existing authority: **22**; needs Aleem (open exceptions): **26**.

**Mihret's classification:** _not yet given_

## C0009 · `#2B6CB0` · 47 occurrences (admin-only 47, shared 0)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| confirmed | 8 |
| working | 28 |
| unresolved | 11 |

**confirmed · A1 recharts series element (dataviz line)** · 7 (admin-only 7, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 3; `components/admin/intelligence/charts/IntelForecastChart.tsx` 2; `components/admin/intelligence/charts/IntelComboChart.tsx` 1; `components/admin/intelligence/charts/IntelRootCausePanel.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:346` [admin-only] `fill="#2b6cb0"`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:354` [admin-only] `fill="#2b6cb0"`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:362` [admin-only] `fill="#2b6cb0"`

**confirmed · D6 admin preview string (own line, report only)** · 1 (admin-only 1, shared 0)
- Rule text says: A signed rule or ruling already governs this context (named in the group heading). Applying it is your classification.
- Files: `components/EmailPreview.tsx` 1
  - `components/EmailPreview.tsx:61` [admin-only] `a { color: #2b6cb0; }`

**working · role: text** · 9 (admin-only 9, shared 0)
- Exact text-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/entityPanel/departmentConfig.ts` 2; `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 1; `components/admin/intelligence/ChartRenderer.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1; `components/admin/intelligence/tabs/AlertsTab.tsx` 1 …
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:282` [admin-only] `return { label: target?.label || e.to, volume: e.volume || 0, color: NODE_COLORS[target?.type || 'campaign']?.` ← components/admin/intelligence/CampaignNodeDetailsPanel.tsx:245 return { label: target?.label || e.to, volume: e.volume || 0, color: NODE_COLORS[target
  - `components/admin/intelligence/ChartRenderer.tsx:77` [admin-only] `if (cfg.peak) kpis.push({ label: `Peak: ${cfg.peak}`, value: String(cfg.peak_value ?? ''), color: '#2b6cb0' })`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:282` [admin-only] `<span style={{ color: '#2b6cb0' }}>Meetings</span>`

**working · role: background** · 7 (admin-only 7, shared 0)
- Exact background-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 2; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 2; `components/admin/intelligence/tabs/ActivityTab.tsx` 1; `components/admin/intelligence/tabs/openclaw/DashboardSubTab.tsx` 1; `pages/admin/governance/SkillCoverageHeatmap.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:46` [admin-only] `running: '#2b6cb0',` ← components/admin/intelligence/CoryCenterTabs.tsx:194 background: STATUS_COLORS[agent.status] || '#718096',
  - `components/admin/intelligence/CoryCenterTabs.tsx:61` [admin-only] `Strategy: '#2b6cb0',` ← components/admin/intelligence/CoryCenterTabs.tsx:162 style={{ width: 10, height: 10, background: DEPT_COLORS[dept] || '#718096' }}; components/admin/i
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:44` [admin-only] `2: '#2b6cb0',` ← components/admin/intelligence/SituationalAwarenessPanel.tsx:143 <span className="badge" style={{ background: SEVERITY_COLORS[a.severity] || '#718096',

**working · traced role: multiple roles (chart-series, fill/stroke)** · 4 (admin-only 4, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 2; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:404` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#805ad5', '#dd6b20', '#e53e3e'];` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:317 stroke={COLORS[i % COLORS.length]}; components/admin/intelligence/IntelligenceAnalytic
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:456` [admin-only] `info: '#2b6cb0',` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:471 <Bar key={sev} dataKey={sev} stackId="a" fill={sevColors[sev]} name={sev} radius={0} /
  - `components/admin/intelligence/charts/IntelBarChart.tsx:19` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];` ← components/admin/intelligence/charts/IntelBarChart.tsx:69 <Bar key={key} dataKey={key} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]}>; compon

**working · traced role: multiple roles (background, text)** · 3 (admin-only 3, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 2; `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:27` [admin-only] `campaign:   { color: '#2b6cb0', bg: '#ebf4ff' },` ← components/admin/intelligence/CampaignNodeDetailsPanel.tsx:245 return { label: target?.label || e.to, volume: e.volume || 0, color: NODE_COLORS[target
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:380` [admin-only] `return { label: source?.label || e.from, volume: e.volume || 0, color: NODE_COLORS[source?.type || 'campaign']` ← components/admin/intelligence/CampaignNodeDetailsPanel.tsx:380 return { label: source?.label || e.from, volume: e.volume || 0, color: NODE_COLORS[sour
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:423` [admin-only] `const progColor = init.progress >= 80 ? 'var(--color-accent)' : init.progress >= 50 ? '#2b6cb0' : init.progres` ← pages/admin/intelligence/IntelligenceOSPage.tsx:443 <div className="progress-bar" style={{ width: `${init.progress}%`, background: progColor }} />; pa

**working · role: border** · 2 (admin-only 2, shared 0)
- Exact border-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/InvestigationPanel.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/InvestigationPanel.tsx:84` [admin-only] `borderLeft: `4px solid ${anomaly.severity === 'critical' ? '#e53e3e' : anomaly.severity === 'error' ? '#dd6b20`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:235` [admin-only] `<div className="card border-0 shadow-sm h-100" style={{ borderTop: '3px solid #2b6cb0' }}>`

**working · traced role: fill/stroke** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/charts/IntelLineChart.tsx` 1
  - `components/admin/intelligence/charts/IntelLineChart.tsx:18` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5'];` ← components/admin/intelligence/charts/IntelLineChart.tsx:50 stroke={COLORS[i % COLORS.length]}

**working · traced role: multiple roles (background, border, text)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/entityPanel/businessEntityConfig.ts` 1
  - `components/admin/intelligence/entityPanel/businessEntityConfig.ts:8` [admin-only] `campaigns:  { label: 'Campaigns',  color: '#2b6cb0', bgLight: '#ebf4ff' },` ← components/admin/intelligence/entityPanel/EntityBrowserTab.tsx:88 backgroundColor: isActive ? config.color : 'transparent',; components/admin/intellig

**working · traced role: multiple roles (background, fill/stroke)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:248` [admin-only] `const healthColor = overview.health_score >= 80 ? 'var(--color-accent)' : overview.health_score >= 60 ? '#2b6c` ← pages/admin/intelligence/IntelligenceOSPage.tsx:264 <span className="badge" style={{ fontSize: '0.6rem', background: healthColor, color: '#fff' }}>{he

**unresolved · EX-2 non-recharts chart file (force-graph)** · 9 (admin-only 9, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/marketing/MarketingFunnelGraph.tsx` 6; `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 3
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:44` [admin-only] `campaign:   { color: '#2b6cb0', bg: '#ebf4ff' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:194` [admin-only] `<div className="fw-bold" style={{ fontSize: '1.6rem', color: '#2b6cb0', lineHeight: 1 }}>`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:664` [admin-only] `ctx.strokeStyle = isPrimary ? '#2b6cb0' : '#319795';`

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 1 (admin-only 1, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:21` [admin-only] `const GROUP_COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];`

**unresolved · EX-2 (traced consumer)** · 1 (admin-only 1, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 1
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:59` [admin-only] `'classDef status_ready fill:#bee3f8,stroke:#2b6cb0,color:#2d3748',` ← WorkGraphTab.tsx:58-64 Mermaid `classDef` strings (fill/stroke/color) - painted by Mermaid, a non-recharts diagram library

Decidable by you under existing authority: **36**; needs Aleem (open exceptions): **11**.

**Mihret's classification:** _not yet given_

## C0010 · `#D69E2E` · 46 occurrences (admin-only 46, shared 0)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| working | 39 |
| unresolved | 7 |

**working · role: background** · 16 (admin-only 16, shared 0)
- Exact background-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 5; `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 2; `components/admin/intelligence/CoryPanel.tsx` 2; `components/admin/intelligence/InvestigationPanel.tsx` 2; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 2 …
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:38` [admin-only] `src_marketing:      { color: '#d69e2e', bg: '#fefcbf' },` ← CampaignNodeDetailsPanel.tsx:68 getColors -> rows .color -> :102/:108 style background: item.color; :576,:585 background: colors.bg
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:46` [admin-only] `outreach_sms:   { color: '#d69e2e', bg: '#fffff0' },` ← CampaignNodeDetailsPanel.tsx:68 getColors -> rows .color -> :102/:108 style background: item.color; :576,:585 background: colors.bg
  - `components/admin/intelligence/CoryCenterTabs.tsx:47` [admin-only] `paused: '#d69e2e',` ← components/admin/intelligence/CoryCenterTabs.tsx:194 background: STATUS_COLORS[agent.status] || '#718096',

**working · role: text** · 7 (admin-only 7, shared 0)
- Exact text-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 4; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1; `components/admin/intelligence/entityPanel/departmentConfig.ts` 1; `components/admin/intelligence/tabs/openclaw/DashboardSubTab.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:141` [admin-only] `{ label: 'Paused', value: paused, color: '#d69e2e' },` ← CoryCenterTabs.tsx:145 and :375 style color: kpi.color
  - `components/admin/intelligence/CoryCenterTabs.tsx:364` [admin-only] `{ label: 'System Risk', value: status.system_risk_level, color: status.system_risk_level === 'high' ? 'var(--c` ← CoryCenterTabs.tsx:145 and :375 style color: kpi.color
  - `components/admin/intelligence/CoryCenterTabs.tsx:403` [admin-only] `<div className="fw-bold" style={{ fontSize: '1.1rem', color: '#d69e2e' }}>{filteredFleet.paused}</div>`

**working · traced role: chart-series (recharts <Cell fill>)** · 3 (admin-only 3, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/charts/IntelScatterChart.tsx` 2; `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:37` [admin-only] `medium: '#d69e2e',` ← IntelligenceAnalyticsGrid.tsx:41-45 getRiskBarColor -> :264 <Cell fill={getRiskBarColor(...)}> in <BarChart>
  - `components/admin/intelligence/charts/IntelScatterChart.tsx:22` [admin-only] `medium: '#d69e2e',` ← IntelScatterChart.tsx:26-33 getPointColor -> :72 <Cell fill={getPointColor(item)}> inside <Scatter>
  - `components/admin/intelligence/charts/IntelScatterChart.tsx:32` [admin-only] `if (score >= 25) return '#d69e2e';` ← IntelScatterChart.tsx:26-33 getPointColor -> :72 <Cell fill={getPointColor(item)}> inside <Scatter>

**working · traced role: multiple roles (chart-series, fill/stroke)** · 3 (admin-only 3, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 1; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:457` [admin-only] `warning: '#d69e2e',` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:471 <Bar key={sev} dataKey={sev} stackId="a" fill={sevColors[sev]} name={sev} radius={0} /
  - `components/admin/intelligence/charts/IntelBarChart.tsx:19` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];` ← components/admin/intelligence/charts/IntelBarChart.tsx:69 <Bar key={key} dataKey={key} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]}>; compon
  - `components/admin/intelligence/charts/IntelClusterView.tsx:19` [admin-only] `const CLUSTER_COLORS = ['#1a365d', '#e53e3e', '#38a169', '#805ad5', '#dd6b20', '#d69e2e', '#2b6cb0'];` ← components/admin/intelligence/charts/IntelClusterView.tsx:68 fill={CLUSTER_COLORS[ci % CLUSTER_COLORS.length]}; components/admin/intelligence/charts/I

**working · traced role: multiple roles (border; background)** · 2 (admin-only 2, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/AutoInsightsGrid.tsx` 1; `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1
  - `components/admin/intelligence/AutoInsightsGrid.tsx:22` [admin-only] `medium: '#d69e2e',` ← AutoInsightsGrid.tsx:26-28 getSeverityColor -> :62 borderLeft, :90 background
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:88` [admin-only] `medium: '#d69e2e',` ← ExecutiveInsightHeader.tsx:85-93 riskColors -> getRiskBadgeColor -> KPICard accent; literal accents :217/:251/:267/:288 -> :145 borderLeft: `4px solid

**working · traced role: multiple roles (border, text)** · 2 (admin-only 2, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/CoryPanel.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/CoryPanel.tsx:458` [admin-only] `: t.priority === 'high' ? '#d69e2e'` ← components/admin/intelligence/CoryPanel.tsx:475 style={{ fontSize: '0.55rem', background: 'transparent', color: priorityColor, border: `1px solid ${pr
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:69` [admin-only] `if (score >= 60) return '#d69e2e';` ← components/admin/intelligence/SituationalAwarenessPanel.tsx:199 <div className="card border-0 shadow-sm h-100" style={{ borderTop: `3px solid ${health

**working · traced role: multiple roles (background, text)** · 2 (admin-only 2, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 2
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:392` [admin-only] `const objColor = obj.progress >= 70 ? 'var(--color-accent)' : obj.progress >= 40 ? '#d69e2e' : 'var(--color-se` ← pages/admin/intelligence/IntelligenceOSPage.tsx:399 <span style={{ fontSize: '0.55rem', fontWeight: 600, color: objColor }}>{objLabel}</span>; pages/a
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:423` [admin-only] `const progColor = init.progress >= 80 ? 'var(--color-accent)' : init.progress >= 50 ? '#2b6cb0' : init.progres` ← pages/admin/intelligence/IntelligenceOSPage.tsx:443 <div className="progress-bar" style={{ width: `${init.progress}%`, background: progColor }} />; pa

**working · role: border** · 1 (admin-only 1, shared 0)
- Exact border-family tokens: none; near (ΔE ≤ 2.0): none
- Rule text says: No token equals the value and none of the role's family is within ΔE 2.0; the outcome table reads `gap` unless another token is near. Not applied: your classification.
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:251` [admin-only] `accent={system_health.score >= 80 ? '#38a169' : system_health.score >= 50 ? '#d69e2e' : '#e53e3e'}` ← ExecutiveInsightHeader.tsx:85-93 riskColors -> getRiskBadgeColor -> KPICard accent; literal accents :217/:251/:267/:288 -> :145 borderLeft: `4px solid

**working · traced role: fill/stroke** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:175` [admin-only] `const colors = ['#f7fafc', '#38a169', '#d69e2e', '#dd6b20', '#e53e3e'];` ← components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:213 fill={colors[val]}

**working · traced role: multiple roles (background, border)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `components/admin/intelligence/tabs/RoadmapTab.tsx` 1
  - `components/admin/intelligence/tabs/RoadmapTab.tsx:13` [admin-only] `on_hold: '#d69e2e',` ← components/admin/intelligence/tabs/RoadmapTab.tsx:154 border: `1px solid ${STATUS_COLORS[init.status] || '#a0aec0'}`,; components/admin/intelligence/t

**working · traced role: multiple roles (background, fill/stroke)** · 1 (admin-only 1, shared 0)
- Rule text says: More than one role or a role D3 does not name (fill/stroke, chart-series, other property). Needs your decision per role; chart-series also needs your reading of whether A1 applies.
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:248` [admin-only] `const healthColor = overview.health_score >= 80 ? 'var(--color-accent)' : overview.health_score >= 60 ? '#2b6c` ← pages/admin/intelligence/IntelligenceOSPage.tsx:264 <span className="badge" style={{ fontSize: '0.6rem', background: healthColor, color: '#fff' }}>{he

**unresolved · EX-2 non-recharts chart file (force-graph)** · 4 (admin-only 4, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 2; `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 1; `components/admin/marketing/MarketingFunnelGraph.tsx` 1
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:50` [admin-only] `src_marketing:     { color: '#d69e2e', bg: '#fefcbf' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:64` [admin-only] `outreach_sms:   { color: '#d69e2e', bg: '#fffff0' },`
  - `components/admin/intelligence/entityPanel/DeptMapTab.tsx:254` [admin-only] `const healthColor = n.health_score >= 80 ? '#38a169' : n.health_score >= 60 ? '#d69e2e' : '#e53e3e';`

**unresolved · EX-11 (traced consumer)** · 1 (admin-only 1, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/CoryPanel.tsx` 1
  - `components/admin/intelligence/CoryPanel.tsx:240` [admin-only] `impact: { icon: '\u2191', color: '#d69e2e', bg: 'rgba(214, 158, 46, 0.06)' },` ← components/admin/intelligence/CoryPanel.tsx:280 <div className="fw-semibold mb-1" style={{ color: SEVERITY_ICONS.problem.color, fontSize: '0.8rem' }}>

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 1 (admin-only 1, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:21` [admin-only] `const GROUP_COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];`

**unresolved · EX-2 (traced consumer)** · 1 (admin-only 1, shared 0)
- Rule text says: Needs Aleem: the open exception named in the heading. Keep unresolved.
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 1
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:60` [admin-only] `'classDef status_in_progress fill:#fefcbf,stroke:#d69e2e,color:#2d3748',` ← WorkGraphTab.tsx:58-64 Mermaid `classDef` strings (fill/stroke/color) - painted by Mermaid, a non-recharts diagram library

Decidable by you under existing authority: **39**; needs Aleem (open exceptions): **7**.

**Mihret's classification:** _not yet given_
