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

1. **Finish the change.** Read `../work/SKILL.md` and follow its frame, playbook, and proof steps, with the smallest change that works. Skip grilling, spec, and `wayfinder`: decide with sensible defaults and record each decision. On the default branch, create a branch first.
2. **Prove it.** Get proof for every change, as in Proof below.
3. **Get feedback.** Run `../review/SKILL.md`. Run `../interrogate/SKILL.md` for a change on the `interrogate` row in step 5 of `../work/SKILL.md`, and run each skill that `review` names under Routing. A change to a user-facing screen also runs `web-review` when astack-web is installed. Then run `../council/SKILL.md`. Fix real findings within council's budget, including those `review` marks "not reproduced". When Routing says stop for user scope, ask as in Asking.
4. **File the PR.** Commit as in step 6 of `../work/SKILL.md`, then run `pr`. Add one line saying how you proved the change, plus the council table.
5. **Babysit** with `babysit`. Fix real findings and CI failures, with proof for each fix before you push.
6. **Merge** when the gate passes.
7. **Report** the PR link, the merge commit, your proof with its oracle evidence, the first review round's tally, and each decision you made for the user.

Stay active from step 1 to step 7. If you end your turn while checks or bots are pending with no watcher running, the work stops, because nobody will prompt you. If you stop before the merge, call `unwatch_pull_request` first.

## Proof

Proof is evidence you observed in this session. Use the most direct proof the change allows:

- Reproduce the failure, apply the fix, and watch the same reproduction pass.
- Run the checks CI runs.
- Add one focused test that fails without the fix, when the behavior has none and the repo has a test setup.
- Show each new test, property, and assertion failing before it passes. Put the command, the failure excerpt, and the failing state in the report, and give a reason for each deleted test, per `../../references/testing.md`.
- For UI and runtime behavior, run the app and look. Use `preview_*` or `device_*` in T3, otherwise the repo's browser tooling. Green mocked tests do not prove the user's experience.

If you cannot prove a change, you do not have full confidence, so ask.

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
