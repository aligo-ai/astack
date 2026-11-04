---
name: prototype
description: Build throwaway code that answers one design question. Use when asked whether a state model feels right, what a UI should look like, or when `work` hits a fork that running something would settle.
---

# Prototype

A prototype is throwaway code that answers a question. The question decides the shape.

| Question | Read |
|---|---|
| Does this logic or state model feel right? | `references/logic.md`, one shareable HTML file |
| What should this look like? | `references/ui.md`, structurally different variants on one route |

Getting this wrong wastes the whole prototype. If the question is unclear and the user is away, follow the surrounding code (a backend module means logic, a page means UI) and state that assumption at the top of the prototype.

## Rules for both

1. **Mark it.** Put the code next to what it prototypes, named so a casual reader sees `prototype` in it. Follow the project's routing convention.
2. **One command to run.** A task-runner script, or a file the user double-clicks.
3. **State lives in memory.** If persistence is the question, use a scratch store named "PROTOTYPE, wipe me".
4. **Skip the polish.** No tests, no abstractions, and only enough error handling to run.
5. **Show the state.** After every action or variant switch, render the full relevant state.
6. **Improve in place** across rounds. Throw it away only when the question changes.

Show the result the plainest way the harness allows. In T3, pass a single HTML file to `html_render`. Elsewhere, give the path or URL.

## Finish

The user reacts to it, and their verdict is the answer. Without them, say which option you recommend and why, and leave the choice open.

1. Record the question and the verdict in the spec when there is one, otherwise in the report.
2. Fold the decision into real code, rewritten properly.
3. Commit the prototype to a throwaway `prototype/<slug>` branch, and name that branch beside the verdict. Keep all of it out of the working branch.

Done when the verdict is written down and the working branch holds no prototype code.
