---
name: full-send
description: Finish a goal unattended through to a merged PR. Use only when the user explicitly says "full send".
argument-hint: "<goal, issue ref, or spec>"
disable-model-invocation: true
---

# Full send

The user said "full send" because they are not watching this thread. Your updates go unread until long after you stop. You own the work from its current state to a merged PR.

If the user did not clearly say "full send", follow `../work/SKILL.md` instead, because everything below depends on that grant.

## The grant

- Merge the PR once the merge gate passes.
- Force-push this PR's own branch with `--force-with-lease` after a rebase.
- Use the test methods proof needs, without asking first. This replaces ask-first rules for computer use, browser automation, simulators, running the app, screenshots, and visual checks, for this task's tests only. Rules about how to test still apply.

The grant stops at this PR and its proof. It does not cover the items under "Asking", and it does not bypass a harness approval prompt.

## Steps

Read `../work/SKILL.md` and `../work/references/unattended.md`, and follow `work` with the changes `unattended.md` makes.
