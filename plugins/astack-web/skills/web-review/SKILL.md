---
name: web-review
description: Review a front-end change for engineering and user experience, including a real browser check and a visual critique. Use when asked for UX or front-end review, or when a review routes a UI change here.
---

# Web review

Review the change as a user meets it and as the next engineer will read it. Read-only unless the user asked for fixes. Repo rules and nearby patterns win over this skill.

Read `docs/solutions/` topics for the area, and the `../web-ui/SKILL.md` references that match the change. Cite violations as `file:line`.

## 1. Engineering

Trace the changed route or component from its entry point to the API boundary.

- **Ownership.** Route, component, hook, or shared utility. No one-off abstraction unless something reuses it now.
- **State and data.** Single source of truth, invalidation, loading and error propagation, and auth, env, and i18n boundaries.
- **API use.** Typed clients and schemas, error shapes handled, and no backend rules duplicated in the client.
- **Performance.** Network waterfalls, unbounded lists, expensive render work, unstable effects, bundle-heavy imports, and accidental client-only work. Name the path and the trigger behind each claim, and say whether it is verified from code or needs a device recording.
- **Tests.** They prove behavior through the public UI or API, not internal call counts.

## 2. Experience

- **Flow and states.** Default, loading, empty, one item, error, success, disabled, and overflow.
- **Accessibility.** Labels, keyboard path, focus, contrast, and semantic controls.
- **Responsive behavior.** Layout and density at each breakpoint.
- **Copy.** Clear and consistent, with buttons that name the outcome.
- **Consistency.** Matches neighboring screens and existing components.
- **Motion.** Measure each animation against `../web-ui/references/motion.md` and cite exact values. Prefer fixes in this order: delete, reduce, fix easing, fix origin, make interruptible, move to composite properties, then polish. Animation on a keyboard or 100+/day action, `scale(0)`, `ease-in` on UI, or a layout-property animation with an easy transform fix is a blocker. Breaking a hard rule in `../web-ui/references/choreography.md` is a `should`. Content the change makes teleport is a `nit` when it passes the frequency table and purpose test in `motion.md`: a conditional render, an added or removed list item, or a popover with no visual link to its trigger, appearing with no transition.

## 3. Browser check

User-facing screen changes need a real look. Run the app, walk the changed flow, and capture the primary state and the key alternates.

- In T3, use `preview_*` for web and `device_*` for mobile.
- Elsewhere, run a throwaway Playwright script once, headless, outside the repo's tests. Delete it afterward.

For lists, cards, rows, and forms that render user data, also run the worst-case pass in `../web-ui/references/worst-case-data.md`: swap in the worst-case fixture at the data boundary, then capture it at the real container width, 320px, and 200% zoom. Touch, gesture, safe-area, and keyboard behavior don't reproduce in emulation; mark them unverified unless checked on a device.

Apply these checks only to flows the diff changed, and when you fix a defect, compare before and after with the same input:

- **Mid-flight interruption.** For changed transitions or overlays, send the reverse input (close, toggle, Escape) around 30% and 70% through the motion. Check whether intermediate frames jump and whether the final state and focus land cleanly.
- **Layout shift under slow load.** For changed loading, image, or async data UI, disable cache and throttle the network at mobile and desktop widths. Record what moves on first load and right after a click.

## 4. Visual critique

Read the screenshots against the polish pass in `../web-ui/references/visual-design.md`. Squint-test the hierarchy, and check spacing rhythm, alignment, state coverage, and drift from neighboring screens. A flow that works with visible drift is a finding. Do not invent defects, since a clean first pass is a valid result.

If the browser check cannot run, give the exact reason: non-visual change, missing credentials, unreachable server, or no browser tool. Skip the critique for the same reason.

## Report

```markdown
## Web review

**Scope:** <files and flows>

### Blockers
- `file:line` Issue. User or caller impact. Smallest fix.

### Should fix

### Nits

**Accessibility:**
**Responsive:**
**States:**
**Worst-case data:** held | findings | not applicable
**Motion:**
**Performance:**
**Visual critique:** clean | findings | skipped (reason)
**Browser check:** result | skipped (reason) | not applicable
```

`blocker` means the intended case is wrong or an accessibility barrier exists. `should` means a real problem users will hit within the goal. Everything else is `nit`.

A user-facing change is not reviewed until it has a browser result or an explicit skip reason.
