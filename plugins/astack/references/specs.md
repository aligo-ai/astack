# Specs

A spec records what the user and the agent agreed. Only `grill` and `wayfinder` write one, and most work has none.

## Location

`specs/changes/YYYY-MM-DD-<slug>.md` in the main checkout, dated the day it is written. Find that checkout from anywhere, including a worktree:

```sh
dirname "$(git rev-parse --path-format=absolute --git-common-dir)"
```

Specs stay out of git. Before the first write, run `git check-ignore -q specs/changes/x.md` there. If that fails, add `specs/changes/` to `.git/info/exclude`.

The newest spec sorts last in `ls specs/changes`. Pass a child the spec's absolute path.

## Format

```markdown
# <title>

## Goal

## Decisions

## Non-goals

## Open questions
```

Write in the language set by the `## astack` block, Korean by default, and keep the headings above as they are. Write each decision as the choice and its reason, in a line or two. `wayfinder` adds a `## Map` section. Files have no status field and no archive step. A finished spec stays until the user deletes it.

Lasting knowledge goes to committed docs through `domain-modeling`.
