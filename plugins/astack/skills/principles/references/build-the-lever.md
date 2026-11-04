# Build the lever

When the work is not trivial, build the tool that does it. A codemod, generator, or script does the work the same way each time, reruns for free, and gives a reviewer one artifact to read and rerun. Hand-done changes can only be checked by redoing them.

The bar is triviality, not repetition. A one-off earns a lever when the lever is what makes the work checkable. Skip it only for a couple of obvious edits.

- Do the first unit by hand to learn the recipe, then build the tool. Prove it by rerunning on that unit and diffing against your hand-done version.
- Make it safe to rerun.
- Use a codemod or script for edits, a generator for repetitive files, a queryable dump for analysis, and a rerunnable check for verification.
- A deterministic lever beats fan-out. If one pass of a tool covers every unit, run it yourself.
- When you do fan out, write the recipe, the verification contract, and the do-not-touch fences in one file outside the children's write scope.
- Keep it small: a script, never a framework. Commit it when the work outlives the session.

This principle produces a file. If you cite it and the diff has no script, codemod, or generator, you did not apply it.

## Encode lessons in structure

A lever for a recurring mistake is a guardrail. When the same correction comes back, make the wrong thing fail: a type, a check, a test, or a deleted old path. An instruction that says "remember to" is the symptom, so when the fix is structural, use only the structural fix.

If the lesson needs judgment and cannot be encoded, make the instruction prominent and add an example of the failure. `../../retro/SKILL.md` runs this as a process.
