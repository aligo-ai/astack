---
name: pr
description: Open a pull request that leads with the problem and shows evidence. Use when asked to file, open, or create a PR, or to write a PR body.
---

# PR

1. Check whether this branch already has a PR. If it does, update that one.
2. Read the whole diff against the base branch, and confirm it matches the goal. Rebase onto the latest base.
3. Write the title and body below. Follow `.github/pull_request_template.md` when the repo has one, and put the same content in its sections. Write in the language set by the `## astack` block, Korean by default.
4. Check the title, body, and attachments for secrets and private details.
5. Push the branch. Use `--force-with-lease` if the rebase rewrote commits you already pushed.
6. Open a real PR, not a draft, so review bots run. If `gh pr create` fails on the GraphQL rate limit, use `gh api repos/<owner>/<repo>/pulls -f title=... -f head=... -f base=... -F body=@<file>`.

Done when `gh pr view` shows the PR open and not a draft.

## Title

Follow the repo's conventions, from recent merged PRs. Say why the change matters.

> Bad: perf(server): negotiate permessage-deflate on the websocket
>
> Good: perf(server): cut websocket frame size by 70%+

## Body

```markdown
<The problem, in plain words from the user's request. Then the solution in a sentence or two.>

## Summary

<the smallest view that makes the point>

## Evidence

- **Before:** <failing run, output, or screenshot>
  **After:** <passing run, output, or screenshot>

## Merge Danger

**Door:** <one-way or two-way>
**Blast radius:** <one word, then what could break, if anything>

Created with <model> in <harness>.
```

Lead with the problem. An inventory of changes belongs to the diff.

> Bad: Removed implicit workspace carry-over from every new-thread entry point. Deleted buildContextualThreadOptions.
>
> Good: My "new worktree" default was ignored when starting threads on existing worktrees. Now your preferences always apply.

- **Summary.** Pick one view from `references/summary-views.md`. Drop the section when the opening already makes the point.
- **Evidence.** Show what you observed: reproduction command and before and after output, or screenshots for visual changes. Ephemeral reproductions count as proof per `../../references/testing.md`; when no permanent test cleared the repo's bar, write `Tests kept: none` and keep the proof. Name any gap.
- **Merge Danger.** A two-way door rolls back cheaply. Destructive or hard-to-reverse changes are one-way doors.
- **Footer.** Use the model name the harness reports, and add models of subagents that wrote code. If it is unknown, name only the harness.

Use the repo's `CONTEXT.md` vocabulary, and skip preambles.
