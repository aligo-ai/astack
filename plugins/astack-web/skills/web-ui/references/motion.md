# Motion standards

Values, curves, and rules for UI animation. Cite exact values in guidance; don't approximate. Extend the repo's existing easing and duration tokens; a parallel set is a defect.

## Should it animate at all?

| Frequency                                            | Decision                                           |
| ---------------------------------------------------- | -------------------------------------------------- |
| 100+ times/day (keyboard shortcuts, command palette) | No animation. Ever.                                |
| Tens of times/day (hover, list navigation, tabs)     | Near-imperceptible (opacity/color, ≤150ms) or none |
| Occasional (modals, drawers, toasts)                 | Standard animation                                 |
| Rare/first-time (onboarding, success, celebrations)  | The delight budget lives here                      |

**Never animate keyboard-initiated actions.** Name the purpose before writing code: feedback, spatial consistency, state indication, explanation, or preventing a jarring change. Can't name one? Don't build it. Data the user is reading or acting on (charts, tables, numbers) doesn't move for style; animate it only to show a real change in value.

Answering "this shouldn't animate" with zero lines of code is a valid result.

## Pick the tool

Take the first that fits:

| Need                                                        | Tool                                                        |
| ----------------------------------------------------------- | ----------------------------------------------------------- |
| Hover, press, color, a class or attribute toggle            | CSS transition                                              |
| Entry on mount, no JS state                                 | `@starting-style`                                           |
| Predetermined motion that plays while the page is busy      | CSS animation (`transform`/`opacity` run on the compositor) |
| JS control without a library                                | WAAPI (`element.animate()`)                                 |
| Springs, layout animations, exit animations, gesture values | The project's motion library (Motion)                       |

If the task needs a component (toast, drawer, command menu, dropdown), use the project's primitive or an established library rather than hand-rolling one.

## Easing

Choose the shape from what the element does, then the strength from how far it travels, then whether a fixed curve is enough at all.

### Shape

