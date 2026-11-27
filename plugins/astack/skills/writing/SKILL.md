---
name: writing
description: Write English or Korean prose people will read without AI tells, and post GitHub comments in the right format. Use before posting any comment or review reply, when writing or editing docs, PR text, or skill text, or when asked to make Korean read naturally.
---

# Writing

Pick the mode for the language of the text, then scan for the patterns below and in the mode file, and rewrite. Keep the meaning and the intended tone.

## Mode

Read the one mode that fits and follow it with the rules below.

| The text is in | Mode |
|---|---|
| Korean | `references/korean.md` |
| English, or any other language | `references/english.md` |

When one text mixes languages, each part follows its own mode. The mode does not choose the output language. The request or the `## astack` block does.

## Content

- **Vague attributions.** "Experts believe", "Reports suggest". Name the source or delete.
- **Generic conclusions.** "The future looks bright". State specific plans or facts.
- **Feelings instead of mechanisms.** "the database stays close at hand" says nothing. "`.toSQL()` returns the exact string sent to the database" does. If a sentence could appear unchanged in another project's docs, cut it.
- **Forced groups of three.** Use the natural number.
- **Synonym cycling.** Pick one word and repeat it.
- **Mannered prose.** Aphorisms, rhetorical fragments, and personified code. Say what you mean.

## Style

- No em dashes or en dashes. Use periods or commas.
- No middle dot `·` as a separator. Use a comma, or in Korean a particle such as `와`.
- Use colons before a list or example, not as mid-sentence connectors.
- Bold sparingly. A bold label that restates its line is a tell. A bold lead-in ending in a period, followed by new detail, is fine.
- No decorative emoji. Straight quotes.
- Active voice. Name the actor unless it is unknown or does not matter.
- Cut adverbs, or find a stronger verb or the number.
- One idea per sentence. Split anything the reader has to reread.
- Write whole sentences, even when a terse output style is on. Do not use arrows and symbols that make the reader decode.
- Cut hedging and chatbot phrases: "I hope this helps", "Great question", "It is important to note".

## GitHub comments

Prefix every agent-authored comment left for the user with this callout:

```markdown
> [!NOTE]
> 🤖 **<model> responding on behalf of <user>**

The comment starts here.
```

Use the verified model name and the user's name or login. If the harness does not expose a model name, use the harness name, and never guess. Keep the attribution inside the note, with no signature, heading, or second attribution.

This applies to top-level PR comments, inline review comments, replies to bots or reviewers, and written reasons for dismissing feedback. It does not apply to PR descriptions, commit messages, or text the user asked to post verbatim.

Write the comment this way:

- Use the language set by the `## astack` block, Korean by default.
- Lead with the conclusion.
- Cite the code, behavior, check, or reproduction.
- Separate verified facts from judgment.
- Skip filler, thanks, and status narration.

Before posting, check the whole comment, including quotes and attachments, for secrets and private details. Preview the Markdown so quoting and blank lines render as intended. After posting, confirm GitHub returned the comment or review URL. Resolve a thread only after its reply posted.
