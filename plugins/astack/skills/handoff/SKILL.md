---
name: handoff
description: Compact the current session into a handoff file that a fresh agent can resume from. Use before clearing context, or when moving the work to a new session, model, or person.
argument-hint: "[what the next session will focus on]"
disable-model-invocation: true
---

# Handoff

Write a file that lets an agent with none of this conversation continue the work. The next agent can read the repo, the git log, and every file you name. It cannot read this conversation. So the file carries what exists only in the conversation: the goal, the user's words, decisions, dead ends, and the next step. Everything else is a pointer.

If the user passed arguments, they describe what the next session will do. Shape the file around that and cut what it does not need.

## 1. Gather

Collect state from the source, not from your memory of the session:

- Run `git status`, `git rev-parse --short HEAD`, and `git stash list`, and list unpushed commits with `git log --oneline @{u}..` when the branch has an upstream. Uncommitted work is the easiest thing to lose, so name each dirty file and say whether it is finished, half done, or scratch.
- List the artifacts that already hold the work: the spec under `specs/changes/`, plans, ADRs, issues, PRs, CI runs, and anything still running, such as a dev server, a background job, or a watched PR.
- Reread the user's requests and corrections in this session. Later corrections override earlier asks.

Do not commit, push, or stash to make the handoff tidy. Record the state as it is.

## 2. Write

Write in the language set by the `## astack` block, Korean by default. Use this skeleton, and drop a section when it would be empty.

```markdown
# Handoff: <task in a few words>

<date> · <absolute repo path> · <branch> @ <short SHA>

The user's messages in the new session override this file. Check its claims against the repo before acting on them.

## Goal
What done looks like, in one or two sentences.

## User requirements
The user's explicit asks and corrections, quoted. Put any interpretation of yours on its own line below the quote, marked as interpretation.

## State
What is finished and how it was verified. What is in progress and where it stopped. Each uncommitted file and its status.

## Decisions
Each choice and its reason, one line each.

## Dead ends
What was tried, why it failed, and the error or evidence.

## Open questions
Questions only the user can answer, and whether each one blocks work.

## Next
The first concrete step, then the rest in order. For each step, name the files, the command, and the check that shows it worked.

## Start here
1. `cd <absolute repo path> && git status && git log --oneline -5`
2. Read <the files and artifacts that matter, by path or URL>.
3. Run <the fastest check that proves the recorded state> before changing anything.

## Suggested skills
Which skills to call and when, such as `work` to resume the task, `review` before the PR, or `babysit` for an open PR.
```

Write each section this way:

- **Point instead of pasting.** Reference specs, diffs, commits, issues, and logs by path, SHA, or URL. Paste only what exists nowhere else: the user's words, a short error line, a decision's reason.
- **Mark what is verified.** Write "verified by `<command>`" or "not verified". The next agent treats the file as a claim and checks it against the code, so an unmarked claim costs it a re-check or misleads it.
- **Give the reason with every constraint and decision.** "Leave `legacy/` alone, because the mobile app still imports it" lets the next agent judge a case the rule did not cover. "Leave `legacy/` alone" does not, and invites it to reopen the choice.
- **Separate the user's words from your reading of them.** The next agent cannot ask you what the user meant. It can only weigh the quote against your note.
- **Say what to do, in plain directions.** Skip capitals, "CRITICAL", and repeated warnings. Current models follow instructions closely, and emphasis makes them apply a rule where it does not fit.
- **Name everything.** Define each term you coined in this session, since the next agent never saw you coin it. Use absolute paths. Replace "it" and "the bug" with the thing itself.
- **Keep it short.** A handoff over about 100 lines usually means you pasted something that lives in a file.

## 3. Check

Before saving, read the file as the next agent would:

- From this file and the files it names alone, can it state the goal and take the first step?
- Does every claim about the code say whether it was verified?
- Does it contain secrets or personal data? Replace each API key, token, password, connection string, and personal detail with `<redacted: what it is and where to get it>`.

## 4. Save and hand over

Save to `${TMPDIR:-/tmp}/handoff-<repo>-<YYYYMMDD-HHMM>.md`, or `%TEMP%` on Windows. Keep it out of the workspace, where it would get committed by accident and then go stale.

Reply with the absolute path and a prompt the user can paste into the new session:

```text
Read <absolute path> and continue the work. Do its "Start here" steps first.
```

If anything is still running, such as a dev server, a background job, or a watched PR, list it in one line so the user can decide whether to stop it.
