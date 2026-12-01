# Bug

Every shipped line traces to runtime evidence. Redact secrets in everything you show: write `<REDACTED>`.

## 1. Build a loop that goes red

This is the whole job. A tight red loop finds the cause. Spend disproportionate effort here, and be relentless.

Reach for these in order:

1. A failing test at the seam that reaches the bug.
2. A curl script against a running server.
3. A CLI run with a fixture, diffed against a known-good snapshot.
4. A headless browser script that asserts on the DOM, console, or network.
5. A captured trace replayed through the code path.
6. A throwaway harness over a minimal subset of the system.
7. A fuzz loop, for "sometimes wrong".
8. `git bisect run`, when the bug appeared between two known states.
9. A differential run of old against new.

Sharpen the loop until it is fast, deterministic, and asserts the user's exact symptom. For flaky bugs, raise the reproduction rate instead: loop the trigger, add stress, narrow the timing window.

Done when you can name one command you already ran that goes red on this bug and can go green once it is fixed. Reading code to build a theory waits until this command exists. If no loop is possible, list what you tried and ask for access, a redacted artifact, or permission to instrument.

## 2. Minimise

Cut inputs, callers, config, and steps one at a time, rerunning the loop after each cut.

Done when removing any remaining element turns the loop green.

## 3. Hypothesise

Write 3 to 5 ranked, falsifiable hypotheses: "if X is the cause, changing Y makes the bug disappear." Trace the code the loop reaches, and for a regression seed them from its history: `git log -S`, the PRs behind recent changes, or `why`. Show them to the user and keep going.

## 4. Instrument

Tie each probe to one prediction, and change one variable at a time. Prefer a debugger, then targeted logs at the boundaries that separate hypotheses. Tag every debug log with a unique prefix such as `[DEBUG-a4f2]`, so cleanup is one grep.

## 5. Fix at the root

Fix the first place the system went wrong. If the fix crosses a function boundary, sketch its shape first, per `../shape.md`. A guard is a fix only when the state it handles is legitimate. After two failed fixes that share a premise, write the premise down and test it directly.

Write the regression test first when a correct seam exists, meaning one that reproduces the real call pattern. If none exists, report that as a finding.

Watch it go red before you write the fix. Remove every tagged log, then rerun the original loop.

Done when the original command is green and the report shows it red, then green.
