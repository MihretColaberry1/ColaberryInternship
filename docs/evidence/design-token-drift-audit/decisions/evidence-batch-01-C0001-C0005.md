# Source evidence for batch 01, C0001 to C0005

Platform commit `48fb4906af0a737bcaa9101ce4d411645f5adaa7`. Gathered mechanically by throwaway helper `evidence.py` (ruling 1 B). Role tally maps the property key on the line to a role; anything else is left `unmapped`. No outcome is assigned here.


## C0001 `#FFFFFF`: 413 occurrences, 114 files

**Role tally (all occurrences, mapped from the property key):** text 235; background 105; fill 19; unmapped (no key on line) 12; stroke/gradient-stop 5; border/outline 4; unmapped (key `bs-btn-hover-color`) 3; unmapped (key `svx-panel`) 2; unmapped (key `svx-ink`) 2; unmapped (key `ct-panel`) 2; unmapped (key `ct-ink`) 2; unmapped (key `pw-panel`) 2; unmapped (key `pw-ink`) 2; unmapped (key `am-page`) 2; unmapped (key `paper`) 2; unmapped (key `bs-btn-color`) 2; unmapped (key `bs-btn-active-color`) 2; unmapped (key `pf-card`) 1; unmapped (key `card`) 1; unmapped (key `surface-page`) 1; unmapped (key `text-strong`) 1; unmapped (key `accent-contrast`) 1; unmapped (key `fc-bg`) 1; unmapped (key `undefined`) 1; unmapped (key `ops-card`) 1; unmapped (key `panel`) 1; unmapped (key `gps-surface`) 1

**Context flags:** comment 1 · in recharts files 17 · in preview-HTML files 175 · in A2-name files 0 · template literals 165

**Files (top 12):** `pages/admin/orchestration/studio/studioKit.tsx` 28; `components/timeline/timeline.css` 25; `components/timeline/cardDocs.ts` 21; `pages/admin/orchestration/TimelineEditorTab.tsx` 20; `components/portal/lesson/ImplementationTask.tsx` 16; `components/timeline/architectTimeMachineStyles.ts` 16; `styles/global.css` 12; `components/timeline/ClaudeStudioRender.tsx` 11; `pages/admin/orchestration/composer/composerKit.tsx` 10; `components/timeline/BuildArtifactsRender.tsx` 9; `styles/admin-shell.css` 9; `components/timeline/CardSurveyExperience.tsx` 8

**`components/EmailPreview.tsx:67`** (sheet sample)
```tsx
   64  </style></head><body>${body || ''}</body></html>`;
   65  
   66    return (
   67>     <div className="border rounded" style={{ backgroundColor: '#fff', overflow: 'hidden' }}>
   68        {/* Email Header */}
   69        <div className="px-3 py-2" style={{ borderBottom: '1px solid var(--color-border, #e2e8f0)' }}>
   70          <div className="d-flex align-items-start gap-2">
```

**`components/EmailPreview.tsx:76`** (sheet sample)
```tsx
   73              className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
   74              style={{
   75                width: 36, height: 36,
   76>               backgroundColor: '#1a365d', color: '#fff',
   77                fontSize: '0.75rem', fontWeight: 600,
   78                marginTop: 2,
   79              }}
```

**`components/admin/AdminPreviewStackPanel.tsx:100`** (sheet sample)
```tsx
   97        <div className="card-header bg-white fw-semibold d-flex align-items-center justify-content-between" style={{ color: 'var(--color-primary)' }}>
   98          <span><i className="bi bi-hdd-stack me-2"></i>Preview Stack</span>
   99          {stack && (
  100>           <span className="badge" style={{ background: STATUS_COLORS[stack.status] || '#6b7280', color: '#fff', fontSize: 10 }}>
  101              {stack.status.toUpperCase()}
  102            </span>
  103          )}
```

**`components/admin/JourneyTimeline.tsx:208`** (role example: unmapped (no key on line))
```tsx
  205                      style={{
  206                        width: 32, height: 32,
  207                        backgroundColor: reached ? STAGE_COLORS[stage] : '#e2e8f0',
  208>                       color: reached ? '#fff' : '#a0aec0',
  209                        fontSize: '0.75rem', fontWeight: 600,
  210                      }}
  211                    >
```

**`components/admin/intelligence/CoryOrb.tsx:58`** (role example: border/outline)
```tsx
   55              height: 12,
   56              borderRadius: '50%',
   57              background: 'var(--color-secondary)',
   58>             border: '2px solid #fff',
   59            }}
   60          />
   61        )}
