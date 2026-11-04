# Model the domain

Encode the real domain in a data structure instead of scattering it across conditionals. The right structure makes invalid states unrepresentable and deletes branches. Choosing it at write time is cheap. Recovering it later reads as a refactor and gets deferred.

Reach for:

- A state machine instead of scattered booleans, phases, or lifecycle checks.
- A typed model instead of loose parameters or repeated shape assumptions.
- A map, registry, lookup table, or discriminated union instead of branching spread across files.
- A reducer or command and event model instead of ad hoc mutation.
- A module around one body of domain knowledge, instead of a sequence such as load, validate, transform, save. Execution order is not ownership.
- A queue, cache, index, graph, or normalized collection where the access pattern calls for it.

When none fits, work out what the code must never allow and how the data gets read, then find the structure that encodes exactly that.

Do not force it. Keep boring code if the shape is clear, local, and unlikely to grow. Distrust an abstraction that adds indirection without removing branches, duplicated rules, invalid states, or lifecycle risk.

You skipped this when a feature grows an if/else chain by one more branch, when a second boolean must stay in sync with the first, or when phase-named modules repeat the same rules.
