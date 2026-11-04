# Separate before serializing

When concurrent actors might share mutable state, first ask whether they need the same mutable object. If not, remove the sharing. Race conditions are intermittent, hard to reproduce, and expensive, and instructions and conventions are not concurrency control.

1. **Identify the shared state:** files several actors write, branches several push to, or APIs several define.
2. **Remove the shared write target by default.** Ask whether the actors need one canonical object, or are publishing independent facts. Give each its own file, key, branch, or state directory, and merge only at the read boundary. Two workers writing their own field into one `state.json` still share mutation. `indexer-state.json` and `metrics-state.json` do not.
3. **Serialize structurally only when one write target is a real invariant:** a lockfile, sequential phases, a single-writer actor, or compare-and-swap. Treat "we need a lock" as a smell to check, not the default answer.