```

**`components/admin/intelligence/charts/IntelForecastChart.tsx:65`** (role example: fill)
```tsx
   62              type="monotone"
   63              dataKey={lowerKey}
   64              stroke="none"
   65>             fill="#ffffff"
   66              fillOpacity={1}
   67              name="Lower Bound"
   68            />
```

**`components/admin/intelligence/charts/IntelNetworkGraph.tsx:112`** (role example: stroke/gradient-stop)
```tsx
  109                  cy={pos.y}
  110                  r={nodeRadius}
  111                  fill={GROUP_COLORS[gIdx % GROUP_COLORS.length]}
  112>                 stroke="#fff"
  113                  strokeWidth={2}
  114                  opacity={0.85}
  115                >
```


## C0002 `#367895`: 118 occurrences, 23 files

**Role tally (all occurrences, mapped from the property key):** text 39; unmapped (no key on line) 23; border/outline 20; background 15; unmapped (key `berry`) 3; unmapped (key `media`) 2; stroke/gradient-stop 1; unmapped (key `svx-accent`) 1; unmapped (key `ct-accent`) 1; unmapped (key `pw-accent`) 1; unmapped (key `am-berry`) 1; unmapped (key `lineColor`) 1; unmapped (key `learn`) 1; unmapped (key `live_class`) 1; unmapped (key `video_feedback`) 1; unmapped (key `demo`) 1; unmapped (key `interview`) 1; unmapped (key `presentation`) 1; unmapped (key `deepdive`) 1; unmapped (key `announcement`) 1; unmapped (key `discussion`) 1; unmapped (key `community`) 1

**Context flags:** comment 2 · in recharts files 0 · in preview-HTML files 80 · in A2-name files 0 · template literals 48

**Files (top 12):** `pages/admin/orchestration/studio/studioKit.tsx` 28; `pages/admin/orchestration/TimelineEditorTab.tsx` 23; `components/portal/lesson/ImplementationTask.tsx` 19; `components/timeline/TimelineCard.tsx` 13; `components/portal/lesson/PromptTemplate.tsx` 6; `pages/admin/orchestration/composer/composerKit.tsx` 6; `components/timeline/timeline.css` 3; `components/timeline/CardDetailBody.tsx` 2; `components/timeline/architectTimeMachineStyles.ts` 2; `components/timeline/cardComments.css` 2; `components/timeline/cardDocs.ts` 2; `components/admin/revenueFlow/flowTokens.ts` 1

**`components/admin/revenueFlow/flowTokens.ts:24`** (sheet sample)
```tsx
   21   *   about: "Use --chart-N in order. Never use raw brand ramps for series."
   22   *
   23   *     Validated, slots 1-2 only:
   24>  *       light  #367895 / #FB2832 — CVD ΔE 14.1 protan, normal-vision 32.9, contrast both ≥3:1
   25   *       dark   #5AA8C4 / #FF6B72 — CVD ΔE 12.7 protan, normal-vision 26.3, contrast both ≥3:1
   26   *     Comfortably above the ΔE 8 target in both modes.
   27   *
```

**`components/portal/lesson/ConfusionRecoveryDrawer.tsx:252`** (sheet sample)
```tsx
  249            <button
  250              className="btn d-flex align-items-center gap-2 px-4 py-2 w-100 justify-content-center"
  251              style={{
  252>               background: 'linear-gradient(135deg, #FB2832 0%, #367895 100%)',
  253                color: '#fff',
  254                borderRadius: 8,
  255                fontSize: 13,
```

