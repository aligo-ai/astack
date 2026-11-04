# Data tables and dashboards

Patterns for data-dense product surfaces: tables, lists with bulk actions, KPI/dashboard views.

## Tables

### Structure

- Semantic `<table>` with `<th scope="col">`/`<th scope="row">`; `role="grid"` only when cells are truly interactive with full keyboard support.
- Sticky header on any table that scrolls; sticky first column when rows lose identity while scrolling horizontally.
- Column count earns its place: show the columns that answer the table's primary question; move the rest behind a detail view, expandable row, or column-visibility control. 40 columns styled perfectly is still a failed table.
- Row height matches the task: 32px (compact) for scanning many rows, 40px by default, 48px (relaxed) for reading a few rich rows. Under `(pointer: coarse)` rows use 48px, because 32px and 40px rows fall below the 44px touch target. If audiences differ, offer a density toggle, not a compromise that serves neither.

### Cells

- Numbers right-aligned with `tabular-nums`, consistent precision and units; text left-aligned; never center data columns.
- One truncation strategy per column (`truncate` + full value on hover/detail); dates/numbers via `Intl.*` or the i18n library, relative dates ("2 days ago") get absolute value on hover.
- Status as text + color (badge), never color alone.
- Row-level actions: ≤2 inline, rest in an overflow menu; whole-row click navigates only if row has an obvious single destination, then real links, not `onClick` divs.

### Behavior

- Sort: indicator on the active column (direction shown), sortable columns discoverable, sort state in URL.
- Filters: applied filters always visible as removable chips with a clear-all; filter state in URL; result count shown.
- Bulk actions: header checkbox selects page with clear "select all N matching" escalation; selection count + actions in a persistent bar; destructive bulk actions confirm with the count.
- Pagination for shareable/bounded navigation, virtualization for continuous scanning of large sets (>50 rows rendered → virtualize either way); page size + page in URL.
- States: skeleton rows on load (not a blank table), designed empty state per cause (no data / no matches / load failed, see `references/content-ux.md`), row-level pending state during mutations.
- Responsive: tables don't shrink into illegibility. Drop secondary columns, or reshape rows into cards/list items at narrow widths.

## Dashboards

- One question per view: the layout answers "is everything okay / what changed?" Hierarchy follows importance, not chart size availability.
- KPI tiles: value + label + comparison context (delta vs previous period, target, or sparkline). A number with no comparison is decoration.
- `tabular-nums` everywhere values update; keep tile layout stable across value widths (no jumping when 99 → 100).
- Every aggregate drills down: tile/chart segment links to the filtered table view behind it. Dead-end metrics frustrate.
- Time range control is global, visible, and in the URL; all widgets obey it or state their exception.
- Loading: per-widget skeletons matching widget shape; one slow widget must not blank the whole board.
- Refresh semantics visible ("as of 14:02", auto-refresh interval); stale data marked, not silently wrong.
- Chart specifics (color encoding, axes, legends) follow the project's chart rules; same semantic color = same meaning as the rest of the app.
