# Minimize reader load

Maintainability is the work a reader must do to understand code. Track two independent axes: layers to trace between the question and the answer, and hidden or mutable state to keep in mind. Line counts and "clean architecture" are proxies. A flat file with 50 globals can be as hard to reason about as a six-layer adapter stack.

- **Collapse layers that cost more than they save:** wrappers with one caller, adapters with no second implementation, and indirection added for a need that never came.
- **Make adjacent layers change the abstraction.** A layer that repeats the same methods and arguments adds load without compression.
- **Demand compression from interfaces.** A broad interface that hides little makes readers learn both sides. Prefer boundaries that hide real decisions.
- **Shrink state scope.** Prefer returns over mutation, locals over fields, fields over module state, and module state over globals. Derive instead of syncing.
- **Name the invariant at the boundary,** not in every consumer, so the reader learns it once.

Before adding a layer or a piece of state, ask whether it reduces load elsewhere by at least as much.

The test: can a new reader answer "where does X come from?" and "what can change X?" in under 30 seconds? If not, cut layers or state.
