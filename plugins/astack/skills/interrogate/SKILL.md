---
name: interrogate
description: Adversaries try to break a change or design, and only findings proven by a run survive. Use for "interrogate", "adversarial review", "blast radius", "what could this break", "thermos", "tear this apart", or for changes to auth, data, money, or concurrency.
argument-hint: "[scope]"
disable-model-invocation: true
---

# Interrogate

A writeup that sounds right reads the same whether or not it is true. So this skill trades writeups for runs. It finds what a change breaks somewhere else, and a finding survives only when a run proves it. Report the findings and leave the fixes to the caller.

## 1. Frame

The scope is what the user named. Otherwise it is the branch diff from its merge base through the working tree. Restate the intent from the user's message, the commits, and the PR body. If it is unclear, ask.

Read the change, including what it now does differently that the diff does not spell out.

## 2. Find the safety fact

Most changes that look risky are safe because of a single fact, such as "this call only drops entries that are already dead". Find that fact and write it down. If it holds, most risky cases clear at once.

Then look where grep stops:

- The source of the library you call, at its pinned version, with any local patch.
- When things run: microtasks, teardown, retries, process restarts.
- What a symbol search misses: JSON an API returns, a database column, a wire format, another language reading the same bytes, a feature flag, code three hops downstream.
- What gates the change: a feature flag or internal-only check that the change could leak past.
- How developers run the code: secrets, environment variables, ports, and new required steps.

## 3. Fan out

Choose adversaries from the `interrogate reviewers` line per `../../references/dispatch.md`, one per entry, at least two. Give each its own worktree with the scope's uncommitted changes copied in. Each gets the scope, the intent, the safety fact, and this brief:

> Break this change. Prove each finding with a run against the real code: a failing test, a repro script, or command output that shows the wrong behavior. For a design or plan, run a prototype or probe the current tree. Keep repros in your own worktree. Report each finding with a title, the exact command, the output it printed, and the output the intent requires. Also try to disprove the safety fact, and report what you ran. Leave out anything you did not run, including style, naming, structure, and risks that need a future change to matter. If a finding is the point of the change and its scope is well constrained, drop it unless the author is likely unaware of the impact. No findings is a valid result.

With no worktree support, give each adversary a `/tmp/interrogate-<slug>/` copy.

## 4. Verify

Rerun each finding's command yourself. Keep a finding when the output shows the failure and the failure breaks the intent. Drop the rest, and merge findings that share a root cause. Adversaries find different failures, so keep every verified finding rather than choosing one adversary's list.

Grade the safety fact by how far it got:

1. Someone said so.
2. Someone pointed at a real `file:line` or library source.
3. Someone walked the failure and showed it cannot reach.
4. Someone ran a script that calls the real code and fails loud if the fact is wrong.
5. Someone reproduced it in the running app.

Get it as far down as is cheap, and aim for 4. If it stops short, write "unproven".

## Report

- **Intent.** The restatement.
- **Safety fact.** The fact, its grade, and the proof.
- **Findings.** For each one: the command, its output, how it breaks the intent, and who found it. Say "no verified findings" when none survive.
- **Cleared.** What was checked and why it is fine.
- **Dropped.** The count per adversary and why.
- **Before you merge.** The cheapest test or repro that catches the real bug.

Say "single-provider" if the panel was. Strip private details from anything that goes somewhere public.
