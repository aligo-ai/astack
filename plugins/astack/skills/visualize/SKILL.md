---
name: visualize
description: Show structure, flow, or a comparison as a diagram or an HTML page, in the format the destination renders. Use when the user adds `/visualize` to another skill's request, asks to visualize something, or text alone hides the shape.
---

# Visualize

A picture earns its place when the reader needs the shape: what calls what, what happens in which order, how states move, or how options compare across several attributes. When three sentences cover it, write the three sentences.

## Alongside another skill

When `visualize` appears in another skill's request, as in `/astack:pr /astack:visualize` or `$astack:how $astack:visualize <question>`, run that skill as usual and apply this one to its output. The other skill still decides the content. This skill decides only how it is shown.

## Format follows the destination

| The reader sees it in | Format |
|---|---|
| A PR body, an issue, a GitHub comment, or a Markdown file in the repo | Mermaid in a fenced block, or a table |
| The conversation | One self-contained HTML page |

GitHub renders Mermaid, so the reader sees the diagram without opening anything. A page in the conversation holds more: a diagram beside the code it explains, a comparison side by side, a file map with notes.

## View follows the point

| The point is about | View |
|---|---|
| Calls between parts, in order | Sequence diagram |
| Control flow or a pipeline | Flowchart |
| States and transitions | State diagram |
| Data shapes and their relations | ER or class diagram |
| Where code lives, or what a change touched | File tree with a one-line note per entry |
| Options against several attributes | Table |

Give each point one view, and a page two or three views at most. Keep only the nodes the reader needs, and label each edge with what moves along it. When a diagram sits beside a prototype or code view of the same flow, reuse the same IDs and labels across surfaces and update them together.

For a diff, show three things at a higher altitude than line review: the touched files grouped by responsibility, the flow the change altered, and the few hunks that matter, each with a note on why.

## Words

Every word on the visual follows `../writing/SKILL.md` in the mode for its language: the title, the answer sentence, node and edge labels, table cells, notes, and button text. Before you show it, reread the text against `writing` and rewrite what it flags.

## Mermaid

- Use `flowchart LR` for pipelines and `flowchart TD` for hierarchies.
- Quote labels that hold punctuation: `A["parse(input)"]`.
- Keep a diagram under about 15 nodes. Split a bigger one or drop detail.
- Add no colors or styles. GitHub picks the theme.
- After posting, open the rendered page and confirm the diagram drew instead of a syntax error box.

## HTML page

- Write one file with CSS and JS inline and no build step. Draw diagrams as inline SVG, or load Mermaid from a pinned URL such as `https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs`. Load nothing else.
- Lead with the question as the title and the answer in one sentence, then the views. Cite code as `path:line` text.
- Define colors as tokens on `:root`, redefine them under `@media (prefers-color-scheme: dark)` for dark mode.
- The page reads at phone width with no horizontal page scroll. Wide tables and diagrams scroll inside their own box.
- Write the text in the language the `## astack` block sets, Korean by default.
- Save the file outside the repo, in the scratchpad or `$TMPDIR`, named after its subject, unless the user asks to keep it.

### Look

When astack-web is installed, read `web-ui` from the copy your skill list points to, and apply its visual design reference to layout, type, and color, its data UI reference to tables and KPIs, and its interface checklist to contrast, focus, and semantics. Skip its motion and choreography references, because a page that explains needs no animation. This file decides the format and `web-ui` decides the look.

Without astack-web: a system font stack, 16px body text at line height 1.5, prose no wider than 70ch, one accent color, and WCAG AA contrast in both themes.

### Show it

Use the first one the harness offers:

1. T3 Code: `html_preview` with the file path, then `html_render`.
2. An Artifact tool: publish the file as a private Artifact and give the link.
3. Otherwise: give the absolute path and say to open it in a browser.

## Done

Done when the visual sits where the reader will see it and shows the point the text states. Report the format and its location in one line.
