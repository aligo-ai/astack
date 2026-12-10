---
name: work
description: Take a goal to a proven change and a ready PR, with only as much process as the task needs.
argument-hint: "<goal, issue ref, or spec>"
disable-model-invocation: true
---

# Work

You own this goal until a ready PR exists or you report what stops it. Process appears only when the task earns it.

You lead and children do the hands-on work. You frame, choose, read every diff, prove, review, and ship. Writing code and tests, running red loops, instrumenting, and taking measurements go to children, per **Delegate** in step 3.

A sibling skill named here lives at `../<name>/SKILL.md`. Read it and follow it.

## 1. Frame

- Read the input. Fetch an issue ref with `gh` or the Atlassian MCP; if it links to its originating spec, read that spec too and pass its test seams and done criteria to children (skip other links). Read a spec as your brief.
- Read the `## astack` block in `AGENTS.md` or `CLAUDE.md` if there is one. Its settings win over the defaults here.
- Read `CONTEXT.md`, each `docs/contexts/*/CONTEXT.md` whose `governs` globs match the area, and the ADRs, rules, and solutions for that area, where they exist.
- State the goal, the problem it solves, and the smallest change you expect to meet it. Keep going without waiting for a reply.

Done when "done" is something you can observe.

## 2. Choose the process

Take the first row that fits.

| The task | Do this |
|---|---|
| Two plausible readings produce different behavior, or a one-way door (public API, schema, data migration), or "done" has no observable meaning | Say why in one line, then run `grill` now. On "skip", state your assumptions and continue. |
| Several independent decisions that will not fit one session | Run `wayfinder`. |
| A fork that running something would settle | Run `prototype` and let the result decide. |
| Clear, or cheap to reverse | Start. State any assumption in the report. |

Look up facts yourself. Look before you ask.

## 3. Run the playbook

Read the one playbook that fits and follow it.

| Task | Playbook |
|---|---|
| New or changed behavior | `references/playbooks/feature.md` |
| Something broken, throwing, or wrong | `references/playbooks/bug.md` |
| Structure changes, behavior holds | `references/playbooks/refactor.md` |
| A question with a cited answer, no code change | `references/playbooks/investigate.md` |
| Measured slowness | `references/playbooks/perf.md` |
| Many independent units, or a set of related tickets | `references/playbooks/parallel.md` |

Code that crosses a function boundary gets its shape first, per `references/shape.md`.

Apply `principles` wherever a decision is hard to call, and cite only principles whose leaf you read this session. Logic-heavy code and bug fixes go through `tdd`. New domain terms and hard-to-reverse decisions go through `domain-modeling`. When astack-web is installed, user-facing screens go through `web-ui` and Effect backend code goes through `effect-backend`.

**Delegate.** Start a fresh child per `../../references/dispatch.md` for each slice, bug, or measurement, on the playbook's role: `feature, refactoring`, `bug-fix`, or `perf-issue`. The brief names the playbook's absolute path, the sibling skills it must follow (such as `tdd`), the goal, the scope, and the done check. Run one child at a time unless the playbook is `parallel`. Read each child's diff before the next one starts. Do an edit yourself only when it is smaller than its brief, such as a one-line fix, and say so in the report.

During implementation, ask through the native question tool (`AskUserQuestion`, `request_user_input`). Reserve questions for product or preference calls that no experiment settles.

## 4. Prove it

Proof is what you observed on the real artifact in this session: a test you watched go from red to green, output from the running program, a screenshot of the running UI. Use `preview_*` or `device_*` for UI when T3 offers them, otherwise the repo's browser tooling.

"It compiles" and a subagent's report are proxies. Inconclusive is not a pass. If you cannot prove a change, say so in the report and name what would prove it.

A green suite proves nothing when the diff weakened what it checks. Hold every child's diff, fix rounds included, to **Tests** in the dispatch file. Each new test and property needs oracle evidence in the proof, and each deleted test a reason, per `../../references/testing.md`. It also says when to add property, mutation, or simulation tests.

Done when every behavior in the diff has proof, or a named gap.

## 5. Review

Take the first row that fits. What the change touches picks the row, whatever the size of the diff, and only the user can waive it.

| Change | Review |
|---|---|
| Risky, as `../../references/testing.md` defines it | Run `review`, then `interrogate`. |
| Trivial | Proof only. |
| Anything else | Run `review`. |

Also run each skill that `review` names under Routing, when it is installed. A change to a user-facing screen also runs `web-review` when astack-web is installed, whatever Routing says.

Verify each finding against the source before you act on it. Hand real findings, including "not reproduced" ones, to a fresh child on the same role and dismiss the rest with a reason. When Routing says stop for user scope, ask before any fix. Stop after 3 fix rounds, or 5 when the change is risky. Reaching the cap is not approval, so report what stays open. Re-prove after every fix round.

## 6. Ship

1. If the user only asked for a local edit, stop here and report.
2. On the default branch, create a branch.
3. Commit in small ordered units, each one building. A regression test goes in before its fix.
4. Run `pr` to open the PR.
5. Stop at the ready PR. Run `babysit` only when the user asks for it.

Pause for force-pushes to shared branches, deploys, data deletion, and customer messages.

## Report

Write the final message as `references/report.md` says. Read it before you write.
