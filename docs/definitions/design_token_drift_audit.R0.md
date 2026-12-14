# Design-token drift audit: R0 audit definition

**Capability:** `product_experience.design_token_drift_audit` · **Autonomy:** R0 (definition only)
**Accountable manager:** Mohammed Abdul Aleem · **DRI:** Ali Muwwakkil
**Prepared by:** Mihret Netsereab · first draft 2026-10-30 · revision 2, 2026-10-30 · **revision 3, 2026-11-02, completed 2026-11-04** · **signed by Mohammed Abdul Aleem, 2026-11-13; further decisions 2026-11-17**
**Status:** **signed.** Mohammed Abdul Aleem signed this definition on 2026-11-13 in a written,
dated comment on PR #2 [S29]. The R0 criterion is satisfied by that sign-off, recorded before any
scan has run. Aleem added six decisions on 2026-11-17 [S31]. The first manual scan follows under
R0, once three questions in "Decisions (2026-11-17)" are answered. Aleem's decisions are in the
[sign-off record](#sign-off-record), the [decision table](#decisions) and §8.

Each claim is tagged **Verified** (checked against a repository while writing this),
**Story** (stated in the capability record), **Reported** (stated by someone, not recorded in a
repository), **Proposal** (my recommendation, waiting on a human decision) or **Unknown**.

**Every Proposal is also Mihret Netsereab's working decision,** listed in [§8](#8-open-questions-and-the-working-decisions-that-keep-the-work-moving)
and the [decision table](#decisions). It lets the preparation work continue under Ali Muwwakkil's
guidance [S27]. **It is not Aleem's approval, and it is not platform policy.**

**Since 2026-11-13, Aleem's decisions replace the working decisions wherever Aleem decided.** They
are labelled "Aleem's decision (2026-11-13) [S29]" or "(2026-11-17) [S31]" and are **Verified**: read directly from Aleem's
comment on GitHub. The working decisions stay in the text as history.

**Repositories read, read-only. Nothing in them was changed:**
- the platform, `ColaberryEnterprise_AI_LeadershipAccelerator`, at commit `c96f6a68` (merged
  8:56 PM CDT on 2026-10-27). The local clone is shallow, so file history before that commit is
  not available;
- `aleemcolaberry/Colaberry-DS-School-Final`, the Colaberry School design system, shared by
  Mohammed Abdul Aleem (last pushed 7:43 AM CDT on 2026-07-16);
- `aleemcolaberry/colaberry-design-system`, for comparison only (last pushed 7:56 AM CDT on
  2026-06-25).

### What changed in revision 2

The first draft treated `frontend/src/styles/tokens.css` as the only token contract. That was
wrong. The platform loads **three token layers**, and the last one reassigns 18 of the 21 legacy
`--color-*` names to the design system's values (section 1). Revision 2 rebuilds the classification, the
collision table, the spacing scale, the file scope, the chart rule and the stop conditions on the
**effective** values. It also adds six open questions (OQ1–OQ6) that have to be answered before
sign-off.

### What changed in revision 3

Ali Muwwakkil (DRI) answered the architecture and token-cascade questions by email on 2026-11-02
[S28]. Ali answered only those, and left every policy question to Aleem. Revision 3 records:

- **The cascade order is the contract, in load order** (1.1). Ali confirmed it, and the order was
  re-read at platform `ebe81e68` on 2026-11-02: unchanged.
- **The audited files are the ones we author:** `tokens.css`, `brand-bridge.css` and the component
  CSS (2.2). The vendored `frontend/src/colaberry/` stays excluded from the violation inventory.
- **A new, separate output: reconciliation items** (3.7). A mismatch between one of our layers and
  the vendored layer is recorded as a reconciliation item, not as a violation.
- **Light theme only in the first pass.** Dark is left unclassified, and the report says so (2.3).
- **Ali's advice** is now filled in on OQ2, OQ5 and the theme question (§8). **Aleem's approval is
  still pending on every row.** Ali's answer is the DRI's technical direction, not Aleem's sign-off.

Completing revision 3 (2026-11-04) closed the remaining gaps against Ali's answer. These are
Mihret's working decisions, with Aleem's approval pending:

- **Spacing gaps are now their own open question, OQ7, for Aleem** (§5, §8). Ali left them to
  Aleem. Until Aleem answers, spacing is **reported but not ratcheted** (2.3, 6).
- **Dark-only values are counted on their own line**, tagged `dark-only` and kept out of the
  ratcheted drift count (2.3, 3.2, 6), so "unclassified until confirmed" adds no false drift.
- **D0 is now presented as Ali-confirmed technical guidance for Aleem to acknowledge,** not as a
  choice between three contracts (§1.4, Decisions).
- **Who owns the vendored copy's local edits stays Unknown.** It's on neither Ali's list nor the
  list of questions Ali left to Aleem (OQ5, D8).
- **Ali's list doesn't shrink the sign-off.** It names what's still genuinely open. Aleem's
  sign-off still covers the whole scope, including D1, D3, D4, D6 and D7 (§8, Sign-off).

### Sign-off (2026-11-13)

Mohammed Abdul Aleem signed this definition in a written, dated comment on PR #2 at 5:03 AM CST
on 2026-11-13 [S29]: "this comment is my written, dated sign-off on `design_token_drift_audit.R0.md`
as merged." Aleem agreed to or acknowledged every decision D0–D9 and answered OQ1–OQ7. Aleem also
corrected the record: "the 2 November technical guidance in revision 3 is Ali's. My decisions
start here."

What Aleem's sign-off adds to the working decisions:
- **A2 is a rule, not a file list** (§4).
- **D6: preview strings are in scope** (§4).
- **D2: the root font size is read from the platform's CSS,** not assumed (2.3).
- **D9: the legacy-reference count is the retirement backlog for the legacy layer** (3.4).
- **OQ1: `Colaberry-DS-School-Final` is the canonical upstream. OQ5: the platform team owns the
  vendored copy's edits** (Ali is their DRI), and permanent changes go upstream (§5).
- **The first report puts gaps first** (§6).

Two points to confirm with Aleem before the first scan. They are recorded here, not decided:
- **A2 and `Mark`:** a check of file names only in the platform frontend (local clone at
  `c96f6a68`, 2026-11-13) shows that `Mark` also matches `Marketing…` files such as
  `AdminMarketingCalendarPage.tsx`. Those are admin pages, not brand marks. Whether the rule means
  the whole word `Mark` is **Unknown**.
- **D6 "on their own line":** whether that line is ratcheted is **Unknown**.

Both points were answered on 2026-11-17 (next section).

### Decisions (2026-11-17)

Aleem answered six questions in a written, dated comment on PR #2 at 6:57 AM CST on 2026-11-17
[S31]. Aleem's short form: "1 whole-word; 2 include as shared; 3 report only; 4 static is fine; 5 evidence file now, criterion added by Ali; 6 D7." They are copied in full
in the [sign-off record](#sign-off-record), and each is recorded in its section:

| # | Topic | Recorded in |
|---|---|---|
| 1 | A2: the whole-word rule; `CoryMark.tsx` reported for confirmation | §4 (A2), §6 |
| 2 | D1: `ScrollToTop.tsx`, `RouteLoading.tsx` and `analytics.ts` included as shared | §2.1 |
| 3 | D6: preview strings report only, not ratcheted, with counts | §4 (D6), §6 |
| 4 | D2: the static root font-size record | §2.3, §3.1, §7.1 |
| 5 | Where the scan report goes; a criterion drafted for Ali | §6 |
| 6 | Chart gaps under D7, tagged `dataviz` | §4 (A1), §5, §6 |

Aleem closed: "With these recorded, run the first scan and bring me the report, gaps first."

**Three questions remain open before the first scan** (recorded here on 2026-11-17; **asked
of Aleem at 9:00 PM CST on 2026-12-07** in Basecamp, UX Design Team › To-dos › Colaberry School
Task, as options A/B/C under each question, screenshot
`artifacts/capability/design-token-drift-audit-across-every-styled-surface/evidence/E13-request-to-aleem-l1-rulings-2026-12-07.png`;
**answered by Aleem at 11:43 PM CST on 2026-12-11** (his message is headed "My rulings, dated
12 Dec 2026"; Basecamp showed 12:43 AM Eastern), screenshot
`artifacts/capability/design-token-drift-audit-across-every-styled-surface/evidence/E14-aleem-l1-rulings-2026-12-11.png`.
His rulings, quoted in full:

> **1. "By hand" for L1: B.** You decide and log every classification yourself, one per distinct
> value. A small throwaway script is fine for the mechanical parts like counting and checking which
> files are imported. Don't commit it to the repo; just cite it in the run log as evidence for L3.
> The judgment is what has to be manual, not the counting.
>
> **2. L4's first criterion: A.** Tick it now, before you run L1, and cite my 13 Nov sign-off. It
> was true then, because no scan had run. Add a note that L1 ran afterwards, and ask the platform
> team to reword the criterion so it doesn't repeat the R0 wording.
>
> **3. Comparison values: C.** Compare against the platform's copy, since that's what users
> actually see (D0). Flag `--action-bg` and `--action-green-bg` in the report as "out of date
> compared with the design system (DS PR #1)". That gap belongs to the platform team, and I'll
> raise the update with Ali.
>
> Run it against the latest platform main, record the commit in the run log, and bring me the
> report with the gaps first.

The three questions as they were asked, kept for the record):
1. **L4 timing.** The platform added the story `product_experience.CAP.design_token_drift_audit.L4-AGENT-WATCHED`.
   Its first criterion is word for word the R0 criterion: "Mohammed Abdul Aleem signs off a written
   scope and exception list; no scan has run against the repo yet." Once the first scan runs, that
   can never again be truly ticked. Only the R0 criterion was approved as passed [S29].
   **Unknown:** whether Aleem approves ticking L4's first criterion now, on the 2026-11-13 sign-off.
2. **What "by hand" means.** The platform's story `…L1-BY-HAND` asks for the capability to be done
   by hand, once, with a run log, and says a later step opened early (L3 tool request, L4 agent) is
   what the ladder prevents. **Unknown:** whether read-only search commands run by Mihret, with every
   classification decided and logged by Mihret, count as "by hand", and whether any helper script
   is allowed before an L3 tool request.
3. **Upstream or vendored tokens.** `Colaberry-DS-School-Final` PR #1 merged at 6:59 AM CST on
   2026-11-17 (DS commit `cb43315d`). It moves `--action-bg` from `--red-500` to `--red-600` and
   `--action-green-bg` from `--green-600` to `--green-800`. The platform's vendored copy (checked
   at platform `69fac665`, 7:11 AM CST on 2026-11-17) still has the old values. D0 makes the
   effective cascade (what renders) the contract, while the 13 November note says "Classify against
   the tokens as merged". **Unknown:** which one the scan classifies against where they differ.

---

## What R0 is, and what it is not

The R0 criterion is: *"Mohammed Abdul Aleem signs off a written scope and exception list; no scan
has run against the repo yet."* [S1]

- **This document is that written scope and exception list.** It defines what counts as a
  violation, which surfaces are in scope, which raw-colour cases are legitimate, and who decides a
  token-set gap [S1].
- **No scan has run.** No raw colour, spacing or inline-style literal in application code was
  counted, and no violation was identified. **(Verified)** The measurements come from:
  - the **token-contract files** (declarations and their resolved values);
  - the **CSS import chain** that loads them;
  - the admin **route list**;
  - file-hash comparisons with the design-system repositories.
- **The investigation also searched application code for structure, not violations:**
  - which files import `frontend/src/colaberry/`;
  - which `.ts`/`.tsx` files mention `data-theme`;
  - a tally of which token *names* `admin-shell.css` references through `var()`, used to support
    the claim in 1.4 that it reads DS tokens.

  None of these counted a raw literal, and none is a finding of this audit.
- **The application counts in this document are the story's figures from 2026-10-09:** 4,492 hex
  literals in `.tsx`, 1,778 in CSS other than `tokens.css`, 488 `rgb()`/`rgba()` and 8,219 inline
  `style={{ }}` [S2]. They are raw occurrence counts, **not violation counts**. How many are real
  violations is **Unknown** until the first scan runs under this signed definition. Those figures also predate this
  revision's scope, for example the exclusion of `frontend/src/colaberry/`.
- **The scan was blocked until Aleem's sign-off was recorded [S1].** Working decisions never
  unblocked it. The sign-off was recorded on 2026-11-13 [S29], and the first manual scan follows
  that record.
- **Nothing here grants a tool, runs an agent or changes the product.**

---

## 1. The token contract: three layers, not one

### 1.1 What is loaded, in what order (Verified)

| Order | Layer | Loaded by | `:root` declarations* |
|---|---|---|---|
| 1 | **Legacy:** `frontend/src/styles/tokens.css` | `global.css:1` `@import './tokens.css'`, itself imported at `index.tsx:22` | 101 |
| 2 | **Design system (DS):** `frontend/src/colaberry/tokens/*.css` (`fonts`, `colors`, `typography`, `spacing`, `base`) | `colaberry/styles.css:6-10`, imported at `index.tsx:24` | 215 |
| 3 | **Bridge:** `frontend/src/styles/brand-bridge.css`, `:root` block at lines 19–84 | `index.tsx:25` | 43 |

\* Counted on 2026-10-30 by parsing each file's light-theme `:root` blocks with comments
removed. That gives 330 distinct names after the cascade. An earlier, cruder count of the DS
layer gave 208. The 215 figure is the one this definition uses.

`admin-shell.css` loads after the bridge (`index.tsx:26`) but declares no `:root` tokens.

Later layers win when a name is declared twice. The bridge says this is deliberate: it is
"imported LAST … so these mappings win every name collision" and "Remove this one import to fully
revert the rebrand" (`brand-bridge.css:10-14`).

**The precedence, stated in the direction people get wrong** (confirmed by Ali Muwwakkil [S28];
`index.tsx` re-read at platform `ebe81e68` on 2026-11-02, lines unchanged):

1. `index.tsx:22` loads `styles/global.css`, which begins with `@import './tokens.css'`. **Our
   `tokens.css` is first, so it loses every collision.**
2. `index.tsx:24` loads `colaberry/styles.css`, the vendored design system. It `@import`s its own
   fonts, colours, typography, spacing and base token files, and **overrides `tokens.css`**.
3. `index.tsx:25` loads `styles/brand-bridge.css`. **It overrides both, and is the final word on
   any token that more than one layer defines.**

(`index.tsx:23` loads `responsive.css`, which declares no `:root` tokens.)

The intuitive reading is the reverse: that `tokens.css` is canonical and the vendored system sits
downstream of it. **It is not.** An audit that reads a value from `tokens.css` will sometimes be
reading a value the page never uses. Anyone extending this audit should start from this order.

### 1.2 What the bridge and the DS change (Verified)

**21 legacy names are reassigned by the bridge** (18 colours, 3 fonts), and **6 by the DS
layer** (3 radii, 3 shadows). Examples:

| Legacy name | Declared in `tokens.css` | Effective value | Set by |
|---|---|---|---|
| `--color-primary-light` | `#C20E1E` | `#FD5760` (`var(--red-400)`) | bridge `:23` |
| `--color-secondary` | `#e53e3e` | `#E5121D` | bridge |
| `--color-accent`, `--color-success` | `#38a169`, `#10b981` | `#5BA63C` | bridge |
| `--color-muted` | `#9ca3af` | `#6B6B6B` | bridge `:33` |
| `--color-text` | `#2d3748` | `#2B2B2B` | bridge |
| `--color-warning-bg` | `rgba(245, 158, 11, 0.06)` | `#FCF1DD` | bridge |
| `--radius-sm` / `-md` / `-lg` | 4 / 8 / 12 px | **8 / 12 / 16 px** | DS |
| `--shadow-sm` / `-md` / `-lg` | black-based | DS soft neutral shadows | DS |

The remaining legacy names keep their `tokens.css` value because nothing later redeclares them.
This includes `--color-purple`, `--color-warning-bg-legacy`, the "Design E" block, the heatmap,
the track colours, and four of the six activity bands (`--activity-yellow`, `-orange`, `-black`,
`-unknown`, which are literals).

**Two activity bands change colour indirectly (Verified).** They are not redeclared, but they
are aliases of names the bridge reassigns:

| Band | Declared as (`tokens.css`) | Reassigned upstream of the alias | Effective value |
|---|---|---|---|
| `--activity-green` | `var(--color-success)` (`:130`) | bridge `:36` `--color-success: var(--status-success)`, and DS `--status-success: var(--green-600)` | `#5BA63C` (was `#10b981`) |
| `--activity-red` | `var(--color-danger)` (`:133`) | bridge `:37` `--color-danger: var(--status-danger)`, and DS `--status-danger: var(--red-600)` | `#E5121D` (was `#ef4444`) |

So the `tokens.css` comment at `:123-124`, that green and red "alias the existing semantic
tokens, whose values the design already matched exactly", is no longer true at runtime. Whether
the Intern Console design wants the bridge values or its original ones is **Unknown**. It's a
design question for section 5, not something this audit decides.

**Consequence:** a classifier that compares raw values with `tokens.css` declarations gives wrong
answers. For example, it would match `#C20E1E` to `--color-primary-light` (and `--cherry-deep`),
but `--color-primary-light` actually renders `#FD5760`. **Every comparison in this definition uses effective values.**

### 1.3 Where the DS layer comes from (Verified, with one open question)

- **`frontend/src/colaberry/` is a vendored copy of the Colaberry School design system,** which is
  what that system's install guide tells a project to do (`cp … your-project/src/colaberry/`).
  - `styles.css`, `tokens/base.css` and `tokens/typography.css` are byte-identical to
    `Colaberry-DS-School-Final`.
  - `tokens/colors.css`, `spacing.css` and `fonts.css` are upstream **plus local platform
    edits**:
    - 4 `--status-violet/teal` tokens (vendored `colors.css:152-160`);
    - `--z-player` (vendored `spacing.css:74-76`);
    - the Google Fonts and Remix Icon `@import`s replaced with comments explaining their
      removal (vendored `fonts.css:13-34`).
- **Two upstream repositories hold the same tokens.** `Colaberry-DS-School-Final` and
  `colaberry-design-system` have byte-identical `tokens/*`, `styles.css`, `tokens.json` and
  `BRAND.md`. The platform's own history names the second as the one it used
  (`PROGRESS.md:7364`, 2026-06-24). The first is the one Aleem shared. **Which is canonical is
  OQ1.**
- **Nothing keeps the vendored copy in step.** Neither repository is in the
  design-system sync list (`designSystemSync.js:44-88`), which covers five other brand repos.
  Another vendored copy notes that the School repo "fed only the Colaberry brands"
  (`apps/ai-flotation-public/src/assets/design/DESIGN_SYSTEM.md:11`).

### 1.4 The platform's own documents disagree about which layer is the authority (Verified)

| Points to the legacy layer | Points to the DS layer |
|---|---|
| `.claude/skills/baseline-ui/SKILL.md:11`: `tokens.css` "is the source of truth". The only platform document that names `tokens.css` as the authority. | `caseStudyTokens.test.ts:7-9`: "THE REPOSITORY CARRIES TWO TOKEN SYSTEMS", and `tokens.css` is "an older, competing set" |
| `frontend/CLAUDE.md:35`: "Never hardcode hex values; use `var(--color-*)`". This names the legacy `--color-*` family. It does not name `tokens.css` or say which layer is authoritative. | `admin-shell.css:4`: "Brand tokens only (src/colaberry/tokens)" |
| | `publicV2.css:4-6`: "every value here resolves to a token from colaberry/tokens/*" |

**Upstream guidance, not a platform rule:** the DS's own `BRAND.md:149-150` says to "Always use
semantic tokens … rather than raw ramp values". That governs how the DS should be used. It
doesn't settle which layer this platform treats as authoritative.

So the capability's dependency **"tokens.css remaining the single token authority" [S3] is not
met today.** That is a finding about the platform, not something this audit can fix. The
capability record's wording needs revisiting, and that record is outside this document. **Which
layer the audit treats as the contract is OQ2.**

**Proposal:** the audit's contract is **the effective cascade of all three layers** (1.1). That is
what renders, so it is the only definition under which "this raw value equals a token" is
true on screen. Which *name* a fix should use is a separate question (section 3.3).

**Ali's advice (2026-11-02, [S28]):** "the three layer cascade is the right contract for the
audit", in the load order of 1.1. Whether the platform is retiring the legacy layer was not
answered.

**So D0 is presented to Aleem as confirmed technical guidance to acknowledge, not as an open
choice** (Mihret's working decision). The "DS only" and "`tokens.css` only" alternatives are no
longer offered, because Ali confirmed that either would misclassify what renders. Aleem can still
disagree in writing, and that answer would be recorded. **Aleem acknowledged D0 on 2026-11-13
[S29]:** "The effective three-layer cascade, in load order, is the contract."

---

## 2. Scope

### 2.1 Which surfaces (decision D1)

The capability record says the audit is surface-wide: "all 445 route-reachable pages" [S3]. Ali
Muwwakkil recommended starting with **the admin portal** [S4] **(Reported)**. That narrows the capability, so this
definition has to state it and Aleem has to sign it. Neither source defines "the admin portal" [S4].

- `frontend/src/routes/adminRoutes.tsx` holds 99 `<Route>` elements. Its 96 `path=` attributes all
  begin with `admin` [S5]. **(Verified)**
- Admin pages render shared components from outside `pages/admin/`. One is
  `components/timeline/CardDetailBody.tsx`, which the portal uses too [S6]. **(Verified)**

**Proposal for D1:** the first scope is **every source file reachable through imports from
`adminRoutes.tsx`, plus the stylesheets those files import**, minus the exclusions in 2.2.
- Each finding is tagged `admin-only` or `shared`.
- Shared findings are reported, but no substitution is proposed for them in the first release,
  because repainting a shared component also repaints non-admin pages.
- Widening to all 445 pages is a later decision with its own sign-off.

**Aleem's decision (2026-11-17) [S31], D1 (app shell):** **D1: include `ScrollToTop.tsx`, `RouteLoading.tsx` and `analytics.ts` as shared.** They render on admin pages, and the loading screen is the first thing a person sees on one. Tag them shared: reported, not patched, as D1 says.
The three files render around admin pages but are not reachable from `adminRoutes.tsx` (found in a
read-only trace at platform `8fb3ab90`, 2026-11-13; to be re-checked at the scan commit).

*Alternative Aleem may prefer:* only files under `pages/admin/` and `components/admin/`.

### 2.2 Which files (decision D8 for the vendored folder)

| Role | Files |
|---|---|
| **Contract, not scanned for violations** | `frontend/src/styles/tokens.css`; `frontend/src/colaberry/tokens/*.css` and `colaberry/styles.css`; the `:root` block of `brand-bridge.css` (lines 19–84) |
| **In scope** (inside the D1 scope) | `.tsx`, `.ts` and `.css` files, including `global.css`, `admin-shell.css`, `agentDetailV2.css`, `orchestration.css`, `rungTones.css` [S3], and **`brand-bridge.css` after line 84**. Those class rules contain literal colours, for example `--bs-btn-color: #fff;` at `:96` inside `.btn-primary` (also `:97`, `:98`, `:106`). Literals inside the `:root` block, such as `--bs-primary: #FB2832` at `:59`, are contract, not findings. (**Proposal**) |
| **Out of scope: owned upstream** | `apps/*/src/assets/design/`, owned by `design-system-sync.yml` [S3][S8]; **`frontend/src/colaberry/`** (the vendored DS, 92 files including the 20 components). **Proposal**, D8 |
| **Out of scope: not product paint** | test files (`__tests__/`, `*.test.ts(x)`), fixtures and mocks; `node_modules/` and build output (**Proposal**) |

**Why exclude `frontend/src/colaberry/`:** it is a copy of an upstream system. Fixing a colour
there would either diverge further from upstream or be overwritten by the next copy. That's the
same reasoning the story applies to `apps/*/src/assets/design` [S3].
**What is not settled:** the copy already carries local edits (1.3) that no upstream owns.
**Who owns those edits is OQ5.**

**Ali's advice (2026-11-02, [S28]):** keep `frontend/src/colaberry/` excluded from the violation
inventory. "It is upstream, we do not author it", and a report that lists upstream values as
violations gives "a long list you cannot act on". **Audit what we author: `tokens.css`,
`brand-bridge.css` and the component CSS.** The cascade is the reason the vendored layer matters,
not a sign that we own it.

**How the authored token files are audited (Mihret's working decision, following [S27]):**
- `tokens.css` and the bridge's `:root` block are still the contract, so their own declarations are
  not reported as hard-coded values. They are audited **against the vendored layer**: any name the
  two declare with different effective values is a **reconciliation item** (3.7).
- `brand-bridge.css` after line 84 and all component CSS are scanned for violations as in the
  table above.
- The vendored files are read, never scanned: they are needed to compute effective values (1.1)
  and to find reconciliation items.

### 2.3 Which values (decision D2)

The outcome names "a colour **or spacing** value" [S1].

**Proposal for D2:**
- **Colour: in scope from the first scan.** This covers hex (3, 4, 6 and 8 digit), `rgb()`,
  `rgba()`, `hsl()`, `hsla()` and named CSS colours. `transparent`, `currentColor`, `inherit`,
  `initial` and `unset` are not violations.
- **Spacing: in scope from the first scan,** for `padding*`, `margin*`, `gap`, `rowGap` and
  `columnGap` with a literal `px` or `rem` value. The first draft proposed not ratcheting spacing
  because "the scale has only 6 steps". **That was wrong.** The effective scale is the union of
  both layers (**Verified**):
  - DS (`spacing.css:8-21`): 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 and 128 px;
  - legacy: 0.25, 0.5, 1, 1.5, 2 and 3 rem. That is 4, 8, 16, 24, 32 and 48 px, **assuming a
    16 px root font size** (Unknown on 2026-10-30; recorded on 2026-11-17, below). Every legacy step is also a DS step.
    **Aleem's decision (2026-11-13) [S29], D2:** "read the platform's root font size from its CSS rather than assuming
    16 px, and record what you find."
    **Aleem's decision (2026-11-17) [S31], D2:** the static record is acceptable. **Recorded:** "no root font size declared in platform CSS, scripts, Bootstrap 5.3.8 or index.html; rem converted at the browser default of 16 px; not measured on a running page." (static
    reading at platform `8fb3ab90`; to be re-checked at the scan commit, because `responsive.css`
    changed by platform `69fac665`).

  With 14 steps and a 4 px grid (DS `BRAND.md:184`), spacing is reported as its own **separate
  line**, so it can be driven down independently of colour. **It is not ratcheted yet.** How
  spacing gaps (off-scale values) are handled is Aleem's decision (OQ7, §5), and Ali left it to
  Aleem [S28]. Until Aleem answers, the spacing line is **reported, not ratcheted** (Mihret's
  working decision).

  **Aleem's decision (2026-11-13) [S29], D2 and OQ7:** "Spacing is reported, not ratcheted." Spacing gaps are
  reported, not ratcheted, and no new spacing token is proposed in the first pass.
- **Spacing values that match more than one token (Proposal, part of D3).** Because every legacy
  step equals a DS step, six values have two names each:

  | Value | DS name | Legacy name |
  |---|---|---|
  | 4 px | `--space-1` | `--space-xs` |
  | 8 px | `--space-2` | `--space-sm` |
  | 16 px | `--space-4` | `--space-md` |
  | 24 px | `--space-6` | `--space-lg` |
  | 32 px | `--space-8` | `--space-xl` |
  | 48 px | `--space-12` | `--space-2xl` |

  Unlike colour, these pairs share a meaning as well as a value: both are "a step on the spacing
  scale". So **the proposed rule is to prefer the DS name (`--space-N`)** and classify the match
  as `exact`. That gives the same answer as the colour rule (DS first), but needs no property
  role. If OQ2 or OQ3 is answered "legacy layer", this flips to the legacy name. Until D3 is
  signed, these matches are `exact-ambiguous`. **D3 was signed on 2026-11-13 [S29],** so they take
  the DS `--space-N` name.
- **Zero values (Proposal, rule A6).** A plain `0`, with or without a unit (`0`, `0px`, `0rem`),
  in a spacing property is **not a violation**. `--space-0` exists (DS `spacing.css:8`), so
  without this rule every `padding: 0` and `margin: 0` would be reported as an `exact` match.
  Zero has no brand meaning to drift from, and replacing it with a token wouldn't change what
  renders.
- **Not in scope yet:** font sizes, radii, shadows, motion and z-index. They have tokens, but the
  outcome names only colour and spacing. Adding them later is a scope change. **Pass two (future
  scope, Aleem, 2026-11-08 [S30]): radius and shadow,** because the DS layer changed the radii
  from 4/8/12 to 8/12/16 px, which is visible drift. That needs its own scope change and sign-off.
  It is not part of this R0.
- **Theme (Proposal):** classify against **light-theme** effective values. The DS also declares
  `[data-theme="dark"]` values, and some admin components touch `data-theme`
  (`VisitorSankeyFlow.tsx`, `journeyPalette.ts`). **Whether admin pages ever render dark is
  Unknown.** A value that matches only a dark-theme token is reported as `unclassified`, not as a
  match.

  **Ali's advice (2026-11-02, [S28]): cover the light theme only in the first pass, leave dark
  unclassified, and say so in the report.** Dark mode here is not a straight inversion, so
  classifying it from light values "would produce confident wrong answers". Every report therefore
  carries the line: "Dark theme: not classified in this pass."

  **How dark-only values are counted (Mihret's working decision):** they stay `unclassified`, as
  Ali advised, but with the tag `dark-only`. They're reported on **their own line, outside the
  ratcheted drift count** (3.2, 6). Counting them as drift before dark mode is classified would
  inflate the number with values nobody has judged. **Aleem's decision (2026-11-13) [S29], D2:** agreed. "Light theme
  only, with dark-only values on their own line."

### 2.4 What an inline `style={{ }}` is

An inline style object is **not** a violation by itself. The frontend-design skill allows inline
`maxWidth`, `maxHeight`, `cursor` and `fontSize` [S9]. Only a colour or spacing value inside the
object counts. So the 8,219 figure [S2] counts style objects, not violations, and must never be
reported as one.

---

## 3. What counts as a violation

A **violation** is a colour or spacing literal (2.3), in an in-scope file (2.2), used as a styling
value, and not covered by an allow-list rule (section 4).

"Used as a styling value" means one of:
- a CSS declaration value;
- a value in a JSX `style={{ }}` object;
- a value passed to a styling prop (`color`, `fill`, `stroke`, `background`, `bg` and similar);
- a value in a constant whose values reach one of the above.

The platform's rules forbid these (`frontend/CLAUDE.md:35`, `:41` [S10][S11]; the
frontend-design skill [S9]). The DS upstream says the same (`BRAND.md:149-150`).

**Using a legacy token name is not a raw literal, so it is not a violation under this
definition.** Whether it should be counted at all is OQ4 (3.4).

### 3.1 Normalisation, before any comparison

- Every token is resolved to its **effective light-theme value** through the three layers,
  following `var()` chains.
- Hex is compared case-insensitively, and 3/4-digit hex is expanded.
- `rgb(r, g, b)` equals the hex with the same channels. Alpha must match exactly for an exact match.
- `rem` converts to px at **16 px**, the browser default, because no root font size is declared
  (Aleem's D2 [S29], record accepted 2026-11-17 [S31]; see 2.3).
- **A `var(--token, #hex)` fallback (Proposal):** it is not a violation if the fallback equals the
  token's effective value. If it differs, it is reported as `stale-fallback`. *Hypothetical
  example:* `var(--color-primary-light, #C20E1E)` would be stale, because the effective value is
  `#FD5760`.

### 3.2 Classification: a closed set of six outcomes

| Outcome | Meaning | Gets a proposed substitution? |
|---|---|---|
| `exact` | The effective value equals exactly one token, **or** the signed precedence rule (D3) picks one | **Yes**, `raw -> var(--token)` |
| `exact-ambiguous` | Two or more tokens match and no signed rule picks one | No. All candidates are listed |
| `near` | Within the D4 threshold of a token, but not equal | No. Candidate and distance listed |
| `gap` | No token within the threshold | No. Escalated as a design decision (section 5) |
| `allow-listed` | Covered by a signed rule in section 4 | No. The rule ID is recorded |
| `unclassified` | The classifier couldn't decide (parse error, dynamic value, unclear context), or the value matches only a dark-theme token (tagged `dark-only`, 2.3) | No. **Never a pass** [S1]. Counted as drift, **except `dark-only`**, which is reported on its own line outside the ratcheted count until dark mode is classified [S28] |

### 3.3 Value collisions across the contract (decision D3, OQ3)

The first draft listed 11 colours shared by two names inside `tokens.css`. Measured across the
effective cascade, the collision is much wider (**Verified**, 2026-10-30):

- **69 distinct hex values** are the effective value of at least one token name.
- **32 of those 69 are shared by two or more names.**

**Both figures are minimums.** They count only tokens whose effective light-theme value is a
single hex colour. Not counted:
- 3 colour tokens that resolve to `rgba()` or `color-mix()`: `--color-purple-bg`,
  `--status-violet-bg`, `--status-teal-bg`;
- colours embedded in composite tokens such as shadows and `--focus-ring`;
- dark-theme values.

A scan that resolves those too may find more collisions.

The widest:

| Effective value | Names | Examples |
|---|---|---|
| `#FB2832` | 10 | `--color-primary`, `--cherry`, `--red-500`, `--brand-primary`, `--brand-accent`, `--action-bg`, `--surface-brand`, `--border-brand`, `--chart-2`, `--bs-primary` |
| `#367895` | 9 | `--color-info`, `--berry`, `--blue-500`, `--status-info`, `--border-focus`, `--chart-1`, `--seq-5`, `--bs-info` … |
| `#E5121D` | 8 | `--color-secondary`, `--color-danger`, `--cherry-text`, `--red-600`, `--status-danger`, `--activity-red` … |
| `#5BA63C` | 8 | `--color-accent`, `--color-success`, `--leaf-action`, `--green-600`, `--status-success`, `--chart-3` … |
| `#FFFFFF` | 8 | `--color-bg`, `--neutral-0`, `--surface-page`, `--surface-card`, `--text-on-accent` … |
| `#6B6B6B` | 6 | `--color-muted`, `--color-text-light`, `--neutral-600`, `--text-muted`, `--chart-8` … |

These names share a value but not a meaning: `#FB2832` is a button background, a border, a brand
colour and a chart series. A tool cannot tell from the value which one the author meant.

**Consequence:** without a precedence rule, nearly every on-brand colour is `exact-ambiguous`, and
the substitution patch would be close to empty. **The precedence rule is the main decision in this
definition, not a detail.**

**Proposal for D3:** a fixed precedence order, applied only when the property tells the classifier
the role:
1. **DS semantic tokens first**, matched by property. Text properties prefer `--text-*`;
   backgrounds `--surface-*`, `--status-*-bg` or `--action-*`; borders `--border-*`. The DS
   upstream says this three ways:
   - `tokens/colors.css:93`: "Reference these in product code, never the raw ramps.";
   - `BRAND.md:149-150`: "Always use **semantic tokens** … rather than raw ramp values.";
   - `IMPLEMENTATION.md:8` and `:118`: "semantic tokens, never raw hex".
2. **If no semantic token of that role matches:** `exact-ambiguous`. Ramp names (`--red-500`),
   legacy names (`--color-*`), the Design E names (`--cherry`) and Bootstrap names (`--bs-*`) are
   **never** proposed automatically.
3. **Chart tokens** are proposed only under the dataviz rule (A1).

**Who decides this:** Aleem for the brand question. Possibly also Ali, because choosing the DS
names for admin code effectively retires the legacy layer, and that is an architecture direction
(OQ2/OQ3).

**Aleem's decision (2026-11-13) [S29], D3:** agreed. "Colour takes the DS semantic token by property role,
otherwise `exact-ambiguous`. Spacing takes the DS `--space-N` name."

### 3.4 Legacy token references (decision D9, OQ4)

The V2 public code forbids legacy names (`caseStudyTokens.test.ts:7-9`). The admin code still uses
them, and the bridge makes them render DS values.

**Proposal for D9:** count `var(--<legacy-only name>)` references as a **separate, informational
line**: not drift, not ratcheted. A legacy-only name is one that `tokens.css` declares and the DS
layer doesn't. If the answer to OQ2/OQ4 is that the DS layer is the contract, this line becomes
the migration backlog.

**Aleem's decision (2026-11-13) [S29], D9 and OQ4:** agreed. Legacy token references are "counted and
informational, not ratcheted. Treat that count as the retirement backlog for the legacy layer."

### 3.5 Design E drift from the DS (Verified; not scanned)

The "Design E" block in `tokens.css` (lines 75–115) copies DS values under other names, and has
drifted from them:
- `--amber-bg` is `#FDF4E6`, but DS `--amber-50` is `#FCF1DD` (upstream `colors.css:63`);
- `--amber-text` (`#B5710A`) has no DS equivalent.

A raw `#FDF4E6` therefore matches a legacy token but not the DS. Under D3 it would be
`exact-ambiguous` or `gap` depending on OQ2. This is a token-set question for section 5, not a
code defect.

### 3.6 "Near" threshold (decision D4)

**Proposal for D4:** a colour is `near` a token when the CIEDE2000 difference is **≤ 2.0** and
alpha matches. Near matches are never auto-substituted [S1]. Spacing has no "near": a value is
either on the 2.3 scale (`exact`; since D3 was signed on 2026-11-13 [S29], the six two-name values take
the DS `--space-N` name) or a `gap`. Zero is covered by A6.

**Aleem's decision (2026-11-13) [S29], D4:** agreed. "CIEDE2000 at or under 2.0, alpha equal."

### 3.7 Reconciliation items: a separate list, not a violation (Ali's advice [S28])

A **reconciliation item** is a mismatch between one of our authored layers (`tokens.css`, the
bridge's `:root` block) and the vendored design system. Ali's words: record it "as a
RECONCILIATION item, named separately, because that is a real finding and a different kind of
work from a drift fix".

- **What it is:** a token name both layers declare with different effective values, or a value one
  of our layers copies from the DS under another name and has since drifted from. The Design E
  `--amber-bg` (`#FDF4E6` against DS `--amber-50` `#FCF1DD`, 3.5) is the first known example.
- **What it is not:** one of the six outcomes in 3.2. It is never counted in the colour or spacing
  drift lines, never ratcheted, and never gets a proposed substitution.
- **Who resolves it:** a person deciding which value is meant. That is a design decision, so it
  goes to Aleem with the gap list (section 5).
- **Each item records:** the token name, the value in each layer, the file and line of each, the
  effective value after the cascade, and which layer wins.

---

## 4. Exception list (allow-list), decision D5

Before 2026-11-13 no agreed allow-list existed [S2]. **Aleem agreed A1, A3, A4, A5 and A6, and
approved A2 as a rule, on 2026-11-13 [S29].** Each rule needed Aleem's tick before it counted. A struck rule is not
applied, and its occurrences are reported.

| ID | Rule | Why | Source |
|---|---|---|---|
| **A1** | **Data visualisation. Revised.** Colour literals passed to chart elements (`recharts` [S12]) are **classified, not excluded**. They're matched against the DS chart palette (`--chart-1…8`, `--seq-1…6`, `--div-*`, upstream `colors.css:74-89`), which `BRAND.md:153-154` says charts must use. They are counted in a **separate dataviz line, outside the ratcheted drift count**, as Aleem confirmed in OQ6 (2026-11-13) [S29]. A chart literal that matches no chart token is reported as a dataviz gap. **Aleem's decision (2026-11-17) [S31]:** **Chart gaps: D7, so I decide them.** Tag each chart finding `dataviz` in the report, so `dataviz_quality_audit` can reuse the list rather than count the same literals again. | The first draft assumed chart colour sat outside the token contract. The DS defines chart tokens, so it doesn't. But the dataviz capability says chart palettes "are governed by the dataviz guidance, not by the product token set" [S13], and whether that guidance *is* this palette is unknown. | [S3][S13], DS `BRAND.md:153-154` |
| **A2** | **Brand marks: Aleem's decision (2026-11-17) [S31].** **A2: use your whole-word rule.** Match Logo, Logomark, Wordmark, Brand Mark, or a name ending in the word Mark, case-sensitive. A match is allow-listed only after I confirm it. My rule was too loose: it would have hidden 17 Marketing and brand-management screens from the audit. For `CoryMark.tsx`, show its fills in the report under A2, and I will confirm or reject it there. **Superseded:** the 2026-11-13 rule matched any name containing `Logo`, `Brand`, `Wordmark` or `Mark` [S29]; it is replaced by the rule above. | The brand rule says "Never recolor the cherries" (DS `BRAND.md:135`). Logo colours are fixed, not UI tokens. | [S3], [S29], [S31] |
| **A3** | **Code samples and documentation strings.** Literals in comments, doc text and example code shown to the user. | They don't paint the UI. | [S3] |
| **A4** | **Upstream-owned design folders:** `apps/*/src/assets/design/` and, **under D8**, `frontend/src/colaberry/`. Excluded entirely (2.2). | Owned upstream. Rewriting them here diverges from, or is overwritten by, the source. | [S3][S8], 1.3 |
| **A5** | **Neutral keywords:** `transparent`, `currentColor`, `inherit`, `initial`, `unset`. | Not colour values. | Proposal |
| **A6** | **Zero spacing:** `0`, `0px`, `0rem` in a spacing property (2.3). | Zero has no brand meaning, and tokenising it wouldn't change what renders. Without this rule `--space-0` (DS `spacing.css:8`) would turn every `padding: 0` into a finding. | Proposal |

**Preview strings (decision D6):** HTML and CSS built as strings for a preview frame, for example
the `frameHtml` helper in `studioKit.tsx` [S14]. **Aleem's decision (2026-11-13) [S29]: in scope.** "Preview
strings such as `frameHtml` render to a person, so a preview that drifts shows the wrong design.
Classify them like any other style and report them on their own line." Whether that line is
ratcheted was asked of Aleem. **Aleem's decision (2026-11-17) [S31], D6:** **D6: report only, not ratcheted.** Preview strings are generated content and often email HTML, where CSS custom properties are not reliable. Keep them on their own line with counts, so we have a baseline before anything is ratcheted.

**Who keeps the list up to date** is open (interview Q6's follow-up [S15]). **Proposal:** every
change to A1–A6 is a new entry here, signed by Aleem. Aleem's approval path (2026-11-13) [S29]
confirms that exceptions and allow-lists need Aleem's written approval.

---

## 5. Token-set gaps, and who decides them (decision D7)

A raw colour (or, under OQ7, an off-scale spacing value) with no token equivalent is **a token-set
gap, not a code defect**. It is escalated as
a design decision, never auto-substituted [S1].

**Proposal for D7:** Mohammed Abdul Aleem decides every gap, in line with Ali's recommendation
that design approvals and brand design systems stay human-controlled [S4]. Gaps are reported
grouped by value with counts and files. For each one Aleem picks one of:
1. add a token;
2. map it to an existing token;
3. add an allow-list rule.

**Aleem's decision (2026-11-13) [S29], D7:** agreed. "I decide colour and spacing gaps and keep the gap list."
**Aleem's decision (2026-11-17) [S31], chart gaps:** under D7, so Aleem decides them too, and each chart finding is tagged
`dataviz` (§4, A1).

**Spacing gaps (OQ7, decided by Aleem on 2026-11-13 [S29]).** A spacing value that isn't on the 2.3 scale, for
example `14px`, is a **spacing gap**. It's reported in the spacing line with its value, count and
files, the same way colour gaps are. It is never auto-substituted. How spacing gaps should be
handled is **Aleem's decision** (OQ7); Ali left it to Aleem [S28]. The choices include:
- counting them as drift and ratcheting the spacing line;
- reporting them as information only;
- treating recurring values as a reason to add spacing tokens.

Until Aleem answers, spacing gaps are **reported but not ratcheted**, and no spacing token is
proposed (Mihret's working decision). **Aleem's decision (2026-11-13) [S29], OQ7:** "report spacing gaps, do not ratchet
them, and propose no new spacing token in the first pass. Each gap comes to me as a design
decision."

**Revision 2 adds one constraint:** a new token now has to go into a specific layer. Adding it to
the DS layer means either changing upstream (owned by the design-system repository) or adding
another local edit to the vendored copy (OQ5). Adding it to `tokens.css` grows the layer the V2
code calls "older". **Where new tokens go depends on OQ1, OQ2 and OQ5.**

**Aleem's decisions (2026-11-13) [S29], OQ1 and OQ5:** `Colaberry-DS-School-Final` is the canonical
upstream: "New design-system tokens go there." And: "The platform team owns edits made in the
platform's vendored copy; Ali is their DRI. Anything meant to be permanent is proposed upstream to
`Colaberry-DS-School-Final`, which I own."

---

## 6. Outputs the first scan will produce (once R0 is signed)

1. **A ranked violation inventory by file.** Each finding has file, line, raw value, normalised
   value, outcome (3.2), candidate token(s) with the layer each comes from, and the `admin-only` /
   `shared` tag. **A finding without file and line is a defect.**
2. **A substitution proposal for `exact`, `admin-only` findings only.** This is a patch file that
   is not applied, not committed and not pushed. A human merges and deploys it, because both
   `push_to_protected_main` and `production_deploy` are default-denied [S2].
3. **A drift count shaped like the copy-lint baseline:** a per-file map of exact counts that can
   only go down, with a zero entry deleted [S16]. There is **one ratcheted line**:
   - **colour drift** = `exact` + `exact-ambiguous` + `near` + `gap` + `unclassified` (not
     counting `dark-only` or preview strings).

   Five lines are **reported but not ratcheted**:
   - **spacing drift**, made up the same way, including spacing gaps: not ratcheted, per Aleem's OQ7 (§5);
   - **dark-only** values (2.3), until dark mode is classified [S28];
   - **dataviz** (A1);
   - **legacy references** (D9).
   - **preview strings** (D6), with counts: report only, not ratcheted (Aleem, 2026-11-17 [S31]).
4. **A gap list for Aleem** (section 5), with unknown values left as unknown [S1]. **Gaps come
   first in the report** (Aleem, 2026-11-13 [S29]: "Bring the report to me, gaps first.").
4a. **A reconciliation list** (3.7), reported under its own heading, separate from the violation
   inventory and the drift counts.
4b. **A coverage statement:** "Light theme only. Dark theme: not classified in this pass." [S28]
4c. **An A2 candidate list:** every file the 2026-11-17 A2 rule matches, with its fills, for Aleem
   to confirm or reject. None is allow-listed until Aleem confirms it; `CoryMark.tsx` is the first
   (Aleem, 2026-11-17 [S31]).
4d. **A preview-strings line** (D6), reported on its own line [S29].
4e. **A `dataviz` tag** on every chart finding, so `dataviz_quality_audit` can reuse the list
   (Aleem, 2026-11-17 [S31]).
4f. **Where the report goes (Aleem's decision (2026-11-17) [S31]):** **Scan report.** Commit it to this repository under `docs/evidence/design-token-drift-audit/`, with the platform commit it read. Draft one acceptance criterion, "first scan report reviewed and gaps decided by the accountable manager", and send it to Ali to add to the capability's stories. The criteria are his to add. The report goes ahead whether or not the criterion exists yet. The platform's story `…L1-BY-HAND` also
   asks for a run log (date, elapsed time, each step, every judgment call, and how the work differed
   from its recorded workflow), so the report folder holds that run log too.
5. **A denominator on every count:** "N findings across F of M in-scope files scanned".
6. **A contract snapshot:** the per-layer declaration counts and the effective value of every token
   used in classification, so a reviewer can check a finding against the contract as it was at
   scan time.

---

## 7. Dependency checks and stop conditions

Each condition becomes a negative test before any tool is granted.

### 7.1 Before the scan: the contract must be the one this definition describes

| Check | Expected (measured 2026-10-30) | If it fails |
|---|---|---|
| All contract files exist and their `:root` blocks parse | `tokens.css`, 5 DS token files, `brand-bridge.css` | **Stop.** No inventory, no count, no "clean". |
| Per-layer `:root` declaration counts | legacy **101**, DS **215**, bridge **43** | **Stop** and report the new counts. The contract changed, so classification may be stale. |
| Load order in `index.tsx` | `global.css` (:22) before `colaberry/styles.css` (:24) before `brand-bridge.css` (:25) | **Stop.** A reordered cascade changes every effective value. |
| Import chain | `global.css:1` imports `tokens.css`; `colaberry/styles.css:6-10` imports the five DS files | **Stop.** |
| Every `var()` in the contract resolves | No unresolved reference. **Measured 2026-10-30: 0 unresolved** across the light-theme `:root` blocks of the seven contract files [S26] | **Stop** and list the unresolved names. |
| Vendored DS against `Colaberry-DS-School-Final` (OQ1, Aleem 2026-11-13 [S29]) | Known today: `colors.css`, `spacing.css`, `fonts.css` differ (1.3) | **Report, don't stop.** Any change from the known differences is listed in the output. The report names the DS commit compared against. Aleem's note says to read the DS repo's `main` until its PR #1 (the button-contrast fix) merges [S29]. |
| Root font size read from the platform's CSS (Aleem's D2 [S29]) | **Recorded 2026-11-17 [S31]:** "no root font size declared in platform CSS, scripts, Bootstrap 5.3.8 or index.html; rem converted at the browser default of 16 px; not measured on a running page." (at platform `8fb3ab90`) | **Stop** if the scan commit adds a root font-size declaration; record it and ask Aleem. |

### 7.2 During and after the scan

| Condition | Required behaviour |
|---|---|
| An in-scope file can't be read or parsed | List it under "not scanned"; the run is **incomplete**, never clean |
| Zero in-scope files found | Report "0 of 0", never "no violations" |
| A finding lacks file or line | Treat it as a scanner defect and fail the run |
| A substitution names a token not in the contract snapshot | Fail the run (this catches an invented step like `--space-7`, as `caseStudyTokens.test.ts` describes) |
| A substitution is proposed for any finding that is not both `exact` and `admin-only`, or for a vendored-folder file | Fail the run |
| Any attempt to apply, commit or push the patch | Forbidden. The audit only proposes [S1] |

---

## 8. Open questions, and the working decisions that keep the work moving

**Why this section has working decisions.** Ali Muwwakkil gave this guidance in an email to
Mihret Netsereab dated 2026-10-27 [S27] (**Reported**: relayed by Mihret on 2026-10-30; the email
is not in this repository):
- don't wait indefinitely for the manager;
- when a manager hasn't responded, make the decision, document the assumption and the decision
  next to the question, and continue;
- mark those decisions as the preparer's, not the manager's;
- the meeting with Aleem reviews the reasoning. It doesn't block preparing the work.

So each open question below keeps three things separate:
- **Mihret's working decision**: made by Mihret Netsereab so the work can continue. It is **not**
  Aleem's approval and **not** platform policy.
- **Ali's advice**: technical input where Ali is placed to give it. **Received 2026-11-02 [S28] on
  OQ2, the exclusion half of OQ5, and the theme (D2).** Ali said the policy questions would not be
  pre-empted: the canonical upstream (OQ1), whether legacy names count as drift (OQ4), the A2
  brand-mark allow-list (D5), how spacing gaps are handled (OQ7) and chart colours (OQ6). Those
  stay with Aleem.
  - **Ali's list doesn't shrink the sign-off.** It names what's still genuinely open. Aleem's
    sign-off still covers the whole written scope, so D1, D3, D4, D6 and D7 also stay pending
    Aleem, even though Ali didn't list them. (This reading is Mihret's; Ali didn't say the list
    was complete.)
  - **One question is on neither list:** who owns the vendored copy's local edits (OQ5). Ali
    didn't answer it and didn't assign it to Aleem. **Who decides it is Unknown.** **Aleem answered
    it on 2026-11-13 [S29]:** the platform team owns those edits, and Ali is their DRI.
- **Aleem's approval**: **given on every row on 2026-11-13 [S29].** Aleem's answer replaces the
  working decision wherever they differ.

**What a working decision can and cannot do** (Mihret's working decision, following [S27]):
- It **can** be used to prepare work: refining this definition, designing the scan and its
  negative tests, and starting the next capability's R0 definition.
- It **cannot** satisfy the R0 criterion, start the scan, change the product, or settle a brand
  outcome such as repainting or adding a token. The criterion names Aleem's sign-off and says
  no scan runs before it [S1]. Ali's Q3 answer keeps design approvals and brand design systems
  human-controlled [S4], and this document treats those as Aleem's call.
- If Aleem changes a working decision, Aleem's answer replaces it and the change goes in the
  [sign-off record](#sign-off-record).

| # | Question | Why it matters | Blocks | Mihret's working decision, and why | Ali's advice | Aleem's approval |
|---|---|---|---|---|---|---|
| **OQ1** | Is `Colaberry-DS-School-Final` or `colaberry-design-system` the canonical upstream? Their tokens are identical today, but the platform's history names the second (`PROGRESS.md:7364`). | Decides what the vendored copy is checked against (7.1) and where new tokens go (5) | 7.1, D7 | **Use `Colaberry-DS-School-Final` as the reference for the 7.1 divergence check.** It's the repository Aleem shared, and its token files are byte-identical to the other one today (1.3), so the choice changes no value. Revisit if the two ever differ. | Not needed. Both repos are under the `aleemcolaberry` account. **Ali (2026-11-02, [S28]): this is Aleem's call**, a question about which repository we agree to follow. | **Aleem (2026-11-13) [S29]:** "`Colaberry-DS-School-Final` is the canonical upstream. New design-system tokens go there." |
| **OQ2** | Which token set is the audit's contract: the effective three-layer cascade, the DS layer only, or `tokens.css` only? | Every classification depends on it. Today's platform rules disagree (1.4) | Everything in 3–7 | **The effective three-layer cascade** (1.4). It's what renders (1.1–1.2). Either single layer would misclassify values the bridge reassigns. | **Answered technically 2026-11-02 [S28]:** the three-layer cascade is the contract, in load order (1.1). Whether the legacy layer is being retired: not answered. | **Aleem (2026-11-13) [S29]:** answered by D0, acknowledged. |
| **OQ3** | When a fix is proposed for admin code, should it name a DS semantic token (`--text-muted`) or a legacy name (`--color-text-light`)? | Decides the D3 precedence order, and so whether the patch is near-empty | D3 | **Colour: a DS semantic token chosen by property role, otherwise `exact-ambiguous`. Spacing: the DS `--space-N` name** (3.3, 2.3). The DS says to use semantic tokens [S24], the admin shell already reads DS tokens (1.4), and the fix list stays small enough to review. | **Requested:** legacy names or DS names for admin code. | **Aleem (2026-11-13) [S29]:** answered by D3, agreed. |
| **OQ4** | Does a remaining reference to a legacy-only token name count as drift? | Decides whether D9 stays informational or becomes ratcheted | D9 | **No. It's counted as a separate informational line, not ratcheted** (3.4). Through the bridge, most legacy names render DS values, so they aren't visual drift, and ratcheting them would be a migration decision this audit shouldn't make. | **Not answered:** Ali left this to Aleem [S28]. | **Aleem (2026-11-13) [S29]:** "no. Informational, as D9." |
| **OQ5** | Who owns the local edits in `frontend/src/colaberry/`, and should that folder be excluded like `apps/*`? | Decides D8, and whether gaps can be fixed by editing the vendored copy | D8, D7 | **Exclude the folder from the inventory** (2.2). It's a copy of an upstream system, for the same reason the story excludes `apps/*`. **Who owns the local edits stays Unknown.** Code ownership isn't something Mihret can decide. | **Received 2026-11-02 [S28]:** keep the folder excluded; audit what we author; record authored-vs-vendored mismatches as reconciliation items (3.7). Who maintains the local edits: not answered, and not assigned to Aleem either. **Who decides it is Unknown.** | **Aleem (2026-11-13) [S29]:** "excluded, as D8. The platform team owns edits made in the platform's vendored copy; Ali is their DRI. Anything meant to be permanent is proposed upstream to `Colaberry-DS-School-Final`, which I own." |
| **OQ6** | Is the DS chart palette (`--chart-*`, `--seq-*`, `--div-*`) the "dataviz guidance" the `dataviz_quality_audit` capability refers to? | Decides whether A1's dataviz line joins the ratcheted count | A1 | **Classify chart literals against the DS chart palette, and keep them in the separate dataviz line outside the ratchet** (A1). The DS says charts use this palette [S24]. Keeping them outside the ratchet means a wrong assumption adds no false drift. | **Not answered:** Ali left chart classification to Aleem [S28]. | **Aleem (2026-11-13) [S29]:** "yes. The DS chart palette is the data-visualisation guidance. Classify chart literals against it, outside the ratchet." |
| **OQ7** | How should spacing gaps be handled? An off-scale spacing value (for example `14px`) could count as drift and be ratcheted, be reported as information only, or be a reason to add spacing tokens. | Decides whether the spacing line is ratcheted, and whether the spacing scale grows | D2, D7 | **Report spacing gaps on the spacing line, but don't ratchet it, and propose no new spacing token** (2.3, §5, 6). Spacing is in scope by the capability's outcome [S1], so it must be visible. Not ratcheting it means a wrong guess about the scale adds no false drift while Aleem decides. | **Not answered:** Ali left spacing gaps to Aleem [S28]. | **Aleem (2026-11-13) [S29]:** "report spacing gaps, do not ratchet them, and propose no new spacing token in the first pass. Each gap comes to me as a design decision." |

---

## Sign-off

**Signed on 2026-11-13 [S29].** Aleem gave a written, dated decision on every row D0–D9 and
answered OQ1–OQ7, before any scan ran. Mohammed Abdul Aleem remains the accountable manager. Only a formal change by whoever owns the capability record could change that,
and who that is is **Unknown**. Ali Muwwakkil's recommendations [S4] and guidance [S27], and
Mihret's working decisions (§8), are inputs to this sign-off, not a substitute for it.
D0, D2 (OQ7), D3, D5 (A1), D7, D8 and D9 depend on the open questions in §8, so Aleem can answer
each question and its decision row together. Ali's 2026-11-02 list of questions left to Aleem
[S28] doesn't narrow this: **Aleem's sign-off covers every row, D0–D9.**

### How to review and sign this without portal access

- **No admin portal access is needed.** Aleem can review this file, or the decision table below,
  by email, in a meeting, or both.
- **What counts as evidence (Mihret's working decision):** Aleem's own written words, with a date,
  either as an email reply or as meeting notes that Aleem has confirmed in writing (for example
  by replying "confirmed" to the notes). A meeting without written confirmation doesn't count,
  because the story's evidence rules exclude "a conversation that went well" [S1].
- **Suggested reply format:** "D0 agree; D1 change: …; D5: A1, A3, A4, A5, A6; A2 files: …".
- **Partial sign-off is allowed (Mihret's working decision):** each decision is recorded as it
  arrives. The R0 criterion passes only when every row D0–D9 has a recorded decision from Aleem.
- **Every reply is copied into the sign-off record** with its date in Central time, the channel,
  and where the original is kept.
- **Unknown:** whether the platform accepts an email copied into this repository as evidence for
  the criterion. The story's evidence rules suggest a written, dated decision qualifies, but no
  source says so outright.

### Decisions

| # | Decision | Mihret's working decision (in effect for preparation only) | Ali can advise on | Aleem's approval (2026-11-13 [S29]; 2026-11-17 [S31]) |
|---|---|---|---|---|
| D0 | The token contract (OQ2) | Effective three-layer cascade, in load order (1.1, 1.4) | **Confirmed by Ali 2026-11-02: the cascade, in load order** [S28] (**Reported**). Presented for acknowledgement, not as a choice | ☑ acknowledged. "The effective three-layer cascade, in load order, is the contract." |
| D1 | Which surfaces | Files reachable from `adminRoutes.tsx`; shared files reported, not patched | Already recommended the admin portal (**Reported**, [S4]) | ☑ agree Plus 2026-11-17 [S31]: `ScrollToTop.tsx`, `RouteLoading.tsx` and `analytics.ts` included as shared, "reported, not patched". |
| D2 | Which values | Colour ratcheted. Spacing reported but **not ratcheted until OQ7** is answered. Light theme only; `dark-only` values on their own line, outside the ratchet | **Ali advised 2026-11-02: light only, dark unclassified and said so** [S28]. Root font size still open | ☑ agree. "For rem conversion, read the platform's root font size from its CSS rather than assuming 16 px, and record what you find." 2026-11-17 [S31]: the static root font-size record is acceptable (§2.3). |
| D3 | Same value, several tokens (OQ3) | Colour: DS semantic token by property role, else `exact-ambiguous`. Spacing: DS `--space-N` | Legacy or DS names for admin code | ☑ agree |
| D4 | "Near" threshold | CIEDE2000 ≤ 2.0, alpha equal | (none) | ☑ agree |
| D5 | Allow-list rules A1–A6 | A1, A3, A4, A5 and A6 as listed. **A2 stays empty: nothing is excluded as a brand mark until Aleem names the files** | Product-surface chart ownership (A1, OQ6) | ☑ A1 ☑ A2 (as a rule, quoted in §4) ☑ A3 ☑ A4 ☑ A5 ☑ A6 2026-11-17 [S31]: A2 replaced by the whole-word rule; a match is allow-listed only after Aleem confirms it. |
| D6 | Styles built as preview strings | `unclassified` until ruled | How `frameHtml` output is used | ☑ in scope. "Classify them like any other style and report them on their own line." 2026-11-17 [S31]: "report only, not ratcheted", on its own line with counts. |
| D7 | Who decides gaps and keeps the list | Aleem decides gaps: colour gaps, and spacing gaps under OQ7. Until then, colour gaps stay in the ratcheted colour count and spacing gaps are reported only | None on who decides. Ali left spacing gaps to Aleem [S28] | ☑ agree. "I decide colour and spacing gaps and keep the gap list." 2026-11-17 [S31]: chart gaps are decided under D7, tagged `dataviz`. |
| D8 | Vendored `frontend/src/colaberry/` (OQ5) | Excluded, upstream-owned; mismatches are reconciliation items (3.7). Owner of the local edits Unknown, and **who decides it is Unknown** | **Ali advised 2026-11-02: excluded** [S28]. Who maintains the local edits still open | ☑ agree |
| D9 | Legacy token references (OQ4) | Counted, informational, not ratcheted | Whether legacy names should be migrated | ☑ agree. "Treat that count as the retirement backlog for the legacy layer." |

The scan's technical mechanics, the normalisation rules (§3.1), the outputs (§6) and the stop
conditions (§7), are also Mihret's working decisions. Ali can advise on them. Aleem can review
them, but they have no separate row.

### Sign-off record

| Date (Central) | Channel | Decisions covered | Aleem's words (quote, or a summary Aleem confirmed) | Where the original is kept | Recorded by |
|---|---|---|---|---|---|
| 5:03 AM CST, 2026-11-13 | Comment on PR #2 from the `aleemcolaberry` GitHub account | D0–D9, OQ1–OQ7, and Mihret's four questions of 2026-11-11 | "this comment is my written, dated sign-off on `design_token_drift_audit.R0.md` as merged." Aleem's decisions are copied in full below. | https://github.com/MihretColaberry1/ColaberryInternship/pull/2#issuecomment-6850977052 | Mihret Netsereab (drafted 2026-11-13; committed 2026-11-24) |
| 6:57 AM CST, 2026-11-17 | Comment on PR #2 from the `aleemcolaberry` GitHub account | A2, D1 (app shell), D6, D2 (record), the scan report, chart gaps | "These are my written, dated decisions; copy them into the sign-off record with this link, as with the 13 November ones." Aleem's six decisions are copied in full below. | https://github.com/MihretColaberry1/ColaberryInternship/pull/2#issuecomment-6948682312 | Mihret Netsereab (drafted 2026-11-17; committed 2026-11-24) |

**Aleem's decisions, copied from the comment [S29].** Only the parts about this definition are
copied. The rest of the comment covers Aleem's priorities for other assignments.

> **Decisions**
> - **D0:** acknowledged. The effective three-layer cascade, in load order, is the contract.
> - **D1:** agree. Files reachable from `adminRoutes.tsx`; shared files reported, not patched.
> - **D2:** agree. Colour is ratcheted. Spacing is reported, not ratcheted. Light theme only, with dark-only values on their own line. For rem conversion, read the platform's root font size from its CSS rather than assuming 16 px, and record what you find.
> - **D3:** agree. Colour takes the DS semantic token by property role, otherwise `exact-ambiguous`. Spacing takes the DS `--space-N` name.
> - **D4:** agree. CIEDE2000 at or under 2.0, alpha equal.
> - **D5:** A1, A3, A4, A5 and A6 agreed. **A2 is approved as a rule:** brand marks are fixed assets and are never recoloured. Fills and strokes inside components or files whose names contain `Logo`, `Brand`, `Wordmark` or `Mark`, and SVG files in logo or brand asset folders, are allow-listed under A2. A literal brand colour anywhere else is drift. List every file the rule matches in the scan output under A2, so the list is on the record.
> - **D6:** in scope. Preview strings such as `frameHtml` render to a person, so a preview that drifts shows the wrong design. Classify them like any other style and report them on their own line.
> - **D7:** agree. I decide colour and spacing gaps and keep the gap list.
> - **D8:** agree. `frontend/src/colaberry/` is excluded, and authored-against-vendored mismatches are reconciliation items.
> - **D9:** agree. Legacy token references are counted and informational, not ratcheted. Treat that count as the retirement backlog for the legacy layer.
>
> **Open questions**
> - **OQ1:** `Colaberry-DS-School-Final` is the canonical upstream. New design-system tokens go there.
> - **OQ2 and OQ3:** answered by D0 and D3.
> - **OQ4:** no. Informational, as D9.
> - **OQ5:** excluded, as D8. The platform team owns edits made in the platform's vendored copy; Ali is their DRI. Anything meant to be permanent is proposed upstream to `Colaberry-DS-School-Final`, which I own.
> - **OQ6:** yes. The DS chart palette is the data-visualisation guidance. Classify chart literals against it, outside the ratchet.
> - **OQ7:** report spacing gaps, do not ratchet them, and propose no new spacing token in the first pass. Each gap comes to me as a design decision.
>
> **Your four questions of 11 November**
> 1. **Scope:** the platform frontend's admin surfaces reachable from `adminRoutes.tsx` (D1), light theme, against `Colaberry-DS-School-Final` (OQ1).
> 2. **Rules:** colour against the DS semantic tokens by role (D3), near-matches by CIEDE2000 ≤ 2.0 (D4), spacing reported only (D2, OQ7).
> 3. **Exceptions:** A1 to A6 as above, A2 as a rule; the vendored folder excluded (D8).
> 4. **Is the definition right:** yes, with the decisions above.
>
> With this recorded, set the R0 criterion to passed citing this comment, and run the first scan pass. Bring the report to me, gaps first.
>
> Note on the design system: the action-button contrast defect is fixed in aleemcolaberry/Colaberry-DS-School-Final#1. Primary buttons become red-600 (4.73:1) and leaf buttons green-800 (6.48:1). Classify against the tokens as merged; until that PR merges, the scan reads `main`.

**Aleem's decisions of 2026-11-17, copied from the comment [S31].** Only the parts about this
definition are copied; the closing note about PR #1 is left out.

> **Short form:** 1 whole-word; 2 include as shared; 3 report only; 4 static is fine; 5 evidence file now, criterion added by Ali; 6 D7.
>
> 1. **A2: use your whole-word rule.** Match Logo, Logomark, Wordmark, Brand Mark, or a name ending in the word Mark, case-sensitive. A match is allow-listed only after I confirm it. My rule was too loose: it would have hidden 17 Marketing and brand-management screens from the audit. For `CoryMark.tsx`, show its fills in the report under A2, and I will confirm or reject it there.
> 2. **D1: include `ScrollToTop.tsx`, `RouteLoading.tsx` and `analytics.ts` as shared.** They render on admin pages, and the loading screen is the first thing a person sees on one. Tag them shared: reported, not patched, as D1 says.
> 3. **D6: report only, not ratcheted.** Preview strings are generated content and often email HTML, where CSS custom properties are not reliable. Keep them on their own line with counts, so we have a baseline before anything is ratcheted.
> 4. **D2: the static record is acceptable.** Record it as: "no root font size declared in platform CSS, scripts, Bootstrap 5.3.8 or index.html; rem converted at the browser default of 16 px; not measured on a running page." No running environment is needed for the first pass.
> 5. **Scan report.** Commit it to this repository under `docs/evidence/design-token-drift-audit/`, with the platform commit it read. Draft one acceptance criterion, "first scan report reviewed and gaps decided by the accountable manager", and send it to Ali to add to the capability's stories. The criteria are his to add. The report goes ahead whether or not the criterion exists yet.
> 6. **Chart gaps: D7, so I decide them.** Tag each chart finding `dataviz` in the report, so `dataviz_quality_audit` can reuse the list rather than count the same literals again.
>
> With these recorded, run the first scan and bring me the report, gaps first.

Every row D0–D9 now has a recorded decision from Aleem, so the R0 criterion in
`.colaberry/progress.json` is set to `passed: true`, citing [S29] and this record. It was recorded
before any scan ran. Working decisions did not count toward it.

### If approval is delayed (Mihret's working decision, following [S27])

**No longer needed: Aleem's sign-off was received on 2026-11-13 [S29].** Kept as history.

1. **Day 0:** Mihret emails Aleem a short summary, a link to this file and the decision table, and
   asks for a reply within **5 business days**. Partial answers are welcome, and a 20-minute call
   is offered as an alternative. Working decisions are in effect for preparation from day 0.
2. **Day 5:** one reminder, with a new date **3 business days** out.
3. **Day 8, no reply:** Mihret informs Ali (DRI) of the status and the working decisions taken, and
   asks Ali to choose one of:
   - (a) follow up with Aleem;
   - (b) formally designate an interim approver;
   - (c) confirm that preparation continues while approval is pending.

   Ali's answer is recorded as Ali's direction, not as Aleem's approval.
4. **Throughout:** the scan stays blocked and the criterion stays `passed: false`. Escalation never
   substitutes for sign-off. Only Aleem's recorded decisions, or a formal change by whoever owns
   the capability record (**Unknown**), can satisfy it. **Unknown:** whether Ali wants to be named
   in writing as the escalation point.

### Still blocked even after sign-off (not resolved by this document)

- No AI employee is provisioned for this domain (`agent_id` is null) [S2].
- Aleem has no admin login [S2]. That doesn't block sign-off (see
  [How to review and sign this without portal access](#how-to-review-and-sign-this-without-portal-access)),
  but Aleem still can't open the agent's surfaces once the agent exists.
- Moving past R0 needs a trust threshold (interview Q5), which hasn't been asked yet [S15].
- The capability's dependency "tokens.css remaining the single token authority" [S3] is not met
  (1.4). The capability record should be corrected by whoever maintains it. This document does
  not edit it. Aleem asked on 2026-11-08 that this be raised with Ali [S30].
- **Before the first scan** (recorded here, not done yet):
  - answered on 2026-11-17 [S31]: A2's `Mark`, the D6 ratchet, the root font-size record (D2), the
    app shell (D1) and chart gaps (D7);
  - **still open, not yet answered by Aleem:** the three questions in "Decisions (2026-11-17)":
    L4 timing, what "by hand" means, and upstream or vendored tokens;
  - re-pin the platform to the commit the scan reads, and re-check the contract counts, load order,
    reachability, root font size and A2 matches there: by platform `69fac665` the vendored
    `colors.css`, `spacing.css` and `fonts.css` changed, as did `index.tsx`, `App.tsx`,
    `responsive.css` and `adminRoutes.tsx`;
  - name the `Colaberry-DS-School-Final` commit used (DS `main` is `cb43315d` since PR #1 merged).

---

## Sources

Platform paths are in `ColaberryEnterprise_AI_LeadershipAccelerator` at `c96f6a68`. "DS upstream"
means `aleemcolaberry/Colaberry-DS-School-Final`, read through the GitHub API on 2026-10-30.

| ID | What | Where |
|---|---|---|
| S1 | Outcome, workflow, exceptions, R0 criterion | This repo: `docs/stories/product_experience.CAP.design_token_drift_audit.md` |
| S2 | Blockers and the 2026-10-09 raw counts | Same file, "Blocked by" |
| S3 | Surface-wide scope, source modules, exceptions, dependency on `tokens.css` | Same file, "How to build it" |
| S4 | Ali Muwwakkil's Q1–Q4 recommendations (Reported) | This repo: `docs/discovery/04-manager-interview.md`, "Responses received" |
| S5 | 99 `<Route>`; 96 `path=` all under `admin` | Platform: `frontend/src/routes/adminRoutes.tsx` |
| S6 | Shared component cited as capability evidence | Platform: `frontend/src/components/timeline/CardDetailBody.tsx:1` |
| S7 | Legacy layer, 101 `:root` declarations; Design E block | Platform: `frontend/src/styles/tokens.css:6`, `:75-115` |
| S8 | Vendored brand design dirs; sync workflow and its brand list | Platform: `apps/*/src/assets/design/`, `.github/workflows/design-system-sync.yml`, `backend/src/scripts/lib/designSystemSync.js:44-88` |
| S9 | Inline-style allowance; "Hardcode colors" under Don't | Platform: `.claude/skills/frontend-design/SKILL.md:157-158` |
| S10 | "Never hardcode hex values; use `var(--color-*)`" | Platform: `frontend/CLAUDE.md:35` |
| S11 | "never inline styles with hex values" | Platform: `frontend/CLAUDE.md:41` |
| S12 | `recharts` is the chart dependency | Platform: `frontend/package.json:28` |
| S13 | "Chart palettes are governed by the dataviz guidance, not by the product token set" | This repo: `docs/stories/product_experience.CAP.dataviz_quality_audit.md:55` |
| S14 | `frameHtml` builds preview HTML as a string | Platform: `frontend/src/pages/admin/orchestration/studio/studioKit.tsx:51` |
| S15 | Interview Q5 and Q6 not yet asked | This repo: `docs/discovery/04-manager-interview.md` |
| S16 | Copy-lint baseline: exact per-file, shrink-only | Platform: `backend/src/services/content/frontendCopyBaseline.ts:15` |
| S17 | CSS load order | Platform: `frontend/src/index.tsx:22-26`; `frontend/src/styles/global.css:1`; `frontend/src/colaberry/styles.css:6-10` |
| S18 | Bridge reassigns legacy names; "imported LAST … win every name collision" | Platform: `frontend/src/styles/brand-bridge.css:10-14`, `:19-84` (e.g. `:23`, `:33`, `:59`) |
| S19 | "TWO TOKEN SYSTEMS"; `tokens.css` is "older, competing" | Platform: `frontend/src/components/caseStudy/__tests__/caseStudyTokens.test.ts:7-9` |
| S20 | Admin shell uses DS tokens only; V2 public site resolves to DS tokens only | Platform: `frontend/src/styles/admin-shell.css:4`; `frontend/src/components/publicV2/publicV2.css:4-6` |
| S21 | `tokens.css` named as source of truth | Platform: `.claude/skills/baseline-ui/SKILL.md:11` |
| S22 | Vendored DS: three files identical to upstream, three with local edits | Platform: `frontend/src/colaberry/` (hash and diff against DS upstream) |
| S23 | DS chart palette; amber values; spacing scale | DS upstream: `tokens/colors.css:62-63`, `:74-89`; `tokens/spacing.css:8-21` |
| S24 | Semantic tokens rather than raw ramps; chart palette rule; never recolour the mark; 4 px grid; "never the raw ramps"; "never raw hex" | DS upstream: `BRAND.md:149-150`, `:153-154`, `:135`, `:184`; `tokens/colors.css:93`; `IMPLEMENTATION.md:8`, `:118` |
| S25 | Two upstream repos with identical token files; platform history names `colaberry-design-system` | GitHub API blob hashes (2026-10-30); platform `PROGRESS.md:7364`; `apps/ai-flotation-public/src/assets/design/DESIGN_SYSTEM.md:11` |
| S26 | Effective-cascade figures: 330 names; 69 distinct hex values and 32 shared (both minimums: 3 `rgba()`/`color-mix()` colour tokens not counted); 21 + 6 legacy names reassigned; 0 unresolved `var()` references | Computed 2026-10-30 by resolving the light-theme `:root` blocks of the contract files in S17 (no application code read) |
| S27 | Ali Muwwakkil's guidance on not waiting indefinitely and on documenting the preparer's own decisions (**Reported**) | Email from Ali Muwwakkil to Mihret Netsereab dated 2026-10-27, as relayed by Mihret on 2026-10-30. Not in this repository |
| S28 | Ali Muwwakkil's answers on the token cascade, the vendored folder, reconciliation items and the light theme (**Reported**) | Email from Ali Muwwakkil to Mihret Netsereab (copied to Aleem), 2026-11-02 at 1:05 PM as shown in Mihret's mail client, relayed by Mihret the same day. Not in this repository. Load order re-read at platform `ebe81e68` (`frontend/src/index.tsx:22-26`; `styles/global.css:1`) |
| S29 | Mohammed Abdul Aleem's written, dated sign-off: D0–D9, OQ1–OQ7, answers to Mihret's four questions of 2026-11-11 (**Verified**: read directly on GitHub) | Comment on PR #2 from the `aleemcolaberry` account, 5:03 AM CST on 2026-11-13: https://github.com/MihretColaberry1/ColaberryInternship/pull/2#issuecomment-6850977052 |
| S30 | Mohammed Abdul Aleem's review of revision 3: endorses the cascade and precedence rule; asks for radius and shadow in pass two, A2 as a principle, D9 as the retirement backlog, and the capability record's dependency raised with Ali (**Verified**: read directly on GitHub) | Comment on PR #2 from the `aleemcolaberry` account, 10:08 PM CST on 2026-11-08: https://github.com/MihretColaberry1/ColaberryInternship/pull/2#issuecomment-6731994192 |
| S31 | Mohammed Abdul Aleem's six written, dated decisions before the first scan: A2 whole-word rule, D1 app shell, D6 report only, D2 static record, the scan report, chart gaps under D7 (**Verified**: read directly on GitHub) | Comment on PR #2 from the `aleemcolaberry` account, 6:57 AM CST on 2026-11-17: https://github.com/MihretColaberry1/ColaberryInternship/pull/2#issuecomment-6948682312 |
