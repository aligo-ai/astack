# Migrate then delete

When you replace an API, move every caller in the same effort, then delete the old one. Do not leave compatibility shims, because a second way to do something is what the next contributor will copy.

- Find all callers first, and migrate them with a lever when there are many.
- Update tests to assert the new contract, and delete tests that only protect the old implementation, reporting each as `../../../references/testing.md` says.
- Remove the old API, its types, and its docs. Then search again.

This applies when no external users depend on the old API, the project can absorb a coordinated breaking change, and the new API is part of a simplification. With external users, ship a deprecation path and say so.
