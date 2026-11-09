# Assert invariants

Write the conditions your design depends on as checks that run in the code that depends on them, and stop on a violation. An invariant kept in a comment or in your head fails silently, and the bug surfaces far from its cause. Work out what must hold first, then encode it. An assertion is a safety net and does not replace understanding the code.

A failed assertion means the code is wrong, so it crashes. Do not catch a violated invariant and carry on, because the state may be corrupt. Expected failures are different: bad input, a missing row, or a timeout is an error the caller handles.

## Where

Only in the domain core:

- **State transitions.** Assert the state you expect on entry and on exit.
- **Just before and just after persistence.** Check data before it is written, and again after it is read back. After the read, assert only what your own code guarantees. A row that users could produce through a supported path, including a legacy row already in storage, is an expected failure, not a violated invariant. Return an error, and do not crash every read on one bad row.
- **Inside the trust boundary.** Once input is parsed (see `boundary-discipline.md`), assert what the types cannot say, such as a total that must equal the sum of its lines.

Do not assert on raw external input, which is the boundary's job. Set no quota, such as a count per function, because a quota invites assertions that cannot fail. Add one only when you can name the bug it catches.

## How

- **Both spaces.** Assert what must be true and what must not be. Bugs sit where valid data turns invalid, so test valid data, invalid data, and data that changes from one to the other.
- **Split.** Write `assert(a); assert(b);`, not `assert(a && b)`, so the failure names the half that broke. Write an implication as `if (a) assert(b)`.
- **Pair.** Assert each property you rely on on two paths, such as before the write and after the read, so a mistake on one path is caught on the other.
- **Plain TypeScript.** Use `import assert from "node:assert/strict"`. Legacy `node:assert` compares with `==`, so `assert.equal(1, "1")` passes.

## Limits

Give every loop, queue, retry, and timeout that grows with external input a named upper bound, such as `const MAX_BATCH_SIZE = 500`. Hitting a bound that input can cause is an expected failure, so reject the work with an error. Hitting one that your own logic should never reach is a bug, so assert. A loop meant never to end, such as an event loop, asserts that: put an assertion after it that fails when it is reached.

For Effect code, `effect-backend` (astack-web, when installed) maps this to defects and typed errors.
