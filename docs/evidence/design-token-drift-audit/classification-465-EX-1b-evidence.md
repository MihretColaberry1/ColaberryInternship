# Classification of the 465 rows: EX-1b evidence (42 re-declared contract token names)

Baseline: platform commit `48fb4906`, read-only clone. Tracking table: `classification-465-48fb4906.csv`.
**Evidence only. No outcome, rule reference or decided-by is written for any EX-1b row.** EX-3, EX-8, EX-11 and
the L1 inventory, report and run log are unchanged.

## What EX-1b is, and the ruling that applies

Each row is a literal assigned to a **contract token name** inside a component scope, for example
`.tl-de { --surface-page:#FFFFFF }`. Inside that scope the name no longer reads the contract value; it reads this literal.

Aleem, 26 December, decision 6 (and "EX-1b: As decision 6"): "a separate 'scoped forks' list, and §3.7 stays as
signed. The six contrast adjustments count as findings like the rest, tagged 'deliberate contrast adjustment', with
no substitution proposed. List the six with the colour each sits on. A contrast fix belongs in the design system, not
in a component; Aleem decides whether the tokens need to change."

The ruling does not say which role a re-declaration is classified in. The evidence below uses Aleem's EX-1a
instruction for custom properties ("For the role, use how the property is read. If it is read in more than one role,
record exact-ambiguous"), as a working assumption that is **decision 1** below.

All 42 literals were found at their recorded line and column. All 42 render in the light theme.

## Summary

| Kind | Rows |
|---|---|
| Same value as the contract token it re-declares | 25 |
| Different value from the contract token (6 of them the contrast adjustments) | 13 |
| Colour inside a re-declared shadow (`--shadow-md` same as contract apart from number format; `--shadow-lg` different) | 4 |

**How roles were traced:** reads of `var(--name)` in the scope's own file, counted per CSS property. For `.tl-de`,
the other timeline CSS files and the timeline components were also checked; they add no new role (one more
`--text-muted` read, also text). For the six contrast adjustments, which are read by shared admin styles, the reads
in `global.css`, `admin-shell.css` and `orchestration.css`. Reads in files outside these were not traced; for rows
read in a single role that is a limit of the evidence, stated here rather than assumed away.

## Scoped forks list (Aleem decision 6)

| Scope | File | Re-declared names (rows) | Same / different |
|---|---|---|---|
| `.comms-hub` | `components/admin/commsHub/commsHub.css` | `--color-primary`, `--color-primary-light` (2) | 0 same, 2 different |
| `.voice-studio` | `components/admin/voiceStudio/voiceStudio.css` | `--color-primary`, `--color-primary-light`, `--status-success`, `--status-danger` (4) | 0 same, 4 different |
| `.rfx` | `components/timeline/ReflectionReview.css` | `--amber` (1) | 0 same, 1 different |
| `.tl-de` | `components/timeline/timeline.css` | `--cherry`, `--cherry-text`, `--cherry-deep`, `--leaf`, `--leaf-action`, `--leaf-text`, `--berry`, `--berry-hover`, `--amber`, `--surface-page`, `--surface-subtle`, `--surface-sunken`, `--text-strong`, `--text-body`, `--text-muted`, `--border-default`, `--border-subtle`, `--shadow-md` x2, `--shadow-lg` x2 (21) | 19 same, 2 different |
| `.cc` | `pages/admin/orchestration/composer/composerKit.tsx` | `--berry`, `--cherry`, `--cherry-deep`, `--leaf`, `--amber` (5) | 4 same, 1 different |
| `.wf` | `pages/admin/workforce/themeKit.tsx` | `--berry`, `--cherry`, `--leaf`, `--amber` (4) | 0 same, 4 different |
| `.as` | `pages/portal/runtime/AssessmentPanel.tsx` | `--berry`, `--cherry`, `--cherry-deep`, `--leaf`, `--amber` (5) | 4 same, 1 different |

## The six deliberate contrast adjustments, with the colour each sits on

| Row | Name | Fork value | Contract value | What sits on it, or what it sits on | R0 result alone |
|---|---|---|---|---|---|
| `components/admin/commsHub/commsHub.css:273:` | `--color-primary` | `#D91A23` | `#FB2832` | white button text sits on it (.btn-primary fill); file comment: white on #d91a23 = 5.1:1 | near `--track-project` ΔE 1.54, outside the role family |
| `components/admin/commsHub/commsHub.css:273:` | `--color-primary-light` | `#B8141C` | `#FD5760` | white button text sits on it on hover (.btn-primary:hover fill); file comment: darker than #d91a23 | near `--cherry-deep` ΔE 1.87, outside the role family |
| `components/admin/voiceStudio/voiceStudio.css:9:` | `--color-primary` | `#D91A23` | `#FB2832` | white button text sits on it (.btn-primary fill); file comment: white on #d91a23 = 5.1:1 | near `--track-project` ΔE 1.54, outside the role family |
| `components/admin/voiceStudio/voiceStudio.css:10:` | `--color-primary-light` | `#B8141C` | `#FD5760` | white button text sits on it on hover (.btn-primary:hover fill); file comment: darker than #d91a23 | near `--cherry-deep` ΔE 1.87, outside the role family |
| `components/admin/voiceStudio/voiceStudio.css:11:` | `--status-success` | `#2F6B1F` | `#5BA63C` | read as text, on white or on its own -bg tint; source does not name the Voice Studio background (unresolved) | near `--green-800` ΔE 1.18, outside the role family |
| `components/admin/voiceStudio/voiceStudio.css:12:` | `--status-danger` | `#B8141C` | `#E5121D` | read as text, on white or on its own -bg tint; source does not name the Voice Studio background (unresolved) | near `--cherry-deep` ΔE 1.87, outside the role family |

The comments in both files say why: white on the contract red `#FB2832` is 3.85:1, under 4.5:1, so the red, green
and danger colours are darkened inside these consoles only. They are tagged as Aleem ruled; no substitution is proposed.

## Per-row evidence and recommendation (42)

| # | Row | Name | Value | Relation to contract | Read as (count) | R0 result | In-role equal tokens | Nearest (ΔE) | Recommendation only |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `components/admin/commsHub/commsHub.css:273:#d91a23` | `--color-primary` | `#D91A23` | different from contract --color-primary #FB2832 | background (1); border (1); text (1) | near | background: (none); border: (none); text: (none) | `--track-project` (1.54) | gap (decision 3) |
| 2 | `components/admin/commsHub/commsHub.css:273:#b8141c` | `--color-primary-light` | `#B8141C` | different from contract --color-primary-light #FD5760 | background (1); border (1); text (1) | near | background: (none); border: (none); text: (none) | `--cherry-deep` (1.87) | gap (decision 3) |
| 3 | `components/admin/voiceStudio/voiceStudio.css:9:#d91a23` | `--color-primary` | `#D91A23` | different from contract --color-primary #FB2832 | background (1); border (1); text (1) | near | background: (none); border: (none); text: (none) | `--track-project` (1.54) | gap (decision 3) |
| 4 | `components/admin/voiceStudio/voiceStudio.css:10:#b8141c` | `--color-primary-light` | `#B8141C` | different from contract --color-primary-light #FD5760 | background (1); border (1); text (1) | near | background: (none); border: (none); text: (none) | `--cherry-deep` (1.87) | gap (decision 3) |
| 5 | `components/admin/voiceStudio/voiceStudio.css:11:#2f6b1f` | `--status-success` | `#2F6B1F` | different from contract --status-success #5BA63C | border (1); text (1) | near | border: (none); text: (none) | `--green-800` (1.18) | gap (decision 3) |
| 6 | `components/admin/voiceStudio/voiceStudio.css:12:#b8141c` | `--status-danger` | `#B8141C` | different from contract --status-danger #E5121D | border (1); text (1) | near | border: (none); text: (none) | `--cherry-deep` (1.87) | gap (decision 3) |
| 7 | `components/timeline/ReflectionReview.css:7:#b8801b` | `--amber` | `#B8801B` | different from contract --amber #E8920C | text (3) | gap | text: (none) | `--amber-text` (5.61) | gap |
| 8 | `components/timeline/timeline.css:8:#fb2832` | `--cherry` | `#FB2832` | same value as contract | background (4); border (5); text (1) | exact-ambiguous | background: --action-bg,--surface-brand; border: --border-brand; text: (none) |  | exact-ambiguous |
| 9 | `components/timeline/timeline.css:8:#e5121d` | `--cherry-text` | `#E5121D` | same value as contract | text (5) | exact-ambiguous | text: (none) |  | exact-ambiguous |
| 10 | `components/timeline/timeline.css:8:#c20e1e` | `--cherry-deep` | `#C20E1E` | same value as contract | background (4); text (9) | exact-ambiguous | background: --action-bg-press; text: (none) |  | exact-ambiguous |
| 11 | `components/timeline/timeline.css:9:#77bb4a` | `--leaf` | `#77BB4A` | same value as contract | border (1) | exact-ambiguous | border: (none) |  | exact-ambiguous |
| 12 | `components/timeline/timeline.css:9:#5ba63c` | `--leaf-action` | `#5BA63C` | same value as contract | background (4) | exact | background: --action-green-bg |  | exact `--action-green-bg` |
| 13 | `components/timeline/timeline.css:9:#468a2e` | `--leaf-text` | `#468A2E` | same value as contract | text (4) | exact-ambiguous | text: (none) |  | exact-ambiguous |
| 14 | `components/timeline/timeline.css:10:#367895` | `--berry` | `#367895` | same value as contract | background (2); border (7); text (6) | exact-ambiguous | background: (none); border: --border-focus; text: (none) |  | exact-ambiguous |
| 15 | `components/timeline/timeline.css:10:#2e6a86` | `--berry-hover` | `#2E6A86` | same value as contract | background (1) | exact-ambiguous | background: (none) |  | exact-ambiguous |
| 16 | `components/timeline/timeline.css:11:#e8920c` | `--amber` | `#E8920C` | same value as contract | background (1); border (1); text (1) | exact-ambiguous | background: (none); border: (none); text: (none) |  | exact-ambiguous |
| 17 | `components/timeline/timeline.css:12:#ffffff` | `--surface-page` | `#FFFFFF` | same value as contract | background (13) | exact-ambiguous | background: --surface-card,--surface-page |  | exact-ambiguous |
| 18 | `components/timeline/timeline.css:12:#f8f8f7` | `--surface-subtle` | `#F8F8F7` | same value as contract | background (4) | exact | background: --surface-subtle |  | exact, remove the re-declaration (decision 2) |
| 19 | `components/timeline/timeline.css:12:#f1f1f0` | `--surface-sunken` | `#F1F1F0` | same value as contract | background (12) | exact-ambiguous | background: --status-unmapped-bg,--surface-sunken |  | exact-ambiguous |
| 20 | `components/timeline/timeline.css:13:#1a1a1a` | `--text-strong` | `#1A1A1A` | same value as contract | text (10) | exact | text: --text-strong |  | exact, remove the re-declaration (decision 2) |
| 21 | `components/timeline/timeline.css:13:#2b2b2b` | `--text-body` | `#2B2B2B` | same value as contract | text (13) | exact | text: --text-body |  | exact, remove the re-declaration (decision 2) |
| 22 | `components/timeline/timeline.css:13:#6b6b6b` | `--text-muted` | `#6B6B6B` | same value as contract | text (28) | exact | text: --text-muted |  | exact, remove the re-declaration (decision 2) |
| 23 | `components/timeline/timeline.css:14:#d8d8d8` | `--border-default` | `#D8D8D8` | same value as contract | border (10) | exact | border: --border-default |  | exact, remove the re-declaration (decision 2) |
| 24 | `components/timeline/timeline.css:14:#e4e4e3` | `--border-subtle` | `#E4E4E3` | same value as contract | border (17) | exact | border: --border-subtle |  | exact, remove the re-declaration (decision 2) |
| 25 | `components/timeline/timeline.css:15:rgba(26,26,26,.06)` | `--shadow-md` | `#1A1A1A a=0.06` | shadow re-declaration (same value) | shadow (2) | gap | shadow: (none) |  | gap |
| 26 | `components/timeline/timeline.css:15:rgba(26,26,26,.04)` | `--shadow-md` | `#1A1A1A a=0.04` | shadow re-declaration (same value) | shadow (2) | gap | shadow: (none) |  | gap |
| 27 | `components/timeline/timeline.css:16:rgba(26,26,26,.10)` | `--shadow-lg` | `#1A1A1A a=0.1` | shadow re-declaration (different value) | shadow (1) | gap | shadow: (none) |  | gap |
| 28 | `components/timeline/timeline.css:16:rgba(26,26,26,.06)` | `--shadow-lg` | `#1A1A1A a=0.06` | shadow re-declaration (different value) | shadow (1) | gap | shadow: (none) |  | gap |
| 29 | `pages/admin/orchestration/composer/composerKit.tsx:163:#367895` | `--berry` | `#367895` | same value as contract | background (4); border (6); text (2) | exact-ambiguous | background: (none); border: --border-focus; text: (none) |  | exact-ambiguous |
| 30 | `pages/admin/orchestration/composer/composerKit.tsx:164:#fb2832` | `--cherry` | `#FB2832` | same value as contract | background (2); border (2) | exact-ambiguous | background: --action-bg,--surface-brand; border: --border-brand |  | exact-ambiguous |
| 31 | `pages/admin/orchestration/composer/composerKit.tsx:164:#c20e1e` | `--cherry-deep` | `#C20E1E` | same value as contract | background (1); text (2) | exact-ambiguous | background: --action-bg-press; text: (none) |  | exact-ambiguous |
| 32 | `pages/admin/orchestration/composer/composerKit.tsx:164:#5ba63c` | `--leaf` | `#5BA63C` | different from contract --leaf #77BB4A | background (1); stroke (1) | exact-ambiguous | background: --action-green-bg; stroke: (none) |  | exact-ambiguous |
| 33 | `pages/admin/orchestration/composer/composerKit.tsx:165:#e8920c` | `--amber` | `#E8920C` | same value as contract | background (1) | exact-ambiguous | background: (none) |  | exact-ambiguous |
| 34 | `pages/admin/workforce/themeKit.tsx:19:#2e6a86` | `--berry` | `#2E6A86` | different from contract --berry #367895 | background (2); border (6); text (10) | exact-ambiguous | background: (none); border: (none); text: --text-link |  | exact-ambiguous |
| 35 | `pages/admin/workforce/themeKit.tsx:19:#e4231f` | `--cherry` | `#E4231F` | different from contract --cherry #FB2832 | text (3) | near | text: (none) | `--color-secondary` (1.17) | gap (decision 3) |
| 36 | `pages/admin/workforce/themeKit.tsx:19:#3c7a26` | `--leaf` | `#3C7A26` | different from contract --leaf #77BB4A | background (1); text (3) | gap | background: (none); text: (none) | `--green-800` (5.71) | gap |
| 37 | `pages/admin/workforce/themeKit.tsx:19:#b5710a` | `--amber` | `#B5710A` | different from contract --amber #E8920C | background (1); text (3) | exact-ambiguous | background: (none); text: (none) |  | exact-ambiguous |
| 38 | `pages/portal/runtime/AssessmentPanel.tsx:326:#367895` | `--berry` | `#367895` | same value as contract | background (4); border (2); shadow (1) | exact-ambiguous | background: (none); border: --border-focus; shadow: (none) |  | exact-ambiguous |
| 39 | `pages/portal/runtime/AssessmentPanel.tsx:326:#fb2832` | `--cherry` | `#FB2832` | same value as contract | background (2); border (1) | exact-ambiguous | background: --action-bg,--surface-brand; border: --border-brand |  | exact-ambiguous |
| 40 | `pages/portal/runtime/AssessmentPanel.tsx:326:#c20e1e` | `--cherry-deep` | `#C20E1E` | same value as contract | text (4) | exact-ambiguous | text: (none) |  | exact-ambiguous |
| 41 | `pages/portal/runtime/AssessmentPanel.tsx:327:#5ba63c` | `--leaf` | `#5BA63C` | different from contract --leaf #77BB4A | background (4); border (1) | exact-ambiguous | background: --action-green-bg; border: (none) |  | exact-ambiguous |
| 42 | `pages/portal/runtime/AssessmentPanel.tsx:327:#e8920c` | `--amber` | `#E8920C` | same value as contract | background (2) | exact-ambiguous | background: (none) |  | exact-ambiguous |

## Recommendations (not decisions; nothing written)

| Recommendation | Rows | Basis |
|---|---|---|
| exact `--action-green-bg` | 1 | `timeline.css:9` `--leaf-action:#5BA63C`, read only as background; the one background-family token. Substitution `--leaf-action: var(--action-green-bg)` is valid. |
| exact, remove the re-declaration | 6 | `--surface-subtle`, `--text-strong`, `--text-body`, `--text-muted`, `--border-default`, `--border-subtle` in `.tl-de`: each read in one role, and the one in-role token is the re-declared name itself, with the same value. See decision 2. |
| exact-ambiguous | 22 | Read in more than one role, or equal only to tokens outside the role family (R0 §3.2, §3.3; EX-1a instruction; as L1 precedent C0039 for D3 step 2). |
| gap | 7 | Near only to a token outside the role family: the six contrast adjustments and `themeKit.tsx:19` `--cherry:#E4231F`. See decision 3. |
| gap | 6 | Nothing within ΔE 2.0 (`ReflectionReview.css:7` `--amber:#B8801B`, `themeKit.tsx:19` `--leaf:#3C7A26`), and the 4 shadow colours (alpha below 1; R0 §3.1). |

If accepted as recommended: **EX-1b = exact 7, exact-ambiguous 22, near 0, gap 13.** All 42 stay in the
ratcheted 465 and all 42 go on the scoped-forks list. These would be the first exact rows of the 465, so EX-1b is the
first group that adds to the substitution patch.

## Decisions that need your judgment

1. **Role for a re-declared token name (42 rows).** Aleem's EX-1b ruling says how these are listed, not which role
   they are classified in. Recommended: apply his EX-1a instruction, "use how the property is read; if it is read in
   more than one role, record exact-ambiguous", as the evidence does. The alternative, taking the role from the
   declared name (for example `--surface-*` as background), gives no role for 30 of the 42, whose names have no
   role-family prefix: Design E names such as `--cherry`, `--berry`, `--leaf`, `--amber`, and legacy names such as `--color-primary`.
2. **Exact rows where the only in-role token is the re-declared name itself (6 rows).** The usual substitution,
   literal to `var(--token)`, would write `--text-body: var(--text-body)`, which CSS treats as a cycle and drops.
   Recommended: classify them exact and record the fix as "remove the re-declaration"; the scope then reads the
   contract value, which is the same value, so nothing renders differently today. Alternative: exact-ambiguous, on
   the ground that no substitution is possible.
3. **Near only to a token outside the role family (7 rows).** The six contrast adjustments are within ΔE 2.0 only of
   `--track-project`, `--cherry-deep` or `--green-800`, and `themeKit.tsx:19` `--cherry:#E4231F` only of
   `--color-secondary`; none is a token of the role they are read in. Recommended: gap, applying the principle of your
   decisions D-EX8-6 and D-EX3-1. Alternative: near, as R0 §3.6 gives on its own.

## Unresolved, recorded rather than guessed

- For `--status-success` and `--status-danger` in `.voice-studio`, the source does not say which background the text
  sits on inside the Voice Studio; the shared styles read them as text on white or on their own `-bg` tint.
- Reads from files other than those listed above were not traced.
