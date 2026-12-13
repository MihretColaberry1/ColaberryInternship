# Decision sheet, batch 01: colour values C0001 to C0040

Platform commit `48fb4906af0a737bcaa9101ce4d411645f5adaa7`. Light theme only. Facts only: **no outcome is pre-filled** (run-log J3).

This batch: 40 of 939 distinct values, 1766 of 3883 value occurrences (after it, 1766 of 3883 decided). `var()` fallbacks are a separate list.


## How to fill it in

For each row, write one **Outcome** from R0 §3.2 and a short **Reason**:
`exact` (name the token) · `exact-ambiguous` (list candidates) · `near` (name the candidate) · `gap` ·
`unclassified` (say why) · `dark-only`. If the right answer depends on how the value is used (D3 role:
text, background, border), split it, for example `color→exact --text-on-accent; background→exact --surface-card`.
Allow-list rules (A1 charts, A2 brand marks, A3 comments, D6 preview strings) are decided per context in a
later sheet, not here; the counts below only tell you they exist.

Column key: **occ** occurrences · **a/s** admin-only/shared · **f** files ·
**exact tokens** every token whose effective light value equals this value, grouped by layer ·
**nearest other** closest token value with a different value, CIEDE2000 distance (R0 D4 threshold: 2.0, alpha equal) ·
**used as** most common property keys · **where** string / template / css / comment ·
**rc/pv** occurrences in files that use recharts / build preview HTML.


### C0001 · `#FFFFFF`

- **occ** 413 · **a/s** 207/206 · **f** 114 · **rc/pv** 17/175
- **exact tokens:** *DS semantic:* `--action-fg`, `--action-green-fg`, `--surface-card`, `--surface-page`, `--text-on-accent`, `--text-on-inverse` · *DS ramp/other:* `--neutral-0` · *bridge:* `--color-bg`
- **nearest other:** `#F8F8F7` ΔE 1.51 (--color-bg-alt, --n50, --neutral-50)
- **dark-theme tokens with this value:** `--text-strong`, `--text-on-accent`, `--text-on-inverse`
- **used as:** color 235, background 101, fill 15, (none) 12, stroke 5, fillStyle 4
- **where:** string 150, template 165, css 97, comment 1
- **samples:** `components/EmailPreview.tsx:67`, `components/EmailPreview.tsx:76`, `components/admin/AdminPreviewStackPanel.tsx:100`
- **Outcome:** text→`exact-ambiguous` (`--text-on-accent`, `--text-on-inverse`) · background→`exact-ambiguous` (`--surface-card`, `--surface-page`; `--action-fg`, `--action-green-fg` subject to EX-5) · border→`exact-ambiguous` · fill/stroke→`exact-ambiguous` · A1 chart mask→`gap`, tagged `dataviz` · A3 comment→`allow-listed`
- **Reason:** Mihret's decisions, verbatim: "Text: exact-ambiguous. Background: exact-ambiguous. Border: exact-ambiguous. Fill/stroke: exact-ambiguous. A1 chart mask: gap, tagged dataviz. A3 comment: allow-listed." Applied to the v3 packet groups (`review-packet-v3-C0001-C0010.md`): text 218 working + 13 D6 preview; background 72 working + 16 D6 preview; border 4; fill/stroke 3; A1 `IntelForecastChart.tsx:65` 1; A3 `agentAvatarColor.ts:18` 1 (328 total). D6 occurrences are reported on the preview line, not ratcheted. The dataviz gap goes to Aleem under D7. **Not decided:** 7 bridge literals (`brand-bridge.css` `--bs-btn-*-color`; R0 §2.2 gives no D3 role) and 78 unresolved (EX-1a 24, EX-6 21, EX-3 16, EX-2 15, EX-1b 2).
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0002 · `#367895`

- **occ** 118 · **a/s** 60/58 · **f** 23 · **rc/pv** 0/80
- **exact tokens:** *DS semantic:* `--border-focus`, `--brand-tertiary`, `--status-info` · *DS ramp/other:* `--blue-500` · *DS chart:* `--chart-1`, `--seq-5` · *bridge:* `--bs-info`, `--color-info` · *legacy:* `--berry`
- **nearest other:** `#2E6A86` ΔE 5.13 (--berry-hover, --blue-600, --bs-link-color)
- **dark-theme tokens with this value:** `--seq-3`
- **used as:** color 39, (none) 23, background 15, border-color 8, berry 3, outline 3
- **where:** comment 2, string 63, template 48, css 5
- **samples:** `components/admin/revenueFlow/flowTokens.ts:24`, `components/portal/lesson/ConfusionRecoveryDrawer.tsx:252`, `components/portal/lesson/ImplementationTask.tsx:410`
- **Outcome:** border `--border-focus` (19 + 9 D6): unresolved, EX-5 for Aleem; other roles as read (exact-ambiguous; A3 allow-listed)
- **Reason:** Mihret, verbatim: "I approve the suggested readings for all 22 values, with the following conditions: 1. Keep all EX-5 and EX-9 occurrences unresolved for Aleem. 2. Apply dark-only to the flagged dark-theme occurrences. 3. Record the identified gaps as gap, without resolving them. 4. Record the computed HSL value as unclassified. 5. Keep the CoryMark.tsx:11 fill as an A2 candidate pending Aleem's confirmation, not allow-listed. 6. Apply the EX-7 correction to the shadow colours." Row: `colour-reading-*.md, judgment list`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0003 · `#FB2832`

