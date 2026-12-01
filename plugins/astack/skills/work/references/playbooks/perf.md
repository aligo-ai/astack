# Perf

Tie every fix to a measurement. Measure before you read code for a cause.

1. Capture a baseline on the real path. Use at least 5 alternating runs, and report median and range.
2. Explain the number. Ask "why not double?" and name the limiter. Check that the run did the work you think it did, finished without errors, and stayed within limits.
3. Try these in order and stop when one meets the target:
   1. Don't do it.
   2. Do it once.
   3. Do it less.
   4. Do it later.
   5. Do it when nobody is looking.
   6. Do it concurrently.
   7. Do it cheaper.
4. Plan the fix from the trace. If it crosses a function boundary, sketch its shape first, per `../shape.md`.
5. Change one thing, then measure against the baseline the same way.
6. Check that the gain matters end to end, as a share of what the user waits for.

A result with no named limiter is inconclusive.

Done when the report gives baseline, result, delta, and the limiter, and the PR cites one primary number.
