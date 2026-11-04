# Foundational thinking

Structural decisions protect options. Code-level decisions protect simplicity.

- **Data structures first.** Get the shape right before writing logic. Define core types early, trace every access pattern, and choose structures that match the dominant paths.
- **Deduplicate structure, not every line.** Types and data models should converge. Three similar statements still beat a premature abstraction.
- **Check concurrency before sharing.** Ask what happens if another actor changes this at the same time. If the answer is not "nothing", isolate it.
- **Scaffold first.** If something helps every later phase, do it first. CI, linting, test infrastructure, and shared types are scaffold. Remove dead code before you lay it.
- **Grow abstractions.** Each increment lands a coherent abstraction or deepens one that exists. Do not spread a new capability across callers as special-case coordination.

Prefer explicit over clever. Keep commits small and single-purpose.
