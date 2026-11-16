# Refactor

Structure changes. Behavior holds. A bug or missing feature found on the way becomes its own change.

1. Trace the subsystem to learn its contract, then pin that behavior before moving anything: a characterization test, a snapshot, or an equivalence script. Typecheck is not a pin.
2. Name the target shape: the module layout, types, and call graph you would build today.
3. Subtract first. Delete dead code, collapse one-caller wrappers, and drop orphan references.
4. Move in small steps, each keeping the pin green. Migrate every caller and delete the old API in the same wave. Check each rename against strings, prose, and config.
5. Prove equivalence on the real artifact. For larger reshapes, diff old output against new.
6. Keep the change only if a new reader can trace the code faster. Otherwise revert it.

Done when the pin is unchanged and green, and the old shape is gone.
