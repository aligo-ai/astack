# Visual design craft

Layout, typography, color, and polish guidance for product UI. A product surface wants predictable grids, consistent densities, and tokens first. Consistency is an affordance.

## Layout and spacing

- All spacing comes from the project's scale (e.g. Tailwind's); no arbitrary values (`gap-[13px]`).
- Rhythm through contrast: tight grouping for related elements (8–12px), generous separation between sections (48–96px). Equal spacing everywhere = no hierarchy.
- Flexbox for 1D (rows, nav, button groups, component internals); Grid for 2D (page structure, dashboards); container queries for components, viewport queries for pages.
- `gap` over margins for sibling spacing.
- Squint test: primary element, secondary element, and groupings must survive blurred vision. Hierarchy combines 2–3 dimensions (size, weight, space); size ratio ≥ ~3:1 for strong contrast, Bold vs Regular (Medium vs Regular is barely visible).
- Hierarchy by de-emphasis: to make the primary element stand out, mute the secondary ones (softer color, lighter weight, smaller) instead of inflating the primary. Not everything can be bold.
- Labels are a last resort: format and position should carry meaning ("$19.99" needs no "Price:" label; the top line of a card reads as its title). When a label is needed, treat it as the secondary element, not a shouting prefix.
- When spacing feels ambiguous, start with too much white space and remove until it works. Cramped is harder to diagnose than airy.
- Don't wrap everything in cards; never nest cards in cards; break identical card-grid monotony (vary spans, mix with non-card content).
- Consistent subtle shadow scale (sm→xl); elevation reinforces hierarchy, never decoration. Realistic depth pairs a tight dark shadow (direct light) with a larger soft one (ambient); overlap elements across boundaries to reinforce layering.
- Optical alignment: nudge icons that look off-center (play icons shift right); text at `margin-left: 0` can need `-0.05em` to optically align. Only when it actually looks wrong, no speculative nudges.

## Typography

- One well-tuned family carries a product UI; fixed `rem` scale (no fluid type in app UI), ratio 1.125–1.2, ~5 sizes total. Fewer sizes with more contrast: 14/15/16px neighbors are muddy hierarchy.
- Body ≥16px / 1rem; `rem` not `px` (respects user settings); never disable zoom.
- Measure 45–75ch (`max-width: 65ch`); line-height tighter for headings (1.1–1.2), looser for body (1.5–1.7), looser still for scripts with tall marks (Vietnamese, Thai) and Korean.
- Tracking is size-specific, never one value everywhere: large headings `-0.01em` to `-0.02em`, body near `0`, small text slightly positive.
- Light-on-dark text compensates on three axes: +0.05–0.1 line-height, +0.01–0.02em letter-spacing, optionally one weight step up.
- ALL-CAPS labels need `letter-spacing: 0.05em`–`0.12em`.
- ≤3–4 weights, each with a defined role; load only used weights; `font-display: swap` + metric-matched fallback against layout shift.
- `tabular-nums` for aligned numbers; `font-variant-ligatures: none` in code.

## Color

- Product register: restrained and semantic-first. Accent reserved for primary action, current selection, state indicators, not decoration. Every color means the same thing on every screen.
- All colors from the project's tokens; no hardcoded values. Two layers: primitive (`--blue-500`) and semantic (`--color-primary`); dark mode redefines only the semantic layer.
- Each working color is a scale (~9 shades from near-white to near-black), defined up front. Hierarchy problems are often solved by moving along an existing scale, not by inventing a new color.
- Design core layouts grayscale-first: if hierarchy doesn't work in gray, color is masking the problem, not fixing it.
- Visual weight ~60% neutral surfaces / 30% supporting / 10% accent. Accents work because they're rare.
- Contrast: WCAG AA, 4.5:1 body text, 3:1 large text and UI components. Never rely on color alone; pair with icon/label.
- Never gray text on colored backgrounds; use a darker shade of that color or transparency.
- Dark mode is not inverted light mode: depth via lighter surfaces (3-step scale) instead of shadows; slightly desaturated accents; slightly reduced body weight.
- Heavy alpha usage signals an incomplete palette; define explicit overlay colors (exception: focus rings).

## Depth and translucency

- Translucent chrome (sticky headers, toolbars, sheets) is `backdrop-filter: blur()` over a semi-transparent token background with content scrolling under it. Never stack a translucent surface on another; legibility collapses. Honor `prefers-reduced-transparency` with a solid fallback.
- Text over translucency gets higher contrast and can go one weight up; no flat gray.
- Where floating chrome overlaps scrolling content, a short fade mask reads better than a hard 1px divider. A gradient fade needs extra stops along an ease curve, or its edge shows.
- A blocking task dims the background with a scrim; a parallel, non-blocking panel separates by elevation without one.

## Anti-slop defaults

Reflexes of generated UI to suppress unless explicitly requested:

- No gradients by default, never purple/multicolor gradients (the AI-design giveaway).
- No glow effects as primary affordances.
- One accent color per view; Tailwind's default shadow scale over custom shadows.
- Empty states get one clear next action, not decorative blankness.
- No decorative hero-metric layouts with fake numbers; prominent metrics must show real data.

## Polish pass (before calling UI work done)

Order matters: align to the design system first. Polish without alignment is decoration on drift.

1. **Name drift by root cause**: missing token (add value), one-off implementation (swap to shared component), or conceptual misalignment (rework flow). Fixing the symptom compounds drift.
2. **Flow shape matches neighbors**: modal vs full-page, inline edit vs route, save-on-blur vs explicit submit, optimistic vs pessimistic. Same shape as comparable flows elsewhere, same nouns/verbs as the rest of the product.
3. **Progressive disclosure matches neighbors**: don't expose 40 fields where adjacent screens reveal 5 at a time.
4. **Systematic sweep**: alignment to grid at all breakpoints; all interaction states present; copy terminology/capitalization consistent; icons from the one established set, optically aligned; empty/error/loading/long-content handled; no layout shift; no console errors.
5. **Triage** cosmetic vs functional when time is tight. Functional ships first, but never perfect one corner while leaving another rough.
6. **Use it yourself**: walk the real path in a browser; a clean lint/scan is a floor, not a verdict.

Never: polish before functional completeness; guess at ambiguous design-system principles (ask); create one-offs where shared components exist; introduce flows diverging from established patterns.
