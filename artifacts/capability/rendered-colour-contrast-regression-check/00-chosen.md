# Step 0.1: Capability Selection (second candidate)

**Domain:** Product Experience & UI/UX (`product_experience`)
**Capability:** `product_experience.color_contrast_regression_check`
**Capability title:** Rendered colour-contrast regression check
**Accountable manager:** Mohammed Abdul Aleem · **DRI:** Ali Muwwakkil
**Prepared by:** Mihret Netsereab · **Started:** 2026-12-07

**Status: STARTED, NOT COMPLETE.** Opened while the design-token drift audit waits on Ali at step 0.3
(`artifacts/capability/design-token-drift-audit-across-every-styled-surface/20-what-is-missing.md`),
so the builder is not idle on a decision that is not theirs. The selection and its reason are
written. The front-door answer has **not** been recorded yet.

| Step 0.1 acceptance criterion | Status |
|---|---|
| One capability was selected, and its source is recorded. | **Documented** (sections 1, 2) |
| One paragraph explaining why this one comes next. | **Documented** (section 3) |
| The product front-door answer is recorded using the platform classification. | **Pending** (section 4) |

## 1. Capability Selection

| Field | Value |
|---|---|
| Capability ID | `product_experience.color_contrast_regression_check` |
| Title | Rendered colour-contrast regression check |
| Business outcome (capability record) | "Text that is invisible against its background cannot reach a customer, because contrast is measured on the rendered pixel rather than inferred from the token file." |
| Built today (capability record) | `partial` |
| Folder slug | `rendered-colour-contrast-regression-check` (title lower-cased, runs of other characters replaced by one dash, per `slugFor()` as described in the drift audit's `00-chosen.md`) |

## 2. Source of Selection

**Selection source: `owner` (Ali Muwwakkil).** When asked which capability to build first, Ali
answered: the design-token drift audit first, "then colour-contrast regression" (Reported, recorded
in `docs/discovery/04-manager-interview.md`, Q1).

## 3. Why This Capability Comes Next

The drift audit is now waiting on a ruling from Ali, so the next capability in his own order is the
one that keeps work moving without guessing at a new priority. Contrast is also a measurement rather
than an opinion: a text node either clears 4.5:1 (3:1 for large text) or it doesn't, which is the
same reason Ali gave for putting drift first. It costs more, because it needs rendered pixels rather
than source. That's also why it matters: the capability record says a token-level check reported
clean on all three of the real historical failures. A draft R0 definition already exists locally
(`docs/definitions/color_contrast_regression_check.R0.md`, first draft 2026-11-11, unsigned), so this
starts from written ground rather than from nothing. That draft has never been committed to any
branch, so it is not yet evidence anyone else can check.

## 4. Product Front-Door Investigation

**Pending.** The capability record says "Built today: partial", which suggests the answer may be
`partly` rather than `not_built`, but that is a hint, not an answer. It is not recorded here until the
front door is actually checked against the product.

## 5. Next actions

1. Run the front-door check and record `in_app`, `partly`, `api_only` or `not_built`, with the
   feature it matched.
2. Reconcile the 2026-11-11 R0 draft with whatever the front door finds.
