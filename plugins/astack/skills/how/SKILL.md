---
name: how
description: Explain how code works, where something belongs, or why it is shaped this way, from cited evidence. Use for "how does X work", "where should this live", "which layer owns this", "why does X work this way", "why did we pick Y", regressions, and postmortems.
argument-hint: "<question>"
disable-model-invocation: true
---

# How

Answer at the level of a senior engineer onboarding onto a subsystem. Give enough to build a working mental model, without annotating the source.

Two modes, and a question can need both:

- **How.** What the code does, how it runs, and where things belong.
- **Why.** What forces led to its shape. Use it for motivation, design rationale, regressions, postmortems, and "where did this number come from".

If the scope is vague, state your reading from the conversation and proceed. The user can redirect.

## How mode

Dispatch per `../../references/dispatch.md`, read-only.

**Simple** (one module, one function, a narrow question): start one `how explainer` child from `references/explainer-prompt.md`, without the findings section. When in doubt, take this path.

**Complex** (a subsystem across files or services, a cross-cutting feature):

1. Split the question into 2 to 4 angles, each a distinct slice.
2. Start one `how explorer` child per angle at once, each from `references/explorer-prompt.md`.
3. Start one `how explainer` child with every explorer's findings.

Present the explainer's output with light edits. Use `html_render` in T3 when a diagram or comparison reads better there.

## Why mode

Read `references/epistemics.md`. It governs every claim here.

1. **Anchor.** Build the seed context yourself: file paths and line ranges, key symbols, and the commits touching them.

   ```sh
   git blame -L <start>,<end> <file>
   git log --follow --oneline -- <file>
   git log -S '<exact string>' -- <file>
   gh pr view <n> --json title,body,author,createdAt,mergedAt,closingIssuesReferences,comments,reviews
   ```

2. **Map the sources.** Source control is always available. For the rest, list the connected MCP servers and match each to one category: issue tracker, long-form docs, team chat, infrastructure observability, error tracking, or product analytics.
3. **Investigate.** Start one `why investigators` child per available source at once, each owning that source alone, from `references/investigator-prompt.md`. When the target looks defensive (retries, timeouts, guards, flags), add incident queries to each brief. Document a null result. Skip a source only with a written reason: no tool for it, or it provably cannot bear on the target. Investigators need MCP access, so run them in a mode that keeps it, and tell them to write nothing.
4. **Synthesize.** Start one `why synthesizer` child from `references/synthesizer-prompt.md`, with all findings, the anchor, the question, and the path to `references/epistemics.md`.
5. **Present.** Light edits only, and keep the confidence language. If the question is a precursor to changing this code, end with a Preserve, Change, Avoid, Risk list.

A single-commit target whose PR fully answers the question can skip the fan-out. Say so.

Assume nothing about recency: the current shape is often an accretion of earlier decisions, so trace back.
