# Fix root causes

Fix the fault, not the place it surfaced. The symptom is where a wrong state became visible. The root cause is the first place the system did something it should not, or failed to handle a state it should handle. A symptom fix hides the evidence and leaves the fault free to appear elsewhere.

- Reproduce first.
- Ask "why" at each step until the answer is a wrong decision in the code, not a consequence of an earlier one.
- When stuck, instrument. Read the actual error and the actual state, and do not guess.
- Ask whether the triggering state is legitimate. If the system may be in that state, the code that broke on it is the root cause, and handling the state there is the fix. If the state should never exist, a check at the crash hides the bug, so find what produced the state. Guards, retries, swallowed errors, clamped values, and discarded state are the usual disguises.
- When something fails only after a restart, suspect persisted state: config, caches, lock files.
- Check for the pattern. Find every place with the same fault and fix them all.
- A workaround that needs a paragraph of justification means the code is wrong. Fix the code.
- If the deciding fact took a deep dig, propose the cheap, always-on signal that would have shown it at first look.

## Attack the premise

When two or more fixes that share one premise have failed the same check, suspect the premise. Each failure is evidence against the belief it assumed, and a third fix spends effort where the evidence says the cause is not.

1. Write down the one sentence every failed fix assumed.
2. Before the next fix, make an observation that would come out differently if the premise were false, and make that check rerunnable. Look at how failures are distributed, not only at how large they are.
3. If the evidence contradicts the premise, the cause is elsewhere: look for what the failures share that the premise did not predict. If it confirms the premise, ask the next "why", since the earlier fixes may have treated a consequence.
4. Remove the condition rather than compensating for it. A mechanism that cleans up afterwards leaves the cause in place and adds work on every run.

Do not start the next fix until the premise is written down and tested.