| Motion                                             | Shape                                      |
| -------------------------------------------------- | ------------------------------------------ |
| Entering, exiting, responding to input (default)   | Decelerate (ease-out family)               |
| Moving or morphing between two on-screen positions | Accelerate-decelerate (ease-in-out family) |
| Color or opacity-only change, no visible path      | `ease` or a gentle decelerate              |
| Marquee, progress, hold-to-confirm fill            | `linear` (progress shouldn't ease)         |
| Interruptible, gesture-driven, or physical         | Spring (see below), not a curve            |

**Never `ease-in` on UI.** It delays the exact moment the user watches; a decelerating curve at 200ms feels faster than an accelerating one at 200ms.

### Strength

The CSS keywords `ease-out` and `ease-in-out` are roughly quad strength: too soft to read as intentional, and the look of generic UI. Use stronger families. Quart and quint decelerate harder; expo is the strongest, nearly all movement up front and a long, almost invisible tail.

```css
/* decelerate */
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1); /* short translations under 24px: hover lift, small slides */
--ease-out: cubic-bezier(0.23, 1, 0.32, 1); /* quint strength, default for UI enter/exit */
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1); /* large moves: drawers, panels, hero entrances */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1); /* iOS-like sheet */
/* accelerate-decelerate */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1); /* quart strength, on-screen movement */
--ease-in-out-expo: cubic-bezier(0.87, 0, 0.13, 1); /* long-distance moves, explanatory motion */
```

- Strength scales with translation distance. Under 24px (hover lift, small slides), use `--ease-out-quart`. From 24px to 200px, use `--ease-out`. Over 200px (drawers, panels, hero entrances), use `--ease-out-expo`.
- Press feedback and scale-and-fade entrances (popovers, menus, modals) travel no path and use `--ease-out`.
- Expo covers ~98% of its distance in the first 60% of its duration, so it reads shorter than its number. Judge by eye at the long end of the duration band, not by the value.
- Define each role once as a token (`--ease-out` for UI enter/exit, and so on). Mixing quart in one dropdown and expo in its sibling is drift.
- Take new curves from easing.dev or easings.co instead of hand-tuning a bezier.

### Springs

A fixed curve restarts from zero velocity when interrupted. Use a spring instead when the motion can be reversed mid-flight (a toggled panel, an expanding card), when a gesture hands over velocity (drag release, flick), or when the element should feel physical (layout morphs, shared elements).

```js
{ type: "spring", duration: 0.4, bounce: 0 }   // default: critically damped, no overshoot
{ type: "spring", duration: 0.4, bounce: 0.2 } // after a flick or drag release, or where bounce is allowed (below)
```

- Default to `bounce: 0`. Add bounce (0.1–0.3) only when the gesture carried momentum, the repo's motion tokens already use bounce, or the user asked for it. Overshoot on a menu that faded in feels wrong; on a card you flicked it feels right.
- CSS `linear()` approximates a spring shape, overshoot included, with no JS. Generate its points with a tool rather than writing them. It keeps a fixed duration and drops velocity on interrupt, so it suits predetermined motion (an entrance, a press release), not gestures.

## Duration

| Element                  | Duration      |
| ------------------------ | ------------- |
| Button press feedback    | 100–160ms     |
| Tooltips, small popovers | 125–200ms     |
| Dropdowns, selects       | 150–250ms     |
| Modals                   | 200–250ms     |
| Drawers, sheets          | 300–500ms     |
| Marketing / explanatory  | Can be longer |

UI animations stay under 300ms. The one exception is a drawer or sheet that slides in from a screen edge, which can take up to 500ms. Use `--ease-drawer` for a sheet that follows a drag and `--ease-out-expo` otherwise.

Exits run about 20–40% shorter than their entrance (modal 250ms in, 150–200ms out; dropdown 200ms in, 150ms out). An entrance carries information the user has to take in: what appeared and where it came from. By the exit the user has already decided and moved on, so every frame it lingers sits in front of their next action. Three exceptions:

- An exit that explains where something went (minimize to a dock, item flying into a cart) is spatial continuity; give it the entrance's duration.
- A gesture dismissal follows the release velocity (spring), not a duration.
- An exit the user must notice (a deleted row collapsing) needs enough time to be seen.

Asymmetric timing also applies within one interaction: slow where the user is deciding (hold-to-confirm 2s `linear`, since progress shouldn't ease), fast where the system responds (release 200ms `var(--ease-out)`). A faster spinner makes the same load feel shorter.

Toasts use `var(--ease-out)` and stay under 300ms, like other UI. Slower or bouncier motion needs an existing repo token or an explicit request. It never overrides the frequency table.

## Physicality

- Never enter from `scale(0)`. Start `scale(0.95)` (range 0.9–0.97) + `opacity: 0`; nothing real appears from nothing.
- Pressables get `transform: scale(0.97)` on `:active` with `transition: transform 160ms var(--ease-out)` (subtle: 0.95–0.98). `scale()` scales the label and icons too, which is what reads as a press.
- Popovers, menus, and tooltips scale from their trigger: the primitive's origin variable (`var(--transform-origin)` in Base UI, `var(--radix-popover-content-transform-origin)` in Radix). **Modals exempt**: keep centered origin, and fade the backdrop with them.
- Exit along the path you entered. A toast that slides in from the bottom leaves through the bottom.
- Tooltips: keep the primitive's delays (Radix `Tooltip.Provider` defaults to `delayDuration` 700ms and `skipDelayDuration` 300ms). If a tooltip opens within the skip window after another closes, show it instantly with no animation (`transition-duration: 0ms`).
- Stagger group entrances 30–80ms apart, for groups seen occasionally. Cap the last item's delay at 300ms. Items past the cap enter with the last staggered item (at 50ms apart, items 7 and up enter with item 6). Stagger is decorative; never block interaction on it. One entrance per container, and non-uniform delays: see `choreography.md`.

## Interruptibility

- CSS **transitions** retarget mid-animation; **keyframes** restart from zero. Use transitions for anything triggered rapidly (toasts, toggles).
- Use `@starting-style` for entry animation without JS; fall back to the `data-mounted` + effect pattern where support lacks.
- Springs keep velocity when interrupted, so gesture-driven and reversible motion uses one (config under Easing).
- On interrupt, animate from the current on-screen value, never from the logical target, or the element jumps. Never lock out input during a transition.

## Performance

The frame budget is 16.7ms at 60Hz and 8ms at 120Hz. Design against 8ms, and judge on a mid-range phone, not a fast laptop.

| Tier           | Properties                                                            |
| -------------- | --------------------------------------------------------------------- |
| Composite only | `transform`, `opacity`                                                |
| Paint          | `box-shadow`, `border-radius`, `color`                                |
| Layout         | `width`, `height`, `padding`, `margin`, `top`, `left`, `border-width` |

Swap down a tier: size changes → `scale()`; position → `translate()`; `display`/`visibility` swaps → `opacity`, then `visibility: hidden` once it ends so it stops taking clicks; animated `box-shadow` → `filter: drop-shadow()` (Chrome composites `filter`; other engines may repaint, so measure). Accordions are the tolerated layout exception: keep them short (~200ms) and animate to a measured height, not `auto`.

- `translate` percentages are relative to the element's own size, so prefer `translateY(100%)` over hardcoded px.
- Never `transition: all`; list the exact properties.
- Don't drive per-element motion via a CSS variable on a parent (style recalc on every descendant, worse as content grows); set `transform` on the element.
- Hand-rolled animation never goes through state: no `setState` per frame in rAF, pointer, scroll, or drag handlers. Write `ref.current.style.transform` or a motion value.
- JS on `requestAnimationFrame` competes with the main thread. Motion that plays during navigation, fetching, or hydration (a route-change tab indicator) belongs in CSS or WAAPI.
- Motion (Framer Motion) hands `opacity`, `transform`, `clip-path`, and `filter` to WAAPI. The `x`/`y`/`scale`/`rotate` shorthands are hardware-accelerated from `motion` 14.2; before that, use the full `transform` string. Layout animations (`layout`, `layoutId`), `onUpdate`, `transformTemplate`, inertia, and motion-value-driven values run on the main thread in every version.
- Mask a crossfade that won't settle with `filter: blur(2px)` during the transition. 2–5px is enough; keep animated blur under 20px, one-shot, never on a surface covering half the viewport area or more, and never on `backdrop-filter` areas.
- `will-change: transform` only after you see a 1px shift at start/end or measure dropped frames, on the animating element only. Never on `*` or large containers.
- One animation system per surface; add no animation library beyond the one the project uses.
- Pause looping animations off-screen (`IntersectionObserver`). Infinite loops (pulse, shimmer, glow) on persistent elements run once or not at all.
- For when a spinner or skeleton appears and how long it stays, see Loading and success in `content-ux.md`.

### Scroll-linked motion

- Never drive animation from `scroll` events / `scrollY` polling. Use CSS scroll/view timelines (`animation-timeline: view()`) where supported, `IntersectionObserver` for reveals and pausing.
- Reveals are for marketing surfaces, fire once (`{ once: true, margin: "-100px" }`), and a page gets one hero entrance, not a fade-up on every section. `clip-path: inset(0 0 100% 0)` → `inset(0 0 0 0)` is a cheap reveal.
- Scroll-linked motion must not trigger continuous layout or paint on surfaces covering half the viewport area or more.

### Layout-like effects

- Measure once, then animate via transform (FLIP): read `getBoundingClientRect` before and after the change, apply inverse transform, transition to identity. Never interleave layout reads and writes in the same frame.
- View transitions: navigation-level changes only; avoid for interaction-heavy UI or anything needing interruption.

## Gestures

- Feedback on pointer-down (`:active`, `pointerdown`), never only on `click`. During a drag, track the pointer 1:1 and respect the grab offset.
- Momentum dismissal: dismiss on velocity (`|distance|/elapsedMs > ~0.11`), not distance threshold alone. A flick should be enough. Hand the release velocity to the settling spring so there is no seam.
- Damping past boundaries (rising friction), never a hard invisible wall.
- Pointer capture once dragging starts; ignore additional touch points mid-drag.
- Set `touch-action` on the gesture surface (`pan-y` on a horizontal carousel, `none` only on surfaces that own every axis). Prefer native `scroll-snap` over a hand-rolled carousel.
- Gestures need a visible alternative (menu item); never the only path to an action.

## Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  /* keep opacity/color feedback, remove positional movement */
}
@media (prefers-reduced-transparency: reduce) {
  /* solid backgrounds, no backdrop blur */
}
```

Reduced motion means fewer and gentler animations, not zero. Reduced motion and hover gating ship with the animation, not as a follow-up. Gate hover motion behind `@media (hover: hover) and (pointer: fine)`. Avoid full-viewport moving backgrounds and slow looping oscillation.

## Removing motion

When a surface feels slow or over-animated, put each animation through the frequency table and purpose test above. Reduce means a smaller version of the same motion (slide → opacity 150ms; hover scale → color ≤150ms; stagger capped at 30ms or dropped). Before deleting, also delete what depends on it: hidden start states (`opacity: 0` initial, fill-mode `forwards`), `transitionend`/`onExitComplete` waits and duration-sized timeouts, focus moved in animation callbacks, and tests that wait on animation classes. A removed `layout` animation can expose a layout jump; keep it and report the jump.

Report each animation you kept with its location and the purpose that saved it, so the user can check the verdict. List separately the ones you kept that are badly built, such as an `ease-in` entrance, for a fix pass. After the removals, delete what they orphaned: unreferenced `@keyframes` and animation utilities, and motion-library imports in files that no longer animate. If nothing imports the motion library anymore, propose removing the dependency.

## Debugging

Slow animations 2–5× or step frame-by-frame in the DevTools Animations panel to check crossfades, transform-origin, and property sync. Confirm jank with a Performance recording, not by feel; CPU throttling doesn't model a weak GPU. Test gestures and touch on real devices, and say which findings need one. Review with fresh eyes the next day.
