---
name: council
description: Run a capped loop of reviewers from other model providers, then fix what is real. Use when the user says "council" or "external review", or when `full-send` reaches feedback.
---

# Council

Reviewers from other providers see what yours misses. Your job is to take their real findings with the smallest change, and to fight scope creep. Push back freely.

## Members

- **Council.** One member per `council members` entry, three when the sheet has them.
- **One reviewer.** When the user asks for "external review" or names one model, use the `external` role alone.

Dispatch per `../../references/dispatch.md`. With no `council members` line or only one provider, run three fresh subagents and say "single-provider" in the report. If the user explicitly asked for other providers or named a member that is unavailable, report that as the blocker instead of substituting.

## Budget

- 3 rounds total. Round 1 is a full review. Later rounds check changed code and open findings only.
- 5 rounds only for a risky change, as `../../references/testing.md` defines it, while a `blocker` or `should` stays open with evidence, or when the user asks.
- Stop early if a round returns only nits. Declined nits, and fixes to comments, docs, or formatting alone, need no new round.

The budget ending is not approval.

## 1. Scope

Address outstanding PR comments, fix known issues, and run the checks first, so the council reviews the real thing. Skip this if the user wants to discard the implementation and explore instead.

Run `git status --short`, and leave unrelated changes out of the review. Find the base after `git fetch origin`: `git merge-base HEAD origin/<base>`. Use one diff command in all rounds, covering base to working tree with untracked files. State the intent and what is out of scope in a sentence or two. Do not send code that this change breaks.

## 2. Start the round

Edit no scoped files while a blocking member still reviews this checkout. Do not wait idle: when a member's result arrives, check its findings against the code at once and decide what to fix while the others run, then make the edits once the last blocking member returns. If the user marks a member non-blocking, do not wait for it. Its review covers the pre-edit diff, so log its late result in the ledger under its ids, and record no score for it. Its open `blocker` or `should` still counts toward Stop. Members are read-only and start no subagents. Round 1 brief:

```text
Review only. Do not edit, commit, push, comment on PRs, or start subagents.
Repo: <abs path> Base: <sha> Intent: <intent> Out of scope: <scope> Checks: <results>
See: git diff <base> [-- <paths>]; git status --short (read untracked).
Read surrounding code. Find bugs, broken callers, and mismatch with intent.
Skip style unless it hides a bug. Hold to the smallest change. Flag code, tests,
or guards the intent does not need. Other paths, rare cases, small perf, and
extra compatibility are nits.
blocker = intended case wrong, or an existing check weakened. should = real bug
callers will hit within intent, or a new test with no evidence it can fail.
nit = rest.
Reply:
VERDICT: APPROVE or CHANGES
SCORE: <n>/10
S1 [blocker|should|nit] <file>:<line> <claim>. Fix: <suggestion> (stable ids)
```

## 3. Answer the findings

Check each finding and its severity yourself.

- **Agree:** make the smallest fix. Prefer deleting or narrowing over a new lock, cache, helper, or option. Prove each fix and decide whether to keep a permanent test per `../../references/testing.md`; decline bare "add a test" nits that do not clear that bar.
- **Disagree:** say why, with `file:line`, a test, or output.
- **Out of scope, or a nit:** decline in one line and list it as a follow-up.

Keep a ledger of id, severity, and outcome. Rerun the checks and `git diff --shortstat <base>`. If review grew the diff, cut first. Never agree just to end the loop.

## 4. Next round

Start one only if budget remains and a `blocker` or `should` is open, behavior code changed, or an approval does not cover the current diff. Send a fresh child the round 1 brief, the ledger with evidence, and the change since last round. Tell it to check open ids and changed code only, and to mark each old id `resolved` or `still open: <reason>`.

## 5. Stop

- **Agreed:** every blocking member approves the current diff, no `blocker` or `should` is open, and you have no concern of your own.
- **Stuck:** an item stays disputed after two replies, or the budget ends. Show both sides in two or three lines each. The user decides, or under `full-send` the merge gate does.

## Report

Rounds, members, what they changed, diff size before and after, fixed and declined findings with reasons, and whether anything was pushed. Write only the scores members gave, and `no score` for the rest, non-blocking members included. List late results that no round checked.

If the work ends in a PR, edit the description rather than posting a comment, and put this before the footer line:

```markdown
## Council review

Rounds: 2

| Member | Round 1 | Round 2 |
| --- | --- | --- |
| <model> | 7/10 | 9/10 |
```

With no open PR, give the table to the step that files one, or put it in the final reply.