**`components/portal/lesson/ImplementationTask.tsx:410`** (sheet sample)
```tsx
  407    const step3Active = briefingReceived || uploads.length > 0;
  408  
  409    return (
  410>     <div className="card border-0 shadow-sm mb-4" style={{ borderLeft: '4px solid #367895' }}>
  411        {/* Pulse animation for briefing button */}
  412        <style>{`@keyframes mentorPulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.7; transform:scale(1.02); } }`}</style>
  413  
```

**`components/portal/lesson/ImplementationTask.tsx:417`** (role example: text)
```tsx
  414        {/* Header */}
  415        <div className="card-header bg-white border-bottom d-flex align-items-center gap-2" style={{ padding: '14px 20px' }}>
  416          <div className="d-flex align-items-center justify-content-center rounded" style={{ width: 28, height: 28, background: 'rgba(54,120,149,0.10)' }}>
  417>           <i className="bi bi-rocket" style={{ color: '#367895', fontSize: 14 }}></i>
  418          </div>
  419          <span className="fw-semibold" style={{ color: '#1e293b', fontSize: 14 }}>Implementation Task</span>
  420          <span className="badge" style={{ background: 'rgba(54,120,149,0.10)', color: '#367895', fontSize: 10 }}>Hands-On</span>
```

**`components/timeline/ArchitectTimeMachineParts.tsx:18`** (role example: stroke/gradient-stop)
```tsx
   15          <radialGradient id="amc" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffd9b0" /><stop offset="40%" stopColor="#FB2832" /><stop offset="100%" stopColor=
   16        </defs>
   17        <rect width="440" height="150" fill="url(#amh)" />
   18>       <g className="am-drift" transform="translate(95,75)"><circle r="64" fill="none" stroke="#367895" strokeOpacity=".5" strokeWidth="1.5" /><circle r="46" fill="none" s
   19      </svg>
   20    </div>
   21  );
```

**`components/timeline/CardDetailBody.tsx:467`** (role example: background)
```tsx
  464                : <span>Read it on the Colaberry blog, then mark this complete to earn your points.</span>}
  465              {blogId && blogGate.started && !blogGate.state?.met && (
  466                <div style={{ flexBasis: '100%', height: 6, borderRadius: 3, background: 'rgba(0,0,0,.10)', overflow: 'hidden' }}>
  467>                 <i style={{ display: 'block', height: '100%', width: `${blogReadPct}%`, background: '#367895', transition: 'width .5s ease' }} />
  468                </div>
  469              )}
  470            </div>
```

