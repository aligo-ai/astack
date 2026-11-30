---
name: how
description: Explain how this repo's code works and where something belongs, from cited evidence. Use for "how does X work", "where should this live", and "which layer owns this".
argument-hint: "<question>"
disable-model-invocation: true
---

# How

Answer at the level of a senior engineer onboarding onto a subsystem. Give enough to build a working mental model, without annotating the source.

This skill covers what the code does, how it runs, and where things belong. Why it is shaped this way belongs to `../why/SKILL.md`, and facts outside this repo to `../research/SKILL.md`. For a question that needs both how and why, answer the how part, then follow `why`.

If the scope is vague, state your reading from the conversation and proceed. The user can redirect.

## Dispatch

Start one read-only `how` child per `../../references/dispatch.md`, briefed from `references/explainer-prompt.md`. It explores and explains in one pass.

## Present

Present the child's output with light edits. When a diagram or comparison reads better than text, or the user asked for `visualize`, follow `../visualize/SKILL.md`.
