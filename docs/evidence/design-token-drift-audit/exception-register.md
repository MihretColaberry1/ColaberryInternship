# Exception register: L1 design-token drift audit

Platform commit `48fb4906af0a737bcaa9101ce4d411645f5adaa7`. Opened 2026-12-12. Kept by Claude Code for Mihret Netsereab.

An entry here means **the signed R0 and Aleem's written rulings do not give enough guidance** for the occurrences
it covers. An entry is never a decision. Occurrences under an entry keep their evidence and get **no final
classification** until the question is answered by the person who owns it. Status of every entry: **open**.

**What R0 already says about undecidable occurrences (fact, R0 §3.2):** `unclassified` = "The classifier couldn't
decide (parse error, dynamic value, unclear context) … Never a pass … Counted as drift." Whether to report open
entries as `unclassified` in the final count is Mihret's decision at assembly time; it is not applied here.

Counts are **value occurrences** (`var()` fallbacks excluded unless stated). Whole-scope total: 3,883.

| ID | Question | R0 provision | Occurrences | Blocks |
|---|---|---|---|---|
| EX-1a | Are literals in component-local custom properties (`--svx-*`, `--gps-*` …) in the inventory, and counted per declaration or per `var()` read? | §3 "a value in a constant whose values reach" a styling value; §2.2 contract files | 445 | those findings only |
| EX-1b | Contract token names re-declared inside component scopes: ordinary findings, reconciliation items, or both? | §3.7 defines reconciliation only for `tokens.css` and the bridge `:root` | 60 (25 same value, 35 different) | those findings only |
| EX-1c | `var(--t, literal)` fallbacks where `--t` is not a contract token (local or undefined), so §3.1's comparison has nothing to compare with | §3.1 fallback rule | 80 fallback occurrences, 38 pairs | those fallbacks only |
| EX-2 | Does A1 cover data visualisations not built with recharts? | §4 A1 cites recharts [S12] | 266 (force-graph 197, global d3 41, canvas 18, hand-built SVG chart 10) | those findings only |
| EX-3 | Are chart axes, gridlines, tooltips and legends `dataviz` (A1) or ordinary UI? | §4 A1 "passed to chart elements" | 15 in recharts files (plus chrome inside EX-2 files) | those findings only |
| EX-4 | Can a foreground `--status-*` token satisfy D3 for text that communicates that status? | §3.3 D3: text → `--text-*`, otherwise `exact-ambiguous` | 23 candidates in role-established text (`#367895` 21 matching `--status-info`, `#5BA63C` 2 matching `--status-success`) | those findings only; whether each communicates a status is Mihret's per-occurrence reading |
| EX-5 | D3 matches by property role and token *name*; does a family match count when the token's DS meaning differs from the use? | §3.3 D3 (names share a value, not a meaning) | 20 single-match cases: `#367895` → `--border-focus` (focus ring) on decorative borders 11; `#5BA63C` → `--action-green-bg`⚑ (button fill) on avatars/markers/toggle 7; `#C20E1E` → `--action-bg-press` 2. Also `#FFFFFF` backgrounds, whose family list includes foreground tokens `--action-fg`, `--action-green-fg` (72 occurrences) | those findings only |
| EX-6 | Are learner lesson documents rendered in sandboxed iframes (`cardDocs.ts` → `CardDetailBody.tsx:250, :256, :424`) preview strings under D6? | §4 D6 "strings for a preview frame" | 201 | those findings only |
| EX-7 | A colour inside `box-shadow`/`text-shadow`: colour (in scope) or shadow (out of scope)? | §2.3 shadows "not in scope yet" | 109 | those findings only |
| EX-8 | Gradient stops (`linear-gradient(#a, #b)`): which D3 role? | §3.3 D3 names no gradient role | 97 | those findings only |
| EX-9 | DS PR #1 also moves `--action-bg-hover`, `--action-bg-press`, `--action-green-bg-hover`. Same "out of date" flag as the two Aleem named? | Aleem ruling 3 C names two tokens | flag wording only; affects values equal to those tokens (e.g. C0014 `#C20E1E`) | report wording only, not classification |
| EX-10 | Reconciliation items found outside colour/spacing: `--radius-sm/md/lg`, `--shadow-sm/md/lg`, `--font-body`, `--font-mono` (legacy vs vendored DS). Listed? | §3.7 (not limited by value type) vs §2.3 (colour and spacing only; radius/shadow "pass two") | 9 token names | reconciliation list content only |
| EX-11 | A literal whose consumer appends an alpha byte (`background: \`${color}20\``) paints a translucent tint, not the literal. Is the finding the base literal or the painted tint? | §3.1 "Alpha must match exactly for an exact match" | at least 40 traced (`TimelineEditorTab.tsx` 31, `BusinessProcessesTab.tsx:67` 5, `StrategyPromptsTab.tsx` 3, `CoryPanel.tsx` 1); lower bound, from the first 4 evidence lines per record | those findings only |

## Evidence per entry

- **EX-1a/1b:** `decisions/cross-cutting-questions-01.md` X1. Examples: `CardSurveyExperience.tsx:85-88`;
  `timeline.css:7-16`; `commsHub.css:273`; `voiceStudio.css:8-13`; `themeKit.tsx:16-19`.
  **Not an exception (fact):** Bootstrap variables in `brand-bridge.css` class rules after line 84 (for example
  `--bs-btn-color: #fff;` at `:96`) are named in-scope by R0 §2.2. 7 occurrences, status `confirmed`.
