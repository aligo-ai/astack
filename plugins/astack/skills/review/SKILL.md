---
name: review
description: Review a branch or diff with parallel reviewers against its goal and the repo's standards, and verify every finding against the source. Use when asked to review changes, or when `work` reaches its review step.
---

# Review

Two to four reviewers read the change independently, and you verify what they report. A reviewer's finding is a claim until you have read the code.

## 1. Pin the scope

The fixed point is what the user named. Otherwise take the merge base with the base branch, from the `## astack` block or the repo default. Use one diff command for the whole review, and include the working tree and untracked files when the change is not committed. A bad ref or an empty diff stops here.

## 2. Gather the brief

- **Intent.** The user's goal, the spec, the linked issue, and the PR body. If none exists, write the goal from the commits and mark it inferred.
- **Standards.** Every file that says how code is written here: `AGENTS.md`, `CLAUDE.md`, `CODING_STANDARDS.md`, `CONTRIBUTING.md`, `docs/rules/`, the `CONTEXT.md` files whose `governs` globs match the diff, and the `docs/solutions/` topics and ADRs for the area.
- **Proof so far.** What was run, and its results.

## 3. Fan out

Save the repo state per `../../references/dispatch.md`, then start `correctness`, `tests`, and `risk` at once. Add `simplicity` when the diff adds non-test source files, exports, dependencies, or lint or type suppressions, when it is a refactor, or when the user asks for a full review. Each gets the diff command, the changed files, the intent, the standards files, and the proof, with two rules. It inspects and changes nothing. A finding that claims wrong behavior comes with a command that shows it when one can run. Copy the **Run rules** from step 4 into the brief, since they bind any command a reviewer runs. Routing and confidence-50 items need no command. Use the `judgment and prose` role.

Skip `tests` only when the diff changes documentation alone. Say in the report which reviewers did not run and why. Compare the repo state afterward.

## 4. Verify

For each finding, open the code at its location and follow the path it claims.

- **Real:** the path exists, and the wrong result follows from it.
- **Not real:** the claim misreads the code, or the case cannot be reached.
- **Out of scope:** real, but it lives in code this change did not touch, or the goal does not need it. Keep it as a follow-up.

Check severity too. `blocker` means the intended case is wrong, or an existing check was weakened when the goal does not change that behavior. `should` means a real bug callers will hit within the goal, or missing proof: a new test or property with no oracle evidence in the proof, as `../../references/testing.md` defines it. Missing evidence needs no run, because the code is not shown wrong, and it is never a `blocker` by itself. Everything else is `nit`, whatever label it came with.

Findings about tests, proof, simplicity, and Routing are checked by reading the diff. So is a behavior finding that the code refutes, such as one a guard already handles. Any other finding that claims the product behaves wrongly needs a run. Read the reviewer's command before you run it, or write the smallest check that shows the wrong result.

**Run rules.** Run from a `git worktree add --detach` or a copy under `mktemp -d`, outside the checkout, with the scope's uncommitted changes copied in, and remove it afterward. Use fake data, and write `<REDACTED>` for any secret in what you report. Never run migrations, backfills, deploys, or anything that writes to a shared service. Report any change your runs left in the checkout.

- The run shows the failure: keep the level.
- The run used the reported trigger, with the same role, input, data, and environment, and shows no failure: not real. This never dismisses a finding about a risky change, as `../../references/testing.md` defines it, or about nondeterministic behavior. Only code that refutes the path does.
- Otherwise: keep the level and mark it "not reproduced". It counts as real, and its fix names the proof gap.

Do not rerank across reviewers to find one winner. Standards findings and goal findings fail independently, so a change can pass one and fail the other.

## 5. Report

```markdown
## Review

**Scope:** <diff command>
**Intent:** <one line, marked inferred when it is>

### Blockers
- `file:line` <claim>. <command and output, quoted code, or "not reproduced">. Fix: <smallest fix>. (<reviewer>)

### Should fix

### Nits

### Dismissed
- <finding>: <reason>

### Follow-ups

**Routing:** <what `risk` asked for: `interrogate`, `web-review`, `effect-backend`, stop for user scope, or none>
**Not run:** <reviewer and why, or none>
**Tally:** <reviewer>: <n> blocker or should (<n> of them not reproduced), <n> nit, <n> follow-up, <n> dismissed, for each reviewer that ran
```

Count each finding once, at its final level, for every reviewer that reported it. The tally and Routing together show which reviewers earn their cost in this repo. Keep the tally even when every count is zero.

Fix nothing here. `work` and `full-send` own the fix rounds and act on Routing. A direct request stops at this report.

Done when every finding from every reviewer is fixed-ready, dismissed with a reason, or a follow-up.
