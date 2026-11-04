# Visual design craft

Layout, typography, color, and polish guidance for product UI. A product surface wants predictable grids, consistent densities, and tokens first. Consistency is an affordance.

## Layout and spacing

- All spacing comes from the project's scale (e.g. Tailwind's); no arbitrary values (`gap-[13px]`).
- Rhythm through contrast: 8–12px between related elements in a group, 24–32px between groups, 48–96px between sections. Equal spacing everywhere = no hierarchy.
- Flexbox for 1D (rows, nav, button groups, component internals); Grid for 2D (page structure, dashboards); container queries for components, viewport queries for pages.
- `gap` over margins for sibling spacing.
- Squint test: primary element, secondary element, and groupings must survive blurred vision. Hierarchy combines 2–3 of size, weight, and color; for weight, use Bold vs Regular (Medium vs Regular is barely visible).
- Hierarchy by de-emphasis: to make the primary element stand out, mute the secondary ones (softer color, lighter weight, smaller) instead of inflating the primary. Not everything can be bold.
- Labels are a last resort: format and position should carry meaning ("$19.99" needs no "Price:" label; the top line of a card reads as its title). When a label is needed, treat it as the secondary element, not a shouting prefix.
- When spacing feels ambiguous, start with too much white space and remove until it works. Cramped is harder to diagnose than airy.
- Don't wrap everything in cards; never nest cards in cards. On marketing pages only, break identical card-grid monotony (vary spans, mix with non-card content). In product screens, grids of repeated items stay uniform; dashboards size tiles by importance (see `data-ui.md`).
- Shadows come from the repo's shadow scale. A Tailwind repo without a custom scale uses Tailwind's default `shadow-sm`→`shadow-xl`. A repo with no scale at all asks before defining one (core rule 8). Build each new step from a tight dark shadow (direct light) plus a larger soft one (ambient). Elevation reinforces hierarchy, never decoration; overlap elements across boundaries to reinforce layering.
- Optical alignment: nudge icons that look off-center (play icons shift right); text at `margin-left: 0` can need `-0.05em` to optically align. Only when it actually looks wrong, no speculative nudges.

## Typography

- One well-tuned family carries a product UI; fixed `rem` scale (no fluid type in app UI), ratio 1.125–1.2, ~5 sizes total. Fewer sizes with more contrast: 14/15/16px neighbors are muddy hierarchy.
- Body ≥16px / 1rem; `rem` not `px` (respects user settings); never disable zoom.
- Measure 45–75ch (`max-width: 65ch`); line-height tighter for headings (1.1–1.2), looser for body (1.5–1.7). Body text in Chinese, Japanese, Korean, Vietnamese, and Thai uses 1.6–1.8.
- Tracking is size-specific, never one value everywhere: 24px and up `-0.01em` to `-0.02em`, 12px and below `+0.01em`, everything else `0`.
- Light-on-dark text reads heavier than the same text on a light background. Compensate with +0.05–0.1 line-height and +0.01–0.02em letter-spacing, and adjust the weight per the dark mode rule in Color.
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
- Dark mode is not inverted light mode: depth via lighter surfaces (3-step scale) instead of shadows. Accent text and icons move one step lighter on the same scale (`--blue-500` → `--blue-400`), or lose 10–20% saturation when the scale has no lighter step. Accent fills behind text keep a step that passes 4.5:1 with their label. With a variable font, body weight drops by 50 (400 → 350); with static weights, keep the light-mode weight.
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
- One accent color per view; no one-off `box-shadow`.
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
