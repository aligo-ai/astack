# Component interaction patterns

Per-widget keyboard, focus, and ARIA contracts. Accessible primitives (e.g. Base UI, Radix, shadcn) usually deliver these, so the job is (a) use the right primitive instead of hand-rolling, and (b) verify composition didn't break the contract. When building anything custom, match the spec below.

## Universal contract

- Every widget reachable by Tab, operable without a pointer, with visible focus.
- Escape closes transient surfaces (dialog, menu, popover, tooltip) innermost-first.
- Arrow keys navigate _within_ a composite widget (menu, tabs, listbox, radio group); Tab leaves it. One tab stop per composite (roving tabindex).
- State is exposed: `aria-expanded` on triggers, `aria-selected`/`aria-checked` on options, `aria-current` for navigation, `aria-disabled` (still focusable) vs `disabled` per context.

## Per-widget quick specs

| Widget                   | Keyboard                                                                                          | Focus/ARIA notes                                                                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Dialog / AlertDialog     | Escape closes; Tab cycles inside                                                                  | Focus trapped; initial focus on first sensible control (AlertDialog: the least-destructive action); focus returns to trigger on close                  |
| Menu (dropdown)          | Arrows move, Enter/Space activates, typeahead jumps, Escape closes                                | Trigger has `aria-haspopup` + `aria-expanded`; items are `menuitem`, not focusable buttons in a div                                                    |
| Tabs                     | Left/Right (or Up/Down if vertical) moves tab, Home/End jump                                      | Roving tabindex on tablist; `aria-selected` on active tab; panel labeled by its tab; activate on focus (auto) preferred unless panel load is expensive |
| Combobox / Select        | Down opens list, arrows move, Enter selects, Escape closes without change, printable chars filter | Input keeps DOM focus; option "focus" is `aria-activedescendant`; `aria-expanded` on the input                                                         |
| Listbox (multi-select)   | Arrows move, Space toggles, Shift+arrows extends                                                  | `aria-multiselectable`; selection ≠ focus                                                                                                              |
| Checkbox / Switch        | Space toggles                                                                                     | Switch is `role="switch"` + `aria-checked`, for instant effect; checkbox for form submission; mixed state uses `aria-checked="mixed"`                  |
| Radio group              | Arrows move AND select; Tab enters/leaves group                                                   | One tab stop; checked (or first) item is the entry point                                                                                               |
| Accordion / Disclosure   | Enter/Space toggles                                                                               | Trigger is a real `<button>` with `aria-expanded` + `aria-controls`; don't put the button role on the heading                                          |
| Tooltip                  | Appears on focus AND hover; Escape dismisses                                                      | `aria-describedby` on trigger; never put interactive content in a tooltip (that's a popover)                                                           |
| Toast                    | n/a                                                                                               | `aria-live` region; auto-dismiss pauses on hover/focus; never the sole channel for critical info; must not steal focus                                 |
| Table/grid (interactive) | Arrows move cell focus only when grid semantics are real                                          | Plain data tables stay `<table>` with `<th scope>`; `role="grid"` only when cells are truly interactive and full grid keyboard support ships with it   |

## Red flags

- A primitive's parts recomposed in the wrong hierarchy (e.g., `Content` outside `Root`): contract silently broken.
- `onClick` on `<div>` inside an otherwise-accessible primitive.
- Custom typeahead/shortcut layer fighting the primitive's built-in keyboard handling.
- `role` added where the native element or primitive already provides it.
- Nested transient surfaces (menu in dialog): Escape must close only the innermost.
