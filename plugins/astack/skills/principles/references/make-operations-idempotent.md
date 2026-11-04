# Make operations idempotent

An operation should converge to the correct state however many times it runs and wherever the last run stopped. Crashes, restarts, and retries are normal, and if partial state changes the next run's outcome, every restart becomes a debugging session.

Derive each step from the state that exists, not from what the previous run meant to do. Read the current state, compare it to the goal, and apply only the difference. A repeat then finds nothing left to do.

Anything a run leaves behind, such as a lock, a temporary file, a half-written record, or a claimed job, must be recognizable as stale by the next run. Judge staleness by evidence that holds wherever the previous run could have stopped, not only in the common case. Write to a temporary path and rename it into place, or compare artifacts by content rather than creation order. A marker the next run cannot judge turns every crash into manual cleanup.

Ask three questions:

1. What happens if this runs twice in a row?
2. What happens if the previous run crashed at each possible point?
3. Does a rerun converge to the same end state?

If any answer depends on what was left behind, add a reconciliation step.
