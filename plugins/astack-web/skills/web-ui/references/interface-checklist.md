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
- Submit stays enabled until the request starts, then shows its pending state at once (see Loading and success in `content-ux.md`); label the action specifically ("Save API Key", not "Continue").
- Checkbox/radio label + control share one hit target, no dead zones.
- Warn before navigation with unsaved changes (router guard / `beforeunload`).
- Destructive actions: prefer an undo toast that stays 5–10s over a confirmation dialog. Use `AlertDialog` (not plain `Dialog`) only for irreversible or batch operations. Never destroy silently.

## Content handling

- Text containers handle long content: `truncate`, `line-clamp-*`, or `overflow-wrap: anywhere` for emails and URLs; flex children need `min-w-0` for truncation to work; avatars, icons, badges, and trailing actions get `shrink-0`.
- Handle empty strings/arrays. Design the empty state, don't render broken UI.
- Anticipate short, average, and very long user-generated content. Lists, cards, and rows get a worst-case data pass (`references/worst-case-data.md`).
- Counts pluralize via `Intl.PluralRules` ("1 member"); relative times switch to an absolute date after about a week.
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

- `touch-action: manipulation` on tappables; press feedback on `:active` / `pointerdown`, not only on `click`.
- `-webkit-tap-highlight-color: transparent` once on `html`, and then every tappable needs its own `:active` state.
- Inputs at 16px minimum, or iOS zooms on focus and never zooms back. Fix that instead of disabling zoom. Set `inputmode`, `enterkeyhint`, and `autocapitalize="none"` on codes and usernames.
- `100dvh` for app shells and bottom-pinned UI; `100svh` for heroes (no shift as the URL bar collapses); never `100vh`.
- `overscroll-behavior: none` on `html, body` in app-like UIs (keep pull-to-refresh on documents); `contain` on inner scrollers, modals, drawers, sheets. Never a `touchmove` + `preventDefault()` listener.
- `env(safe-area-inset-*)` on fixed headers, tab bars, toasts, and sheets needs `viewport-fit=cover` in the viewport meta, or every inset is `0`.
- `user-select: none` on controls (buttons, tabs, chips, drag handles) so long-press doesn't select labels; never on `body` or content.
- 44×44px minimum touch targets (expand hit area with padding or pseudo-element when the visual is smaller).
- `autoFocus` sparingly, desktop-only, single primary input.
- Gate hover effects behind `@media (hover: hover) and (pointer: fine)`; touch leaves `:hover` stuck after a tap. Branch on capability queries, never user-agent sniffing.
- Device emulation reproduces none of the above. Verify on a real phone, or say which items are unverified.

## Theming and i18n

- Dark theme: `color-scheme: dark` on `<html>`; one `<meta name="theme-color">` per `prefers-color-scheme`, matching the top-of-page background; explicit colors on native `<select>`.
- Dates/numbers/currency via `Intl.*` (copy via the project's i18n library), never hardcoded formats.
- Brand names, code tokens, identifiers wrapped with `translate="no"`.

## Stack conventions (examples: Tailwind, shadcn)

- `h-dvh` (app shell) or `min-h-svh` (hero), never `h-screen` (mobile browser chrome).
- Fixed `z-index` scale from the project; no arbitrary `z-[…]` values.
- `size-*` for square elements instead of `w-*` + `h-*`.
- `cn` (`clsx` + `tailwind-merge`) for conditional class logic.
- Loading states use structural skeletons matching content shape, not generic spinners.
- Accessible primitives (e.g. Base UI, Radix) for anything with keyboard/focus behavior; never rebuild keyboard/focus handling by hand; never mix primitive systems in one interaction surface.
- Toasts, command menus, OTP inputs, animated numbers, drag and drop, and long-list virtualization come from the project's existing library or an established one, not hand-rolled.
- No `useEffect` for anything expressible as render logic.

## Hydration safety

- `value` needs `onChange` (or use `defaultValue`); guard server/client date rendering; `suppressHydrationWarning` only where truly needed.