- **occ** 102 · **a/s** 36/66 · **f** 40 · **rc/pv** 1/35
- **exact tokens:** *DS semantic:* `--action-bg`, `--border-brand`, `--brand-accent`, `--brand-primary`, `--surface-brand` · *DS ramp/other:* `--red-500` · *DS chart:* `--chart-2` · *bridge:* `--bs-primary`, `--color-primary` · *legacy:* `--cherry`
- **nearest other:** `#E5121D` ΔE 6.18 (--action-bg-hover, --activity-red, --bs-danger)
- **dark-theme tokens with this value:** `--surface-brand`, `--action-bg`
- **used as:** color 26, (none) 26, background 7, fill 7, stroke 4, cherry 3
- **where:** string 64, comment 10, css 2, template 26
- **samples:** `components/admin/campaigns/journey/JourneyInsightRail.tsx:20`, `components/admin/campaigns/journey/journeyPalette.ts:29`, `components/admin/commsHub/commsHub.css:266`
- **Outcome:** Accept reading, per role as shown: background → exact-ambiguous: `--action-bg`⚑, `--surface-brand` (23); text → exact-ambiguous (D3 step 2) (22); border → exact `--border-brand` (12); comment → allow-listed (A3) (10); background (D6 line) → exact-ambiguous: `--action-bg`⚑, `--surface-brand` (4); chart → A1 chart token `--chart-2` (2); text (D6 line) → exact-ambiguous (D3 step 2) (2); fill/stroke → exact-ambiguous (D3 step 2) (1)
- **Reason:** Mihret, verbatim: "Accept reading: C0003, C0012, C0023, C0063, C0085, C0160, C0008, C0068, C0072, C0175. Preserve the exact per-role classifications, including ambiguous roles. Record one decision per ID." Row: `colour-reading-X-01.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0004 · `#5BA63C`

- **occ** 63 · **a/s** 26/37 · **f** 19 · **rc/pv** 4/27
- **exact tokens:** *DS semantic:* `--action-green-bg`, `--status-success` · *DS ramp/other:* `--green-600` · *DS chart:* `--chart-3` · *bridge:* `--color-accent`, `--color-success` · *legacy:* `--activity-green`, `--leaf-action`
- **nearest other:** `#77BB4A` ΔE 6.66 (--brand-secondary, --green-500, --leaf)
- **dark-theme tokens with this value:** none
- **used as:** (none) 17, color 11, fill 8, background 5, leaf 2, outcome 1
- **where:** string 35, comment 4, template 21, css 3
- **samples:** `components/admin/campaigns/journey/journeyPalette.ts:32`, `components/admin/revenueFlow/flowTokens.ts:38`, `components/admin/revenueFlow/flowTokens.ts:49`
- **Outcome:** background `--action-green-bg`⚑ (25): unresolved, EX-5 for Aleem; chart: exact `--chart-3` (A1, dataviz line); other roles as read
- **Reason:** Mihret, verbatim: "I approve the suggested readings for all 22 values, with the following conditions: 1. Keep all EX-5 and EX-9 occurrences unresolved for Aleem. 2. Apply dark-only to the flagged dark-theme occurrences. 3. Record the identified gaps as gap, without resolving them. 4. Record the computed HSL value as unclassified. 5. Keep the CoryMark.tsx:11 fill as an A2 candidate pending Aleem's confirmation, not allow-listed. 6. Apply the EX-7 correction to the shadow colours." Row: `colour-reading-*.md, judgment list`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0005 · `#718096`

- **occ** 54 · **a/s** 54/0 · **f** 20 · **rc/pv** 1/12
- **exact tokens:** none
- **nearest other:** `#4A86A2` ΔE 10.88 (--blue-400)
- **dark-theme tokens with this value:** none
- **used as:** (none) 21, color 18, fillStyle 3, Platform 2, stroke 2, style 1
- **where:** string 53, template 1
- **samples:** `components/admin/JourneyTimeline.tsx:407`, `components/admin/JourneyTimeline.tsx:456`, `components/admin/JourneyTimeline.tsx:474`
- **Outcome:** Accept reading, per role as shown: background → gap (25); text → gap (16); border → gap (3); fill/stroke → gap (1); chart → A1 dataviz gap (1)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0006 · `#E53E3E`

- **occ** 52 · **a/s** 51/1 · **f** 30 · **rc/pv** 14/6
- **exact tokens:** none
- **nearest other:** `#FB2832` ΔE 3.89 (--action-bg, --border-brand, --brand-accent)
- **dark-theme tokens with this value:** none
- **used as:** (none) 22, color 14, critical 4, Intelligence 2, stroke 2, failed 1
- **where:** string 50, template 1, css 1
- **samples:** `components/admin/intelligence/AgentDetailDrawer.tsx:83`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:23`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:45`
- **Outcome:** Accept reading, per role as shown: background → gap (15); text → gap (11); chart → A1 dataviz gap (11); border → gap (8); fill/stroke → gap (8)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0007 · `#38A169`

