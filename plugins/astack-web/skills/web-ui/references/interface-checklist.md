# Interface compliance checklist

Rule-level checklist for user-facing markup. Report violations as `file:line`.

## Accessibility

- Icon-only buttons need `aria-label`; decorative icons need `aria-hidden="true"`.
- Form controls need `<label>` (clickable via `htmlFor` or wrapping) or `aria-label`.
- `<button>` for actions, `<a>`/`<Link>` for navigation. Never `<div>`/`<span>` with click handlers.
- Interactive elements are keyboard-operable; custom widgets get roving tabindex (one `tabindex="0"`, arrows move within the group).
- Images need `alt` (or `alt=""` if decorative) plus explicit `width`/`height` to prevent CLS.
- Async updates (toasts, validation results) announce via `aria-live="polite"`; loading regions use `aria-busy` or status text. Toasts are never the only channel for critical information.
- Never `tabindex` greater than 0; Escape closes dialogs/overlays.
- Dialogs: trap focus while open, set initial focus inside, restore focus to the trigger on close, no unexpected page scroll on open.
- Headings are hierarchical `<h1>`–`<h6>`; skip link to main content; `scroll-margin-top` on heading anchors.
- Semantic HTML before ARIA.

## Focus

- Visible focus on all interactive elements: `focus-visible:ring-*` or equivalent, 2–3px, offset, ≥3:1 contrast.
- Never `outline-none` without a `:focus-visible` replacement; prefer `:focus-visible` over `:focus` (no ring on click).
- `:focus-within` for compound controls; `inert` (or native `<dialog>`) to trap focus in modals.

## Forms

- Correct `type` (`email`, `tel`, `url`, `number`) and `inputmode`; meaningful `name` + `autocomplete`; `spellCheck={false}` on emails/codes/usernames.
- Never block paste.
- Placeholders are examples ending with `…`, never a substitute for labels.
- Validate on blur (not per keystroke); errors inline next to fields with `aria-describedby` + `aria-invalid`; focus first error on submit.
- A disabled submit must explain why (helper text), not just sit gray.
- Submit stays enabled until request starts, then shows spinner; label the action specifically ("Save API Key", not "Continue").
- Checkbox/radio label + control share one hit target, no dead zones.
- Warn before navigation with unsaved changes (router guard / `beforeunload`).
- Destructive actions: undo window beats confirmation dialog; confirmation (`AlertDialog`, not plain `Dialog`) only for truly irreversible or batch operations. Never immediate silent destruction.

## Content handling

- Text containers handle long content: `truncate`, `line-clamp-*`, or `break-words`; flex children need `min-w-0` for truncation to work.
- Handle empty strings/arrays. Design the empty state, don't render broken UI.
- Anticipate short, average, and very long user-generated content.
- Typography details: `…` not `...`; curly quotes in rendered copy; `tabular-nums` for number columns; `text-wrap: balance`/`pretty` on headings; non-breaking spaces in `10&nbsp;MB`, `⌘&nbsp;K`, brand names; loading labels end with `…`.

## Performance

- Virtualize lists >50 items (virtual list, or `content-visibility: auto`).
- No layout reads in render (`getBoundingClientRect`, `offsetHeight`, `scrollTop`); batch DOM reads/writes.
- Prefer uncontrolled inputs; controlled inputs must be cheap per keystroke.
- Below-fold images `loading="lazy"`; above-fold critical images high priority; preconnect CDN domains; preload only the critical font weight with `font-display: swap`.

## Navigation and state

- URL reflects state: filters, tabs, pagination, expanded panels in query params; stateful UI is deep-linkable.
- Links are real links (Cmd/Ctrl+click, middle-click work).

## Touch and mobile

- `touch-action: manipulation`; intentional `-webkit-tap-highlight-color`.
- `overscroll-behavior: contain` in modals/drawers/sheets.
- 44×44px minimum touch targets (expand hit area with padding or pseudo-element when the visual is smaller).
- `autoFocus` sparingly, desktop-only, single primary input.
- Full-bleed layouts respect `env(safe-area-inset-*)`.
- Gate hover effects behind `@media (hover: hover) and (pointer: fine)`.

## Theming and i18n

- Dark theme: `color-scheme: dark` on `<html>`; `<meta name="theme-color">` matches background; explicit colors on native `<select>`.
- Dates/numbers/currency via `Intl.*` (copy via the project's i18n library), never hardcoded formats.
- Brand names, code tokens, identifiers wrapped with `translate="no"`.

## Stack conventions (examples: Tailwind, shadcn)

- `h-dvh`, never `h-screen` (mobile browser chrome).
- Fixed `z-index` scale from the project; no arbitrary `z-[…]` values.
- `size-*` for square elements instead of `w-*` + `h-*`.
- `cn` (`clsx` + `tailwind-merge`) for conditional class logic.
- Loading states use structural skeletons matching content shape, not generic spinners.
- Accessible primitives (e.g. Radix) for anything with keyboard/focus behavior; never rebuild keyboard/focus handling by hand; never mix primitive systems in one interaction surface.
- No `useEffect` for anything expressible as render logic.

## Hydration safety

- `value` needs `onChange` (or use `defaultValue`); guard server/client date rendering; `suppressHydrationWarning` only where truly needed.
