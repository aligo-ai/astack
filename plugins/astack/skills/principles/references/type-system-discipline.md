# Type system discipline

Make the compiler reject impossible states, mismatched primitives, and unhandled variants. Prefer defining errors and special cases out of existence over adding handlers.

- **Brand semantic primitives.** `UserId` and `OrderId` may both be strings, but they should not be interchangeable. Validate once at creation and trust the type downstream. If two arguments share a primitive and mean different things, brand them.
- **Treat external data as untyped until parsed.** RPC payloads, JSON, IPC messages, CLI args, config, environment variables, and database rows each get a parse function at the boundary.
- **Derive types from the authority.** When a schema, API spec, migration, or token file owns a shape, derive from it instead of hand-writing a parallel type.
- **Handle variants exhaustively.** Adding a case should fail the build everywhere it needs a decision.