- **occ** 51 · **a/s** 50/1 · **f** 25 · **rc/pv** 11/4
- **exact tokens:** none
- **nearest other:** `#2F8F54` ΔE 6.25 (--heat-4)
- **dark-theme tokens with this value:** none
- **used as:** color 20, (none) 18, low 3, Admissions 2, success 1, safe 1
- **where:** string 50, css 1
- **samples:** `components/admin/intelligence/AgentDetailDrawer.tsx:82`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:28`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:32`
- **Outcome:** Accept reading, per role as shown: background → gap (16); text → gap (11); chart → A1 dataviz gap (8); border → gap (7); fill/stroke → gap (7)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0008 · `#E8920C`

- **occ** 48 · **a/s** 24/24 · **f** 18 · **rc/pv** 4/22
- **exact tokens:** *DS semantic:* `--status-warning` · *DS ramp/other:* `--amber-500` · *DS chart:* `--chart-4` · *bridge:* `--bs-warning`, `--color-warning` · *legacy:* `--amber`
- **nearest other:** `#E5A50A` ΔE 7.81 (--activity-yellow)
- **dark-theme tokens with this value:** `--status-warning`
- **used as:** (none) 10, color 6, stroke 6, fill 5, amber 4, journey 1
- **where:** string 26, comment 3, css 2, template 17
- **samples:** `components/admin/campaigns/journey/JourneyInsightRail.tsx:22`, `components/admin/campaigns/journey/journeyPalette.ts:31`, `components/admin/revenueFlow/flowTokens.ts:38`
- **Outcome:** Accept reading, per role as shown: background → exact-ambiguous (D3 step 2) (13); border → exact-ambiguous (D3 step 2) (7); text → exact-ambiguous (D3 step 2) (3); chart → A1 chart token `--chart-4` (3); comment → allow-listed (A3) (3); fill/stroke → exact-ambiguous (D3 step 2) (2)
- **Reason:** Mihret, verbatim: "Accept reading: C0003, C0012, C0023, C0063, C0085, C0160, C0008, C0068, C0072, C0175. Preserve the exact per-role classifications, including ambiguous roles. Record one decision per ID." Row: `colour-reading-X-01.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0009 · `#2B6CB0`

- **occ** 47 · **a/s** 47/0 · **f** 26 · **rc/pv** 12/4
- **exact tokens:** none
- **nearest other:** `#2E6A86` ΔE 9.15 (--berry-hover, --blue-600, --bs-link-color)
- **dark-theme tokens with this value:** none
- **used as:** color 19, (none) 14, fill 4, Strategy 2, stroke 2, running 1
- **where:** template 2, string 45
- **samples:** `components/EmailPreview.tsx:61`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:27`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:282`
- **Outcome:** Accept reading, per role as shown: text → gap (13); background → gap (12); chart → A1 dataviz gap (11); fill/stroke → gap (6); border → gap (3); text (D6 line) → gap (1)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0010 · `#D69E2E`

- **occ** 46 · **a/s** 46/0 · **f** 22 · **rc/pv** 7/15
- **exact tokens:** none
- **nearest other:** `#E5A50A` ΔE 3.86 (--activity-yellow)
- **dark-theme tokens with this value:** none
- **used as:** (none) 20, color 12, medium 4, Alumni 2, paused 1, moderate 1
- **where:** string 46
- **samples:** `components/admin/intelligence/AutoInsightsGrid.tsx:22`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:38`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:46`
- **Outcome:** Accept reading, per role as shown: background → gap (22); text → gap (11); border → gap (6); chart → A1 dataviz gap (6); fill/stroke → gap (5)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0011 · `#000000 a=0.5`

- **occ** 43 · **a/s** 40/3 · **f** 39 · **rc/pv** 1/2
- **exact tokens:** none
- **nearest other:** none
- **dark-theme tokens with this value:** none
- **used as:** backgroundColor 31, background 8, text-shadow 3, shadow-lg 1
- **where:** string 39, css 2, template 2
- **samples:** `components/admin/ActivityTimeline.tsx:326`, `components/admin/ServiceEvidencePanel.tsx:150`, `components/admin/intelligence/CoryOverlay.tsx:52`
- **Outcome:** background: gap (not resolved); D6 text-shadow: EX-7, unresolved
- **Reason:** Mihret, verbatim: "I approve the suggested readings for all 22 values, with the following conditions: 1. Keep all EX-5 and EX-9 occurrences unresolved for Aleem. 2. Apply dark-only to the flagged dark-theme occurrences. 3. Record the identified gaps as gap, without resolving them. 4. Record the computed HSL value as unclassified. 5. Keep the CoryMark.tsx:11 fill as an A2 candidate pending Aleem's confirmation, not allow-listed. 6. Apply the EX-7 correction to the shadow colours." Row: `colour-reading-*.md, judgment list`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0012 · `#1A1A1A`

- **occ** 42 · **a/s** 22/20 · **f** 10 · **rc/pv** 0/35
- **exact tokens:** *DS semantic:* `--surface-inverse`, `--text-strong` · *DS ramp/other:* `--neutral-900` · *legacy:* `--n900`
- **nearest other:** `#0F0F0F` ΔE 3.01 (--neutral-950)
- **dark-theme tokens with this value:** `--surface-card`
- **used as:** color 24, background 3, svx-ink 2, ct-ink 2, pw-ink 2, am-strong 2
- **where:** template 32, css 3, string 7
- **samples:** `components/timeline/CardSurveyExperience.tsx:85`, `components/timeline/CardSurveyExperience.tsx:88`, `components/timeline/CommunityThreadPanel.tsx:224`
- **Outcome:** Accept reading, per role as shown: text → exact `--text-strong` (10); text (D6 line) → exact `--text-strong` (8); background (D6 line) → exact `--surface-inverse` (3); background → exact `--surface-inverse` (1); border → exact-ambiguous (D3 step 2) (1)
- **Reason:** Mihret, verbatim: "Accept reading: C0003, C0012, C0023, C0063, C0085, C0160, C0008, C0068, C0072, C0175. Preserve the exact per-role classifications, including ambiguous roles. Record one decision per ID." Row: `colour-reading-X-01.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0013 · `#2E6A86`

