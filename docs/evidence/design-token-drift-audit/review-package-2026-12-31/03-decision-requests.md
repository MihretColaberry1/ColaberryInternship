# Decisions requested from Aleem

Each item gives the question, the evidence and what each answer would change. Where we applied a reading so the work could continue, it is labelled **as applied**. That is not a decision on your behalf: you can reverse any of them, and the effect is shown.

Current figures: confirmed drift 838 (821 excluding EX-1c), ratcheted 2,887.

## A. Classification and scope

### A1. Multi-role declarations
Your EX-1a instruction says: "If it is read in more than one role, record exact-ambiguous." Does that apply only when an equal token exists for at least one of the roles, or to every declaration read in more than one role?
- **As applied:** only when an equal token exists (D-EX1a-3). Multi-role rows with no equal token are gaps.
- **If every multi-role declaration counts:** 57 EX-1a gaps and 1 EX-1c gap become exact-ambiguous. Confirmed goes from **838 to 896**; ratcheted is unchanged.
- **Also to note:** 2 EX-1b rows (`commsHub.css:273` and `voiceStudio.css:10`, both `#B8141C` contrast adjustments) are also read in three roles. They were classified under the EX-1b rulings, so the 896 figure does not include them. If the same reading applied to EX-1b, the upper figure would be 898. We have not assumed either way.

### A2. The 21 "unapplied in light" base declarations
These are base declarations that a light-theme selector declares again. They are overridden wherever `data-theme="light"` is set, but still apply where no `data-theme` is set (for example the admin previews).
- **As applied:** kept on the ratcheted line and tagged. Their outcomes are 13 exact, 5 exact-ambiguous and 3 near.
- **If they move off the ratcheted line:** confirmed goes from **838 to 820**, and ratcheted from **2,887 to 2,866**.
- 13 of them are among the 15 safe patch entries. Patching them gives the same look whichever way you decide.

### A3. Near versus gap when the only close token is outside the role family (41 rows)
- **As applied:** these are gaps. This follows the standing rule of 31 December and the earlier D-EX8-6 and D-EX3-1 decisions.
- The 41 rows break down as: D-EX8-6 7, D-EX3-1 1, D-EX1b-3 7, D-EX1a-2 6, D-EX1a-3 3, D-EX1a-5 3, standing rule 5, D-EX1c-3 9.
- **If they are near:** near +41 and gap −41. Confirmed and ratcheted do not change.

### A4. EX-1c scope and the comment occurrence
- `JourneySankeyChart.tsx:406` is inside a code comment and paints nothing. L1 counted it.
  - **As applied:** not counted, and flagged for you. That leaves EX-1c with 79 live occurrences, of which 54 paint.
  - Neither answer changes any figure.
- 16 in-scope fallbacks never paint, because the name is declared on an ancestor. **As applied:** not counted, and put on the platform-team list as dead fallbacks.
- Scope comes from the render tree at 48fb4906. Other render paths are not verified. Please confirm this is how you want EX-1c scoped.
- Several names are declared nowhere: the six `--tl-*` names (17 occurrences), `--surface-default` (5) and `--surface-raised` (3). Is this a missing set of names for the design system, or a fix for the platform team?

### A5. The four declarations that are never read
- These are 2 never read in their own scope (D-EX1a-1), `--gps-shadow-md` in `studio.css:13` (D-EX1a-6), and `--am-berry-deep` in `architectTimeMachineStyles.ts:3` (batch 5, under the same two decisions).
- **As applied:** unclassified and flagged "never read". They count on the ratcheted line but not in confirmed drift.
- Should they stay, become gaps, or move off the line? Moving them would bring ratcheted down by 4.

### A6. Other items recorded for you (no figure changes as applied)
- **EX-8:** the 4 mask-only stops, the 1 `stopOpacity="0"` stop, the 2 overridden sidebar rows and the 2 `HATCH` rows.
- **EX-11:** 9 literals that are painted both as a tint and opaque. Your ruling ("base literal or painted tint") was asked without this fact.
- **EX-3:** 4 Sankey tooltip rows that the platform's comment says are pinned on purpose for contrast. Treating deliberately pinned colours differently would be a new rule.
- **EX-1b:** the six deliberate contrast adjustments, with what each sits on. For `--status-success` and `--status-danger` in `.voice-studio`, the background is not stated in the source, so this is **unresolved**.
- **D-EX1a-4:** one Bootstrap variable whose role could not be verified, because the Bootstrap stylesheet is not in the clone. As applied: gap.

## B. Design-system questions raised by the gaps-first list

These are new questions. We have not proposed answers.

### B1. Translucent tokens
380 gap rows have alpha below 1. Under R0 §3.1 no token has alpha below 1, so none of them can ever match. White overlays (101) and black overlays (74) are the largest part. Should the design system define translucent tokens?

### B2. Status-colour tokens
The same status colours recur across many files under different names. For example:
- `#E53E3E` (37 rows) as error, failed, critical and cancelled;
- `#D69E2E` (36) as warning and paused;
- `#38A169` (35) as success and completed;
- `#2B6CB0` (28) as info and running.

Should these get design-system status tokens? This is close to your decision 8 (EX-4).

### B3. A D3 family for fill, stroke and chart
54 gap rows are fill, stroke or chart uses. R0 §3.3 names no family for them, so no match is possible. Should they get a D3 family, or move to the dataviz line?

## C. The substitution patch

### C1. The 23 held entries
None of them keeps the same look while using the role token. Each needs a decision first. There are four groups:
1. **13 light-theme pins** in the survey, community thread, peer wins and Architect panels. These rules keep the panel light inside forced-light wrappers. The token would paint its dark value there.
2. **2 greens with no dark override** (`--svx-good`, `--leaf-action`). They would change from #5BA63C to #77BB4A in dark mode.
3. **2 EX-1c fallbacks** (`--tl-strong`). They would turn white in the dark Classroom. That may be the intended look, but we did not assume it.
4. **6 same-value removals in `.tl-de`.** Without them, the scoped fork would pick up the dark values whenever the page is dark. They are on your scoped-forks list.

Options include a theme-specific token, a palette value such as `var(--neutral-900)` (outside R0 §3.2), or a design decision about how dark mode should look. Which do you want?

### C2. The 15 safe entries
Please approve or reject them as a candidate change. Nothing is applied until you approve.

- **Verified:** each literal is at its recorded location, each token is in its role family with the same light value, and `git apply --check` passes.
- **Not tested:** the patch was not rendered in a browser, and TypeScript checking (`tsc --noEmit`) was not run. "Safe" rests on a static reading of the CSS and the import tree.

## D. Sign-off
Please sign the final confirmed figure as the "can only go down" baseline once A1 to A5 are settled. The figure would be 838, or whatever your answers make it.

## E. Outstanding work (not decisions; recorded so nothing is lost)
These items from your 26 December record (section 7) have not been done yet:
- Rerun the tool on 48fb4906 after the decision-copy update.
- The 23 EX-4 candidates as one design-system question.
- The list for the platform team:
  - token injection for the EX-6 iframe documents;
  - the never-applied `.gps-dark-tokens` styles;
  - the EX-1c dead fallbacks.
- Before the next scan on main, list every token value that platform PR #2342 changed and send it to you first, as your 15 December rule requires.
