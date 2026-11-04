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

| Need                                                      | Tool                                 |
| --------------------------------------------------------- | ------------------------------------ |
| Hover, press, color, a class or attribute toggle          | CSS transition                       |
| Entry on mount, no JS state                               | `@starting-style`                    |
| Predetermined motion that plays while the page is busy    | CSS animation (off the main thread)  |
| JS control without a library                              | WAAPI (`element.animate()`)          |
| Springs, layout animations, exit animations, gesture values | The project's motion library (Motion) |

If the task needs a component (toast, drawer, command menu, dropdown), use the project's primitive or an established library rather than hand-rolling one.

## Easing

- Entering or exiting: `ease-out` (starts fast, feels responsive). Default when unsure.
- Moving/morphing on screen: `ease-in-out`.
- Hover/color change: `ease`. Constant motion (marquee, progress fill): `linear`.
- **Never `ease-in` on UI.** It delays the exact moment the user watches; `ease-out` at 200ms feels faster than `ease-in` at 200ms.
- Built-in easings are weak; prefer strong custom curves. Take new ones from easing.dev or easings.co instead of hand-rolling.

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1); /* iOS-like drawer */
```

## Duration

| Element                  | Duration      |
| ------------------------ | ------------- |
| Button press feedback    | 100–160ms     |
| Tooltips, small popovers | 125–200ms     |
| Dropdowns, selects       | 150–250ms     |
| Modals, drawers          | 200–500ms     |
| Marketing / explanatory  | Can be longer |

UI animations stay under 300ms. Exits faster than entrances. Asymmetric timing: slow where the user is deciding (hold-to-confirm 2s `linear`, since progress shouldn't ease), fast where the system responds (release 200ms ease-out). A faster spinner makes the same load feel shorter.

Match the component's personality: a dashboard stays crisp; a toast can run slightly slower with `ease` (400ms) to feel elegant. Personality never overrides the frequency table.

## Physicality

- Never enter from `scale(0)`. Start `scale(0.95)` (range 0.9–0.97) + `opacity: 0`; nothing real appears from nothing.
- Pressables get `transform: scale(0.97)` on `:active` with `transition: transform 160ms var(--ease-out)` (subtle: 0.95–0.98). `scale()` scales the label and icons too, which is what reads as a press.
- Popovers, menus, and tooltips scale from their trigger: the primitive's origin variable (`var(--transform-origin)` in Base UI, `var(--radix-popover-content-transform-origin)` in Radix). **Modals exempt**: keep centered origin, and fade the backdrop with them.
- Exit along the path you entered. A toast that slides in from the bottom leaves through the bottom.
- Tooltips: delay the first, open adjacent ones instantly with no animation (`transition-duration: 0ms`).
- Stagger group entrances 30–80ms apart, for groups seen occasionally. Stagger is decorative; never block interaction on it.

## Interruptibility

- CSS **transitions** retarget mid-animation; **keyframes** restart from zero. Use transitions for anything triggered rapidly (toasts, toggles).
- Use `@starting-style` for entry animation without JS; fall back to the `data-mounted` + effect pattern where support lacks.
- Springs keep velocity when interrupted, ideal for gestures a user may reverse. Motion: `{ type: "spring", duration: 0.5, bounce: 0.2 }`.
- Default spring has no overshoot (`bounce: 0`). Add bounce (0.1–0.3) only when the gesture carried momentum (a flick, a drag release) or the surface is playful. Overshoot on a menu that faded in feels wrong.
- On interrupt, animate from the current on-screen value, never from the logical target, or the element jumps. Never lock out input during a transition.

## Performance

The frame budget is 16.7ms at 60Hz and 8ms at 120Hz. Design against 8ms, and judge on a mid-range phone, not a fast laptop.

| Tier            | Properties                                                                   |
| --------------- | ---------------------------------------------------------------------------- |
| Composite only  | `transform`, `opacity`; in current Chrome/Firefox also `filter`, `clip-path`, `background-color` |
| Paint           | `box-shadow`, `border-radius`, `color`                                       |
| Layout          | `width`, `height`, `padding`, `margin`, `top`, `left`, `border-width`        |

Swap down a tier: size changes → `scale()`; position → `translate()`; `display`/`visibility` swaps → `opacity`; animated `box-shadow` → `filter: drop-shadow()`. Accordions are the tolerated layout exception: keep them short (~200ms) and animate to a measured height, not `auto`.

- `translate` percentages are relative to the element's own size, so prefer `translateY(100%)` over hardcoded px.
- Never `transition: all`; list the exact properties.
- Don't drive per-element motion via a CSS variable on a parent (style recalc on every descendant, worse as content grows); set `transform` on the element.
- Hand-rolled animation never goes through state: no `setState` per frame in rAF, pointer, scroll, or drag handlers. Write `ref.current.style.transform` or a motion value.
- JS on `requestAnimationFrame` competes with the main thread. Motion that plays during navigation, fetching, or hydration (a route-change tab indicator) belongs in CSS or WAAPI.
- Motion (Framer Motion) hands `opacity`, `transform`, `clip-path`, and `filter` to WAAPI. The `x`/`y`/`scale`/`rotate` shorthands are hardware-accelerated from `motion` 14.2; before that, use the full `transform` string. Layout animations (`layout`, `layoutId`), `onUpdate`, `transformTemplate`, inertia, and motion-value-driven values run on the main thread in every version.
- Mask a crossfade that won't settle with `filter: blur(2px)` during the transition. 2–5px is enough; keep animated blur under 20px, one-shot, never on large surfaces or `backdrop-filter` areas.
- `will-change: transform` only after you see a 1px shift at start/end or measure dropped frames, on the animating element only. Never on `*` or large containers.
- One animation system per surface; add no animation library beyond the one the project uses.
- Pause looping animations off-screen (`IntersectionObserver`). Infinite loops (pulse, shimmer, glow) on persistent elements run once or not at all.
- Don't show a spinner or shimmer for work that resolves under ~300ms; the flash reads as a glitch.

### Scroll-linked motion

- Never drive animation from `scroll` events / `scrollY` polling. Use CSS scroll/view timelines (`animation-timeline: view()`) where supported, `IntersectionObserver` for reveals and pausing.
- Reveals are for marketing surfaces, fire once (`{ once: true, margin: "-100px" }`), and a page gets one hero entrance, not a fade-up on every section. `clip-path: inset(0 0 100% 0)` → `inset(0 0 0 0)` is a cheap reveal.
- Scroll-linked motion must not trigger continuous layout or paint on large surfaces.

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

## Debugging

Slow animations 2–5× or step frame-by-frame in the DevTools Animations panel to check crossfades, transform-origin, and property sync. Confirm jank with a Performance recording, not by feel; CPU throttling doesn't model a weak GPU. Test gestures and touch on real devices, and say which findings need one. Review with fresh eyes the next day.
