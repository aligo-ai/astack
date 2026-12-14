# Diagram design

Write the claim in one sentence. Name the subject and what the reader must trace. A request can cross services, take a branch, or change a job's state. Pick one of those questions per diagram.

## Choose the layout

| What the reader needs to trace | Type and layout |
|---|---|
| Who calls whom, in what order | Sequence diagram. Put actors across the top. Run time down their lifelines, one message per row. Show returns separately. |
| Which condition picks the next step | Flowchart. Keep the main path straight. Put the question in a diamond and label each exit with its outcome. Rejoin only where the paths share a step. |
| How one subject changes state | State diagram. Lay out the normal progression in order. Put waits and retries alongside it. Label transitions with events and guards. Mark terminal states. |
| Who owns each handoff | Swimlanes. Give each owner a lane and advance steps along a common axis. Label the payload where it crosses lanes. |
| Where work backs up | Pipeline. Converge producers on a visible queue before the workers. Distinguish queued work from active work. Show capacity only when known. |
| What feeds back into the next round | Cycle. Close the last edge back to the first step. Use the center for shared state only if it accumulates across rounds. |
| What contains or depends on what | Architecture diagram. Nest components inside their actual boundaries. Arrange dependencies in layers and keep one arrow convention. For a hierarchy, put parents above siblings grouped by parent. |
| What a migration rewires | Before and after diagrams. Keep unchanged nodes in matching positions where possible. Name added and removed links in text. |
| Which records relate and how many | ER diagram. Group fields under entity names and mark cardinality at both ends. For a physical schema, join the matching key rows. For classes, separate fields from methods and distinguish inheritance from association. |

If GitHub Mermaid cannot express the layout clearly, use a simpler Mermaid view or a table. Leave GitHub styling to the renderer.

## Adapt the HTML template

Replace the order example, including the page title, answer, accessible names and IDs. Give each SVG its own marker IDs. Keep both token sets, the plain paper background and the fallback font stacks. Use muted arrows by default, accent for the decisive handoff and link for external calls. Match each arrowhead to its stroke.

Use `paper-2` for containers, `rule` and `rule-solid` for borders, `accent-tint` for highlights and `ink-strong` for dark text on light fills.

Keep 8px of horizontal padding around node labels. Use 12px semibold sans for names and 9px mono for technical identifiers. Set Korean edge labels and eyebrows in 12px medium sans without tracking or case changes. Set `lang="en"` on an English eyebrow in a Korean page to retain the uppercase mono style. Leave 6 to 10px between each paper mask and its line. Keep parallel routes 12px apart and round turns with an 8px radius. Match the SVG minimum width to its viewBox width so only the diagram scrolls on a phone.

## Lay out inline SVG

1. Measure labels in the display font. Size each box to its longest line plus padding on both sides. Wrap at phrase boundaries with separate `tspan` lines and grow the box to fit. Align peers on a 4px grid. Reserve space between rows for edge labels.
2. Draw connectors behind nodes. Start and end at the shape boundary. For a horizontal edge from a box at `(x, y)` of size `w × h`, leave its right side at `(x + w, y + h/2)`. Keep the template’s 8 by 6 markers at `refX="7"` so the node mask covers the tip by one stroke width. Route retries around the outside. Give parallel edges separate tracks.
3. Put each edge label beside a straight segment, clear of bends and arrowheads. Use verbs for actions and nouns for states. Keep identifiers exact. Move long explanations into the caption.
4. Set the `viewBox` from the outer bounds of shapes, text, strokes and markers plus a margin. Keep a readable minimum width inside the page's scroll container.
5. Use the page accent for the path that proves the claim. Pair it with a heavier stroke or explicit label so the meaning survives without color. Give the SVG `role="img"` and reference a unique `title` and `desc` in that order in `aria-labelledby`. Describe the outcome and any decisive branch in prose.

## Check and repair

Trace the rendered paths against the source, including failures and returns. Check edge direction, branch outcomes and cardinality. Follow the GitHub render check in the skill. For HTML, inspect phone and desktop widths in both themes. Check contrast, clipped markers, ambiguous crossings and overlapping text.

Fix the cause. Widen a box or wrap its label, move a branch to a free lane, or enlarge the bounds. Split a crowded view before shrinking type. Render again and retrace the affected paths. If you cannot inspect the result, say which checks remain open.