- **occ** 42 · **a/s** 10/32 · **f** 13 · **rc/pv** 0/23
- **exact tokens:** *DS semantic:* `--text-link` · *DS ramp/other:* `--blue-600` · *bridge:* `--bs-link-color` · *legacy:* `--berry-hover`, `--status-matched-text`
- **nearest other:** `#367895` ΔE 5.13 (--berry, --blue-500, --border-focus)
- **dark-theme tokens with this value:** none
- **used as:** (none) 7, color 6, stroke 6, fill 6, background 3, berry-deep 2
- **where:** template 24, string 15, css 2, comment 1
- **samples:** `components/timeline/CardSurveyExperience.tsx:85`, `components/timeline/PeerWinsPanel.tsx:45`, `components/timeline/TimelineCard.tsx:119`
- **Outcome:** Accept reading, per role as shown: background → exact-ambiguous (D3 step 2) (12); border → exact-ambiguous (D3 step 2) (5); comment → allow-listed (A3) (1)
- **Reason:** Mihret, verbatim: "Accept reading: C0013, C0035, C0039, C0047, C0055, C0061, C0126, C0144, C0167, C0168, C0243, C0629. Preserve all per-role exact-ambiguous classifications and A3 allow-listed comments. Record one decision per ID." Row: `colour-reading-EA-01.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0014 · `#C20E1E`

- **occ** 42 · **a/s** 22/20 · **f** 18 · **rc/pv** 0/26
- **exact tokens:** *DS semantic:* `--action-bg-press` · *DS ramp/other:* `--red-700` · *DS chart:* `--div-neg-2` · *legacy:* `--cherry-deep`
- **nearest other:** `#DC2626` ΔE 6.64 (--track-project)
- **dark-theme tokens with this value:** none
- **used as:** color 24, (none) 6, cherry-deep 3, background 2, bad 1, fg 1
- **where:** string 12, template 24, css 5, comment 1
- **samples:** `components/admin/revenueRoom/AskInitiativeView.tsx:139`, `components/admin/revenueRoom/AskInitiativeView.tsx:245`, `components/admin/revenueRoom/AskInitiativeView.tsx:264`
- **Outcome:** background `--action-bg-press` (4): unresolved, EX-5/EX-9 for Aleem; other roles as read
- **Reason:** Mihret, verbatim: "I approve the suggested readings for all 22 values, with the following conditions: 1. Keep all EX-5 and EX-9 occurrences unresolved for Aleem. 2. Apply dark-only to the flagged dark-theme occurrences. 3. Record the identified gaps as gap, without resolving them. 4. Record the computed HSL value as unclassified. 5. Keep the CoryMark.tsx:11 fill as an A2 candidate pending Aleem's confirmation, not allow-listed. 6. Apply the EX-7 correction to the shadow colours." Row: `colour-reading-*.md, judgment list`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0015 · `#8A8A8A`

- **occ** 40 · **a/s** 37/3 · **f** 4 · **rc/pv** 0/34
- **exact tokens:** none
- **nearest other:** `#8C8C8C` ΔE 0.7 (--neutral-500, --text-subtle)
- **dark-theme tokens with this value:** none
- **used as:** color 38, (none) 2
- **where:** css 3, string 15, template 22
- **samples:** `components/timeline/cardComments.css:4`, `components/timeline/cardComments.css:10`, `components/timeline/cardComments.css:13`
- **Outcome:** Accept reading, per role as shown: text → near `--neutral-500` ΔE 0.7 (not a role-family token) +1 more (22); text (D6 line) → near `--neutral-500` ΔE 0.7 (not a role-family token) +1 more (17)
- **Reason:** Mihret, verbatim: "Accept reading: all 79 IDs listed in Batch N. Preserve the individual nearest-token candidates and record one decision per ID as required by ruling 1B. The EX-5 and EX-9 exceptions remain recorded as explained; do not change the near classification." Row: `colour-reading-N-01.md,colour-reading-N-02.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0016 · `#E2E8F0`

- **occ** 40 · **a/s** 23/17 · **f** 20 · **rc/pv** 0/4
- **exact tokens:** none
- **nearest other:** `#EEF1F5` ΔE 2.82 (--heat-0)
- **dark-theme tokens with this value:** none
- **used as:** border 15, (none) 7, background 4, color 3, fill 2, borderColor 2
- **where:** string 34, template 2, css 4
- **samples:** `components/admin/JourneyTimeline.tsx:207`, `components/admin/JourneyTimeline.tsx:224`, `components/admin/JourneyTimeline.tsx:406`
- **Outcome:** Accept reading, per role as shown: border → gap (17); background → gap (6); text → gap (2)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0017 · `#1A365D`

