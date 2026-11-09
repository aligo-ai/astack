---
name: effect-backend
description: Build or review backend code that uses Effect, covering services, layers, tagged errors, trust boundaries, external I/O, and API contracts. Use when work touches routes, handlers, services, schemas, or Effect programs.
---

# Effect backend

Authority, in order: the nearest `AGENTS.md` or `CLAUDE.md` and `docs/rules/`, API parity requirements and nearby code and tests, then this skill. Check the installed Effect version and its APIs rather than copying examples from memory.

## Building

**Boundaries.** Trace route, validation, service, repository or adapter, then the response envelope. Keep handlers thin. Reuse shared contracts and the feature's existing patterns. Do not move ownership or add an abstraction without a current boundary that needs it.

**Services and layers.** Preserve existing Effect boundaries. Add a service and a layer only for a real dependency or runtime seam, because one implementation does not justify an interface. Provide dependencies once, near the route, runtime, worker, CLI, or test boundary, and not repeatedly inside business logic.

**Errors.** Model expected failures as concrete tagged values, preferably `Data.TaggedError`. Recover with narrow `catchTag` or `catchTags` handlers before any broad mapping at the boundary, and never collapse feature errors to `unknown`.

**Validation.** Validate requests and unknown external data at trust boundaries. Keep working validators and shared contracts, and do not replace them for consistency. Use Schema decoding at Effect-native boundaries.

**External I/O.** Keep external promises inside adapters, and classify failures there without reclassifying a caller's typed failures. Make timeout, cancellation, retry, and public error behavior explicit. Add retries only when the operation is safe to repeat and the task needs them. Keep SQL parameterized and transaction ownership clear.

**Exposure.** Never expose secrets, personal data, raw provider failures, stack traces, or internal messages.

**Tests and assertions.** Before you write assertions, bounds, or tests, read `references/testing.md`. It separates defects from typed errors and lists the v4 test APIs. When the change is a new or heavily changed component with a retry, a timeout, a queue, or more than one worker, also read `references/simulation.md`.

**Schema changes.** Stop before schema, migration, or backfill work unless the user explicitly put it in scope.

## Reviewing

1. Trace the request: route, validation, service boundary, response, and error shape.
2. Read the `docs/solutions/` topics for the area, and call out deviations or stale notes.
3. **Architecture.** Handler thinness, service ownership, dependency injection, contract reuse, and speculative abstraction.
4. **API compatibility.** Payloads, status codes, error shapes, auth assumptions, and versioning.
5. **Reliability.** Timeouts, retries with backoff, cancellation, idempotency, safe logging, and runtime limits.
6. **Performance.** Unbounded loops, missing limits, repeated external I/O, needless serialization, cache invalidation, and memory or CPU cliffs. Name the path and the trigger behind each claim.
7. **Data scope.** Say whether schema or migration work is absent, in scope, or needs approval.
8. Flag auth, secrets, money, and untrusted-input risk for astack's `interrogate` skill when astack is installed.

Cite `file:line` with the caller or production impact. `blocker` means the intended case is wrong. `should` means a real bug callers will hit within the goal. Everything else is `nit`.

Stop and ask when API behavior, auth behavior, a rollout, or a migration needs a decision from the user.
