# Testing

Rules for any skill that writes or reviews tests. **Tests** in `dispatch.md` forbids weakening an existing check. This file adds the evidence a new check needs, what to record when a random test fails, and when to use a stronger tool. It also defines a risky change.

## Risky changes

A change is risky when it touches auth or permissions, secrets, money, data loss or migration, or concurrency. `work` routes it to `interrogate`, `council` gives it a longer budget, and StrykerJS below runs on it.

## Oracle evidence

Keep a new test or property only after you have seen it fail for the right reason. Record three things for each one:

- One command line that runs it.
- An excerpt of the failing output. It must be an assertion failure: expected against received, or the crash of an assertion in code. An import, compile, or "not a function" error does not count.
- The failing state: the code before the implementation existed, or a broken variant of the code it guards. Before the implementation, use a stub that compiles and returns a wrong value. A broken variant is a small, targeted edit to the behavior the test checks, such as a removed check or a reordered step. An edit that breaks everything, such as the whole function returning `undefined`, proves nothing. Add one line naming what you broke.

An assertion in code needs no evidence of its own. A test that drives an input or state violating it, and shows its crash, counts as its proof.

Break the code in a scratch copy, or with an edit you revert by hand. Then confirm with `git diff` that only the intended changes remain. Never restore with a whole-tree checkout, stash, or reset.

Put this in the Proof part of the final report of `work` and `full-send`. Review raises missing evidence as a `should`. The code is not shown wrong, only unproven, so the finding needs no run.

## Ephemeral proof vs permanent tests

Proof of a fix does not automatically earn a permanent CI test. A throwaway reproduction or temporary test that fails before the fix and passes after is valid proof. Record the reproduction command and its before and after output in the PR body or report, then remove the throwaway script before committing unless it clears the repo's testing bar. When the repo states no bar, keep a permanent test only when it guards a realistic user-facing regression that types, lint, and existing checks miss.

This separation applies only to new reproductions created for the change. Do not use it to drop existing tests (see **Deleting tests**) or skip oracle evidence on tests you keep.

## Replay info

When a randomized test fails, record what reruns the same case, and the commit:

- fast-check: the `{ seed, path }` from the failure output, passed as `fc.assert(prop, { seed, path })`. A model-based run from `fc.commands` also passes `replayPath` in its constraints.
- Read the seed from an env var when it is set and pass it to `fc.configureGlobal({ seed })`, so anyone can repeat a run from outside the test.
- For Effect code, see astack-web's `effect-backend` skill when installed.

## Deleting tests

Deleting a test is not weakening in two cases, and the first adds to the not-weakening list in **Tests** in `dispatch.md`:

- It could not fail from the start, and the lead approved the deletion with its evidence.
- It guarded only code the change deletes.

A child that finds a test that could not fail stops and reports it to the lead with the evidence. The lead decides and writes the `Deleted:` line.

The evidence is a broken variant that breaks the behavior the test names, such as stubbing the guarded code to return a constant or throw, or inverting the condition in the test title. The test stays green against it. An unrelated edit proves nothing. Run the variant in a scratch copy, so a reviewer can rerun the command without touching the tree.

Report each deletion in the final report as `Deleted: <test>, reason: <could not fail | target code deleted>`. For `could not fail`, the line also carries the variant in one line, the command, and an excerpt of the output. A reviewer reruns that command for each such deletion.

A test that fails when only the internals change is pinned to the implementation. Rewrite it to check behavior. Do not delete it unless its target code is deleted.

## Optional tools

Each tool has a trigger. When a trigger applies and you skip the tool, write one line in the report saying why. The reason must be checkable: the tool is absent from the repo and adding it is out of scope, or the changed lines hold no such logic (name the lines). "Too slow" and "unlikely" are not reasons.

- **fast-check property.** Trigger: the spec states a law, such as a round-trip, idempotence, or conservation. Cite one ground for each property: a spec line, a type, an existing assertion, or how a caller uses the code. Do not write a property that is only probably true.
- **`fc.commands` model-based test.** Trigger: a state machine with three or more states, or with conditions on its transitions. Plain create, read, update, delete does not trigger it.
- **StrykerJS.** Trigger: a risky change, or one that touches state transitions. Run it only when the repo already has `@stryker-mutator/core` and a config. Use the repo's runner or `npx --no-install`, and never add the dependency without asking. Do not run it where tests touch shared services, and name the service as the skip reason. Run only the changed lines: `npx --no-install stryker run --incremental --force --mutate "src/file.ts:10-20"`. Leave `thresholds.break` at its default. Put the command and Stryker's killed and survived summary line in the report. For each surviving mutant, add a test that kills it, or write `Equivalent mutant: <reason>` in the report. The reason names the observable that is identical on both paths. "Never hit in practice" and "unlikely" are rejected, because a reachable mutant is a missing test.
- **Seeded simulation.** Trigger: a new or heavily changed component with a retry, a timeout, a queue, or more than one worker. Run the real service code against replaced I/O, with a seeded generator choosing the operations and failures, an invariant check after every step, and a step cap. Run it with no real credentials, so an I/O edge you did not replace fails instead of connecting. Show the invariant check fire once on one injected bug. Run each seed twice and diff the logs. On failure, print the seed and the commit. For Effect code, see astack-web's `effect-backend` skill when installed.

Design-level decisions such as consensus, sagas, and distributed protocols may use model checking, such as pstack `statechart`. It checks a model, not the code, so the tools above still apply.
