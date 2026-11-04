# Prove it works

Check the real thing directly. Do not infer from proxies, self-reports, or "it compiles". Acting on a wrong inference costs far more than looking.

- Check that a process is alive, rather than reading state derived from it.
- Read the actual value, not a cached or derived copy.
- When verification fails, suspect the observation method before the system.
- A child's report is a claim until you have looked at what it produced.
- For UI and runtime behavior, run it. Green mocked tests do not show what a user sees.

The strongest proof is a deterministic script that reruns the same comparison. Write it, run it, and keep its output where a reviewer can rerun it instead of trusting your word. Commit it only when the trail must be audited later, such as a large port or migration.

Say what you observed, and say what stayed unverified. Never claim verification that did not happen.
