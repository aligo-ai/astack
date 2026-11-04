# Outcome-oriented execution

Optimize for the intended, verifiable end state rather than a smooth path through intermediate ones. Keeping every step fully stable often creates temporary compatibility code that becomes long-lived debt.

Intermediate breakage is acceptable when it is planned, scoped, and reversible. Use this only for planned rewrites and migrations with explicit phases, and:

- Declare where temporary breakage is acceptable.
- Keep high-signal checks running on the areas you are touching.
- Require full static and runtime verification at the end.

Land only a verified end state on the default branch.
