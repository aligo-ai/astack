---
name: reframe
description: Teach the expert words for what the user is building, borrow terms from neighboring fields that solved the same problem, and rewrite the user's description with them. Use for "reframe", or when the user cannot name what they are building.
argument-hint: "<what you are building>"
disable-model-invocation: true
---

# Reframe

Teach the user the expert words for what they are building. Start from their own files, code, and description, not a summary.

If the description could name more than one problem, first list the two or three it could be, each with the one term that names it and the sign that tells it apart from the others. Then teach the words for the most likely one and say why you picked it.

1. Give 8 to 12 terms, ranked by how much each would change what gets built. For each, give the word and its meaning in one plain sentence, the part of the description it names, one real project, paper, or system that uses it that way, with a link, and what it lets the user ask an agent for.
2. Pick 2 or 3 neighboring fields that solved the same shape of problem under other names. For each, say what carries over, where the analogy breaks, and which terms come back.
3. Name what the user did not mention but should care about.
4. Rewrite the description with the new words.

Open every link and confirm it uses the term that way. Cut any citation you cannot confirm, and add no padding. Reply in the conversation's language and follow `../writing/SKILL.md`. When the user wants to build it, hand the rewrite to `../grill/SKILL.md` or `../work/SKILL.md`. To deepen the rewrite first, the user can run `../sharpen/SKILL.md` on it.
