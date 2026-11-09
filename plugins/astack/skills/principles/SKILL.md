---
name: principles
description: Engineering principles to apply when a decision is not obvious. Use when choosing a design, stuck after failed fixes, planning a migration, judging a measurement, or when another skill names a principle. Index only, read the leaf that applies.
---

# Principles

Each principle lives in its own file under `references/`. Find the situation, read that leaf in full, then apply it.

Cite a principle only if you read its leaf in this session. A name from memory carries no weight, and a principle cited without being applied is noise. These are judgment calls. Repo rules and the user's instructions win.

| When | Read |
|---|---|
| Choosing how much to build, or the diff keeps growing | `references/laziness.md` |
| Work is repetitive, or a mistake keeps coming back | `references/build-the-lever.md` |
| Debugging, or two fixes on one premise have failed | `references/fix-root-causes.md` |
| About to claim something works | `references/prove-it-works.md` |
| Reporting or acting on a benchmark, eval, or metric | `references/explain-the-number.md` |
| Starting something new, or sequencing setup against features | `references/foundational-thinking.md` |
| A new branch, flag, or boolean is joining an existing pile | `references/model-the-domain.md` |
| Deciding where validation or logic goes | `references/boundary-discipline.md` |
| Primitives, external data, or variants could be typed tighter | `references/type-system-discipline.md` |
| Writing state transitions or persistence code, or a loop, queue, retry, or timeout that input can grow | `references/assert-invariants.md` |
| Adding a layer or a piece of state | `references/minimize-reader-load.md` |
| Writing anything that retries, resumes, or runs on a schedule | `references/make-operations-idempotent.md` |
| Actors share a file, branch, row, or other mutable state | `references/separate-before-serializing.md` |
| Running a sweep, or ordering commits and PRs | `references/sequence-verifiable-units.md` |
| A new requirement does not fit the current design | `references/redesign-from-first-principles.md` |
| Replacing an API whose callers you control | `references/migrate-then-delete.md` |
| A planned rewrite would need compatibility shims at every step | `references/outcome-oriented-execution.md` |
| Convenience for the builder conflicts with the person using it | `references/experience-first.md` |
| Waiting on the user for a reversible choice | `references/never-block-on-the-human.md` |

For tests, read `../tdd/SKILL.md`.