- **EX-1c:** `independent-outputs.json` → `fallbacks` where `token_in_contract` is false.
- **EX-2/EX-3:** cross-cutting X2. Files: recharts 24, `react-force-graph-2d` 5, `d3-force` 2,
  `JourneyTimeline.tsx:349` (`window.d3`), `IntelNetworkGraph.tsx`, `IntelHeatmap.tsx`, `AdminTrackingEstatePage.tsx`
  (canvas). Chrome example `JourneyTimeline.tsx:406-407`.
- **EX-4:** cross-cutting X3; `CardDetailBody.tsx:461`; DS `colors.css:142-150`; DS PR #1 `BRAND.md` green-text line.
- **EX-5:** DS `colors.css:128` `--border-focus` (focus ring), `:131-140` action tokens; review packets C0001–C0005.
- **EX-6:** cross-cutting X6.
- **EX-9:** DS PR #1 diff, merged 6:59 AM CST on 2026-11-17, commit `cb43315d`.
- **EX-10:** `independent-outputs.json` → `reconciliation_same_name`.
- **EX-11:** `pending-trace.json` (records whose evidence shows `${…}NN`); example `BusinessProcessesTab.tsx:55` `const color = AUTONOMY_COLORS[…]`, `:67` `background: \`${color}20\``.

## Not exceptions: pending investigation (mechanical, no policy gap)

| Item | Occurrences | What is missing |
|---|---|---|
| Colour in a data object (for example `departmentConfig.ts:10`, `TimelineCard.tsx:126-149`), not a style object | 334 | trace where the object's colour is painted, then the role is known |
| Map values under non-CSS keys (status/department/category maps, for example `CoryCenterTabs.tsx:44-71`) | 256 | same: trace the consumer |
| In a recharts file, chart element not established | 108 | read the JSX around each to see whether it is a series element |
| No key on the line | 26 | read the line |
| Possible component prop, not CSS: `color="blue"` `pages/admin/orchestration/AnalyticsTab.tsx:202` | 1 | check the component's prop type |

Together the first four rows are the 724 occurrences with status `pending-investigation` (334 + 256 + 108 + 26).

## Update, step 18 (about 9:15 PM CST on 2026-12-12): all 724 pending occurrences traced

The table above is kept as written at step 16/17. This section adds what the step 18 trace found
(`pending-trace-02.json`). Entries stay **open**; nothing below is a decision.

**Occurrences added to existing entries by the trace** (they were `pending-investigation`; their only consumer is
a surface the entry covers):

| Entry | Added | Evidence |
|---|---|---|
| EX-2 | 47 | Mermaid `classDef` strings `WorkGraphTab.tsx:58-64` (21), `govBidAssessment.ts:294` (1), Mermaid `themeVariables` `MermaidDiagram.tsx:28-31` (4); canvas-only department `bgLight` `DeptMapTab.tsx:239,:246` (18); hand-built SVG risk plot `ArchitectTimeMachineParts.tsx:61-68` (3) |
| EX-11 | 40 | consumers append an alpha byte (`${color}NN`); matches the "at least 40" above, now counted from every evidence line |
| EX-8 | 6 | SVG `<stop stopColor>` in `ArchitectTimeMachineParts.tsx:14-15` |
| EX-7 | 3 | `filter: drop-shadow(rgba…)` `AutofillButton.css:27`, `timeline.css:404`; tooltip `boxShadow` `JourneySankeyChart.tsx:425` |
| EX-1a | 1 | `PeerWinsPanel.tsx:45` ritual accent written to local `--pw-accent` |

Whole-scope unresolved after step 18: **1,290** (EX-1a 446, EX-1b 60, EX-2 313, EX-3 15, EX-6 201, EX-7 112,
EX-8 103, EX-11 40). One occurrence is counted under one entry only.

**Not exceptions: facts for Mihret's reading under existing authority** (status `working`, flag recorded on each record):

| Fact | Occurrences | Signed text that bears on it |
|---|---|---|
| Value sits only in a dark-theme branch (`journeyPalette.ts` `DARK`, `DEAD_END_DARK`; `VisitorSankeyFlow.tsx:40`, `:180-183`) | 18 | R0: light theme only |
| Plain HTML tooltip drawn over a recharts Sankey (`JourneySankeyChart.tsx:419-428`, own `tip` state, not recharts `<Tooltip>`) | 4 | EX-3 asks about recharts tooltips; whether this one is "recharts chrome" is a reading |
| HTML written into a new browser window (`AdminAcceleratorPage.tsx:497-516`, `classKitActions.ts:25`) | 5 | D6 names preview frames only |
| `OutboundBodyView.tsx:71`: same HTML string whose line `:69` was counted as a D6 admin preview | 1 | D6; consistency with `:69` |
| `accent-color` on a checkbox (`FeedControlTab.tsx:362`) | 1 | D3 names text, background, border only |
| Chart series traced through recharts `<Cell>`, Sankey node `<Rectangle>` and link stroke | 36 single-role, more inside "multiple roles" | A1 (recharts series). Not moved to `confirmed`: applying A1 to a traced value is a classification |

**Inventory correction (status `inventory-correction`, 9 occurrences):** `color="blue" | "green" | "yellow"` at
`HealthDashboardTab.tsx:186,195,260-262` and `AnalyticsTab.tsx:202,211,219,227` are values of the enum prop
`MetricTile.tsx:8` (`'green'|'red'|'blue'|'yellow'|'default'`), mapped at `:13-17` to `var(--orch-accent-*)`. They are not
colour literals. Records kept; removal from the inventory waits for Mihret's confirmation.

**Pending investigation after step 18: 0.**
