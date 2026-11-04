# Sequence verifiable units

Order work as small units that each end in a state you can check, and do not advance until the current one is green. A break caught at the unit that caused it is cheap to find. A break caught after a batch is buried under work built on it.

**Execution.** In a sweep, migration, or run of similar edits, bracket each unit: known-good state, one change, the check, then the next. Rebase onto a clean base first, so each check measures against the real baseline. When a lever does the edits, the per-unit check is nearly free, so run it anyway.

**Delivery.** Stack commits and PRs in the order that proves the work. The usual shape is the failing test, then the fix on top. Others are a removal before the reshape, a baseline before the treatment, and the scaffold before the feature. Each commit stands on its own, and the sequence reads as an argument a reviewer can replay.