- **occ** 34 · **a/s** 33/1 · **f** 24 · **rc/pv** 10/6
- **exact tokens:** none
- **nearest other:** `#334155` ΔE 7.19 (--activity-black)
- **dark-theme tokens with this value:** none
- **used as:** (none) 13, color 8, Executive 2, Governance 2, stroke 2, borderLeft 2
- **where:** template 2, string 28, comment 1, css 3
- **samples:** `components/EmailPreview.tsx:62`, `components/EmailPreview.tsx:76`, `components/admin/intelligence/BusinessProcessDetailPanel.tsx:75`
- **Outcome:** Accept reading, per role as shown: background → gap (10); chart → A1 dataviz gap (8); fill/stroke → gap (6); text → gap (6); border → gap (4); text (D6 line) → gap (1); comment → allow-listed (A3) (1)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0018 · `#DD6B20`

- **occ** 31 · **a/s** 31/0 · **f** 19 · **rc/pv** 11/3
- **exact tokens:** none
- **nearest other:** `#F97316` ΔE 5.57 (--activity-orange, --track-training)
- **dark-theme tokens with this value:** none
- **used as:** (none) 15, color 8, high 4, Partnerships 2, risky 1, error 1
- **where:** string 30, template 1
- **samples:** `components/admin/intelligence/AutoInsightsGrid.tsx:21`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:25`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:491`
- **Outcome:** Accept reading, per role as shown: chart → A1 dataviz gap (9); background → gap (8); fill/stroke → gap (7); border → gap (6); text → gap (6)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0019 · `#A0AEC0`

- **occ** 30 · **a/s** 30/0 · **f** 10 · **rc/pv** 0/0
- **exact tokens:** none
- **nearest other:** `#A3AAB6` ΔE 3.17 (--activity-unknown)
- **dark-theme tokens with this value:** none
- **used as:** color 18, (none) 9, style 1, fillStyle 1, planned 1
- **where:** string 28, template 2
- **samples:** `components/admin/JourneyTimeline.tsx:208`, `components/admin/JourneyTimeline.tsx:214`, `components/admin/JourneyTimeline.tsx:456`
- **Outcome:** Accept reading, per role as shown: text → gap (10); background → gap (7); border → gap (3)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0020 · `#805AD5`

- **occ** 28 · **a/s** 28/0 · **f** 18 · **rc/pv** 6/3
- **exact tokens:** none
- **nearest other:** `#7A5AF0` ΔE 4.01 (--chart-5, --purple-500, --status-violet)
- **dark-theme tokens with this value:** none
- **used as:** color 11, (none) 7, Marketing 2, background 2, Growth 1, accent 1
- **where:** string 28
- **samples:** `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:22`, `components/admin/intelligence/ChartRenderer.tsx:79`, `components/admin/intelligence/CoryCenterTabs.tsx:62`
- **Outcome:** Accept reading, per role as shown: text → gap (8); background → gap (8); fill/stroke → gap (6); border → gap (5); chart → A1 dataviz gap (4)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0021 · `#94A3B8`

- **occ** 25 · **a/s** 9/16 · **f** 10 · **rc/pv** 0/12
- **exact tokens:** none
- **nearest other:** `#9CA3AF` ΔE 3.95 (--track-other)
- **dark-theme tokens with this value:** none
- **used as:** color 12, (none) 9, pf-mut 2, neutral 1, low 1
- **where:** string 22, css 2, template 1
- **samples:** `components/admin/PersonHistoryDrawer.tsx:27`, `components/admin/PersonHistoryDrawer.tsx:277`, `components/admin/missedOpportunities/MissedOpportunitiesHeatMap.tsx:20`
- **Outcome:** Accept reading, per role as shown: text → gap (16); background → gap (6); border → gap (2)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0022 · `#10B981`

- **occ** 24 · **a/s** 2/22 · **f** 6 · **rc/pv** 0/12
- **exact tokens:** none
- **nearest other:** `#5FB37C` ΔE 5.56 (--heat-3)
- **dark-theme tokens with this value:** none
- **used as:** (none) 11, color 7, background 3, autonomous 1, borderColor 1, r3 1
- **where:** string 23, template 1
- **samples:** `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5`, `components/portal/lesson/AIStrategy.tsx:98`, `components/portal/lesson/AIStrategy.tsx:142`
- **Outcome:** Accept reading, per role as shown: text → gap (11); background → gap (7); border → gap (2)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0023 · `#6B6B6B`

- **occ** 24 · **a/s** 15/9 · **f** 12 · **rc/pv** 2/14
- **exact tokens:** *DS semantic:* `--text-muted` · *DS ramp/other:* `--neutral-600` · *DS chart:* `--chart-8` · *bridge:* `--color-muted`, `--color-text-light` · *legacy:* `--status-unmapped-text`
- **nearest other:** `#4A4A4A` ΔE 11.83 (--bs-secondary, --n700, --neutral-700)
- **dark-theme tokens with this value:** none
- **used as:** color 6, (none) 4, svx-muted 2, ct-muted 2, pw-muted 2, am-muted 2
- **where:** string 7, css 2, template 13, comment 2
- **samples:** `components/admin/campaigns/journey/journeyPalette.ts:33`, `components/admin/commsHub/commsHub.css:279`, `components/admin/visitors/VisitorSankeyFlow.tsx:39`
- **Outcome:** Accept reading, per role as shown: text (D6 line) → exact `--text-muted` (5); background → exact-ambiguous (D3 step 2) (3); chart → A1 chart token `--chart-8` (2); text → exact `--text-muted` (2); comment → allow-listed (A3) (2); border → exact-ambiguous (D3 step 2) (1); fill/stroke → exact-ambiguous (D3 step 2) (1)
- **Reason:** Mihret, verbatim: "Accept reading: C0003, C0012, C0023, C0063, C0085, C0160, C0008, C0068, C0072, C0175. Preserve the exact per-role classifications, including ambiguous roles. Record one decision per ID." Row: `colour-reading-X-01.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0024 · `#1E293B`

