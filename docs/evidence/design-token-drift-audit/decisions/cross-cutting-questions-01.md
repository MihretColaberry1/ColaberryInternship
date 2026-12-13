# Cross-cutting questions before batch 01 decisions

Platform commit `48fb4906af0a737bcaa9101ce4d411645f5adaa7`. Prepared 2026-12-12 for Mihret Netsereab, who decides.
Each section separates **Fact** (measured or read from source; file:line given) from **Interpretation**
(Claude's reading, not a decision). No colour value is classified here and no decision is made.

Decisions are recorded at the end of each section, in Mihret's words, once given.

---

## X1. Component-local custom properties

**Applicable rules.** R0 §3 ("used as a styling value" includes "a value in a constant whose values reach one of
the above"); R0 §2.2 (only `tokens.css`, the vendored DS token files and `brand-bridge.css:19-84` are contract);
R0 §3.7 (reconciliation items, defined only for our authored layers `tokens.css` and the bridge `:root`); R0 §2.3
(light theme only; dark-only values on their own line).

**Fact.**
- In scope there are **507 custom-property declarations holding a colour literal**, outside the contract files.
  - **451** declare a **component-local name** (193 distinct names across 22 files; prefixes `--gps-` 29,
    `--ops-` 23, `--am-` 16, `--pf-` 12, `--svx-` 8 …). Largest files: `pages/portal/projects/proposalStudio/studio.css`
    116, `components/timeline/architectTimeMachineStyles.ts` 34, `CommunityThreadPanel.tsx` 31, `PeerWinsPanel.tsx` 31.
  - **25** re-declare a **contract token name with the same value** as the contract.
  - **31** re-declare a **contract token name with a different value**.
- Example of a local set, `components/timeline/CardSurveyExperience.tsx:85-88`: `.svx{--svx-accent:#367895;
  --svx-panel:#FFFFFF;--svx-ink:#1A1A1A;…}` with its own dark overrides at `:86-87`. Read at `:90`
  `color:var(--svx-accent)`, `:100` `background:var(--svx-accent)`, `:104` `border-color:var(--svx-accent)`
  (12 reads of `--svx-accent`).
- Example of a scoped copy, `components/timeline/timeline.css:1-16`: header says "Colaberry Design E, scoped to
  the timeline surface only … nested under `.tl-de`". It re-declares `--cherry:#FB2832`, `--berry:#367895`,
  `--surface-page:#FFFFFF`, `--text-strong:#1A1A1A` … (same values as the contract), with dark values at `:27-34`.
- Examples of scoped **changes** to contract names:
  - `components/admin/commsHub/commsHub.css:273` `.comms-hub { --color-primary: #d91a23; … }`, comment
    `:271-272`: "white on #d91a23 = 5.1:1".
  - `components/admin/voiceStudio/voiceStudio.css:8-13` `.voice-studio { --color-primary:#d91a23;
    --status-success:#2f6b1f; --status-danger:#b8141c; }`, comment `:1-7`: "brand colors are a design-system
    decision, so they are darkened here only".
  - `pages/admin/workforce/themeKit.tsx:16-19` `.wf{ … --berry:#2E6A86; --cherry:#E4231F; --leaf:#3C7A26; … }`
    (contract: `--berry` `#367895`, `--cherry` `#FB2832`, `--leaf` `#77BB4A`).
- The inventory currently counts each of these literals as an ordinary value occurrence (for example C0001
  includes `--svx-panel:#FFFFFF`; C0002 includes `--svx-accent:#367895` and `--berry:#367895`).

**Interpretation.**
- Under R0 §3's "constant whose values reach" a styling value, a local declaration that is read through `var()` is a
  styling value, so the literal in it is in scope. R0 does not say whether the **declaration** or each **read** is
  the finding; counting the declaration avoids counting one literal 12 times.
- Same-value copies of contract names (25) duplicate the contract; different-value redeclarations (31) are a
  **local fork of a contract token**, which is closer to R0 §3.7's reconciliation idea than to drift, but §3.7 is
  written only for `tokens.css` and the bridge.
- The 31 forks include **contrast fixes** (commsHub, voiceStudio) that implement the same direction as DS PR #1.
- Their dark-theme declarations fall under R0 §2.3 (not classified this pass).

**Affects:** C0001, C0002, C0003, C0004 (each has local declarations among its occurrences); C0005 does not.

**Uncertain.** Whether Aleem regards scoped surfaces (Design E timeline, workforce theme) as approved sub-themes.

**Decision needed (Mihret).**
1. Are literals in component-local declarations classified like any other value (R0 §3), or handled by another rule?
2. Is the finding counted once per declaration, or once per `var()` read?
3. Are the 31 scoped redeclarations with different values recorded as ordinary findings, as reconciliation-style
   items for Aleem, or both?

**Mihret's decision (2026-12-12):** Not decided by Mihret. **Referred to Aleem** (clarification request drafted, not yet sent): whether declarations outside the token contract, including component-local custom properties, are in the L1 inventory under R0 §3, and how declarations and uses are counted. Until answered: pending. **Update (J9, 2026-12-12):** the request was not sent; recorded as EX-1a, EX-1b and EX-1c in `exception-register.md`.

---

## X2. Charts that are not recharts

**Applicable rule.** R0 §4 A1 (revised, signed 2026-11-13; chart gaps under D7 2026-11-17): "Colour literals passed to
chart elements (`recharts` [S12]) are **classified, not excluded** … matched against the DS chart palette
(`--chart-1…8`, `--seq-1…6`, `--div-*`) … counted in a separate dataviz line, outside the ratcheted drift count …
Tag each chart finding `dataviz`." A1 is not an exclusion: chart findings still get an outcome.

**Fact. Chart implementations in scope:**

| Kind | Files | Colour value occurrences |
|---|---|---|
| recharts (imported) | 24 | 150 |
| `react-force-graph-2d` (network graphs) | 5 | 197 |
| `d3-force` | 2 | (inside the graph files) |
| global `window.d3`, no import | 1: `components/admin/JourneyTimeline.tsx:349` | in "other" |
| hand-built SVG data charts | `components/admin/intelligence/charts/IntelNetworkGraph.tsx`, `IntelHeatmap.tsx` | small |
| `<canvas>` 2d drawing | 1: `pages/admin/AdminTrackingEstatePage.tsx` | not yet inspected |

- `VisitorSankeyFlow.tsx:2` imports `Sankey` **from recharts**, so the Sankey is a recharts chart.
- **33 files contain `<svg>` without a chart library, 487 occurrences.** Inspected examples are **not charts**:
  status icons `TimelineCard.tsx:199-204`, toolbar icon `IntelligenceOSPage.tsx:123`, decorative rings
  `ArchitectTimeMachineParts.tsx:18`, lesson documents `cardDocs.ts`.
- **Chart files also contain ordinary UI colours.** Within one chart file, series colours sit beside chrome:
  `JourneyTimeline.tsx:406-407` axis grid `#e2e8f0`, tick labels `#718096`; `:456` tooltip HTML;
  `IntelForecastChart.tsx:65` a white `<Area>` used as a mask.

**Interpretation.**
- A1 names recharts as the cited example ([S12]); it does not say other chart libraries are excluded.
- "Passed to chart elements" is narrower than "in a chart file". Three sub-kinds appear: **series/data colours**
  (category maps, series fills), **chart chrome** (axes, gridlines, tooltips, legends), and **non-chart SVG**
  (icons, decoration). Only the first is clearly "data visualisation colour".

**Affects:** C0001 (17 recharts, 10 force-graph, white masks/strokes), C0003 (journey palette series), C0004 (Sankey
outcome colours, palette series), C0005 (d3 axis/legend text, 6 force-graph). C0002 has none in chart files.

**Uncertain.** The canvas page; whether category colour maps used by both charts and badges (e.g.
`CoryCenterTabs.tsx:44-71`) are chart colours.

**Decision needed (Mihret).**
1. Does A1 cover all data-driven charts (recharts, force-graph, d3, hand-built SVG data charts), or recharts only?
2. Is chart **chrome** (axis text, gridlines, tooltip, legend) A1 `dataviz`, or ordinary UI colour?
3. Confirm that icons and decorative SVG are ordinary UI colour, not A1.

**Mihret's decision (2026-12-12):** Not decided by Mihret. **Referred to Aleem** (draft, not yet sent): whether A1 covers all genuine data visualisations (d3, Sankey, hand-built SVG charts) and whether axes, gridlines, legends and tooltips are dataviz while decorative SVG and ordinary interface elements stay ordinary styling. Until answered: pending. **Update (J9, 2026-12-12):** not sent; recorded as EX-2 and EX-3.

---

## X3. Status tokens used for text

**Applicable rule.** R0 §3.3 D3 (signed 2026-11-13): "Text properties prefer `--text-*`; backgrounds `--surface-*`,
`--status-*-bg` or `--action-*`; borders `--border-*` … If no semantic token of that role matches:
`exact-ambiguous`." Aleem: "Colour takes the DS semantic token by property role, otherwise `exact-ambiguous`."

**Fact.**
- D3 lists `--status-*-bg` for backgrounds and does **not** list foreground `--status-*` for any role.
- DS defines status pairs (`colaberry/tokens/colors.css:142-150`): `--status-success` (green-600) with
  `--status-success-bg` (green-50), and likewise danger, info, warning. No comment there says which property the
  foreground status tokens are for.
- DS PR #1's `BRAND.md` line: "Green text: `--green-800+` (6.5:1; green-700 is 4.3:1 and fails for body text)".
  `#5BA63C` is green-600 and measures **2.94:1** on the page (`flowTokens.ts:48-49` comment).
- The 11 occurrences of `#5BA63C` with key `color`:
  - **1 is status text:** `CardDetailBody.tsx:461` `<span style={{ color:'#5BA63C', fontWeight:600 }}>✓ Read —
    collect your points below</span>` (a completion message).
  - **9 are a category map, not text:** `TimelineCard.tsx:126-149` `{ kind:'test', color:'#5BA63C' }` for quiz,
    exam, milestone, badge …; comment at `:126` "green = growth/celebration". The key is `color`, but the value is
    a card-type accent.
  - **1 is a CSS rule inside an iframe document:** `cardDocs.ts:131` `.cmd .g{color:#5BA63C}` (code-block highlight).

**Interpretation.**
- Read literally, D3 gives `exact-ambiguous` for status-coloured text, because no `--text-*` token has this value.
- `CardDetailBody.tsx:461` *means* success, so `--status-success` agrees in meaning; but the DS's own guidance
  says green text should be green-800 or darker, so the value fails as text at that size, whatever the token.
- The `TimelineCard` map shows the key-based role tally can mislabel: `color` there is a category, not a text colour.

**Affects:** C0004 directly; C0002 (`--status-info`) and C0003 likewise for icon/badge text.

**Decision needed (Mihret).**
1. May a foreground `--status-*` token satisfy D3 for text that communicates that status, or is it `exact-ambiguous`
   until Aleem extends D3?
2. Are category maps like `TimelineCard.tsx:126-149` judged by where the colour is finally painted, or recorded as
   category colours?
3. Should measured contrast failures (green-600 text 2.94:1) be noted for Aleem alongside the outcome?

**Mihret's decision (2026-12-12):** Not decided by Mihret. **Referred to Aleem** (draft, not yet sent): whether a semantic status token such as `--status-success` can satisfy D3 for text that communicates the same status, or foreground text must always use `--text-*`. Sub-questions 2 (category maps) and 3 (contrast notes) are not in the request and remain pending. Until answered: pending. **Update (J9, 2026-12-12):** not sent; recorded as EX-4.

---

## X4. Aleem's two flagged tokens

**Applicable ruling.** Aleem, 2026-12-11, ruling 3 C: "Compare against the platform's copy, since that's what users
actually see (D0). Flag `--action-bg` and `--action-green-bg` in the report as 'out of date compared with the design
system (DS PR #1)'."

**Fact. DS PR #1** (`aleemcolaberry/Colaberry-DS-School-Final#1`, "Filled buttons meet WCAG AA 4.5:1 for their white
labels", merged 6:59 AM CST on 2026-11-17, commit `cb43315d`) changes **five** tokens:

| Token | Vendored now (audit baseline) | Upstream after PR #1 | Flagged by Aleem |
|---|---|---|---|
| `--action-bg` | red-500 `#FB2832` | red-600 `#E5121D` | **yes** |
| `--action-bg-hover` | red-600 `#E5121D` | red-700 `#C20E1E` | no |
| `--action-bg-press` | red-700 `#C20E1E` | red-800 `#9B0E18` | no |
| `--action-green-bg` | green-600 `#5BA63C` | green-800 `#356A24` | **yes** |
| `--action-green-bg-hover` | green-700 `#468A2E` | green-900 `#2A521E` | no |

- Baseline confirmed at the scan commit: vendored `colaberry/tokens/colors.css:131` `--action-bg: var(--red-500)`,
  `:138` `--action-green-bg: var(--green-600)`.
- **C0003 `#FB2832` with a background key (7):** filled buttons `KnowledgeChecks.tsx:193`, `:376`;
  `ui/ErrorBoundary.tsx:39` (retry button); `studioKit.tsx:58` `.cta`, `:252` `.sp-cta` (preview CTAs);
  non-buttons `cardDocs.ts:103` (reading progress bar), `studioKit.tsx:212` (current lifecycle dot).
- **C0004 `#5BA63C` with a background key (5):** none is a filled button. `cardComments.css:8` (avatar),
  `cardDocs.ts:119`, `:147`, `:150` (tiles and read markers in the iframe document),
  `TimelineEditorTab.tsx:1201` (checked toggle-switch track).
- No `var(--action-bg, …)` or `var(--action-green-bg, …)` fallback exists in scope.
- C0014 `#C20E1E` equals `--action-bg-press` today and `--action-bg-hover` after PR #1 (batch 1, not yet reviewed).

**Interpretation.**
- The baseline is the vendored value; matching `#FB2832` to `--action-bg` is a match **against today's value**.
  If such a substitution were later applied, the button would follow the token to `#E5121D` when the vendored copy
  is updated. That is the change PR #1 intends, but it is a visible change, not a no-op.
- The report must show the flag without rewriting any value and without treating `#FB2832` buttons as "already
  corrected".

**Affects:** C0003, C0004; also C0014 (`--action-bg-press`).

**Decision needed (Mihret).**
1. For rows whose role matches a flagged token (the filled buttons in C0003): record the outcome against the baseline
   with the flag attached, or hold them until Aleem's flag is resolved?
2. Do the three unflagged tokens that PR #1 also moves (hover/press) get the same flag, or only a note for Aleem?
   (Aleem's ruling names two.)

**Mihret's decision (2026-12-12), applying Aleem's ruling 3 C:** "Preserve `--action-bg` and `--action-green-bg` as outdated compared with DS PR #1. Use the current vendored copy as the audit baseline. Do not silently substitute the future values." Sub-question 2 (whether the three hover/press tokens PR #1 also moves get the same flag) is not answered by the ruling and remains pending.

---

## X5. Shared findings

**Applicable rules.** R0 §2.1 D1: "Each finding is tagged `admin-only` or `shared`. Shared findings are reported, but
no substitution is proposed for them." R0 §6.1: each finding carries the tag. R0 §6.2: substitutions for "`exact`,
`admin-only` findings only". R0 §6.3: the ratcheted colour drift line is defined by outcome and does not exclude
shared findings. R0 §7.2: "A substitution is proposed for any finding that is not both `exact` and `admin-only` …
Fail the run."

**Fact.**
- `shared` = reachable from `adminRoutes.tsx` **and** from `index.tsx` with `adminRoutes.tsx` blocked, plus the three
  app-shell files and the four global stylesheets. 264 of 1,423 files.
- Shared share of C0001–C0005: `#FFFFFF` 206 of 413; `#367895` 58 of 118; `#FB2832` 66 of 102; `#5BA63C` 37 of 63;
  `#718096` 0 of 54.

**Interpretation.**
- An outcome describes the value; the tag decides only whether a substitution may be proposed. So a shared
  occurrence gets the same outcome as an admin-only one, is listed in the inventory with its tag, is counted in
  the drift line, and never appears in the substitution proposal.
- Your per-value decisions do not change because an occurrence is shared.

**Decision needed (Mihret).** Confirm that reading: same outcome, counted, tagged, never substituted.

**Mihret's decision (2026-12-12), applying D1:** "Follow D1. Count shared occurrences in the inventory and drift count. Tag them as shared. Never propose substitutions for shared occurrences."

---

## X6. Preview strings, counted per occurrence (correction)

**Applicable rule.** R0 §4 D6: "HTML and CSS built as strings for a preview frame, for example the `frameHtml`
helper in `studioKit.tsx` … in scope … report only, not ratcheted … on their own line with counts" (Aleem
2026-11-13 and 2026-11-17).

**Fact. The error:** the sheet's `pv` column counted every colour in a file that contains preview HTML anywhere.
Example: `EmailPreview.tsx:67` is ordinary JSX (`style={{ backgroundColor: '#fff' }}`) but was counted.

**Corrected method** (helper `preview.py`, per occurrence): for each colour inside a string or template, find the
enclosing literal and record (a) whether it is **markup** (an HTML tag, `style="…"`, or a CSS rule) or
**value-only**, (b) whether it sits directly in a JSX `<style>{`…`}</style>` block, and (c) which HTML sink the
code uses, traced across files where needed.

| Where the literal goes | Value occurrences |
|---|---|
| Value-only string (an ordinary style value) | 1,953 |
| Markup in a JSX `<style>` block (renders on the page itself) | 236 |
| Markup, no HTML sink (CSS-in-JS constants, e.g. `architectTimeMachineStyles.ts` 156, `FeedControlTab.tsx` 105, `themeKit.tsx` 40) | 455 |
| Markup written into the page (`dangerouslySetInnerHTML`, `innerHTML`, `document.write`), e.g. `ClaudeStudioRender.tsx` 60, `SetupLabRender.tsx` 25 | 105 |
| **Markup fed to an iframe, admin preview:** `studioKit.tsx` `frameHtml` 222, `EmailPreview.tsx` 3, `person/MessageAsSent.tsx` 3, `OutboundBodyView.tsx` 1 | **229** |
| **Markup fed to an iframe, learner document:** `cardDocs.ts` 201, read by `CardDetailBody.tsx:250, :256, :424` `<iframe srcDoc={lessonDoc(…)/readerDoc(…)}>` | **201** |

(The first run's file-local check put `cardDocs.ts` in "written into the page"; tracing its import corrected that.)

Corrected counts for C0001–C0005, replacing the sheet's `pv` column:

| Value | Old `pv` (file-level, wrong) | Admin preview iframe | Learner document iframe (`cardDocs.ts`) |
|---|---|---|---|
| C0001 `#FFFFFF` | 175 | 29 | 21 |
| C0002 `#367895` | 80 | 28 | 2 |
| C0003 `#FB2832` | 35 | 6 | 14 |
| C0004 `#5BA63C` | 27 | 0 | 15 |
| C0005 `#718096` | 12 | 0 | 0 |

**Interpretation.**
- `frameHtml` and the email/message previews match D6's wording ("strings for a preview frame") exactly.
- `cardDocs.ts` is an iframe, but it is the **learner's real lesson document**, not a preview of something else.
- JSX `<style>` blocks, CSS-in-JS constants and HTML written into the page all render on the live page; they are not
  preview strings in D6's sense.
- Aleem's D6 reason ("generated content and often email HTML, where CSS custom properties are not reliable") applies
  to the email previews and arguably to sandboxed iframe documents, which cannot read the parent page's tokens.

**Affects:** C0001, C0002, C0003, C0004.

**Decision needed (Mihret).**
1. Is D6 limited to admin preview frames (`frameHtml`, email/message previews: 229), or does it include iframe
   documents shown to learners (`cardDocs.ts`: 201)?
2. Confirm that JSX `<style>` blocks, CSS-in-JS constants and HTML written into the page are ordinary styling.

**Mihret's decision (2026-12-12), applying D6:** "Preserve the corrected per-occurrence counting method. Distinguish admin preview iframes from learner lesson iframes. Keep the corrected figures in the run log and evidence report. Do not assume that every string containing HTML is a preview string." Sub-question 1 (whether D6 includes the learner lesson iframes in `cardDocs.ts`) is not answered by D6's wording and remains pending.
