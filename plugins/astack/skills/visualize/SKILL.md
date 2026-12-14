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

Use a file tree with a one-line note per entry for where code lives or what changed. Use a table to compare options across attributes.

For any diagram, diagram import (`.drawio`, Mermaid, `.excalidraw`, PlantUML), interactive or animated diagram, or PNG/SVG/PDF diagram export, read `references/diagram-design.md` in full and follow it. It bundles the full Diagram Design system: 10 semantic patterns (`references/semantic-patterns.md`), 54 visual types (`references/type-<type>.md`), tokens and typography (`references/style-guide.md`), presets (`references/presets/`), SVG primitives and mandatory connector rules (`references/primitives-core.md`, `references/primitive-<name>.md`), layout grid and complexity budgets (`references/layout-budget.md`), output sizing (`references/output-spec.md`), templates and examples (`assets/`), and verification, extraction, and export helpers (`scripts/`).

- Paths inside `references/diagram-design.md` (`references/`, `assets/`, `scripts/`) resolve from this skill's directory (`visualize/`).
- References inside `references/<name>.md` and `scripts/<name>.py` to `SKILL.md` sections (`§0` to `§13`) point to `references/diagram-design.md`.
- For GitHub Mermaid output, use the Diagram Design type selection, density, and simplification guidance, and follow the Mermaid rules below (Mermaid controls its own geometry; apply inline SVG rules and scripts only to HTML/SVG output).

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

- For HTML diagrams, follow `references/diagram-design.md` completely: start from the matching template (`assets/template.html`, `assets/template-dark.html`, `assets/template-full.html`, `assets/template-motion.html`, `assets/template-terminal.html`, or `assets/template-explore.html`), load the matching `references/type-<type>.md` (and `references/semantic-patterns.md` when behavior matters), follow `references/style-guide.md` and `references/primitives-core.md`, and run `python3 scripts/self_check.py <file>` and `python3 scripts/verify_geometry.py <file>` from this skill's directory before showing it.
- Style guide gate (`references/diagram-design.md` §0): if the user explicitly asks to brand, customize, load a preset (`blueprint`, `mono-print`, `graphite`), or switch profiles, follow `references/onboarding.md` or `references/profiles.md`. When `visualize` runs unattended or mid-task without a branding request, follow §0's unattended path: use the shipped default skin without pausing and note beside the deliverable that it uses the default skin and can be restyled on request.
- Keep the Google Fonts `<link>` from the template by default; omit it and follow `references/style-guide.md` (`system` font source) when the user asks for offline output or system fonts.
- Lead with the question as the title and the answer in one sentence when explaining code or answering a question, then the views. Cite code as `path:line` text.
- Write the text in the language the `## astack` block sets, Korean by default. For Korean or other non-Latin labels, apply the typography rules in `references/style-guide.md`.
- For T3 Code `html_preview`, remove `min-height: 100vh;` from `body` in the generated output file so the preview frame sizes to content.
- The page reads at phone width with no horizontal page scroll. Wide tables and diagrams scroll inside their own box.
- Save the file outside the repo, in the scratchpad or `$TMPDIR`, named after its subject, unless the user asks to keep it.

### Look

For HTML diagrams, `references/diagram-design.md` and `references/style-guide.md` take precedence over `web-ui`.

Apply the rules below to supplementary views and pages without diagrams:

- When `astack-web` is installed, read `web-ui` from the copy your skill list points to, and apply its visual design reference to layout, type, and color, its data UI reference to tables and KPIs, and its interface checklist to contrast, focus, and semantics. Skip its motion and choreography references, because a page that explains needs no animation.
- Without `astack-web`, define colors as tokens on `:root` and redefine them under `@media (prefers-color-scheme: dark)`, use a system font stack, 16px body text at line height 1.5, prose no wider than 70ch, one accent color, and WCAG AA contrast in both themes.

### Show it

Use the first one the harness offers:

1. T3 Code: `html_preview` with the file path, then `html_render`.
2. An Artifact tool: publish the file as a private Artifact and give the link.
3. Otherwise: give the absolute path and say to open it in a browser.

## Done

Done when the visual sits where the reader will see it and shows the point the text states. Report the format and its location in one line.
