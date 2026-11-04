---
name: arena
description: Race several candidates at the same task, pick a base, and graft the strongest parts of the rest into it. Use for "arena", "design it twice", or when one attempt at a non-trivial artifact would lock in the wrong shape.
argument-hint: "<artifact to produce>"
disable-model-invocation: true
---

# Arena

Your first idea is unlikely to be the best one. Race candidates, then build one artifact from the winner and the good parts of the losers.

## 1. Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact and read what it must integrate with. For code that touches an existing system, run `../how/SKILL.md` first.
2. Write the rubric: 3 to 6 gradeable criteria for this task. You keep it for step 4, and candidates see only the task.
3. Choose runners from the `arena runners` line per `../../references/dispatch.md`. Use at least two. Add runners when the arena covers several directions. Use one model several times when the work depends on generation more than judgment.
4. Give each candidate its own output location: a worktree where possible, otherwise `/tmp/arena-<slug>/candidate-<n>/`.

**Design mode.** For an interface, a module, or an architecture, the artifact is a sketch with types, signatures, and `not implemented` bodies. Candidates must be structurally distinct, so give each its own constraint:

- Minimize the interface: 1 to 3 entry points, with the most capability per entry point.
- Optimize for the most common caller, so the default case is trivial.
- Maximize flexibility for many use cases.
- Put ports and adapters at the seams, when the design crosses a boundary.

Write the caller's usage first. Each candidate reports its interface with invariants and error modes, a usage example, what it hides, and where it is weak.

## 2. Fan out

Start every candidate at once with the task, the shared context, and its output path. Each one writes the artifact and a short rationale naming the alternatives it rejected. If one produces nothing, continue without it and note the dropout.

## 3. Cross-judge

When every candidate is done, start one read-only judge from an `arena cross-judge pool` entry outside your family, and one that ran no candidate when you can. It sees the rubric and the candidates by path label, scores each criterion, and recommends a base. With no other family available, skip this step and say so.

## 4. Pick a base

Read every candidate end to end. Score each criterion, then compare with the judge. A disagreement means bias or an ambiguous rubric, so read both rationales before you decide.

Pick the base a future maintainer can extend most easily without breaking invariants. In design mode, assume the next contributor sees only the files it opened and copies the nearest example, and prefer the design where a change that looks right from one file is right for the whole repo. Prefer depth: more hidden behind a smaller interface. When two tie, take the smaller one.

## 5. Graft

Walk each loser once for what is worth porting, usually one or two things. Fold them in by hand so the result keeps one mental model. If the candidates converged, that is strong agreement, so ship the shape with no graft. If they diverged wildly, the frame was too loose, so reframe and run again rather than averaging.

## 6. Verify

Prove the result like any other output. If you find a problem the arena missed, the frame was wrong or you missed a graft, so go back to that step.

## Report

The artifact, plus a note naming the base and why, the judge's verdict or why it was skipped, each graft and its source, what you rejected, any dropout, and the proof. Say "single-provider" if the panel was. When the candidates differ in ways a table shows, use `html_render` in T3.

Implementation stays with the caller. In design mode, the sketch is its contract, and a deviation is a signal to surface. When the same workaround keeps appearing, or types need escape hatches, throw the sketch out and run the arena again.
