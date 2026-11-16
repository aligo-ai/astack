---
name: why
description: Explain why this repo's code is shaped the way it is, from its history and cited evidence. Use for "why does X work this way", "why did we pick Y", "where did this number come from", regressions, and postmortems.
argument-hint: "<question>"
disable-model-invocation: true
---

# Why

Find the forces that led to the code's current shape: motivation, design rationale, the change behind a regression, the incident behind a guard. How the code runs today belongs to `../how/SKILL.md`, and facts outside this repo belong to `../research/SKILL.md`.

Read `../../references/epistemics.md`. It governs every claim here.

If the scope is vague, state your reading from the conversation and proceed. The user can redirect.

## Steps

1. **Anchor.** Build the seed context yourself: file paths and line ranges, key symbols, and the commits touching them.

   ```sh
   git blame -L <start>,<end> <file>
   git log --follow --oneline -- <file>
   git log -S '<exact string>' -- <file>
   gh pr view <n> --json title,body,author,createdAt,mergedAt,closingIssuesReferences,comments,reviews
   gh api repos/{owner}/{repo}/pulls/<n>/comments
   ```

2. **Read the record.** Read the commits and PR discussions that introduced the target and each later change to it, yourself. Answer from what the authors wrote, not from what the code suggests. If the record answers the question, write the answer in the structure of `references/synthesizer-prompt.md`, skip to Present, and say that the fan-out was skipped. Do not skip for defensive code (retries, timeouts, guards, flags) or for an incident or regression question unless the record names the cause. Go on to step 3 only when the trail is thin: no PR, a one-line message, a squash that hides the history, or a decision made somewhere else.
3. **Map the sources.** Source control is always available. So is the public web, for upstream projects the code depends on or was copied from: their changelogs, issues, PRs, and release notes. For the rest, list the connected MCP servers and match each to one category: issue tracker, long-form docs, team chat, infrastructure observability, error tracking, or product analytics.
4. **Investigate.** Start one `why investigators` child per available source at once, per `../../references/dispatch.md`, each owning that source alone, from `references/investigator-prompt.md`. When the target looks defensive (retries, timeouts, guards, flags), add incident queries to each brief. Document a null result. Skip a source only with a written reason: no tool for it, or it provably cannot bear on the target. The public-web investigator starts as the named `researcher` agent, briefed from the investigator prompt as usual, so it holds no shell or MCP tools. The other investigators need MCP access, so run them in a mode that keeps it, and tell them to write nothing.
5. **Synthesize.** Start one `why synthesizer` child from `references/synthesizer-prompt.md`, with all findings, the anchor, the question, and the absolute path to `../../references/epistemics.md`.
6. **Present.** Light edits only, and keep the confidence language. Say what the record does not answer. If the question is a precursor to changing this code, end with a Preserve, Change, Avoid, Risk list.

Assume nothing about recency: the current shape is often an accretion of earlier decisions, so trace back.
