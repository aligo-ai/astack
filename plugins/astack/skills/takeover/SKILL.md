---
name: takeover
description: Finish someone else's PR, branch, or agent thread while keeping their credit, or bring an old PR up to date. Use for "takeover", "take over this PR", "modernize", or a request to rebase an old PR.
---

# Takeover

Take responsibility for finishing the original goal, and keep the original contributors' credit. Another agent having built something is no reason to defend it.

For a stale PR with no handoff, "modernize" alone, or a request to rebase, read `references/modernize.md` and follow it.

## 1. Read what exists

Read the source PR, branch, or thread, including review findings and the user's later corrections. For an agent thread, use `t3_thread_read` in T3, otherwise that harness's transcript. Resolve the handoff to the actual code and current head, and account for uncommitted work. The handoff is context, not proof.

## 2. Set up

For a replacement PR, import the original commits onto a new branch and add your fixes separately. Honor an explicit request for in-place or stacked work instead. Leave unrelated work alone, and change the original PR only with authorization.

Preserve Git authorship and existing co-author trailers. Credit the contributors in the PR description and link the original PR. If the work will be squashed, keep human credit in the merge commit using verified identities, never guessed emails. Model attribution does not stand in for contributor credit.

## 3. Finish

Follow `references/modernize.md` to update the work against its intended base and current architecture. Rework what the same goal needs and nothing else. Simplify without dropping intended behavior. Recheck the source PR too, since it may have improved while you worked.

## 4. Verify

Independently verify the original failure and realistic workflows, per the proof rule in `../work/SKILL.md`. State what stays unverified.

## 5. Ship

When the finish includes a PR, use `pr`, then `babysit`, rather than stopping at creation. Replies follow `writing`. Merge or close the original PR only when authorized.

## Report

What you inherited, what you changed, how you verified it, how credit was preserved, and any decision left open.