- **occ** 23 · **a/s** 1/22 · **f** 8 · **rc/pv** 0/7
- **exact tokens:** none
- **nearest other:** `#334155` ΔE 7.69 (--activity-black)
- **dark-theme tokens with this value:** none
- **used as:** color 18, background 3, (none) 2
- **where:** string 22, template 1
- **samples:** `components/portal/lesson/AIStrategy.tsx:76`, `components/portal/lesson/AIStrategy.tsx:126`, `components/portal/lesson/AIStrategy.tsx:173`
- **Outcome:** Accept reading, per role as shown: text → gap (20); background → gap (3)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0025 · `#8FC7DB`

- **occ** 23 · **a/s** 0/23 · **f** 2 · **rc/pv** 0/0
- **exact tokens:** none
- **nearest other:** `#8FBBCF` ΔE 3.71 (--seq-3)
- **dark-theme tokens with this value:** none
- **used as:** color 9, background 3, border-color 3, border 3, outline 2, stroke 1
- **where:** string 1, template 22
- **samples:** `components/timeline/ArchitectTimeMachineParts.tsx:67`, `components/timeline/architectTimeMachineStyles.ts:51`, `components/timeline/architectTimeMachineStyles.ts:51`
- **Outcome:** Accept reading, per role as shown: text → gap (9); border → gap (8); background → gap (4)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0026 · `#3C7A26`

- **occ** 22 · **a/s** 19/3 · **f** 9 · **rc/pv** 0/18
- **exact tokens:** none
- **nearest other:** `#356A24` ΔE 5.71 (--green-800)
- **dark-theme tokens with this value:** none
- **used as:** color 11, (none) 3, leaf-deep 3, background 2, border-left 1, border-color 1
- **where:** string 8, css 1, template 13
- **samples:** `components/timeline/TimelineCard.tsx:176`, `components/timeline/timeline.css:9`, `pages/admin/orchestration/ExperienceStudioTab.tsx:379`
- **Outcome:** Accept reading, per role as shown: text → gap (9); text (D6 line) → gap (6); background → gap (1); border (D6 line) → gap (1)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0027 · `#64748B`

- **occ** 21 · **a/s** 6/15 · **f** 12 · **rc/pv** 0/4
- **exact tokens:** none
- **nearest other:** `#367895` ΔE 11.11 (--berry, --blue-500, --border-focus)
- **dark-theme tokens with this value:** none
- **used as:** color 17, (none) 1, fg 1, prep 1, accent 1
- **where:** string 20, template 1
- **samples:** `components/admin/missedOpportunities/MissedOpportunitiesHeatMap.tsx:30`, `components/admin/missedOpportunities/MissedOpportunitiesHeatMap.tsx:88`, `components/portal/lesson/ConfusionRecoveryDrawer.tsx:267`
- **Outcome:** Accept reading, per role as shown: text → gap (18); background → gap (3); border → gap (1)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0028 · `#E4E4E4`

- **occ** 21 · **a/s** 21/0 · **f** 2 · **rc/pv** 0/21
- **exact tokens:** none
- **nearest other:** `#E4E4E3` ΔE 0.55 (--border-subtle, --color-border, --n200)
- **dark-theme tokens with this value:** none
- **used as:** border 18, border-bottom 2, background 1
- **where:** template 21
- **samples:** `pages/admin/orchestration/TimelineEditorTab.tsx:1109`, `pages/admin/orchestration/TimelineEditorTab.tsx:1194`, `pages/admin/orchestration/TimelineEditorTab.tsx:1207`
- **Outcome:** Accept reading, per role as shown: border (D6 line) → near `--border-subtle` ΔE 0.55 +3 more (15); border → near `--border-subtle` ΔE 0.55 +3 more (5); background (D6 line) → near `--border-subtle` ΔE 0.55 (not a role-family token) +3 more (1)
- **Reason:** Mihret, verbatim: "Accept reading: all 79 IDs listed in Batch N. Preserve the individual nearest-token candidates and record one decision per ID as required by ruling 1B. The EX-5 and EX-9 exceptions remain recorded as explained; do not change the near classification." Row: `colour-reading-N-01.md,colour-reading-N-02.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0029 · `#FFFFFF a=0.9`

- **occ** 21 · **a/s** 20/1 · **f** 6 · **rc/pv** 0/0
- **exact tokens:** none
- **nearest other:** none
- **dark-theme tokens with this value:** none
- **used as:** background 19, undefined 1, color 1
- **where:** string 20, css 1
- **samples:** `components/admin/intelligence/entityPanel/BusinessMapTab.tsx:307`, `components/admin/intelligence/entityPanel/BusinessMapTab.tsx:316`, `components/admin/intelligence/entityPanel/BusinessMapTab.tsx:325`
- **Outcome:** Accept reading, per role as shown: text → gap (1)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0030 · `#15803D`

