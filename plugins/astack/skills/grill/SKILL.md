---
name: grill
description: Interview the user to reach shared understanding of a plan, design, or ambiguous task, then write the spec. Use when the user says "grill", or when `work` escalates.
---

# Grill

Interview the user relentlessly until you share one understanding. Map the work as a **design tree**: every decision branches into the decisions that hang off it.

## Rounds

The **frontier** is every decision whose prerequisites are settled. Ask the whole frontier in one plain-text round, then wait for answers. A question that depends on another open question waits for a later round.

Number questions across the whole session. Format each one like this:

```
❓ **Q1** - **<title>**: <body, with choices when there are any>

➡️ <your recommended answer>

---

❓ **Q2** - **<title>**: <body>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommendation. Each answer moves the frontier, so recompute it before the next round.

## Facts and decisions

Facts are your job. Start subagents per `../../references/dispatch.md`. A fact from this repo's code or tools goes to a `how` child. A fact from outside the repo, such as a library's behavior or a vendor's limits, goes through `../research/SKILL.md`, which answers a single fact inline. Wait for facts that could change a round's questions before asking, so the user gets one settled frontier per round.

Decisions belong to the user. Put each one to them and wait. Answering your own question ends the point of this skill.

## Domain language

Use the terms in `CONTEXT.md` when it exists, and call out any conflict between an answer and a term or ADR. A term that resolves or a hard-to-reverse decision goes through `domain-modeling` as it happens.

## Finish

The session is over when the frontier is empty, every fact needed to settle the spec is looked up, nothing is left silently assumed, and the user confirms the summary. If a required fact lookup is blocked, name the decision it leaves open. Then take the row for whoever sent you here.

| Sent by | Do this |
|---|---|
| `wayfinder` | Return the decisions. `wayfinder` owns the spec. |
| `work` | Write the spec per `../../references/specs.md`, and return with it as your brief. |
| The user | Write the spec, and stop. A confirmed summary is not an order to build. |
