# Seeded simulation

Read this only when the change is a new or heavily changed component with a retry, a timeout, a queue, or more than one worker. The harness runs the real service code against replaced I/O, and a seed picks the failures.

## Build it

1. **Real code, replaced edges.** Run the actual service and its logic. Provide a replacement `Layer` for each I/O edge, such as the network client or the store, that fails when the seed says so. Never replace the code under test. Run with no real credentials in the environment. An I/O edge you did not replace must fail, not connect.
2. **One seed drives every choice.** The next operation, which call fails, which message is delayed, duplicated, or dropped. Wrap the whole run in `Random.withSeed(seed)`, because `it.effect` does not seed `Random`. Take the seed from an env var so a failure reruns with the same one, and run a range of seeds instead of one. Name the default seed count and the wall-clock budget for the whole run as constants, such as `SEED_COUNT` and `WALL_BUDGET_MS`. Enforce the budget with the test runner's timeout, not `Date.now`.
3. **Virtual time.** Use `TestClock` from `effect/testing`. Move time with `TestClock.adjust` so timeouts and retries fire without waiting. Do not call `Date.now` or `Math.random` in the harness.
4. **Operation generator.** Draw each operation from the seeded `Random`, so the same seed gives the same sequence.
5. **Invariant check after every step.** The harness sees all the state the replacements hold, so it can run checks too costly for production, such as comparing every replica or summing every balance. Show the check fire once: inject one bug, such as a dropped write, and record the seed it failed on. A check never seen to fire proves nothing.
6. **Step cap.** Give each run a named constant for its maximum steps. A run that has not finished at the cap fails.
7. **Same seed twice.** Run each seed two times and compare the logs. The log records every drawn operation and injected failure, and it must be non-empty, or two empty logs match by construction. A different log means something nondeterministic leaked in, such as the wall clock, real I/O, or unordered iteration. Fix that before you trust a pass.
8. **On failure, print the seed and the commit**, with the command that reruns it.

## What it does not cover

Effect v4 has no controlled scheduler. `Scheduler` is a public `Context.Reference`, so you can provide a replacement, but no public API drives the interleaving of fibers from a seed. The harness fixes inputs, failures, and time. It does not explore different fiber interleavings, so do not claim it does. For a multi-worker component, say so in the report.

A pass covers only the operations your generator draws and the failures your replacements inject. Name the failures you injected.
