---
name: sharpen
description: Make the user's prompt deeper, not bigger, and hand back the rewrite without doing the task. Use for "sharpen", or when the user wants a prompt aimed better before sending it.
argument-hint: "<prompt to sharpen>"
disable-model-invocation: true
---

# Sharpen

The user wants a deeper version of their task, not a bigger one. Work on the prompt they pass. With no argument, use their last message. Read the files and code it names, so your answers rest on the real material.

Before rewriting, answer four things:

1. What a top professional in this field would do here that the user is not asking for.
2. The rawest material they would start from, instead of what has already been digested for the user.
3. The specific methods and tools they would use.
4. What, other than the agent or the user, would show the result is right: a test, a measurement, a reference implementation, real data.

Then rewrite the prompt to ask for exactly that. Depth replaces scope: drop anything the four answers do not earn.

The rewritten prompt asks the agent to prototype any choice an experiment can settle and to recommend an option from what it observed. Product and preference choices that no experiment can settle stay with the user. The prompt names them as questions for the user.

Return the four answers and the rewritten prompt in a code block, and stop. Do not do the task. Reply in the conversation's language and follow `../writing/SKILL.md`. The user can send the rewrite as is, or pass it to `../work/SKILL.md`.
