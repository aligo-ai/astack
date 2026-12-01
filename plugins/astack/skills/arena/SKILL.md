---
name: arena
description: Spawn several candidates at the same task, pick a base, and graft the strongest parts of the losers into it. Use for "arena", "arena this", "throw it in the arena", "design it twice", or when one attempt at a non-trivial artifact would lock in the wrong shape.
---

# Arena

Open a todo list with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before launching anything.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric, 3 to 6 concrete gradeable criteria for what success looks like on this task. It is the picker's tool in Phase D. Candidates only see the task.
3. Pick the runners from the `arena runners` line per `../../references/dispatch.md`, one on each entry. An `auto` or `inherit-parent` entry is the parent model. If the harness rejects an entry, use the nearest valid model of the same family or drop the seat, keep at least two runners, and say so. A model's family is its vendor, such as `claude`, `gpt`, or `gemini`, except that Fable is its own family. Spawn more for multiple design directions, and repeat one model when the work is generation-bound, not judgment-sensitive. Each runner keeps its entry's reasoning level.
4. Give each candidate its own output location (a git worktree where possible, otherwise `/tmp/arena-<slug>/candidate-<n>/`), per `../principles/references/separate-before-serializing.md`.

**Design mode.** For an interface, a module, or an architecture, the artifact is a sketch with types, signatures, and `not implemented` bodies. Candidates must be structurally distinct, so give each its own constraint:

- Minimize the interface: 1 to 3 entry points, with the most capability per entry point.
- Optimize for the most common caller, so the default case is trivial.
- Maximize flexibility for many use cases.
- Put ports and adapters at the seams, when the design crosses a boundary.

Write the caller's usage first. Each candidate reports its interface with invariants and error modes, a usage example, what it hides, and where it is weak.

## Phase B: Fan out

Start all candidates at once in the background, each with the task, the path to the shared grounding, its own output path, and instructions to produce the artifact and a short rationale naming the alternatives it considered and what it rejected.

If a candidate produces no output, proceed with the rest and note the dropout.

## Phase C: Cross-judge

After all Phase B candidates complete, start one read-only judge from the `arena cross-judge pool` line per `../../references/dispatch.md`. The judge is never from the parent's vendor, and Fable counts as Claude for that check, so use the first entry from another vendor. An `auto` or `inherit-parent` entry is the parent model. If you do not know the parent's model, use the first real entry and say that the vendor check did not run. If the harness rejects an entry, use the nearest valid model of the same family, then the next such entry, or skip the judge, and say so. While you read in Phase D, the judge scores each candidate, by path label, on each rubric criterion and recommends a base.

## Phase D: Pick a base

Read every candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge when Phase C ran one. Agreement on the base confirms the pick. Disagreement means one of you is biased or the rubric was ambiguous. Read both rationales before deciding.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per `../principles/references/laziness.md`.

In design mode, assume the next contributor sees only the files it opened and copies the nearest example, and prefer the design where a change that looks right from one file is right for the whole repo. Prefer depth: more hidden behind a smaller interface.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per `../principles/references/redesign-from-first-principles.md`, so the result stays coherent under one mental model. Don't paste mechanically.

If the candidates converge on one shape, that is strong agreement. Note it and ship the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## Phase F: Verify

Verify the synthesized artifact like any other output, per `../principles/references/prove-it-works.md`. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## Outputs

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict or that Phase C skipped the judge, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result.

In design mode, the sketch is the implementation's contract, and a deviation is a signal to surface. When the same workaround keeps appearing, or types need escape hatches, throw the sketch out and run the arena again.
