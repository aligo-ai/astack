---
name: web-ui
description: Build or restyle user-facing web screens to a high bar. Use when work touches markup, forms, layout, motion, copy, interactive widgets, tables, or dashboards. Holds interface, motion, visual, and content standards.
---

# Web UI

This is general craft guidance. It sits below the nearest `AGENTS.md` or `CLAUDE.md`, `docs/rules/`, nearby code and tests, and the repo's design tokens and primitives. When they conflict, the repo wins. Use this to raise quality where the repo is silent.

## Read what the change touches

| Work touches | Read |
|---|---|
| Markup, forms, focus, images, i18n, or front-end performance | `references/interface-checklist.md` |
| Animation, transitions, gestures, or removing motion | `references/motion.md` |
| Several elements moving together: staggered lists, hero entrances, view swaps, or multi-step flows | `references/choreography.md` |
| Layout, spacing, type, color, a new screen, or visual polish | `references/visual-design.md` |
| Dialogs, menus, tabs, comboboxes, or custom controls | `references/component-patterns.md` |
| Labels, errors, empty states, loading, or success feedback | `references/content-ux.md` |
| Tables, bulk actions, KPIs, or dashboards | `references/data-ui.md` |
| Lists, cards, rows, or anything rendering user data | `references/worst-case-data.md` |

Logic-only changes need none of them. Apply concrete values from the reference, rather than pasting whole sections.

## Before you build

- Reuse existing components, hooks, tokens, and flow shapes before adding anything. Add no dependency for local UI behavior.
- Use the project's primitive library for widgets with focus or keyboard behavior, and an established library for toasts, command menus, and virtualization. Never hand-roll them.
- When a look is unsettled, prototype before committing to it.
- Inspect generated component output before you accept it, and never overwrite an existing component without asking.

## Core rules

1. **Details compound.** Correct focus rings, tabular numbers, and quick press feedback go unnoticed one at a time, and they decide how the interface feels.
2. **Reuse before invention.** A polished screen that differs from its neighbors is drift.
3. **States are the spec.** Interactive elements cover default, hover, focus-visible, active, disabled, loading, error, and success. Data views cover empty, one, many, loading, error, and worst-case content (long names, unbreakable emails, huge counts). A missing state is a defect.
4. **Semantics first.** Use `<button>` for actions, links for navigation, and `<label>` for inputs. Reach for ARIA after semantics run out.
5. **Motion is opt-in.** Animate only for feedback, continuity, explaining state, or preventing a jarring change. The more often something fires, the less it should animate. Keyboard-driven actions stay instant. "This shouldn't animate" is a valid answer.
6. **Perceived speed counts.** Use strong decelerating curves (quart, quint, or expo, not the `ease-out` keyword) or springs, durations under 300ms (drawers and sheets up to 500ms), skeletons over spinners, and optimistic updates for low-stakes actions.
7. **Accessibility is not negotiable.** Keep keyboard paths, visible focus, WCAG AA contrast, 44 by 44px touch targets, and `prefers-reduced-motion`.
8. **Do not guess at the design system.** If a token or convention is ambiguous, ask rather than invent a parallel one.

## Flag on sight

- `transition: all`, `ease-in` on UI, entrances from `scale(0)`, animation on keyboard actions, keyframes on rapidly triggered elements, or `setState` per animation frame.
- `outline: none` with no `:focus-visible` replacement, `<div onClick>`, unlabeled icon buttons, or inputs without labels.
- Blocked paste, disabled zoom, inputs under 16px on mobile, `100vh` app shells, or hardcoded date, number, and plural formats instead of `Intl`.
- Gray text on color, spacing off the scale, or hardcoded colors that bypass tokens.
- Destructive actions with no confirm or undo, hover-only functionality, ungated `:hover` motion, or layout reads during render.
- Squished avatars, overflowing emails, and wrapping badges: missing `flex-shrink: 0`, `min-width: 0`, or `overflow-wrap: anywhere`.

Prevent network waterfalls first, reduce bundle cost second, then fix measured rerenders. Add no speculative memoization, and derive values during render rather than syncing them in effects.

Add no animation, abstraction, or dependency only to satisfy a guideline. For the review pass, use `web-review`.
