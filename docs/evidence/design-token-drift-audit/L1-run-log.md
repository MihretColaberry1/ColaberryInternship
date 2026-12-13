# L1 run log: design-token drift audit, by hand

Story: `product_experience.CAP.design_token_drift_audit.L1-BY-HAND`
Performed by: Mihret Netsereab (all classification decisions), assisted by Claude Code (mechanical steps only)
Governing documents: `docs/definitions/design_token_drift_audit.R0.md` (signed 2026-11-13, decisions 2026-11-17)
and Aleem's rulings of 11:43 PM CST on 2026-12-11 (evidence E14): 1 B, 2 A, 3 C.

**Status: L1 complete; close-out approved by Mihret 2026-12-13.** Every distinct colour (936) and spacing (72) value has a recorded decision; the first scan report is assembled (`L1-report-48fb4906.md`). Earlier status lines, as written: "Preparation and contract checks done; no application literal has been counted yet." / "As of step 20: inventory complete (3,883 value occurrences), every occurrence has a status, 0 pending investigation; no classification made yet."

## Inputs

| Input | Value |
|---|---|
| Platform repository | `ColaberryIntern/ColaberryEnterprise_AI_LeadershipAccelerator`, branch `main` |
| Scan commit | `48fb4906af0a737bcaa9101ce4d411645f5adaa7` (merge of PR #4892), committed 1:06 PM CST on 2026-12-12 |
| How it was read | Fresh shallow clone (`--depth 1`) into a separate folder, `Documents/platform-scan-48fb4906`; working tree clean. The platform repository was not modified. |
| Comparison baseline | The platform's vendored DS copy at the scan commit (ruling 3 C, D0) |

## Time

| Session | Start | End | Elapsed |
|---|---|---|---|
| 1: preparation and contract checks | about 2:45 PM CST, 2026-12-12 | 3:05 PM CST, 2026-12-12 | about 20 min |
| 2: file set, inventory, facts, batch 1 sheet (mechanical) | about 3:10 PM CST, 2026-12-12 | 4:00 PM CST, 2026-12-12 | about 50 min |
| 3: evidence for C0001–C0005, cross-cutting questions X1–X6 | about 4:00 PM CST, 2026-12-12 | about 5:30 PM CST, 2026-12-12 | about 1 h 30 min (includes Mihret's review time) |
| 4: status segmentation, review packets, independent outputs, exception register | about 5:30 PM CST, 2026-12-12 | 6:35 PM CST, 2026-12-12 | about 1 h 05 min |
| 5: workstream B, automated trace of the 724 pending (step 17) | 8:49 PM CST, 2026-12-12 | 8:55 PM CST, 2026-12-12 | about 6 min (session window from transcript timestamps, not verified active working time; nothing recorded 6:34–8:49 PM CST) |
| 6: hand trace of the remaining 322, packets v2, register update (steps 18–20) | 9:08 PM CST, 2026-12-12 | 9:41 PM CST, 2026-12-12 | about 33 min (session window from transcript timestamps, not verified active working time) |
| 7: Mihret classifies C0001 onward; spacing; report assembly (steps 21–33) | 9:41 PM CST, 2026-12-12 | 12:04 AM CST, 2026-12-13 | about 2 h 23 min (session window from transcript timestamps, not verified active working time; includes Mihret's review time) |

Sum of the seven sessions: about 6 h 47 min. Sessions 1–4 as written at the time; sessions 5–7 reconstructed on 2026-12-13 from the conversation transcript's message timestamps (converted to Central) and accepted by Mihret as session windows. The earlier rows for sessions 5–6 read "after 6:35 PM CST (start not recorded) – about 8:55 PM CST" and "about 8:55 – about 9:20 PM CST".

## Steps performed

### Session 1 (2026-12-12): preparation

1. **Re-read the signed R0 record** (scope §2, classification §3, allow-list §4, gaps §5, outputs §6,
   stop conditions §7) and Aleem's 2026-12-11 rulings.
2. **Fetched platform main read-only** (`git ls-remote`, then a fresh `git clone --depth 1`). Recorded the SHA and date above.
3. **Ran the R0 §7.1 contract checks at the scan commit.** Throwaway helper:
   `resolve_tokens.py` in the session scratchpad (not committed, per ruling 1 B). It parses the light-theme
   `:root` blocks of the contract files in load order and follows `var()` chains. It makes no
   classification decision. It was validated by reproducing R0's own figures at the old commit
   `8fb3ab90`: legacy 101, DS 215, bridge 43, 330 names after the cascade.

| §7.1 check | Expected (R0) | Found at `48fb4906` | Result |
|---|---|---|---|
| Contract files exist and parse | 7 files | All present and parse | Pass |
| Per-layer `:root` counts | 101 / 215 / 43 | **101 / 210 / 43, plus a new layer of 5** | **Stop condition hit** |
| Load order in `index.tsx` | `global.css` :22, `colaberry/styles.css` :24, `brand-bridge.css` :25 | `global.css` :23, `colaberry/styles.css` :25, **new `colaberry-platform-tokens.css` :26**, `brand-bridge.css` :27; also new `enterprise-brand.css` :31 before `admin-shell.css` :32 | **Stop condition hit** |
| Import chain | `global.css:1` imports `tokens.css`; `colaberry/styles.css` imports 5 DS files | Same (`colaberry/styles.css:6-10`) | Pass |
| Every `var()` in the contract resolves | 0 unresolved | 0 unresolved | Pass |
| Root font size | None declared; 16 px | None declared in CSS or `public/index.html` | Pass |

**What changed, and its effect on values (measured):**
- The platform moved its five local edits (`--status-violet`, `--status-violet-bg`, `--status-teal`,
  `--status-teal-bg`, `--z-player`) out of the vendored DS files into `styles/colaberry-platform-tokens.css`,
  loaded directly after the vendored DS (file header: "moved here on 2026-11-15 with values unchanged").
- Effective light-theme values at `8fb3ab90` vs `48fb4906`: **330 names in both; 0 effective values changed;
  the only change is the declaring layer of those 5 names.**
- `enterprise-brand.css` declares nothing on `:root`; its rules are scoped to `.cbv2-shell` (public V2 site).
- `--action-bg` still resolves to `var(--red-500)` = `#FB2832` and `--action-green-bg` to `var(--green-600)` =
  `#5BA63C` in the vendored copy: **out of date compared with the design system (DS PR #1)**, flagged per ruling 3 C.

**New finding against R0 §1.3:** R0 says "nothing keeps the vendored copy in step". At the scan commit the
new file's header says `src/colaberry/` is kept in step by `backend/src/scripts/syncDesignSystems.js`
(`design-system-sync.yml`) **from `aleemcolaberry/colaberry-design-system`**, while Aleem's OQ1 ruling names
`Colaberry-DS-School-Final` as canonical. That likely explains why DS PR #1 has not reached the vendored copy.
Reported, not resolved here.

### Session 2 (2026-12-12): file set, inventory, facts (mechanical only)

4. **Built the D1 file set** with throwaway helper `fileset.py` (scratchpad, not committed). Admin set = import
   closure of `routes/adminRoutes.tsx` (140 `<Route` elements at the scan commit; R0 counted 99 at an older
   commit) plus `ScrollToTop.tsx`, `ui/RouteLoading.tsx`, `utils/analytics.ts` (Aleem D1). A file also reachable
   from `index.tsx` with `adminRoutes.tsx` blocked is tagged `shared`; the three shell files are `shared` by
   Aleem's decision. Result: **1,420 files, 0 unresolved relative imports**; no admin file imports the vendored
   `colaberry/` folder, and no test, fixture or mock is reached.
5. **Added the global stylesheets** that `index.tsx` loads on every page, tagged `shared`: `global.css`,
   `responsive.css`, `admin-shell.css`, `brand-bridge.css` (lines 19–84 skipped as contract). Final scope:
   **1,423 files scanned (1,159 admin-only, 264 shared), 0 unreadable**; 1 skipped (a `.json`, outside R0's
   `.ts/.tsx/.css`).
   - `rungTones.css` (named in R0 §2.2 "inside the D1 scope") is imported only by portal pages, so D1 excludes it.
   - `enterprise-brand.css` is scoped to `.cbv2-shell` (public site), so D1 excludes it.
   - `colaberry-platform-tokens.css` is a contract layer (0 colour literals).
6. **Inventoried literals** with throwaway helper `inventory.py` (scratchpad). Colour: hex (3/4/6/8 digit),
   `rgb()`/`rgba()`/`hsl()`/`hsla()` (skipping those containing `var(`), named colours only as a CSS declaration
   value or a keyed colour-like prop in TS. Spacing: padding/margin/gap with `px`/`rem` in CSS, and the same keys
   in TS style objects (a bare number in a React style object is px).
   - **Colour: 4,145 occurrences in 274 of 1,423 files.** Of these, **262 are `var(--token, literal)` fallbacks**
     (102 token/value pairs), which R0 §3.1 handles separately (equal to the token's effective value, or
     `stale-fallback`); they are a separate list. **The other 3,883 occurrences are 939 distinct values.**
   - **Spacing: 3,342 occurrences in 233 files, 72 distinct px values.**
   - Where colour literals sit: string 2,043; template 1,267; css 763; comment 72 (comment ones are A3 candidates,
     decided in the context sheet).
7. **Computed facts per distinct colour value**: occurrences, files, admin-only/shared split, every token whose
   effective light value is equal (grouped by layer; the "DS semantic" group is by name prefix: `--text-`,
   `--surface-`, `--border-`, `--action-`, `--status-`, `--focus-`, `--brand-`), the nearest token with a different
   value and its CIEDE2000 distance (same alpha only), dark-theme tokens with the value, the property keys it is
   used under, and counts in recharts files and in preview-HTML files. **No outcome assigned.**
8. **Spot-checked for false positives**: random samples of keyless string literals, short hex and named colours
   were all colours used as styling values, except that one named-colour hit (`color="blue"`,
   `pages/admin/orchestration/AnalyticsTab.tsx:202`) may be a component prop. That goes to the context sheet.
9. **Batch 1 decision sheet** written: `decisions/colour-batch-01.md`, values C0001–C0040, 1,766 of 3,883 value
   occurrences. Facts only.

### Session 3 (2026-12-12): evidence for C0001–C0005, before any decision

10. At Mihret's request, gathered source evidence before classifying (helper `evidence.py`, scratchpad): code
    around every sheet sample plus one example per usage role, a role tally across all occurrences, per-file
    counts, and allow-list context flags. Saved as `decisions/evidence-batch-01-C0001-C0005.md`. Read the DS
    definitions of every candidate token (`colaberry/tokens/colors.css:96-154`). The decision sheet was not edited.
    - **Defect found in my own sheet:** the "pv" (preview) count is a *file*-level flag, so it overcounts.
      `EmailPreview.tsx:67` is ordinary JSX in a file that also builds preview HTML. D6 has to be decided per
      occurrence. Also, 3 of the 6 sheet samples for C0002 and C0004 are comments, because samples were taken in
      file order; the evidence file adds one example per role.

11. At Mihret's request, investigated six cross-cutting questions before any value decision. Report:
    `decisions/cross-cutting-questions-01.md` (facts kept separate from interpretation; every decision left to
    Mihret). Mechanical work only, helper `preview.py` and inline read-only queries.
    - **X1 local custom properties:** 507 colour declarations outside the contract: 451 local names, 25 contract
      names re-declared with the same value, 31 contract names re-declared with a different value (for example
      contrast fixes in `commsHub.css:273` and `voiceStudio.css:8-13`; the workforce theme in `themeKit.tsx:16-19`).
    - **X2 charts:** recharts 24 files, `react-force-graph-2d` 5, `d3-force` 2, global `window.d3` 1
      (`JourneyTimeline.tsx:349`), hand-built SVG data charts 2, canvas 1. The 33 SVG-without-library files are
      mostly icons and decoration, not charts.
    - **X4:** read DS PR #1 (`cb43315d`). It moves five action tokens, two of which Aleem flagged.
    - **X6, correction of the D6 count:** replaced the file-level `pv` flag with a per-occurrence method. Of 3,179
      string/template value occurrences, 229 are markup fed to an admin preview iframe and 201 are markup in learner
      lesson documents fed to an iframe (`cardDocs.ts` → `CardDetailBody.tsx:250, :256, :424`, found by tracing
      the import after the file-local check missed it). The rest render on the live page.
      Corrected per-value figures (old file-level `pv` → admin preview iframe / learner lesson iframe):
      C0001 `#FFFFFF` 175 → 29 / 21; C0002 `#367895` 80 → 28 / 2; C0003 `#FB2832` 35 → 6 / 14;
      C0004 `#5BA63C` 27 → 0 / 15; C0005 `#718096` 12 → 0 / 0.

### Session 4 (2026-12-12): continue under existing authority; status segmentation

12. **Re-read R0 §2.2** before segmenting: Bootstrap variables in `brand-bridge.css` class rules after line 84
    (`--bs-btn-color: #fff;` at `:96`) are named in scope there, so those 7 occurrences are `confirmed`, not part of X1.
13. **Segmented every value occurrence into a status** (helper `segment.py`, scratchpad): `confirmed` (a signed rule
    or ruling governs the context), `working` (role established, D3 applicable), `pending-investigation` (a mechanical
    fact missing), `unresolved` (EX-n). **No outcome assigned.** Of 3,883: confirmed 332, working 1,634,
    pending-investigation 724, unresolved 1,193.
    - Role detection was improved first: the earlier key match missed ternaries (`color: x ? '#fff' : …`), and a key
      named `color` in a **data object** (`TimelineCard.tsx:126-149`, `departmentConfig.ts:10`) is not a style. A TS
      value counts as `working` only when its enclosing object is a style object (`style={{…}}`, `CSSProperties`,
      `sx`); 334 moved to pending-investigation. Spot-checked 8 each side: correct.
    - Recharts: an occurrence counts as an A1 series element only when the nearest preceding recharts element within 7
      lines is a series element (`<Bar>`, `<Line>`, `<Cell>` …); 26 confirmed, 15 chrome (EX-3), 108 pending.
14. **Review packets** written: `decisions/review-packet-C0001-C0005.md` and `-C0006-C0010.md`. Per value: status
    table, every group with files and three source lines, and for working roles the D3 family tokens equal to the value.
    The decision sheet `colour-batch-01.md` was **not edited**; its counts include occurrences that the packets now
    separate out, and the packets are the basis for review.
15. **Independent R0 outputs** (helper `independent.py`), written to `contract-snapshot.json` and
    `independent-outputs.json`:
    - §3.1 fallbacks: 102 pairs / 262 occurrences; equal to the token's effective value 14 / 40; differ (stale) 50 / 142;
      token not in the contract 38 / 80 (EX-1c).
    - §3.7 reconciliation, same name in an authored layer and the vendored DS with a different value: 9 names, all
      radius, shadow or font (EX-10); **no colour token differs**. Copy-drift candidates (legacy-only colour within
      ΔE 3 of a DS value): `--amber-bg` and `--status-partial-bg` `#FDF4E6` vs `#FCF1DD` (2.35), `--heat-0` `#EEF1F5` vs
      `#EAF2F6` (2.28), `--track-project` `#DC2626` vs `#E5121D` (1.82).
    - §4 A2 candidates (Aleem's 2026-11-17 whole-word rule, by file name): 1 file, `components/portal/CoryMark.tsx`
      (shared; `#2D3748`, `#EAEEF4`). For Aleem to confirm in the report; not allow-listed.
    - §3.4 D9 legacy references: 1,129 `var()` reads of 93 legacy-only names in 104 files (top: `--color-primary` 156,
      `--color-border` 111, `--color-text-light` 101). Informational, not ratcheted.
    - §6.6 contract snapshot: 4 layers in load order, 330 names, every effective light value.
16. **Exception register** opened: `exception-register.md`, EX-1a to EX-10, all open, each with its R0 provision,
    evidence, affected occurrences and what it blocks. **None blocks the whole audit.**

### Session 5 (2026-12-12): workstream B, tracing pending-investigation occurrences

17. Traced the 724 `pending-investigation` occurrences to their consumers (helper `trace.py`, scratchpad). Method:
    find the holder (nearest enclosing top-level `const`/`let`/`function`), then its uses in the same file, in files
    importing it by name, and through one alias hop (`const cfg = MAP[k]` → `cfg.color`). **Traced** only when a usage
    line shows the holder, alias or `.key` accessor inside a style property's own expression. Evidence lines kept.
    Saved as `pending-trace.json`.
    - Three false-positive sources found and fixed by spot-check before recording: a role credited to every style key
      on the line, not just the one using the holder; an alias named `color` matching words inside strings; and
      `const color = …` read as a `color:` property. ES shorthand `{ color }` added. Re-sampled after each fix.
    - **Result: 402 traced, 322 still pending** (319 holder found but no style consumer on a usage line, for example
      Mermaid `classDef` strings in `WorkGraphTab.tsx:59` and exports re-exported through `index.ts`; 3 inline
      expressions). Traced: background 160, text 49, fill/stroke 28, border 7, chart-series (with fill/stroke) 36,
      multiple roles 122. A value consumed in several roles keeps each role separate.
    - **Statuses not yet changed** in `segmented.json`; traced records become `working` (or A1-confirmed for
      chart-series) in the packets, shown with their trace evidence.
    - New exception **EX-11**: at least 40 traced literals are painted as alpha-suffixed tints (`${color}20`).

### Session 6 (2026-12-12): continue without waiting (J10); hand trace of the remaining 322; packets v2

18. **Traced the 322 still-pending occurrences by hand**, holder group by holder group (68 groups), reading each
    consumer and following accessor functions across files where the step 17 helper stopped (for example
    `BAND` → `visualFor()` → `v.color` → `style background` in `TimelineCard.tsx:249,:473-669` and
    `ClassroomNextStepHero.tsx:80`; `PIPELINE_STAGES` → `PIPELINE_STAGE_COLORS` → `LeadPipelineBar.tsx:67`;
    `CorySpark color` → `CoryMark.tsx:24 <path fill>`). Each finding is written with its consumer lines in helper
    `manual_trace.py` (scratchpad, not committed) and saved in `pending-trace-02.json`.
    - **Folded into statuses** (helper `packet2.py`): the 402 step 17 records and the 322 hand-traced ones.
      **Result for the 724: working 618, unresolved 97, inventory-correction 9, still pending 0.**
      Unresolved: EX-2 47, EX-11 40, EX-8 6, EX-7 3, EX-1a 1.
    - Whole scope (3,883 value occurrences): confirmed 332, working 2,252, unresolved 1,290,
      inventory-correction 9, pending 0.
    - **Corrections made before recording:**
      (a) `color="blue"/"green"/"yellow"` (9) are values of `MetricTile`'s enum prop, not colours: status
      `inventory-correction`, records kept, not deleted;
      (b) department `bgLight` values are painted only on canvas, so they were split from the `color` values
      (which also reach a DOM hover card) and put under EX-2;
      (c) EX-11 tint detection now reads every evidence line, not the first two (36 → 40);
      (d) step 17 said traced chart-series would become "A1-confirmed". **Not done:** applying A1 to a traced value
      is a classification, so they stay `working` with the role `chart-series`.
    - Spot-checked 8 random step 17 records against source after the fold; all 8 consistent.
19. **Review packet v2 for C0001–C0010** (`decisions/review-packet-v2-C0001-C0010.md`, new file; v1 packets kept).
    Each value shown separately with statuses, groups, exact and near (ΔE2000 ≤ 2.0) family tokens, and a
    "Rule text says" line quoting what D3 / D4 / the outcome table read for the group, **marked not applied**.
    Five values (`#718096`, `#E53E3E`, `#38A169`, `#2B6CB0`, `#D69E2E`) equal no token and have none within
    ΔE 3.0. The decision sheet `colour-batch-01.md` is unchanged; no Outcome field filled.
20. **Exception register:** update section added (counts added to EX-2/7/8/11/1a; six facts for Mihret's reading;
    the inventory correction). No entry closed, none answered.
21. **Validation of the C0001–C0010 packets** (Mihret's request, before any classification;
    `decisions/validation-step-21-C0001-C0010.md`). The packet file reconciles; the "299" was a double count in Claude's chat
    summary (`JourneySankeyChart.tsx:428`), not in the packet. Four fact errors found and corrected in a scratch copy only,
    pending Mihret's approval: **C1** key read from the first match on the line (25 working occurrences; 2 of them are shadows,
    so EX-7); **C2** `KnowledgeChecks.tsx` roles per variable (8); **C3** `riskColors` also painted as a badge background (4);
    **C4** dead-end grey is chart-only (2). Also corrected in wording: D6, A1 and the §2.2 bridge set the reporting line or scope,
    not the classification. If approved: working 2,250, unresolved 1,292.
22. **Mihret approved C1–C4** (2026-12-12). Corrected packet saved as `decisions/review-packet-v3-C0001-C0010.md`; v2 kept unchanged. Working figures now: confirmed 332, working 2,250, unresolved 1,292, inventory-correction 9.
23. **Mihret approved C5 and C6** (2026-12-12). C5: the Sankey hover tooltip (`JourneySankeyChart.tsx:419-421, :428`, 4 occurrences) is chart chrome, so EX-3, unresolved. C6: EX-5 note added to background groups listing `--action-fg` / `--action-green-fg`. v3 packet regenerated. Figures: confirmed 332, working 2,246, unresolved 1,296, inventory-correction 9 (3,883). The 7 bridge literals were taken off the safe C0001 list: R0 §2.2 gives no D3 role for `--bs-*` variables.
24. **C0001 recorded** in `decisions/colour-batch-01.md` with Mihret's exact wording (2026-12-12). 328 occurrences decided across six groups; the 7 bridge literals and the 78 unresolved are left open. Reconciliation: the earlier "336" was the figure before C5; `JourneySankeyChart.tsx:428` moved to EX-3, so 335 = 328 + 7.
25. **Remaining colour values organised by rule-text reading** (Option B, J11): helper `reading_batches.py` (scratchpad) wrote `decisions/colour-reading-*.md`. 935 values remain: 569 need a decision (exact 15, near 79, exact-ambiguous 12, gap 438, A1 only 2, A3 only 23), and 366 have nothing decidable because every occurrence is unresolved or a bridge literal. One row per value; the decision cells are empty.
26. **22 judgment values decided by Mihret** (2026-12-12), recorded per row in `colour-reading-*.md` and, for C0002, C0004, C0011, C0014, C0030 and C0033, in `colour-batch-01.md`. Her words: "I approve the suggested readings for all 22 values", with six conditions: EX-5/EX-9 occurrences stay unresolved for Aleem; `dark-only` for the flagged dark-theme occurrences; gaps recorded, not resolved; computed hsl() `unclassified`; `CoryMark.tsx:11` an A2 candidate pending Aleem, not allow-listed; the EX-7 correction applied to shadow colours in D6 strings (C0011, C0230, C0377, C0495, C0888). 547 rule-determined values remain.
27. **Batch X (10) decided by Mihret** (2026-12-12): "Accept reading" for C0003, C0012, C0023, C0063, C0085, C0160, C0008, C0068, C0072, C0175, with the per-role classifications kept, including ambiguous roles. Logged per ID. 537 remain.
28. **Batch N (79) decided by Mihret** (2026-12-12): "Accept reading: all 79 IDs listed in Batch N", keeping each value's nearest-token candidates; the EX-5 (`--action-fg`) and EX-9 (`--action-bg-press`) candidate notes stay as recorded. Logged per ID. 458 remain.
29. **Batch EA (12) decided by Mihret** (2026-12-12): "Accept reading" for C0013, C0035, C0039, C0047, C0055, C0061, C0126, C0144, C0167, C0168, C0243, C0629, keeping the per-role `exact-ambiguous` and A3 `allow-listed` readings. Logged per ID. 446 remain.
30. **G1 (404), G2 (15), G3 (4) and AL (23) decided by Mihret** (2026-12-12): "Accept reading: all IDs listed in G1, G2, G3 and AL". Logged per ID. **All 569 colour values that needed a decision now have one.**
31. **Spacing decided by Mihret** (2026-12-12): "Accept reading: S001–S072". One decision per ID in `decisions/spacing-reading-01.md`: exact `--space-N` 11 values (1,469 occurrences), A6 zero 1 (275), gap 60 (1,598). Reported, not ratcheted (OQ7); no new spacing token.
32. **Inventory correction verified and applied** (Mihret's instruction, 2026-12-12): all 9 `color="blue|green|yellow"` occurrences (C0153, C0199, C0406; `AnalyticsTab.tsx:202,211,219,227`, `HealthDashboardTab.tsx:186,195,260-262`) pass the `MetricTile` enum prop (`MetricTile.tsx:8`), mapped to `var(--orch-accent-*)` at `:13-17`. Not colour literals: removed from the colour inventory (3,883 → 3,874 occurrences, 939 → 936 values). Source records kept in the working data.
33. **Report assembled** (helpers `assemble.py`, `report_md.py`, scratchpad, not committed, per ruling 1 B): applies the recorded decisions to every occurrence; no new classification. Outputs: `L1-report-48fb4906.md` (gaps first), `L1-inventory-48fb4906.csv` (3,874 rows, ranked), `L1-substitution-patch-48fb4906.diff` (17 substitutions in 6 files, 1 needs a hand edit; not applied). Ratcheted colour line 2,154 across 209 of 1,423 files (exact 21, exact-ambiguous 513, near 211, gap 1,407, unclassified 2). Unresolved, under its own heading by exception ID (Mihret, option B): 1,358 = 1,296 + 5 D6 shadows (EX-7) + 53 EX-5 + 4 EX-5/EX-9. Reported only: spacing 3,342, D6 215, dataviz 52, dark-only 18, A3 70, bridge literals open 7, D9 1,129.
    - Assumption (mechanical, for Mihret's review): an occurrence painted in several roles is counted once, under its least-resolved role; held (EX-5/EX-9) if any of its roles is held.
    - Check: C0014 `--action-bg-press` background (4) first came out as exact; corrected to EX-5/EX-9 per her decision before the report was written.
    - Mihret, 2026-12-13: keep all 18 multi-role EX-5 occurrences unresolved for Aleem (counting them under their other role would give 2,172 ratcheted / 1,340 unresolved instead).
34. **L1 close-out approved by Mihret** (12:04 AM CST onward, 2026-12-13): session windows for 5–7 accepted from timestamps; dates of steps 26–31 and J11–J13 corrected from 2026-12-13 to 2026-12-12 (the Central date of her messages, 10:49–11:50 PM CST); at her further request, step 32 and every decision-cell date note in `decisions/` corrected the same way; only the two L1 criteria set in `.colaberry/progress.json`; committed separately from the L4 and R0 changes.

## Judgment calls

| # | When | Decision | Decided by | Basis |
|---|---|---|---|---|
| J1 | 2026-12-12 | Clone into a new folder instead of fetching into the existing clone | Claude (mechanical), within Mihret's "do not modify the platform repo" | Keeps every existing checkout untouched; same pattern as `platform-scan-8fb3ab90` |
| J2 | 2026-12-12 | **Proceed** past the §7.1 stop: both contract changes (new `colaberry-platform-tokens.css` layer at `index.tsx:26`; DS layer 215 → 210 names) are recorded here, with the verification that all 330 names keep their effective values and only 5 changed layer. Reported to Aleem at the top of the report. | **Mihret** | Measured: 0 effective values changed, so no classification depends on the change |
| J3 | 2026-12-12 | Decision sheet shows **facts only** (raw values, matching tokens with layers, colour distance, context). No suggested or pre-assigned outcome. Every outcome is written by Mihret, one distinct value at a time. | **Mihret** | Aleem ruling 1 B: "The judgment is what has to be manual, not the counting." |
| J4 | 2026-12-12 | Seven-step plan approved (file set, inventory, facts, value decisions, context decisions, assembly, run log) | **Mihret** | — |
| J5 | 2026-12-12 | **X4:** flagged tokens preserved as outdated against DS PR #1; vendored copy is the baseline; no future value substituted | **Mihret**, applying Aleem ruling 3 C | Ruling 3 C (E14) |
| J6 | 2026-12-12 | **X5:** shared occurrences counted in inventory and drift count, tagged shared, never substituted | **Mihret**, applying D1 | R0 §2.1, §6.2, §6.3, §7.2 |
| J7 | 2026-12-12 | **X6:** per-occurrence preview counting kept; admin preview iframes kept distinct from learner lesson iframes; HTML in a string is not by itself a preview string | **Mihret**, applying D6 | R0 §4 D6 |
| J8 | 2026-12-12 | **X1, X2, X3 referred to Aleem**; C0001–C0005 not classified and batch 2 not started until he answers. Clarification request drafted for Mihret's review, not yet sent | **Mihret** | These questions go beyond the signed R0 |
| J9 | 2026-12-12 | **Superseded J8's pause:** continue the audit **without sending** further questions to Aleem now. Every finding gets a status (confirmed / working / unresolved); unresolved questions go to an exception register with no final classification; no new rules; X4–X6 decisions kept. Review continues in batches of about five values | **Mihret** | Mihret's instruction, 2026-12-12 |
| J10 | 2026-12-12 | **Continue all mechanical work and the C0001–C0010 packets without waiting** for the C0001 classification or for Aleem; questions needing Aleem stay unresolved in the register with counts; decision sheet untouched until Mihret approves a classification | **Mihret** | Mihret's instruction, evening of 2026-12-12 |
| J11 | 2026-12-12 | **Option B:** remaining values grouped by the signed rule-text reading, one row per distinct value, each decision written by Mihret per row. A blanket batch approval does not count as individual decisions | **Mihret** | Aleem ruling 1 B ("one per distinct value"), kept exactly |
| J12 | 2026-12-12 | Remove the 9 MetricTile enum values from the colour inventory, after verification against the evidence | **Mihret** | Not colour literals (step 32) |
| J13 | 2026-12-12 | **Option B:** report the unresolved occurrences under their own heading with exception IDs, not as `unclassified` | **Mihret** | R0 statuses kept distinct |

## Where the recorded workflow differed from the work

1. **The token contract moved under the audit between sign-off and scan.** The story's workflow and the R0
   definition both describe three layers; at the scan commit there are four in the cascade. The values are
   unchanged, but the definition's stop conditions fire anyway. Nothing in the recorded workflow says how to
   tell a structural change from a value change, and a script that only checked counts would have stopped
   or, worse, silently carried on.
2. **"Walk frontend/src and record every raw hex" is not one step.** A literal inside `var(--token, #hex)` is a
   fallback with its own rule, not a raw colour, and 262 of 4,145 occurrences (6%) are fallbacks. A bare `#abc`
   in TypeScript code can be a private field, not a colour. Named colours are only colours in a colour
   position. The recorded workflow treats all of this as one search.
3. **"Every styled surface" is not the scope that was signed.** D1 narrows it to the admin import closure, and
   two stylesheets the capability record lists as source modules (`rungTones.css`, `enterprise-brand.css`)
   fall outside it at the scan commit.
4. **Value decisions cannot be separated cleanly from context.** `#FFFFFF` (413 occurrences) equals six DS
   semantic tokens; which one is right depends on whether it is text, a background or a border, so one
   distinct value can need several decisions. The recorded workflow's "classify each occurrence" hides this.
5. **The rules ran out before the values did.** Classifying the first five values raised six questions the
   signed R0 does not answer: component-local custom properties, non-recharts charts, status tokens as text,
   flagged tokens, shared findings, and whether an iframe lesson document is a "preview". The recorded workflow
   ("exclude allow-listed cases") assumes the allow-list already fits the code.
6. **"Where a literal is" is not "where it paints".** A colour in a string can render on the live page, inside an
   admin preview iframe, or inside a learner's sandboxed document; only tracing the string to its sink, sometimes
   across files, tells which. A file-level shortcut overcounted preview strings (175 vs 50 for `#FFFFFF`).
7. **Tracing a colour to where it paints is often three or four hops, across files.** A status map feeds a getter,
   the getter feeds a variable, the variable feeds a component prop, and the prop finally reaches `style` or an SVG
   `fill`. A line-level or one-hop search stopped at 322 of 724; the rest needed reading. Some strings that look
   like colours (`color="blue"`) turned out to be enum values that never reach CSS at all.