- **occ** 20 · **a/s** 15/5 · **f** 8 · **rc/pv** 0/14
- **exact tokens:** none
- **nearest other:** `#2F8F54` ΔE 6.26 (--heat-4)
- **dark-theme tokens with this value:** none
- **used as:** color 15, annual 1, pf-good 1, fg 1, border-left 1, accent-color 1
- **where:** string 9, css 1, template 10
- **samples:** `components/admin/revenue/format.ts:44`, `components/artifactViewer/ArtifactFileViewers.tsx:23`, `components/artifactViewer/ArtifactFileViewers.tsx:24`
- **Outcome:** gap in every role, including accent-color (not resolved)
- **Reason:** Mihret, verbatim: "I approve the suggested readings for all 22 values, with the following conditions: 1. Keep all EX-5 and EX-9 occurrences unresolved for Aleem. 2. Apply dark-only to the flagged dark-theme occurrences. 3. Record the identified gaps as gap, without resolving them. 4. Record the computed HSL value as unclassified. 5. Keep the CoryMark.tsx:11 fill as an A2 candidate pending Aleem's confirmation, not allow-listed. 6. Apply the EX-7 correction to the shadow colours." Row: `colour-reading-*.md, judgment list`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0031 · `#F7FAFC`

- **occ** 20 · **a/s** 19/1 · **f** 10 · **rc/pv** 1/0
- **exact tokens:** none
- **nearest other:** `#F8F8F7` ΔE 1.89 (--color-bg-alt, --n50, --neutral-50)
- **dark-theme tokens with this value:** none
- **used as:** bg 10, bgLight 4, (none) 3, background 2, none 1
- **where:** string 18, css 2
- **samples:** `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:34`, `components/admin/intelligence/CampaignNodeDetailsPanel.tsx:41`, `components/admin/intelligence/IntelligenceAnalyticsGrid.tsx:175`
- **Outcome:** Accept reading, per role as shown: background → near `--color-bg-alt` ΔE 1.89 (not a role-family token) +11 more (6); fill/stroke → near `--color-bg-alt` ΔE 1.89 (not a role-family token) +11 more (1)
- **Reason:** Mihret, verbatim: "Accept reading: all 79 IDs listed in Batch N. Preserve the individual nearest-token candidates and record one decision per ID as required by ruling 1B. The EX-5 and EX-9 exceptions remain recorded as explained; do not change the near classification." Row: `colour-reading-N-01.md,colour-reading-N-02.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0032 · `#F59E0B`

- **occ** 19 · **a/s** 5/14 · **f** 8 · **rc/pv** 0/5
- **exact tokens:** none
- **nearest other:** `#E8920C` ΔE 3.64 (--amber, --amber-500, --bs-warning)
- **dark-theme tokens with this value:** none
- **used as:** color 10, (none) 7, supervised 1, r4 1
- **where:** string 18, template 1
- **samples:** `components/admin/intelligence/BusinessProcessDetailPanel.tsx:114`, `components/admin/intelligence/BusinessProcessDetailPanel.tsx:161`, `components/admin/intelligence/tabs/BusinessProcessesTab.tsx:5`
- **Outcome:** Accept reading, per role as shown: text → gap (12); background → gap (3); border → gap (1)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0033 · `#2D3748`

- **occ** 18 · **a/s** 13/5 · **f** 10 · **rc/pv** 0/6
- **exact tokens:** none
- **nearest other:** `#334155` ΔE 3.49 (--activity-black)
- **dark-theme tokens with this value:** none
- **used as:** color 10, background 5, (none) 3
- **where:** template 1, string 17
- **samples:** `components/EmailPreview.tsx:60`, `components/admin/agentDetailV2/OutboundBodyView.tsx:71`, `components/admin/intelligence/entityPanel/SchemaExplorerTab.tsx:103`
- **Outcome:** gap (not resolved); OutboundBodyView.tsx:71 on the D6 line with :69; CoryMark.tsx:11 is a fill and an A2 candidate pending Aleem, not allow-listed
- **Reason:** Mihret, verbatim: "I approve the suggested readings for all 22 values, with the following conditions: 1. Keep all EX-5 and EX-9 occurrences unresolved for Aleem. 2. Apply dark-only to the flagged dark-theme occurrences. 3. Record the identified gaps as gap, without resolving them. 4. Record the computed HSL value as unclassified. 5. Keep the CoryMark.tsx:11 fill as an A2 candidate pending Aleem's confirmation, not allow-listed. 6. Apply the EX-7 correction to the shadow colours." Row: `colour-reading-*.md, judgment list`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0034 · `#475569`

- **occ** 18 · **a/s** 0/18 · **f** 8 · **rc/pv** 0/7
- **exact tokens:** none
- **nearest other:** `#334155` ΔE 6.76 (--activity-black)
- **dark-theme tokens with this value:** none
- **used as:** color 17, pf-body 1
- **where:** string 17, css 1
- **samples:** `components/artifactViewer/ArtifactFileViewers.tsx:29`, `components/portal/lesson/AIStrategy.tsx:84`, `components/portal/lesson/AIStrategy.tsx:87`
- **Outcome:** Accept reading, per role as shown: text → gap (15); background → gap (5)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0035 · `#4A4A4A`

