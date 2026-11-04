# Motion standards

Values, curves, and rules for UI animation. Cite exact values in guidance; don't approximate.

## Should it animate at all?

| Frequency                                            | Decision                     |
| ---------------------------------------------------- | ---------------------------- |
| 100+ times/day (keyboard shortcuts, command palette) | No animation. Ever.          |
| Tens of times/day (hover, list navigation)           | Remove or drastically reduce |
| Occasional (modals, drawers, toasts)                 | Standard animation           |
| Rare/first-time (onboarding, celebrations)           | Can add delight              |

**Never animate keyboard-initiated actions.** Valid purposes for motion: feedback, spatial continuity, state indication, explanation, preventing a jarring change. "Looks cool" on a frequent element is not valid.

## Easing

- Entering or exiting: `ease-out` (starts fast, feels responsive).
- Moving/morphing on screen: `ease-in-out`.
- Hover/color change: `ease`. Constant motion (marquee, progress): `linear`.
- **Never `ease-in` on UI.** It delays the exact moment the user watches; `ease-out` at 200ms feels faster than `ease-in` at 200ms.
- Built-in easings are weak; prefer strong custom curves:

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1); /* iOS-like drawer */
```

No bounce/elastic in product UI; reserve subtle bounce (0.1–0.3) for drag-to-dismiss or playful moments.

## Duration

| Element                  | Duration  |
| ------------------------ | --------- |
| Button press feedback    | 100–160ms |
| Tooltips, small popovers | 125–200ms |
| Dropdowns, selects       | 150–250ms |
| Modals, drawers          | 200–500ms |

UI animations stay under 300ms. Exits faster than entrances. Asymmetric timing: slow where the user is deciding (hold-to-delete 2s linear), fast where the system responds (release 200ms ease-out).

## Physicality

- Never enter from `scale(0)`. Start `scale(0.95)` + `opacity: 0`; nothing real appears from nothing.
- Pressables get `transform: scale(0.97)` on `:active` with `transition: transform 160ms ease-out` (subtle: 0.95–0.98).
- Popovers scale from their trigger: `transform-origin: var(--radix-popover-content-transform-origin)` (Radix). **Modals exempt**: keep centered origin.
- Tooltips: delay the first, open adjacent ones instantly with no animation.
- Stagger group entrances 30–80ms apart; stagger is decorative, never block interaction on it.

## Interruptibility

- CSS **transitions** retarget mid-animation; **keyframes** restart from zero. Use transitions for anything triggered rapidly (toasts, toggles).
- Use `@starting-style` for entry animation without JS; fall back to the `data-mounted` + `useEffect` pattern where support lacks.
- Springs keep velocity when interrupted, ideal for gestures a user may reverse. Motion (Framer Motion): `{ type: "spring", duration: 0.5, bounce: 0.2 }`.

## Performance

- Animate `transform` and `opacity` only; `width`/`height`/`margin`/`top` trigger layout+paint.
- `translate` percentages are relative to the element's own size, so prefer `translateY(100%)` over hardcoded px.
- Don't drive per-element motion via a CSS variable on a parent (recalcs all children); set `transform` on the element.
- Motion/Framer Motion shorthands (`x`, `y`, `scale`) run on the main thread and drop frames under load; use the full `transform` string, or plain CSS/WAAPI for predetermined motion.
- Mask an imperfect crossfade with subtle `filter: blur(2px)` during the transition; keep blur small, it's expensive, especially in Safari.

### Blur, filters, layers

- Animated blur ≤8px, one-shot only. Never continuous, never on large surfaces or `backdrop-filter` areas. Prefer opacity + translate before blur.
- `will-change` only during an active animation, applied surgically; never left on permanently, never on many/large elements.
- One animation system per surface: don't layer CSS transitions and a JS animation library on the same element, and don't introduce extra animation libraries beyond the one the project uses.
- Pause looping animations when off-screen (`IntersectionObserver`).

### Scroll-linked motion

- Never drive animation from `scroll` events / `scrollY` polling. Use CSS scroll/view timelines (`animation-timeline: view()`) where supported, `IntersectionObserver` for reveals and pausing.
- Reveal-on-scroll: `{ once: true }`, don't replay on every pass.
- Scroll-linked motion must not trigger continuous layout or paint on large surfaces.

### Layout-like effects

- Measure once, then animate via transform (FLIP): read `getBoundingClientRect` before and after the change, apply inverse transform, transition to identity. Never interleave layout reads and writes in the same frame.
- View transitions: navigation-level changes only; avoid for interaction-heavy UI or anything needing interruption.

## Gestures

- Momentum dismissal: dismiss on velocity (`|distance|/elapsedMs > ~0.11`), not distance threshold alone. A flick should be enough.
- Damping past boundaries (rising friction), never a hard invisible wall.
- Pointer capture once dragging starts; ignore additional touch points mid-drag.
- Gestures need a visible alternative (menu item); never the only path to an action.

## Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  /* keep opacity/color feedback, remove positional movement */
}
```

Reduced motion means fewer and gentler animations, not zero. Gate hover motion behind `@media (hover: hover) and (pointer: fine)`.

## Debugging

Slow animations 2–5× or step frame-by-frame in DevTools to check crossfades, transform-origin, and property sync. Test gestures on real devices. Review with fresh eyes the next day.
