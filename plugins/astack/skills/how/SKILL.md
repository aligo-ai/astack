---
name: how
description: Explain how this repo's code works and where something belongs, from cited evidence. Use for "how does X work", "where should this live", and "which layer owns this".
argument-hint: "<question>"
disable-model-invocation: true
---

# How

Answer at the level of a senior engineer onboarding onto a subsystem. Give enough to build a working mental model, without annotating the source.

This skill covers what the code does, how it runs, and where things belong. A question about why the code is shaped this way goes to `../why/SKILL.md`. A question about facts outside this repo, such as a library's behavior or a vendor's limits, goes to `../research/SKILL.md`. When a question needs both how and why, answer the how part, then follow `../why/SKILL.md`.

If the scope is vague, state your reading from the conversation and proceed. The user can redirect.

## Dispatch

Dispatch per `../../references/dispatch.md`, read-only.

**Simple** (one module, one function, a narrow question): start one `how explainer` child from `references/explainer-prompt.md`, without the findings section. When in doubt, take this path.

**Complex** (a subsystem across files or services, a cross-cutting feature):

1. Split the question into 2 to 4 angles, each a distinct slice.
2. Start one `how explorer` child per angle at once, each from `references/explorer-prompt.md`.
3. Start one `how explainer` child with every explorer's findings.

## Present

Present the explainer's output with light edits. Use `html_render` in T3 when a diagram or comparison reads better there.
