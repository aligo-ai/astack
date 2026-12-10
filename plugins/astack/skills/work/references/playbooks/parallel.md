# Parallel

Use this when units are independent. Code-coupled work stays with one owner.

1. Write the units as a graph, each with its blockers. The ready frontier is every unit with no open blocker.
2. Give each frontier unit a fresh child in its own worktree, on `bug-fix` for a bug and `feature, refactoring` otherwise, per `../../../../references/dispatch.md`. The brief carries the goal, scope, acceptance check, and absolute paths.
3. Merge finished units into one integration branch through a separate merger, then recompute the frontier. Start children for newly unblocked units in the same turn when they are already within scope; if you must wait, state what wakes the run next (or that it stops for the user).
4. Run one `review` over the integration branch at the end, and hand all its findings to one fresh `feature, refactoring` child.

Workers that share a file or branch serialize. Prefer splitting the target so they stop sharing it.

Done when every unit is merged into the integration branch and each has proof.