**`components/timeline/CardSurveyExperience.tsx:85`** (role example: unmapped (key `svx-accent`))
```tsx
   82  
   83    const styleBlock = (
   84      <style>{`
   85>       .svx{--svx-accent:#367895;--svx-accent-deep:#2E6A86;--svx-good:#5BA63C;--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;--svx-line:#E4E4E3;--svx-panel:#FFFFFF;--svx-sunken:#F6
   86        @media (prefers-color-scheme:dark){.svx{--svx-ink:#FFFFFF;--svx-muted:#B4B4B4;--svx-line:rgba(255,255,255,.14);--svx-panel:#141414;--svx-sunken:#1C1C1C}}
   87        :root[data-theme="dark"] .svx,.tl-de[data-theme="dark"] .svx{--svx-ink:#FFFFFF;--svx-muted:#B4B4B4;--svx-line:rgba(255,255,255,.14);--svx-panel:#141414;--svx-sunken
   88        .tl-de[data-theme="light"] .svx,:root[data-theme="light"] .svx{--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;--svx-line:#E4E4E3;--svx-panel:#FFFFFF;--svx-sunken:#F6F7F8}
```


## C0003 `#FB2832`: 102 occurrences, 40 files

**Role tally (all occurrences, mapped from the property key):** text 26; unmapped (no key on line) 26; background 7; fill 7; stroke/gradient-stop 6; border/outline 5; unmapped (key `cherry`) 3; unmapped (key `task`) 2; unmapped (key `artifact`) 2; unmapped (key `outreach`) 1; unmapped (key `here`) 1; unmapped (key `accentColor`) 1; unmapped (key `ct-cherry`) 1; unmapped (key `pw-cherry`) 1; unmapped (key `am-cherry`) 1; unmapped (key `primaryBorderColor`) 1; unmapped (key `red`) 1; unmapped (key `build`) 1; unmapped (key `build_story`) 1; unmapped (key `github`) 1; unmapped (key `live_class`) 1; unmapped (key `promptlab`) 1; unmapped (key `interview`) 1; unmapped (key `presentation`) 1; unmapped (key `demo`) 1; unmapped (key `Contrast`) 1; unmapped (key `Brand`) 1

**Context flags:** comment 10 · in recharts files 1 · in preview-HTML files 35 · in A2-name files 0 · template literals 26

**Files (top 12):** `components/timeline/cardDocs.ts` 14; `components/timeline/TimelineCard.tsx` 10; `pages/admin/orchestration/composer/composerKit.tsx` 8; `components/portal/lesson/KnowledgeChecks.tsx` 7; `pages/admin/orchestration/TimelineEditorTab.tsx` 6; `pages/admin/orchestration/studio/studioKit.tsx` 6; `components/portal/lesson/ImplementationTask.tsx` 5; `components/portal/lesson/PromptTemplate.tsx` 4; `components/portal/lesson/LessonStepTracker.tsx` 3; `components/timeline/ArchitectTimeMachineParts.tsx` 3; `pages/admin/live/studioSetup.css` 3; `components/portal/lesson/AIStrategy.tsx` 2

**`components/admin/campaigns/journey/JourneyInsightRail.tsx:20`** (sheet sample)
```tsx
   17  }
   18  
   19  const TONE: Record<Insight['kind'], { label: string; color: string }> = {
   20>   leak: { label: 'Largest leak', color: '#FB2832' },
   21    opportunity: { label: 'Best opportunity', color: '#2BA39A' },
   22    quality: { label: 'Data quality', color: '#E8920C' },
   23  };
```

**`components/admin/campaigns/journey/journeyPalette.ts:29`** (sheet sample)
```tsx
   26  
   27  const LIGHT: Ramp = {
   28    source: '#7A5AF0',
   29>   outreach: '#FB2832',
   30    response: '#2BA39A',
   31    journey: '#E8920C',
   32    outcome: '#5BA63C',
```

**`components/admin/commsHub/commsHub.css:266`** (sheet sample)
```css
  263  .ch-registrants-table td, .ch-registrants-table th { font-size: 0.875rem; }
  264  /* CH9.9 found at 390 px (tests/systemV2/commsHub.a11y.js):
  265     - checkbox and radio rows were 30 px tall; the tap target (control plus label) is now 44 px;
  266>    - the shared button colors measured under 4.5:1 here (white on #fb2832 3.85, #e5121d outline 4.45,
  267       #6c757d outline 4.41). Darkened on the hub only: the brand red itself is a design-system decision. */
  268  .comms-hub .form-check { min-height: 44px; display: flex; align-items: center; gap: 0.5rem; padding-left: 0; }
  269  .comms-hub .form-check .form-check-input { float: none; margin: 0; flex: 0 0 auto; }
```

**`components/admin/voiceStudio/voiceStudio.css:7`** (role example: unmapped (key `here`))
```css
    4       stretched every page to 1151 px on a phone. It may shrink on this console. */
    5  .admin-content:has(> * > .voice-studio) { min-width: 0; }
    6  .voice-studio { overflow-wrap: anywhere; }
    7> /* - Under 4.5:1 here: white on #fb2832 (3.85), the red, green and grey below. */
    8  .voice-studio {
    9    --color-primary: #d91a23;
   10    --color-primary-light: #b8141c;
```

**`components/portal/lesson/AIStrategy.tsx:71`** (role example: border/outline)
```tsx
   68    // Legacy layout for old data shape
   69    if (!isNewShape) {
   70      return (
   71>       <div className="card border-0 shadow-sm mb-4" style={{ borderLeft: '4px solid #FB2832' }}>
   72          <div className="card-header bg-white border-bottom d-flex align-items-center gap-2" style={{ padding: '14px 20px' }}>
   73            <div className="d-flex align-items-center justify-content-center rounded" style={{ width: 28, height: 28, background: 'rgba(251,40,50,0.08)' }}>
   74              <i className="bi bi-robot" style={{ color: '#FB2832', fontSize: 14 }}></i>
```

**`components/portal/lesson/KnowledgeChecks.tsx:193`** (role example: background)
```tsx
  190                  <button
  191                    className="btn px-4 py-2"
  192                    style={{
  193>                     background: '#FB2832',
  194                      color: '#fff',
  195                      borderRadius: 8,
  196                      fontSize: 13,
```


## C0004 `#5BA63C`: 63 occurrences, 19 files

**Role tally (all occurrences, mapped from the property key):** unmapped (no key on line) 17; text 11; fill 8; background 5; border/outline 4; unmapped (key `leaf`) 2; unmapped (key `outcome`) 1; unmapped (key `Identified`) 1; unmapped (key `svx-good`) 1; unmapped (key `am-leaf`) 1; unmapped (key `leaf-action`) 1; unmapped (key `green`) 1; unmapped (key `share`) 1; unmapped (key `milestone`) 1; unmapped (key `achievement`) 1; unmapped (key `badge`) 1; unmapped (key `streak`) 1; unmapped (key `quiz`) 1; unmapped (key `exam`) 1; unmapped (key `evaluation`) 1; unmapped (key `github`) 1; unmapped (key `build_story`) 1

**Context flags:** comment 4 · in recharts files 4 · in preview-HTML files 27 · in A2-name files 0 · template literals 21

**Files (top 12):** `components/timeline/cardDocs.ts` 15; `components/timeline/TimelineCard.tsx` 14; `pages/admin/orchestration/TimelineEditorTab.tsx` 6; `pages/admin/orchestration/composer/composerKit.tsx` 6; `components/admin/visitors/VisitorSankeyFlow.tsx` 4; `components/admin/revenueFlow/flowTokens.ts` 2; `components/timeline/timeline.css` 2; `pages/admin/orchestration/studio/Sandbox.tsx` 2; `utils/agentAvatarColor.ts` 2; `components/admin/campaigns/journey/journeyPalette.ts` 1; `components/timeline/CardDetailBody.tsx` 1; `components/timeline/CardSurveyExperience.tsx` 1

**`components/admin/campaigns/journey/journeyPalette.ts:32`** (sheet sample)
```tsx
   29    outreach: '#FB2832',
   30    response: '#2BA39A',
   31    journey: '#E8920C',
   32>   outcome: '#5BA63C',
   33    other: '#6B6B6B',
   34  };
   35  
```

**`components/admin/revenueFlow/flowTokens.ts:38`** (sheet sample)
```tsx
   35   * The design system's chart ramp documents itself as "ordered for max adjacent separation
   36   * and color-blind safety". Measured, that is FALSE at the 3↔4 adjacency:
   37   *
   38>  *     light  --chart-3 #5BA63C ↔ --chart-4 #E8920C   ΔE  1.8 (protan)
   39   *     dark   --chart-3 #8AC759 ↔ --chart-4 #F0A93A   ΔE  4.3 (protan)
   40   *
   41   * The floor is 6-8 and the target is 8. At ΔE 1.8 a protanope cannot tell that green from
```

**`components/admin/revenueFlow/flowTokens.ts:49`** (sheet sample)
```tsx
   46   * ── THE CONTRAST RELIEF IS AN OBLIGATION, NOT A SUGGESTION ───────────────────────────────
   47   *
   48   * On the light surface two status tones fall below 3:1 against the page:
   49>  *     good  #5BA63C  2.94:1
   50   *     warn  #E8920C  2.39:1
   51   * The validator calls that a WARN requiring "visible labels or a table view", and is explicit
   52   * that it "is not dismissable". Both reliefs ship: every band and chip carries its glyph and
```

**`components/admin/visitors/VisitorSankeyFlow.tsx:174`** (role example: unmapped (key `Identified`))
```tsx
  171    const outcomeColor = useCallback(
  172      (name: string): string => {
  173        const light: Record<string, string> = {
  174>         Identified: '#5BA63C',
  175          Engaged: '#2BA39A',
  176          Left: '#8C8C8C',
  177          Bounced: '#E8920C',
```

**`components/admin/visitors/VisitorSankeyFlow.tsx:399`** (role example: border/outline)
```tsx
  396                  </div>
  397                </div>
  398                <div className="col-6 col-lg-3">
  399>                 <div className="h-100 p-2 rounded" style={{ background: 'var(--surface-sunken, #f7f7f6)', borderLeft: '4px solid #5BA63C' }}>
  400                    <div className="small text-muted">Engaged → lead</div>
  401                    <div className="fw-bold" style={{ fontSize: '1.5rem', lineHeight: 1.15 }}>
  402                      {kpis.engaged_conversion_rate ?? kpis.conversion_rate}%
```

**`components/timeline/CardDetailBody.tsx:461`** (role example: text)
```tsx
  458              {blogId
  459                ? (blogGate.started
  460                    ? (blogGate.state?.met
  461>                       ? <span style={{ color: '#5BA63C', fontWeight: 600 }}>✓ Read — collect your points below</span>
  462                        : <span>Keep the post open — {blogGate.state?.read_s ?? 0}s of {blogGate.state?.required_s ?? 120}s read to unlock your points</span>)
  463                    : <span>Open the post and read for ~2 minutes, then collect your points below.</span>)
  464                : <span>Read it on the Colaberry blog, then mark this complete to earn your points.</span>}
```

**`components/timeline/CardSurveyExperience.tsx:85`** (role example: unmapped (key `svx-good`))
```tsx
   82  
   83    const styleBlock = (
   84      <style>{`
   85>       .svx{--svx-accent:#367895;--svx-accent-deep:#2E6A86;--svx-good:#5BA63C;--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;--svx-line:#E4E4E3;--svx-panel:#FFFFFF;--svx-sunken:#F6
   86        @media (prefers-color-scheme:dark){.svx{--svx-ink:#FFFFFF;--svx-muted:#B4B4B4;--svx-line:rgba(255,255,255,.14);--svx-panel:#141414;--svx-sunken:#1C1C1C}}
   87        :root[data-theme="dark"] .svx,.tl-de[data-theme="dark"] .svx{--svx-ink:#FFFFFF;--svx-muted:#B4B4B4;--svx-line:rgba(255,255,255,.14);--svx-panel:#141414;--svx-sunken
   88        .tl-de[data-theme="light"] .svx,:root[data-theme="light"] .svx{--svx-ink:#1A1A1A;--svx-muted:#6B6B6B;--svx-line:#E4E4E3;--svx-panel:#FFFFFF;--svx-sunken:#F6F7F8}
```


## C0005 `#718096`: 54 occurrences, 20 files

**Role tally (all occurrences, mapped from the property key):** unmapped (no key on line) 21; text 18; fill 3; unmapped (key `Platform`) 2; stroke/gradient-stop 2; unmapped (key `style`) 1; unmapped (key `skipped`) 1; unmapped (key `idle`) 1; unmapped (key `unknown`) 1; unmapped (key `Operations`) 1; unmapped (key `Maintenance`) 1; unmapped (key `Infrastructure`) 1; unmapped (key `infrastructure`) 1

**Context flags:** comment 0 · in recharts files 1 · in preview-HTML files 12 · in A2-name files 0 · template literals 1

**Files (top 12):** `components/admin/intelligence/CoryCenterTabs.tsx` 12; `components/admin/intelligence/SituationalAwarenessPanel.tsx` 10; `components/admin/intelligence/tabs/AlertsTab.tsx` 6; `components/admin/JourneyTimeline.tsx` 3; `components/admin/intelligence/AgentDetailDrawer.tsx` 3; `components/admin/intelligence/tabs/openclaw/DashboardSubTab.tsx` 3; `components/admin/intelligence/entityPanel/DeptMapTab.tsx` 2; `components/admin/marketing/MarketingFunnelGraph.tsx` 2; `components/admin/ticketDetailTabs/WorkGraphTab.tsx` 2; `components/admin/intelligence/ExecutiveInsightHeader.tsx` 1; `components/admin/intelligence/charts/IntelScatterChart.tsx` 1; `components/admin/intelligence/entityPanel/BusinessMapTab.tsx` 1

**`components/admin/JourneyTimeline.tsx:407`** (sheet sample)
```tsx
  404        .call(d3.axisBottom(xScale).ticks(6).tickSize(-height).tickFormat(d3.timeFormat('%b %d')))
  405        .call((g: any) => g.select('.domain').remove())
  406        .call((g: any) => g.selectAll('.tick line').attr('stroke', '#e2e8f0').attr('stroke-dasharray', '2,2'))
  407>       .call((g: any) => g.selectAll('.tick text').attr('fill', '#718096').attr('font-size', '10px'));
  408  
  409      // Y-axis stage labels
  410      STAGE_Y_BANDS.forEach(band => {
```

**`components/admin/JourneyTimeline.tsx:456`** (sheet sample)
```tsx
  453          d3.select(this).attr('r', 7).attr('opacity', 1).attr('stroke-width', 2);
  454          if (tooltip) {
  455            const time = new Date(d.timestamp).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  456>           tooltip.innerHTML = `<strong>${d.title}</strong><br/><span style="color:${d.color}">${d.category}</span> &middot; ${d.stage}<br/><span style="color:#718096">${t
  457            tooltip.style.display = 'block';
  458            tooltip.style.left = (ev.pageX + 12) + 'px';
  459            tooltip.style.top = (ev.pageY - 10) + 'px';
```

**`components/admin/JourneyTimeline.tsx:474`** (sheet sample)
```tsx
  471      legendCats.forEach((cat: string) => {
  472        const g = legend.append('g').attr('transform', `translate(${lx}, 0)`);
  473        g.append('circle').attr('r', 4).attr('cx', 4).attr('cy', 0).attr('fill', CATEGORY_COLORS[cat] || '#6c757d');
  474>       g.append('text').attr('x', 12).attr('y', 0).attr('dominant-baseline', 'middle').attr('font-size', '9px').attr('fill', '#718096').text(cat);
  475        lx += cat.length * 6 + 24;
  476      });
  477  
```

**`components/admin/intelligence/AgentDetailDrawer.tsx:84`** (role example: unmapped (key `skipped`))
```tsx
   81  const DOT_COLORS: Record<string, string> = {
   82    success: '#38a169',
   83    failed: '#e53e3e',
   84>   skipped: '#718096',
   85    pending: '#e0a800',
   86  };
   87  
```

**`components/admin/intelligence/CoryCenterTabs.tsx:45`** (role example: unmapped (key `idle`))
```tsx
   42  // ─── Color Maps ──────────────────────────────────────────────────────────────
   43  
   44  const STATUS_COLORS: Record<string, string> = {
   45>   idle: '#718096',
   46    running: '#2b6cb0',
   47    paused: '#d69e2e',
   48    error: '#e53e3e',
```

**`components/admin/intelligence/CoryCenterTabs.tsx:56`** (role example: unmapped (key `unknown`))
```tsx
   53    moderate: '#d69e2e',
   54    risky: '#dd6b20',
   55    dangerous: '#e53e3e',
   56>   unknown: '#718096',
   57  };
   58  
   59  const DEPT_COLORS: Record<string, string> = {
```

**`components/admin/intelligence/CoryCenterTabs.tsx:68`** (role example: unmapped (key `Platform`))
```tsx
   65    Partnerships: '#dd6b20',
   66    Education: '#3182ce',
   67    Student_Success: '#319795',
   68>   Platform: '#718096',
   69    Intelligence: '#e53e3e',
   70    Governance: '#1a365d',
   71    Reporting: '#9f7aea',
```