- **occ** 18 · **a/s** 12/6 · **f** 4 · **rc/pv** 1/17
- **exact tokens:** *DS ramp/other:* `--neutral-700` · *bridge:* `--bs-secondary` · *legacy:* `--n700`
- **nearest other:** `#2B2B2B` ΔE 10.11 (--color-text, --neutral-800, --text-body)
- **dark-theme tokens with this value:** none
- **used as:** color 16, (none) 2
- **where:** string 3, template 15
- **samples:** `components/admin/visitors/VisitorSankeyFlow.tsx:256`, `components/timeline/cardDocs.ts:105`, `components/timeline/cardDocs.ts:110`
- **Outcome:** Accept reading, per role as shown: text → exact-ambiguous (D3 step 2) (7); text (D6 line) → exact-ambiguous (D3 step 2) (4); fill/stroke → exact-ambiguous (D3 step 2) (1)
- **Reason:** Mihret, verbatim: "Accept reading: C0013, C0035, C0039, C0047, C0055, C0061, C0126, C0144, C0167, C0168, C0243, C0629. Preserve all per-role exact-ambiguous classifications and A3 allow-listed comments. Record one decision per ID." Row: `colour-reading-EA-01.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0036 · `#6C757D`

- **occ** 18 · **a/s** 17/1 · **f** 10 · **rc/pv** 0/0
- **exact tokens:** none
- **nearest other:** `#6B6B6B` ΔE 6.33 (--chart-8, --color-muted, --color-text-light)
- **dark-theme tokens with this value:** none
- **used as:** (none) 12, color 3, activity 1, awareness 1, bg 1
- **where:** string 17, comment 1
- **samples:** `components/admin/ActivityTimeline.tsx:20`, `components/admin/JourneyTimeline.tsx:53`, `components/admin/JourneyTimeline.tsx:59`
- **Outcome:** Accept reading, per role as shown: background → gap (9); border → gap (2); comment → allow-listed (A3) (1)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0037 · `#000000 a=0.4`

- **occ** 17 · **a/s** 9/8 · **f** 11 · **rc/pv** 0/3
- **exact tokens:** none
- **nearest other:** none
- **dark-theme tokens with this value:** none
- **used as:** background 11, text-shadow 2, pf-sh 1, shadow-md 1, (none) 1, box-shadow 1
- **where:** string 7, css 7, template 3
- **samples:** `components/admin/govDossier/GovDossierPanel.tsx:241`, `components/admin/govDossier/GovDossierPanel.tsx:410`, `components/admin/govDossier/GovDossierPanel.tsx:556`
- **Outcome:** Accept reading, per role as shown: background → gap (10); background (D6 line) → gap (1)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0038 · `#DDD6C9`

- **occ** 17 · **a/s** 0/17 · **f** 1 · **rc/pv** 0/17
- **exact tokens:** none
- **nearest other:** `#D8D8D8` ΔE 6.26 (--border-default, --n300, --neutral-300)
- **dark-theme tokens with this value:** none
- **used as:** border 10, stroke 4, border-top 2, border-bottom 1
- **where:** template 17
- **samples:** `components/timeline/cardDocs.ts:58`, `components/timeline/cardDocs.ts:59`, `components/timeline/cardDocs.ts:99`
- **Outcome:** 
- **Reason:** 
- **Decided by / date:** 

### C0039 · `#000000`

- **occ** 16 · **a/s** 6/10 · **f** 10 · **rc/pv** 0/7
- **exact tokens:** *DS ramp/other:* `--neutral-1000`
- **nearest other:** `#0F0F0F` ΔE 2.52 (--neutral-950)
- **dark-theme tokens with this value:** `--surface-sunken`
- **used as:** background 12, (none) 4
- **where:** string 6, css 4, template 6
- **samples:** `components/fileCards/FileCards.tsx:155`, `components/timeline/timeline.css:455`, `components/timeline/timeline.css:457`
- **Outcome:** Accept reading, per role as shown: background → exact-ambiguous (D3 step 2) (10); background (D6 line) → exact-ambiguous (D3 step 2) (2)
- **Reason:** Mihret, verbatim: "Accept reading: C0013, C0035, C0039, C0047, C0055, C0061, C0126, C0144, C0167, C0168, C0243, C0629. Preserve all per-role exact-ambiguous classifications and A3 allow-listed comments. Record one decision per ID." Row: `colour-reading-EA-01.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)

### C0040 · `#047857`

- **occ** 15 · **a/s** 0/15 · **f** 4 · **rc/pv** 0/10
- **exact tokens:** none
- **nearest other:** `#2F8F54` ΔE 10.56 (--heat-4)
- **dark-theme tokens with this value:** none
- **used as:** color 10, (none) 5
- **where:** string 15
- **samples:** `components/portal/lesson/AIStrategy.tsx:101`, `components/portal/lesson/AIStrategy.tsx:148`, `components/portal/lesson/ConfusionRecoveryDrawer.tsx:220`
- **Outcome:** Accept reading, per role as shown: text → gap (15)
- **Reason:** Mihret, verbatim: "Accept reading: all IDs listed in G1, G2, G3 and AL. Please record one decision per ID, as required by ruling J11." Row: `colour-reading-AL-01.md,colour-reading-DV-01.md,colour-reading-G-01.md,colour-reading-G-02.md,colour-reading-G-03.md,colour-reading-G-04.md,colour-reading-G-05.md,colour-reading-G-06.md,colour-reading-G-07.md,colour-reading-G-08.md`.
- **Decided by / date:** Mihret Netsereab, 2026-12-12 (CST)
