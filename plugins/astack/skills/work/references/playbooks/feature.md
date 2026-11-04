# Feature

1. Trace the code the feature touches, end to end. Run `how` when the subsystem is unfamiliar.
2. Name the data shape first. Choose its organizing structure: a state machine over scattered booleans, a table over branching, a typed model over repeated shape assumptions.
3. If the design crosses a module boundary and more than one shape is plausible, run `arena`.
4. Cut the work into vertical slices. Each slice runs through every layer and ends in a check, so it can be verified alone. Make the change easy first when a small refactor would do it.
5. Build one slice at a time through `tdd`. Keep typecheck and the touched tests green as you go, and run the full suite once at the end.
6. Delete what the change made dead. Migrate callers of anything you replaced in the same change.

Done when each slice has proof and the diff holds nothing the goal did not ask for.
