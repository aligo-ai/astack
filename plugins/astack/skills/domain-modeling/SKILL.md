---
name: domain-modeling
description: Sharpen the project's language and record what future work needs. Use when terms conflict or stay fuzzy, when writing CONTEXT.md, an ADR, or docs/solutions, or when a hard-won lesson should outlast this session.
---

# Domain modeling

Build the project's shared language as you design, and write it down the moment it settles. Reading `CONTEXT.md` for vocabulary is a habit any skill has. This skill is for changing the model.

Every file below is created lazily, when it first has content. Never scaffold. Generated docs follow the repo's `## astack` language setting, and Korean is the default.

## Where things live

| What | Where | Format |
|---|---|---|
| Terms for the whole repo | `CONTEXT.md` | `references/context.md` |
| Terms and invariants for one area | `docs/contexts/<area>/CONTEXT.md` | `references/context.md` |
| A hard decision | `docs/adr/NNNN-slug.md` | `references/adr.md` |
| A lesson from solving something | `docs/solutions/<topic>.md` | `references/solutions.md` |
| Repo rules | `docs/rules/` | Read if present, and leave it to its owners |

## During the discussion

- **Challenge against the glossary.** When a term conflicts with `CONTEXT.md`, say so at once: "The glossary defines cancellation as X, but you seem to mean Y."
- **Sharpen fuzzy language.** Propose a precise term for a vague or overloaded one: "By account, do you mean Customer or User? Those differ."
- **Test with scenarios.** Invent concrete edge cases that force precision about where one concept ends and another begins.
- **Check the code.** When someone states how something works, confirm it. Surface a contradiction instead of recording the claim.
- **Update inline.** Write a resolved term when it resolves, without batching.

`CONTEXT.md` holds language only. Implementation details, plans, and scratch notes go elsewhere.

## ADRs

Offer an ADR only when all three hold:

1. It is hard to reverse.
2. A future reader would be surprised without the context.
3. It came from a real trade-off between genuine alternatives.

If any is missing, skip it.

## Solutions

After hard-won knowledge, follow the decision order in `references/solutions.md`. The default is to change what exists. Most sessions produce no edit.
