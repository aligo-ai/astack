# Explain the number

A number you cannot explain is not a result. This goes beyond "prove it works", which checks that an output is real.

- **Write the decision before you run.** Name the result that would change a decision, and the noise floor. Stop when the run-to-run spread is larger than the effect.
- **Ask "why not double?"** Name the resource or code path that bounds the result: a core, a lock, the disk, the network, or the load generator itself. Get it from a profile or counters taken during a run, then map it to source. A guess from reading code is not a limiter.
- **List what else the number could measure, and rule each out with evidence.** The usual suspects are errors, skipped or cached work, code that never ran, an untuned side left on defaults, noise, and a piece too small to matter end to end.
- **Keep the evidence with the number.** Put the run count, the spread, and the limiter in the notes or a linked artifact.

For an eval, ask the same of the trials: did every run do the task, does the gap hold across trials and models, and does the scenario matter.

You skipped this when a run started without the result that would change a decision, when a number has no run count, spread, or limiter, or when the time saved is larger than the time the changed piece took.
