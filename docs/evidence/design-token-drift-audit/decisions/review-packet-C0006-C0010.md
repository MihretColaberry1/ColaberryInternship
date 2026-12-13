# Review packet: C0006 to C0010

Platform commit `48fb4906af0a737bcaa9101ce4d411645f5adaa7`. Each occurrence has a **status** (Mihret's categories, 2026-12-12); **no outcome is assigned**. `confirmed` = a signed rule or Aleem ruling governs the occurrence's context. `working` = role established; D3 can be applied without a new policy reading. `pending-investigation` = a mechanical fact (role or consumer) is not established yet. `unresolved` = R0 insufficient; see the exception register (EX-n).

D3 role families (R0 §3.3): text → `--text-*`; background → `--surface-*`, `--status-*-bg`, `--action-*`; border → `--border-*`; no family is named for fill/stroke. ⚑ = token flagged by Aleem ruling 3 C as out of date compared with DS PR #1 (baseline is the vendored value).


## C0006 · `#E53E3E` · 52 occurrences (admin-only 51, shared 1)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| confirmed | 3 |
| working | 10 |
| pending-investigation | 31 |
| unresolved | 8 |

**confirmed · A1 recharts series element (dataviz line)** · 3 (admin-only 3, shared 0)
- Files: `components/admin/intelligence/charts/IntelComboChart.tsx` 1; `components/admin/intelligence/charts/IntelRootCausePanel.tsx` 1; `components/admin/intelligence/charts/IntelWaterfallChart.tsx` 1
  - `components/admin/intelligence/charts/IntelComboChart.tsx:54` [admin-only] `stroke={i === 0 ? '#e53e3e' : '#dd6b20'}`
  - `components/admin/intelligence/charts/IntelRootCausePanel.tsx:62` [admin-only] `fill={Number(d[valueKey]) >= 0 ? '#e53e3e' : '#2b6cb0'}`
  - `components/admin/intelligence/charts/IntelWaterfallChart.tsx:71` [admin-only] `fill={d.isTotal ? '#1a365d' : d.value >= 0 ? '#38a169' : '#e53e3e'}`

**working · D3 role: text** · 6 (admin-only 6, shared 0)
- D3 `text` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 3; `components/admin/intelligence/ChartRenderer.tsx` 1; `components/admin/intelligence/tabs/AlertsTab.tsx` 1; `components/admin/intelligence/tabs/openclaw/AgentDetailModal.tsx` 1
  - `components/admin/intelligence/ChartRenderer.tsx:82` [admin-only] `if (cfg.weakest) kpis.push({ label: `Weakest: ${cfg.weakest}`, value: '', color: '#e53e3e' });`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:216` [admin-only] `<div style={{ fontWeight: 600, color: '#e53e3e' }}>{systemHealth.agentsErrored}</div>`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:225` [admin-only] `<div className="mt-2" style={{ fontSize: '11px', color: '#e53e3e' }}>`

**working · D3 role: border** · 2 (admin-only 2, shared 0)
- D3 `border` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/InvestigationPanel.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/InvestigationPanel.tsx:84` [admin-only] `borderLeft: `4px solid ${anomaly.severity === 'critical' ? '#e53e3e' : anomaly.severity === 'error' ? '#dd6b20' : '#2b6cb0'}`,`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:129` [admin-only] `<div className="card border-0 shadow-sm h-100" style={{ borderTop: '3px solid #e53e3e' }}>`

**working · D3 role: background** · 2 (admin-only 2, shared 0)
- D3 `background` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/InvestigationPanel.tsx` 2
  - `components/admin/intelligence/InvestigationPanel.tsx:146` [admin-only] `backgroundColor: pct >= 70 ? '#e53e3e' : pct >= 40 ? '#d69e2e' : '#38a169',`
  - `components/admin/intelligence/InvestigationPanel.tsx:175` [admin-only] `backgroundColor: step.status === 'completed' ? '#38a169' : step.status === 'error' ? '#e53e3e' : '#d69e2e',`

**pending-investigation · in a recharts file; chart element not established (trace needed)** · 11 (admin-only 11, shared 0)
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 5; `components/admin/intelligence/charts/IntelScatterChart.tsx` 2; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1; `components/admin/intelligence/charts/IntelLineChart.tsx` 1; `components/admin/intelligence/charts/IntelRadarChart.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:35` [admin-only] `critical: '#e53e3e',`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:175` [admin-only] `const colors = ['#f7fafc', '#38a169', '#d69e2e', '#dd6b20', '#e53e3e'];`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:302` [admin-only] `const COLORS = ['#1a365d', '#e53e3e', '#38a169', '#805ad5', '#dd6b20'];`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 5 (admin-only 5, shared 0)
- Files: `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 2; `components/admin/intelligence/entityPanel/businessEntityConfig.ts` 1; `components/admin/intelligence/entityPanel/departmentConfig.ts` 1; `components/admin/intelligence/tabs/openclaw/DashboardSubTab.tsx` 1
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:23` [admin-only] `outreach:   { color: '#e53e3e', bg: '#fff5f5' },`
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:45` [admin-only] `outreach_email: { color: '#e53e3e', bg: '#fff5f5' },`
  - `components/admin/intelligence/entityPanel/businessEntityConfig.ts:14` [admin-only] `agents:     { label: 'AI Agents',  color: '#e53e3e', bgLight: '#fff5f5' },`

**pending-investigation · no key on the line; role not established** · 3 (admin-only 3, shared 0)
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 2; `components/admin/intelligence/tabs/DeptTimelineTab.tsx` 1
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:47` [admin-only] `5: '#e53e3e',`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:70` [admin-only] `return '#e53e3e';`
  - `components/admin/intelligence/tabs/DeptTimelineTab.tsx:124` [admin-only] `? (evt.severity === 'critical' ? '#e53e3e' : '#d69e2e')`

**pending-investigation · map value or non-CSS key `Intelligence`; painting role not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:69` [admin-only] `Intelligence: '#e53e3e',`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:83` [admin-only] `Intelligence: '#e53e3e',`

**pending-investigation · map value or non-CSS key `accent`; painting role not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 2
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:217` [admin-only] `<KPICard label={lbl('active_alerts', 'Active Alerts')} accent="#e53e3e"`
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:251` [admin-only] `accent={system_health.score >= 80 ? '#38a169' : system_health.score >= 50 ? '#d69e2e' : '#e53e3e'}`

**pending-investigation · key `stroke` inside a data object, not a style object; consumer not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 2
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:61` [admin-only] `'classDef status_blocked fill:#fed7d7,stroke:#e53e3e,color:#2d3748',`
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:63` [admin-only] `'classDef status_failed fill:#fed7d7,stroke:#e53e3e,color:#2d3748',`

**pending-investigation · map value or non-CSS key `failed`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/AgentDetailDrawer.tsx` 1
  - `components/admin/intelligence/AgentDetailDrawer.tsx:83` [admin-only] `failed: '#e53e3e',`

**pending-investigation · map value or non-CSS key `error`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:48` [admin-only] `error: '#e53e3e',`

**pending-investigation · map value or non-CSS key `dangerous`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:55` [admin-only] `dangerous: '#e53e3e',`

**pending-investigation · map value or non-CSS key `critical`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:86` [admin-only] `critical: '#e53e3e',`

**pending-investigation · map value or non-CSS key `marketing`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/tabs/ActivityTab.tsx` 1
  - `components/admin/intelligence/tabs/ActivityTab.tsx:34` [admin-only] `marketing: '#e53e3e',`

**pending-investigation · map value or non-CSS key `cancelled`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/tabs/RoadmapTab.tsx` 1
  - `components/admin/intelligence/tabs/RoadmapTab.tsx:14` [admin-only] `cancelled: '#e53e3e',`

**unresolved · EX-2 non-recharts chart file (force-graph)** · 6 (admin-only 6, shared 0)
- Files: `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 3; `components/admin/marketing/MarketingFunnelGraph.tsx` 2; `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 1
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:40` [admin-only] `outreach:   { color: '#e53e3e', bg: '#fff5f5' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:63` [admin-only] `outreach_email: { color: '#e53e3e', bg: '#fff5f5' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:1185` [admin-only] `height: '100%', background: '#e53e3e', borderRadius: 2, transition: 'width 0.4s',`

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:21` [admin-only] `const GROUP_COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];`

**unresolved · EX-8 gradient stop (D3 names no role)** · 1 (admin-only 0, shared 1)
- Files: `styles/global.css` 1
  - `styles/global.css:571` [shared] `background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);`

**Mihret's classification:** _not yet given_

## C0007 · `#38A169` · 51 occurrences (admin-only 50, shared 1)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| confirmed | 1 |
| working | 9 |
| pending-investigation | 30 |
| unresolved | 11 |

**confirmed · A1 recharts series element (dataviz line)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/charts/IntelWaterfallChart.tsx` 1
  - `components/admin/intelligence/charts/IntelWaterfallChart.tsx:71` [admin-only] `fill={d.isTotal ? '#1a365d' : d.value >= 0 ? '#38a169' : '#e53e3e'}`

**working · D3 role: text** · 5 (admin-only 5, shared 0)
- D3 `text` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 3; `components/admin/intelligence/ChartRenderer.tsx` 2
  - `components/admin/intelligence/ChartRenderer.tsx:78` [admin-only] `if (cfg.items_count) kpis.push({ label: `Items: ${cfg.items_count}`, value: '', color: '#38a169' });`
  - `components/admin/intelligence/ChartRenderer.tsx:81` [admin-only] `if (cfg.best) kpis.push({ label: `Best: ${cfg.best}`, value: '', color: '#38a169' });`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:212` [admin-only] `<div style={{ fontWeight: 600, color: '#38a169' }}>{systemHealth.agentsHealthy}</div>`

**working · D3 role: background** · 3 (admin-only 2, shared 1)
- D3 `background` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/InvestigationPanel.tsx` 2; `styles/global.css` 1
  - `components/admin/intelligence/InvestigationPanel.tsx:146` [admin-only] `backgroundColor: pct >= 70 ? '#e53e3e' : pct >= 40 ? '#d69e2e' : '#38a169',`
  - `components/admin/intelligence/InvestigationPanel.tsx:175` [admin-only] `backgroundColor: step.status === 'completed' ? '#38a169' : step.status === 'error' ? '#e53e3e' : '#d69e2e',`
  - `styles/global.css:813` [shared] `.ceo-toggle-track.on { background: #38a169; }`

**working · D3 role: border** · 1 (admin-only 1, shared 0)
- D3 `border` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:163` [admin-only] `<div className="card border-0 shadow-sm h-100" style={{ borderTop: '3px solid #38a169' }}>`

**pending-investigation · in a recharts file; chart element not established (trace needed)** · 10 (admin-only 10, shared 0)
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 4; `components/admin/intelligence/charts/IntelScatterChart.tsx` 2; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1; `components/admin/intelligence/charts/IntelLineChart.tsx` 1; `components/admin/intelligence/charts/IntelRadarChart.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:38` [admin-only] `low: '#38a169',`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:175` [admin-only] `const colors = ['#f7fafc', '#38a169', '#d69e2e', '#dd6b20', '#e53e3e'];`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:302` [admin-only] `const COLORS = ['#1a365d', '#e53e3e', '#38a169', '#805ad5', '#dd6b20'];`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 7 (admin-only 7, shared 0)
- Files: `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 4; `components/admin/intelligence/entityPanel/departmentConfig.ts` 2; `components/admin/intelligence/entityPanel/businessEntityConfig.ts` 1
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:28` [admin-only] `outcome:    { color: '#38a169', bg: '#f0fff4' },`
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:32` [admin-only] `engagement_engaged: { color: '#38a169', bg: '#f0fff4' },`
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:40` [admin-only] `src_alumni:         { color: '#38a169', bg: '#f0fff4' },`

**pending-investigation · map value or non-CSS key `Admissions`; painting role not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:63` [admin-only] `Admissions: '#38a169',`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:77` [admin-only] `Admissions: '#38a169',`

**pending-investigation · map value or non-CSS key `accent`; painting role not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 2
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:251` [admin-only] `accent={system_health.score >= 80 ? '#38a169' : system_health.score >= 50 ? '#d69e2e' : '#e53e3e'}`
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:267` [admin-only] `accent={agent_health.errored > 0 ? '#dd6b20' : '#38a169'}`

**pending-investigation · no key on the line; role not established** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 2
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:43` [admin-only] `1: '#38a169',`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:68` [admin-only] `if (score >= 80) return '#38a169';`

**pending-investigation · map value or non-CSS key `success`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/AgentDetailDrawer.tsx` 1
  - `components/admin/intelligence/AgentDetailDrawer.tsx:82` [admin-only] `success: '#38a169',`

**pending-investigation · map value or non-CSS key `safe`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:52` [admin-only] `safe: '#38a169',`

**pending-investigation · map value or non-CSS key `low`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:89` [admin-only] `low: '#38a169',`

**pending-investigation · map value or non-CSS key `growth`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/tabs/ActivityTab.tsx` 1
  - `components/admin/intelligence/tabs/ActivityTab.tsx:33` [admin-only] `growth: '#38a169',`

**pending-investigation · map value or non-CSS key `completed`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/tabs/RoadmapTab.tsx` 1
  - `components/admin/intelligence/tabs/RoadmapTab.tsx:12` [admin-only] `completed: '#38a169',`

**pending-investigation · map value or non-CSS key `good`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/revenueRoom/AskInitiativeView.tsx` 1
  - `components/admin/revenueRoom/AskInitiativeView.tsx:137` [admin-only] `good: '#38a169',`

**pending-investigation · key `stroke` inside a data object, not a style object; consumer not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 1
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:62` [admin-only] `'classDef status_done fill:#c6f6d5,stroke:#38a169,color:#2d3748',`

**unresolved · EX-2 non-recharts chart file (force-graph)** · 10 (admin-only 10, shared 0)
- Files: `components/admin/marketing/MarketingFunnelGraph.tsx` 5; `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 4; `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 1
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:45` [admin-only] `outcome:    { color: '#38a169', bg: '#f0fff4' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:52` [admin-only] `src_alumni:        { color: '#38a169', bg: '#f0fff4' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:70` [admin-only] `engagement_engaged: { color: '#38a169', bg: '#f0fff4' },  // strong green — they acted`

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:21` [admin-only] `const GROUP_COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];`

**Mihret's classification:** _not yet given_

## C0008 · `#E8920C` · 48 occurrences (admin-only 24, shared 24)

All tokens with this effective light value: `--amber`, `--amber-500`, `--bs-warning`, `--chart-4`, `--color-warning`, `--status-warning`

| Status | Occurrences |
|---|---|
| confirmed | 3 |
| pending-investigation | 25 |
| unresolved | 20 |

**confirmed · A3 comment (allow-list rule A3)** · 3 (admin-only 3, shared 0)
- Files: `components/admin/revenueFlow/flowTokens.ts` 2; `styles/agentDetailV2.css` 1
  - `components/admin/revenueFlow/flowTokens.ts:38` [admin-only] `*     light  --chart-3 #5BA63C ↔ --chart-4 #E8920C   ΔE  1.8 (protan)`
  - `components/admin/revenueFlow/flowTokens.ts:50` [admin-only] `*     warn  #E8920C  2.39:1`
  - `styles/agentDetailV2.css:96` [admin-only] `* only a 500 (#E8920C, 2.20:1 here) and a 50, and styles/tokens.css's`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 6 (admin-only 1, shared 5)
- Files: `components/timeline/TimelineCard.tsx` 5; `components/admin/campaigns/journey/JourneyInsightRail.tsx` 1
  - `components/admin/campaigns/journey/JourneyInsightRail.tsx:22` [admin-only] `quality: { label: 'Data quality', color: '#E8920C' },`
  - `components/timeline/TimelineCard.tsx:117` [shared] `video_feedback: { kind: 'video', color: '#E8920C' },`
  - `components/timeline/TimelineCard.tsx:131` [shared] `survey: { kind: 'survey', color: '#E8920C' },`

**pending-investigation · map value or non-CSS key `promptlab`; painting role not traced** · 6 (admin-only 6, shared 0)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 6
  - `pages/admin/orchestration/TimelineEditorTab.tsx:63` [admin-only] `promptlab: '#E8920C', quiz: '#E8920C', warmup: '#2E6A86', exam: '#E8920C', evaluation: '#E8920C', skills_jar: '#E8920C', study: '#`
  - `pages/admin/orchestration/TimelineEditorTab.tsx:63` [admin-only] `promptlab: '#E8920C', quiz: '#E8920C', warmup: '#2E6A86', exam: '#E8920C', evaluation: '#E8920C', skills_jar: '#E8920C', study: '#`
  - `pages/admin/orchestration/TimelineEditorTab.tsx:63` [admin-only] `promptlab: '#E8920C', quiz: '#E8920C', warmup: '#2E6A86', exam: '#E8920C', evaluation: '#E8920C', skills_jar: '#E8920C', study: '#`

**pending-investigation · in a recharts file; chart element not established (trace needed)** · 4 (admin-only 4, shared 0)
- Files: `components/admin/visitors/VisitorSankeyFlow.tsx` 4
  - `components/admin/visitors/VisitorSankeyFlow.tsx:39` [admin-only] `const SOURCE_COLORS_LIGHT = ['#FB2832', '#2BA39A', '#E8920C', '#7A5AF0', '#5BA63C', '#C2185B', '#6B6B6B'];`
  - `components/admin/visitors/VisitorSankeyFlow.tsx:177` [admin-only] `Bounced: '#E8920C',`
  - `components/admin/visitors/VisitorSankeyFlow.tsx:392` [admin-only] `<div className="h-100 p-2 rounded" style={{ background: 'var(--surface-sunken, #f7f7f6)', borderLeft: '4px solid #E8920C' }}>`

**pending-investigation · map value or non-CSS key `video_feedback`; painting role not traced** · 4 (admin-only 4, shared 0)
- Files: `pages/admin/orchestration/composer/composerKit.tsx` 4
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C', promptlab: '#FB283`
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C', promptlab: '#FB283`
  - `pages/admin/orchestration/composer/composerKit.tsx:227` [admin-only] `const ICON_TONE: Record<string, string> = { media: '#367895', live_class: '#FB2832', video_feedback: '#E8920C', promptlab: '#FB283`

**pending-investigation · map value or non-CSS key `journey`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/campaigns/journey/journeyPalette.ts` 1
  - `components/admin/campaigns/journey/journeyPalette.ts:31` [admin-only] `journey: '#E8920C',`

**pending-investigation · map value or non-CSS key `r`; painting role not traced** · 1 (admin-only 0, shared 1)
- Files: `components/timeline/ArchitectTimeMachineParts.tsx` 1
  - `components/timeline/ArchitectTimeMachineParts.tsx:61` [shared] `const col = (r: number) => (r > 60 ? '#FB2832' : r > 36 ? '#E8920C' : '#77BB4A');`

**pending-investigation · map value or non-CSS key `amber`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/AdminVisitorsPage.tsx` 1
  - `pages/admin/AdminVisitorsPage.tsx:305` [admin-only] `amber: '#E8920C',`

**pending-investigation · map value or non-CSS key `practice`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/orchestration/TimelineEditorTab.tsx` 1
  - `pages/admin/orchestration/TimelineEditorTab.tsx:38` [admin-only] `pre_class: '#6B6B6B', learn: '#367895', practice: '#E8920C', build: '#FB2832',`

**pending-investigation · no key on the line; role not established** · 1 (admin-only 1, shared 0)
- Files: `utils/agentAvatarColor.ts` 1
  - `utils/agentAvatarColor.ts:24` [admin-only] `'#E8920C', // chart-4 — amber`

**unresolved · EX-6 learner lesson iframe: D6 scope** · 12 (admin-only 0, shared 12)
- Files: `components/timeline/cardDocs.ts` 12
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`
  - `components/timeline/cardDocs.ts:99` [shared] `const js = `(function(){var ICONS={brain:'<path d="M4 17l6-6 4 4 6-6"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><p`

**unresolved · EX-1a component-local custom property** · 3 (admin-only 0, shared 3)
- Files: `components/timeline/CommunityThreadPanel.tsx` 1; `components/timeline/PeerWinsPanel.tsx` 1; `components/timeline/architectTimeMachineStyles.ts` 1
  - `components/timeline/CommunityThreadPanel.tsx:224` [shared] `.ct{--ct-accent:#367895;--ct-gold:#E8920C;--ct-cherry:#FB2832;--ct-cherry-deep:#C20E1E;--ct-leaf:#3F7A2E;--ct-ink:#1A1A1A;--ct-mut`
  - `components/timeline/PeerWinsPanel.tsx:164` [shared] `.pw{--pw-accent:#367895;--pw-gold:#E8920C;--pw-cherry:#FB2832;--pw-cherry-deep:#C20E1E;--pw-leaf:#3F7A2E;--pw-ink:#1A1A1A;--pw-mut`
  - `components/timeline/architectTimeMachineStyles.ts:3` [shared] `.am{--am-berry:#367895;--am-berry-deep:#2E6A86;--am-cherry:#FB2832;--am-cherry-deep:#c81e26;--am-leaf:#5BA63C;--am-amber:#E8920C;`

**unresolved · EX-1b contract name re-declared locally (same value)** · 3 (admin-only 1, shared 2)
- Files: `components/timeline/timeline.css` 1; `pages/admin/orchestration/composer/composerKit.tsx` 1; `pages/portal/runtime/AssessmentPanel.tsx` 1
  - `components/timeline/timeline.css:11` [shared] `--amber:#E8920C; --amber-deep:#B5710A;`
  - `pages/admin/orchestration/composer/composerKit.tsx:165` [admin-only] `--amber:#E8920C;--amber-deep:#B5710A;--amber-soft:#FBEFD9;--line:#DCE3E6;--line-soft:#E9EEF0;--muted:#5D6B72;--muted2:#8A979D;`
  - `pages/portal/runtime/AssessmentPanel.tsx:327` [shared] `--leaf:#5BA63C;--leaf-deep:#3C7A26;--leaf-soft:#E9F5E4;--amber:#E8920C;--amber-soft:#FBEFD9;--muted:#6A7680;--muted2:#95A0A8;`

**unresolved · EX-8 gradient stop (D3 names no role)** · 2 (admin-only 1, shared 1)
- Files: `components/common/AutofillButton.css` 1; `components/timeline/TimelineCard.tsx` 1
  - `components/common/AutofillButton.css:14` [admin-only] `background: linear-gradient(135deg, #FB2832 0%, #F0731C 55%, #E8920C 100%);`
  - `components/timeline/TimelineCard.tsx:174` [shared] `survey: 'linear-gradient(135deg,#E8920C,#FB2832)',`

**Mihret's classification:** _not yet given_

## C0009 · `#2B6CB0` · 47 occurrences (admin-only 47, shared 0)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| confirmed | 8 |
| working | 6 |
| pending-investigation | 23 |
| unresolved | 10 |

**confirmed · A1 recharts series element (dataviz line)** · 7 (admin-only 7, shared 0)
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 3; `components/admin/intelligence/charts/IntelForecastChart.tsx` 2; `components/admin/intelligence/charts/IntelComboChart.tsx` 1; `components/admin/intelligence/charts/IntelRootCausePanel.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:346` [admin-only] `fill="#2b6cb0"`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:354` [admin-only] `fill="#2b6cb0"`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:362` [admin-only] `fill="#2b6cb0"`

**confirmed · D6 admin preview string (own line, report only)** · 1 (admin-only 1, shared 0)
- Files: `components/EmailPreview.tsx` 1
  - `components/EmailPreview.tsx:61` [admin-only] `a { color: #2b6cb0; }`

**working · D3 role: text** · 4 (admin-only 4, shared 0)
- D3 `text` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/ChartRenderer.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1; `components/admin/intelligence/tabs/AlertsTab.tsx` 1; `components/admin/intelligence/tabs/openclaw/AgentDetailModal.tsx` 1
  - `components/admin/intelligence/ChartRenderer.tsx:77` [admin-only] `if (cfg.peak) kpis.push({ label: `Peak: ${cfg.peak}`, value: String(cfg.peak_value ?? ''), color: '#2b6cb0' });`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:282` [admin-only] `<span style={{ color: '#2b6cb0' }}>Meetings</span>`
  - `components/admin/intelligence/tabs/AlertsTab.tsx:117` [admin-only] `<div style={{ fontSize: '28px', fontWeight: 700, color: '#2b6cb0' }}>{stats.last24h}</div>`

**working · D3 role: border** · 2 (admin-only 2, shared 0)
- D3 `border` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/InvestigationPanel.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/InvestigationPanel.tsx:84` [admin-only] `borderLeft: `4px solid ${anomaly.severity === 'critical' ? '#e53e3e' : anomaly.severity === 'error' ? '#dd6b20' : '#2b6cb0'}`,`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:235` [admin-only] `<div className="card border-0 shadow-sm h-100" style={{ borderTop: '3px solid #2b6cb0' }}>`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 8 (admin-only 8, shared 0)
- Files: `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 3; `components/admin/intelligence/entityPanel/departmentConfig.ts` 2; `components/admin/intelligence/tabs/openclaw/DashboardSubTab.tsx` 2; `components/admin/intelligence/entityPanel/businessEntityConfig.ts` 1
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:27` [admin-only] `campaign:   { color: '#2b6cb0', bg: '#ebf4ff' },`
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:282` [admin-only] `return { label: target?.label || e.to, volume: e.volume || 0, color: NODE_COLORS[target?.type || 'campaign']?.color || '#2b6cb0' }`
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:380` [admin-only] `return { label: source?.label || e.from, volume: e.volume || 0, color: NODE_COLORS[source?.type || 'campaign']?.color || '#2b6cb0'`

**pending-investigation · in a recharts file; chart element not established (trace needed)** · 5 (admin-only 5, shared 0)
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 2; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1; `components/admin/intelligence/charts/IntelLineChart.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:404` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#805ad5', '#dd6b20', '#e53e3e'];`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:456` [admin-only] `info: '#2b6cb0',`
  - `components/admin/intelligence/charts/IntelBarChart.tsx:19` [admin-only] `const COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];`

**pending-investigation · map value or non-CSS key `Strategy`; painting role not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:61` [admin-only] `Strategy: '#2b6cb0',`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:75` [admin-only] `Strategy: '#2b6cb0',`

**pending-investigation · map value or non-CSS key `running`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:46` [admin-only] `running: '#2b6cb0',`

**pending-investigation · no key on the line; role not established** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:44` [admin-only] `2: '#2b6cb0',`

**pending-investigation · map value or non-CSS key `operations`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/tabs/ActivityTab.tsx` 1
  - `components/admin/intelligence/tabs/ActivityTab.tsx:32` [admin-only] `operations: '#2b6cb0',`

**pending-investigation · key `fg` inside a data object, not a style object; consumer not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/revenueRoom/EvidenceIngestionView.tsx` 1
  - `components/admin/revenueRoom/EvidenceIngestionView.tsx:107` [admin-only] `running: { bg: 'rgba(66,153,225,0.15)', fg: '#2b6cb0', word: 'Running' },`

**pending-investigation · key `stroke` inside a data object, not a style object; consumer not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 1
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:59` [admin-only] `'classDef status_ready fill:#bee3f8,stroke:#2b6cb0,color:#2d3748',`

**pending-investigation · map value or non-CSS key `capstone`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/governance/SkillCoverageHeatmap.tsx` 1
  - `pages/admin/governance/SkillCoverageHeatmap.tsx:19` [admin-only] `capstone: '#2b6cb0',`

**pending-investigation · map value or non-CSS key `healthColor`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:248` [admin-only] `const healthColor = overview.health_score >= 80 ? 'var(--color-accent)' : overview.health_score >= 60 ? '#2b6cb0' : overview.healt`

**pending-investigation · map value or non-CSS key `progColor`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:423` [admin-only] `const progColor = init.progress >= 80 ? 'var(--color-accent)' : init.progress >= 50 ? '#2b6cb0' : init.progress >= 25 ? '#d69e2e' `

**unresolved · EX-2 non-recharts chart file (force-graph)** · 9 (admin-only 9, shared 0)
- Files: `components/admin/marketing/MarketingFunnelGraph.tsx` 6; `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 3
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:44` [admin-only] `campaign:   { color: '#2b6cb0', bg: '#ebf4ff' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:194` [admin-only] `<div className="fw-bold" style={{ fontSize: '1.6rem', color: '#2b6cb0', lineHeight: 1 }}>`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:664` [admin-only] `ctx.strokeStyle = isPrimary ? '#2b6cb0' : '#319795';`

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:21` [admin-only] `const GROUP_COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];`

**Mihret's classification:** _not yet given_

## C0010 · `#D69E2E` · 46 occurrences (admin-only 46, shared 0)

All tokens with this effective light value: none

| Status | Occurrences |
|---|---|
| working | 8 |
| pending-investigation | 33 |
| unresolved | 5 |

**working · D3 role: background** · 5 (admin-only 5, shared 0)
- D3 `background` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/CoryPanel.tsx` 2; `components/admin/intelligence/InvestigationPanel.tsx` 2; `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:305` [admin-only] `background: entry.confidence >= 70 ? 'var(--color-accent)' : entry.confidence >= 40 ? '#d69e2e' : 'var(--color-secondary)',`
  - `components/admin/intelligence/CoryPanel.tsx:316` [admin-only] `background: briefing.confidence >= 70 ? 'var(--color-accent)' : briefing.confidence >= 40 ? '#d69e2e' : 'var(--color-secondary)',`
  - `components/admin/intelligence/CoryPanel.tsx:779` [admin-only] `background: coryStatus === 'thinking' ? '#d69e2e' : 'var(--color-accent)',`

**working · D3 role: text** · 3 (admin-only 3, shared 0)
- D3 `text` family tokens equal to this value: **none** (D3: no semantic token of the role → `exact-ambiguous`)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 2; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:403` [admin-only] `<div className="fw-bold" style={{ fontSize: '1.1rem', color: '#d69e2e' }}>{filteredFleet.paused}</div>`
  - `components/admin/intelligence/CoryCenterTabs.tsx:432` [admin-only] `<div className="fw-bold" style={{ color: '#d69e2e' }}>{status.decisions_24h.proposed}</div>`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:220` [admin-only] `<div style={{ fontWeight: 600, color: '#d69e2e' }}>{systemHealth.agentsPaused}</div>`

**pending-investigation · key `color` inside a data object, not a style object; consumer not traced** · 7 (admin-only 7, shared 0)
- Files: `components/admin/intelligence/CampaignNodeDetailsPanel.tsx` 2; `components/admin/intelligence/CoryCenterTabs.tsx` 2; `components/admin/intelligence/CoryPanel.tsx` 1; `components/admin/intelligence/entityPanel/departmentConfig.ts` 1; `components/admin/intelligence/tabs/openclaw/DashboardSubTab.tsx` 1
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:38` [admin-only] `src_marketing:      { color: '#d69e2e', bg: '#fefcbf' },`
  - `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:46` [admin-only] `outreach_sms:   { color: '#d69e2e', bg: '#fffff0' },`
  - `components/admin/intelligence/CoryCenterTabs.tsx:141` [admin-only] `{ label: 'Paused', value: paused, color: '#d69e2e' },`

**pending-investigation · in a recharts file; chart element not established (trace needed)** · 7 (admin-only 7, shared 0)
- Files: `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx` 3; `components/admin/intelligence/charts/IntelScatterChart.tsx` 2; `components/admin/intelligence/charts/IntelBarChart.tsx` 1; `components/admin/intelligence/charts/IntelClusterView.tsx` 1
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:37` [admin-only] `medium: '#d69e2e',`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:175` [admin-only] `const colors = ['#f7fafc', '#38a169', '#d69e2e', '#dd6b20', '#e53e3e'];`
  - `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:457` [admin-only] `warning: '#d69e2e',`

**pending-investigation · no key on the line; role not established** · 4 (admin-only 4, shared 0)
- Files: `components/admin/intelligence/SituationalAwarenessPanel.tsx` 2; `components/admin/intelligence/CoryPanel.tsx` 1; `components/admin/intelligence/tabs/DeptTimelineTab.tsx` 1
  - `components/admin/intelligence/CoryPanel.tsx:458` [admin-only] `: t.priority === 'high' ? '#d69e2e'`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:45` [admin-only] `3: '#d69e2e',`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:69` [admin-only] `if (score >= 60) return '#d69e2e';`

**pending-investigation · map value or non-CSS key `medium`; painting role not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/AutoInsightsGrid.tsx` 1; `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1
  - `components/admin/intelligence/AutoInsightsGrid.tsx:22` [admin-only] `medium: '#d69e2e',`
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:88` [admin-only] `medium: '#d69e2e',`

**pending-investigation · map value or non-CSS key `Alumni`; painting role not traced** · 2 (admin-only 2, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:64` [admin-only] `Alumni: '#d69e2e',`
  - `components/admin/intelligence/SituationalAwarenessPanel.tsx:78` [admin-only] `Alumni: '#d69e2e',`

**pending-investigation · map value or non-CSS key `paused`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:47` [admin-only] `paused: '#d69e2e',`

**pending-investigation · map value or non-CSS key `moderate`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:53` [admin-only] `moderate: '#d69e2e',`

**pending-investigation · map value or non-CSS key `Finance`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/CoryCenterTabs.tsx` 1
  - `components/admin/intelligence/CoryCenterTabs.tsx:77` [admin-only] `Finance: '#d69e2e',`

**pending-investigation · map value or non-CSS key `accent`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1
  - `components/admin/intelligence/ExecutiveInsightHeader.tsx:251` [admin-only] `accent={system_health.score >= 80 ? '#38a169' : system_health.score >= 50 ? '#d69e2e' : '#e53e3e'}`

**pending-investigation · map value or non-CSS key `finance`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/tabs/ActivityTab.tsx` 1
  - `components/admin/intelligence/tabs/ActivityTab.tsx:35` [admin-only] `finance: '#d69e2e',`

**pending-investigation · map value or non-CSS key `on_hold`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/tabs/RoadmapTab.tsx` 1
  - `components/admin/intelligence/tabs/RoadmapTab.tsx:13` [admin-only] `on_hold: '#d69e2e',`

**pending-investigation · key `stroke` inside a data object, not a style object; consumer not traced** · 1 (admin-only 1, shared 0)
- Files: `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 1
  - `components/admin/ticketDetailTabs/WorkGraphTab.tsx:60` [admin-only] `'classDef status_in_progress fill:#fefcbf,stroke:#d69e2e,color:#2d3748',`

**pending-investigation · map value or non-CSS key `healthColor`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:248` [admin-only] `const healthColor = overview.health_score >= 80 ? 'var(--color-accent)' : overview.health_score >= 60 ? '#2b6cb0' : overview.healt`

**pending-investigation · map value or non-CSS key `objColor`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:392` [admin-only] `const objColor = obj.progress >= 70 ? 'var(--color-accent)' : obj.progress >= 40 ? '#d69e2e' : 'var(--color-secondary)';`

**pending-investigation · map value or non-CSS key `progColor`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:423` [admin-only] `const progColor = init.progress >= 80 ? 'var(--color-accent)' : init.progress >= 50 ? '#2b6cb0' : init.progress >= 25 ? '#d69e2e' `

**pending-investigation · map value or non-CSS key `Intent`; painting role not traced** · 1 (admin-only 1, shared 0)
- Files: `pages/admin/intelligence/IntelligenceOSPage.tsx` 1
  - `pages/admin/intelligence/IntelligenceOSPage.tsx:1032` [admin-only] `Intent: '#d69e2e',`

**unresolved · EX-2 non-recharts chart file (force-graph)** · 4 (admin-only 4, shared 0)
- Files: `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx` 2; `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 1; `components/admin/marketing/MarketingFunnelGraph.tsx` 1
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:50` [admin-only] `src_marketing:     { color: '#d69e2e', bg: '#fefcbf' },`
  - `components/admin/intelligence/entityPanel/CampaignGraphTab.tsx:64` [admin-only] `outreach_sms:   { color: '#d69e2e', bg: '#fffff0' },`
  - `components/admin/intelligence/entityPanel/DeptMapTab.tsx:254` [admin-only] `const healthColor = n.health_score >= 80 ? '#38a169' : n.health_score >= 60 ? '#d69e2e' : '#e53e3e';`

**unresolved · EX-2 non-recharts chart file (hand-built SVG chart)** · 1 (admin-only 1, shared 0)
- Files: `components/admin/intelligence/charts/IntelNetworkGraph.tsx` 1
  - `components/admin/intelligence/charts/IntelNetworkGraph.tsx:21` [admin-only] `const GROUP_COLORS = ['#1a365d', '#2b6cb0', '#38a169', '#e53e3e', '#dd6b20', '#805ad5', '#d69e2e'];`

**Mihret's classification:** _not yet given_
