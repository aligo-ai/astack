---
name: tdd
description: Test-first development with one vertical slice at a time. Use when the user asks for TDD, test-first work, red-green, or when a bug fix or logic-heavy change needs tests worth keeping.
---

# TDD

Red, then green, one slice at a time. Consult this before and during the loop, not after.

Read `CONTEXT.md` if it exists, so test names match the project's language. Respect ADRs in the area you touch.

## Seams

A seam is the public boundary where you observe behavior without reaching inside. Tests live at seams, never against internals.

Before the first test, state the seams you will test, with one line on what each catches and misses. Pick the seams from the code and proceed. Ask only when choosing one is a product call, such as which behavior is the promise. When the shape of the interface itself is unsettled, read `../principles/references/minimize-reader-load.md` and settle that first.

## The loop

1. **Red.** Write one failing test at a seam. Watch it fail for the right reason. A test that never failed proves nothing, so keep the command and the failing output as evidence.
2. **Green.** Write only enough code to pass it. Add nothing for the next test.
3. **Next slice.** One seam, one test, one minimal implementation per cycle. Let each cycle teach the next test.

Refactoring sits outside this loop. Do it after the slices are green, as part of review.

Hold to **Tests** in `../../references/dispatch.md`, which forbids weakening an existing check. Delete a test on your own only when its target code is deleted, and report it. When a test could not fail, stop and report it to the lead with the evidence. The lead decides. `../../references/testing.md` sets out the evidence format, the deletion rule, and when to add property, model-based, mutation, or simulation tests.

## Anti-patterns

- **Implementation-coupled.** The test mocks internal collaborators, calls private methods, or checks through a side channel. It breaks on a refactor when behavior has not changed.
- **Tautological.** The expected value is computed the way the code computes it, so the test passes by construction. Expected values come from a known literal, a worked example, or the spec.
- **Horizontal.** All tests first, then all the code. Bulk tests pin imagined behavior and commit you to a structure before you understand it. Work in vertical slices.

`references/tests.md` has the test for a good test and worked examples. `references/mocking.md` says what to mock.
