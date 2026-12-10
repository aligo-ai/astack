# Unattended

`full-send` sends you here after its grant. Follow `../SKILL.md` with the changes below, from the current state to a merged PR.

## Changes to the steps

- **Step 2.** Skip `grill` and `wayfinder`. Decide with sensible defaults and record each decision for the report.
- **Step 4.** Also run the checks CI runs. For a bug, watch the same reproduction fail, then pass after the fix; keep a new permanent test only if it clears the bar in `../../../references/testing.md`. If you cannot prove a change, ask, as in Asking.
- **Step 5.** After the row's review, run `../../council/SKILL.md` unless the change is trivial. Fix real findings within council's budget instead of step 5's round cap. When Routing says stop for user scope, ask, as in Asking.
- **Step 6.** In the PR body, include the reproduction command and before and after proof (`Tests kept: none` is fine when no permanent test cleared the bar), plus the council table. Do not stop at the ready PR: run `babysit`, fixing real findings and CI failures with proof for each fix before you push, then merge when the gate below passes.
- **Report.** Add the PR link and the merge commit, and give the proof (reproduction command and before and after results, plus oracle evidence for any permanent test kept).

Stay active until the merge. If you end your turn while checks or bots are pending with no watcher running, the work stops, because nobody will prompt you. If you stop before the merge, call `unwatch_pull_request` first.

## Merge gate

All five must hold on the latest commit:

- Your proof covers every change in the diff.
- Required checks are green.
- Review bots have finished, and each finding is fixed or dismissed with a written reason.
- No human review still requests changes.
- The branch is up to date with the default branch, and GitHub reports it mergeable.

Merge with the method the repo uses, from its settings and recent merged PRs. With a merge queue or auto-merge, stay until GitHub reports the PR merged. Merge through branch protection as configured, never with `--admin` or another bypass. Automated "needs human review" requests can be ignored when your confidence is high.

## Asking

A question in a normal message goes unseen, and the thread looks done. Use the native question tool (`AskUserQuestion`, `request_user_input`), and put all the context in it: the PR link, what blocks you, and the options with your recommendation first.

Ask only when you cannot continue alone:

- You cannot prove the change.
- The merge gate cannot pass, and you cannot fix that.
- The next step is outside the grant: deleting data, touching production, changing things outside the repo, closing a PR, or force-pushing another branch.
- The goal is ambiguous in a way that changes the result.
- Another PR makes this one obsolete.

Decide everything else and list those decisions in the report.

If no question tool exists, or it returns no answer, take the safe path: leave the PR open and unmerged, and start your final message with the question.
