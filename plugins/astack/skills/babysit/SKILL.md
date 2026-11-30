---
name: babysit
description: Watch a pull request through CI and review, fixing real findings as they arrive. Use when the user says "babysit", or asks to monitor or watch a PR, or when `full-send` reaches that step.
---

# Babysit

Review bots help, and they are not always right. Stay on the PR until it is ready, and spend nothing while nothing happens.

## Waiting

Use one watcher per PR, and never write your own polling loop. Every watcher on a GitHub account shares one rate limit.

### T3: `watch_pull_request`

Try it once. Call `watch_pull_request` first, then read the PR's checks, comments, and mergeable state, handle what is there, and end your turn. Read after registering, because the watch may not wake for a state the PR already has. T3 wakes you when a check fails, required checks pass, someone comments or reviews, or the branch conflicts.

- Only the thread that owns the PR watches it. A delegated child neither watches nor loops. It reports the wait to the agent that started it.
- A wake is news, so check the gate yourself.
- It reports conflicts only, so check for BEHIND yourself before you call the PR ready.
- Call `unwatch_pull_request` before you stop for any reason short of a merge or close. A watched thread stays out of the user's inbox.
- "Stopped watching, could not read it" usually means the rate limit is spent. Run `gh api rate_limit --jq .resources.graphql`. If `remaining` is near 0, wait for `reset` with one background command, then watch again.

### Elsewhere: `pr-wait`

Run `python3 <absolute path to this skill>/scripts/pr-wait <pr> [--repo owner/name] --until <mode>`.

| `--until` | Meaning |
|---|---|
| `green` | Required checks only. The default. Use it unless `ready` applies, and check unresolved threads yourself. |
| `ready` | Required checks green, Greptile or Macroscope reviewed the head, no unresolved threads. Use it when `gh api repos/<owner>/<repo>/commits/<sha>/check-runs --jq '.check_runs[].name'` lists either bot on this head or a recent merged PR's head. Without a bot it never exits 0. |

It prints one line per real event. Exit 0 means the condition is met or the PR merged. Exit 1 means it needs you: a required check failed, conflicts, unresolved threads, or a closed PR. Exit 2 means bad input, or another watcher holds this PR.

In Claude Code, run it with the Monitor tool (`timeout_ms: 3600000`), so each line wakes you. Without a monitor, run it as one long command. It ends on its own.

Start it again after you push, after you handle an exit 1, and after a resume. It remembers what it reported, so nothing is lost in between. If another pid watches the PR, leave that one running, and kill it only if its events do not reach you.

With no `python3` and no T3, say so and check the PR when the user asks.

When an event needs no action, end your turn without a message.

## GitHub rate limits

`gh pr create`, `gh pr view`, and `gh pr checks` use GraphQL. The REST limit is separate and usually has room. Use `gh api repos/<owner>/<repo>/pulls/<n>` to read a PR, and `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` for checks.

## Findings

Act only on checks and comments newer than the latest push. Verify every finding against the source before changing code.

- Fix real findings and CI failures, and get proof for each fix before you push it.
- Tell repository failures from infrastructure flakes.
- Dismiss false positives with a written reason, and resolve the thread after the reply posts. Every comment follows `writing`.
- If the repo has `.macroscope/check-run-agents/*.md`, read those rules before you reply to a Macroscope finding.
- CodeRabbit is advisory. Treat its findings like any other, and never wait for it.

Keep the PR at the size the goal needs. Review loops grow a PR one cheap-looking fix at a time. Fix real bugs in the intended case, and prefer the fix that deletes or narrows code. Decline the rest with a written reason and list them as follow-ups: unneeded tests, guards for edge cases that do not matter, extra compatibility, and small performance costs.

Keep comments off the PR unless they carry a reply, a dismissal, or something the user asked for.

## Base branch

Rebase when `main` moves. `pr-wait` reports base commits that touch this PR's files, and when the PR becomes BEHIND or DIRTY. If an overlapping PR makes this one obsolete, stop, report it, and ask before closing.

## Stop

Stop when `pr-wait` exits 0, or in T3 when required checks pass, findings are handled, and the branch is current. Then report that the PR is ready.

Merge only when the user explicitly asked. Right before a merge, run `git fetch` and check the PR again. Never merge when it is BEHIND or DIRTY, or when base commits that landed after the last green run touch this PR's files. Rebase, push, and wait for green again.
