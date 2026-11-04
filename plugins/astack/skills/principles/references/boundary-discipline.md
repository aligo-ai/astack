# Boundary discipline

Validate, narrow types, and handle errors at system boundaries. Trust internal code. Business logic lives in pure functions, and the shell around it stays thin and mechanical. Scattered validation is noisy, redundant, and gives false safety.

- **At boundaries** (CLI args, config, external APIs, network protocols, stored rows): validate, return errors, and handle defensively.
- **Inside:** typed data and error propagation, with no re-validation.
- **Across the boundary:** expose domain concepts, not the boundary's private representation. Do not re-export transport, storage, framework, or wire types. Keep general mechanism inside and special-purpose policy at the edge.

Parse raw data into domain types at the boundary. Keep parsing, prompt construction, and scoring as pure transforms that the shell calls.

Two tests:

- Is this data crossing a system boundary right now? If not, validation is redundant.
- Can this be a pure function the shell calls? If so, extract it.
