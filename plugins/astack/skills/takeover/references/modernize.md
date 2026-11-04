# Modernize

Modernize the idea, not just the branch. A clean rebase does not prove the PR still belongs in the product.

## Guardrails

- Pull the latest origin for your branch, the base, and any related branch first.
- Existing worktree changes belong to the user. Use a disposable worktree when the active one is dirty or busy.
- This authorizes rebasing and updating the PR branch. Merging, closing, changing the base, and expanding scope stay with the user.
- Update a rebased branch with `--force-with-lease` against the head SHA you observed before the rebase.
- Post a PR comment only when asked. Comments follow `writing`.

## Establish the intent

Record the PR's URL, state, base, head repository and branch, head SHA, author, checks, and review state. Read the title, body, linked issues, commits, review threads, and complete diff. State the smallest coherent goal the PR was trying to meet before you judge its implementation.

Fetch the latest remote base and PR head. Use the PR's actual base, and record the merge base so the PR and later base changes can be compared separately.

## Check what changed around it

Inspect commits on the base since the PR diverged. Search merged and open PRs when titles, paths, or behavior suggest a replacement or competitor. Look beyond overlapping lines:

- Has the same user-facing problem been solved?
- Did APIs, types, schemas, dependencies, or boundaries change?
- Do both sides now claim the same behavior or invariant?
- Was the changed code deleted, moved, or simplified on purpose?
- Would landing this restore old behavior, or create two ways to do one thing?
- Is the benefit still worth the maintenance cost?

No conflicts in Git does not mean the PR is current.

## Choose before pushing

- **MODERNIZE.** The goal is useful and the shape is right. Rebase, resolve, test, and update the branch.
- **REWORK.** The goal is useful, but a mechanical rebase keeps the wrong implementation. Explain the smallest credible rewrite, and stop before pushing unless the user also asked for the rework.
- **CLOSE.** The PR is superseded, obsolete, wrong, or not worth its cost. Cite evidence and stop. Closing needs explicit permission.

Be willing to recommend CLOSE. Age alone is not evidence, and sunk effort is no reason to keep a PR alive.

## Rebase

For MODERNIZE:

1. Create a safe branch or disposable worktree at the recorded head.
2. Rebase onto the freshly fetched base.
3. Resolve each conflict by the PR's intent and the base's newer invariants. Regenerate lockfiles with the package manager. If a conflict reveals a product or architecture disagreement, stop and reconsider the disposition.
4. Compare the series with `git range-diff` and read the final diff. Confirm no intended behavior disappeared and no landed behavior came back.
5. Run focused checks for the touched area, and tell real failures from existing or infrastructure ones.
6. Push with `--force-with-lease` tied to the observed head. If the lease fails, fetch and reassess.

Leave merging to the user.

## Report

Lead with MODERNIZE, REWORK, or CLOSE and the reason. Then the meaningful base changes, conceptual conflicts or that none were found, the rebase and push result, checks and results, and what stays open, with the PR link. Separate observed facts from judgment.
