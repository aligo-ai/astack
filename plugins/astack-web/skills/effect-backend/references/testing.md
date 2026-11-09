# Testing and assertions

Checked on 2026-11-09 against `effect` 4.1.2 and `@effect/vitest` 4.1.2, which needs Vitest 5. The installed versions win over this page.

Show each new test and property failing before it passes. The failure must be an assertion failure, not an import error. Keep the command and the failing output. An assertion in code needs no evidence of its own.

## Invariants and expected failures

A violated invariant is a bug. An expected failure is not. Keep them in different channels.

- **Violation: defect.** Use `Effect.die`, or `Effect.orDie` on a step that must not fail. A defect ends the affected fiber and the `Cause` keeps it. Do not turn it into a typed error. Catch it only at a boundary where continuing is explicitly safe, with `Effect.catchDefect`.
- **Expected failure: typed error.** Bad input, a missing record, a timeout, and an upstream failure are `Data.TaggedError` values that callers recover with `Effect.catchTag`. Never `die` on them. A stored row that users could produce through a supported path, including a legacy row already in storage, is also an expected failure, not a violated invariant. Fail that read with a typed error, and do not crash every read on one bad row.
- **Where.** Assert only in the domain core: state transitions, just before and just after persistence, and inside the trust boundary after decoding. Assert what must hold and what must not, one condition per assertion. Pair a check before a write with one after the read, but after the read assert only what your own code guarantees. Set no assertion quota.
- **Bounds.** Give every loop, queue, retry, and timeout that grows with external input a named constant as its upper bound. Hitting a bound that input can cause is an expected failure, so return a typed error. Hitting one that your logic should never reach is a violation, so `die`. Look up the installed version's options for retry count, timeout, queue size, and concurrency before you enforce a bound.

## Test APIs

- **Time.** `it.effect` from `@effect/vitest` provides `TestClock` and `TestConsole`, and nothing else. Import `TestClock` from `effect/testing`, run the program on its own fiber, and move time with `TestClock.adjust` or `TestClock.setTime`.
- **Random.** `it.effect` does not seed `Random`, and the default implementation uses `Math.random`. Wrap the program in `Random.withSeed(seed)` to fix its sequence.
- **Properties.** `it.prop(name, arbitraries, fn, options)` does not use fast-check, so fast-check parameters do not apply. It uses Effect's own `effect/Arbitrary` module, which is unstable. An arbitrary can be a Schema, such as `[Schema.Number]`. The `it.prop` callback must return `boolean | void`, or it throws a `TypeError`. Use `it.effect.prop` with the same `{ arbitrary: {...} }` options when the callback returns an Effect. There, a typed failure or a defect falsifies the property. Options go under `arbitrary`: `{ seed, runs, size, maxShrinks, concurrency, replay }`. `Arbitrary.configureGlobal({ check: { seed } })` sets the defaults.
- **Scheduler.** `Scheduler` is a public `Context.Reference`, so a test can provide a replacement. Effect v4 ships no test scheduler and no public API that drives fiber interleaving from a seed.

## Replaying a failed property

A failing `it.prop` prints:

```
Error: Property falsified after 1 run(s) and 62 shrink(s)
Shrunk input: [-5e-324]
Failure: returned false
Replay: [0,"42",0,0,[1,0,...],"ReturnedFalse"]
```

Set the seed from outside the test, such as an env var passed to `seed` or to `Arbitrary.configureGlobal`, so it is always known. On a failure, record the seed, the `Replay` token, the Effect version, and the commit. Only a falsified property prints `Replay:`. Too many discards prints `Property exhausted after N run(s) and M discard(s)` and `Seed: <seed>` instead. Record that seed and pass it as `arbitrary.seed`. Rerun a falsified property with `{ arbitrary: { replay: "<token>" } }`. When `replay` is set, `seed`, `runs`, and the other options are ignored. Tokens are not guaranteed to work across Effect releases, so a token that no longer replays needs the recorded version and commit.

A plain fast-check test in the same repo records `{ seed, path }` from its failure output and reruns with `fc.assert(prop, { seed, path })`. A model-based run also passes `replayPath`. `fc.configureGlobal({ seed })` accepts a seed.

When the change is a new or heavily changed component with a retry, a timeout, a queue, or more than one worker, also read `references/simulation.md`.
