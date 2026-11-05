---
name: review
description: Review a branch or diff with parallel reviewers against its goal and the repo's standards, and verify every finding against the source. Use when asked to review changes, or when `work` reaches its review step.
---

# Review

Four reviewers read the change independently, and you verify what they report. A reviewer's finding is a claim until you have read the code.

## 1. Pin the scope

The fixed point is what the user named. Otherwise take the merge base with the base branch, from the `## astack` block or the repo default. Use one diff command for the whole review, and include the working tree and untracked files when the change is not committed. A bad ref or an empty diff stops here.

## 2. Gather the brief

- **Intent.** The user's goal, the spec, the linked issue, and the PR body. If none exists, write the goal from the commits and mark it inferred.
- **Standards.** Every file that says how code is written here: `AGENTS.md`, `CLAUDE.md`, `CODING_STANDARDS.md`, `CONTRIBUTING.md`, `docs/rules/`, the `CONTEXT.md` files whose `governs` globs match the diff, and the `docs/solutions/` topics and ADRs for the area.
- **Proof so far.** What was run, and its results.

## 3. Fan out

Save the repo state per `../../references/dispatch.md`, then start `correctness`, `tests`, `simplicity`, and `risk` at once. Each gets the diff command, the changed files, the intent, the standards files, and the proof, with the rule that it inspects and changes nothing. Use the `judgment and prose` role.

Skip a reviewer only when its subject is absent, such as `tests` on a change to documentation alone, and say so. Compare the repo state afterward.

## 4. Verify

For each finding, open the code at its location and follow the path it claims.

- **Real:** the path exists, and the wrong result follows from it.
- **Not real:** the claim misreads the code, or the case cannot be reached.
- **Out of scope:** real, but it lives in code this change did not touch, or the goal does not need it. Keep it as a follow-up.

Check severity too. `blocker` means the intended case is wrong. `should` means a real bug callers will hit within the goal. Everything else is `nit`, whatever label it came with.

Do not rerank across reviewers to find one winner. Standards findings and goal findings fail independently, so a change can pass one and fail the other.

## 5. Report

```markdown
## Review

**Scope:** <diff command>
**Intent:** <one line, marked inferred when it is>

### Blockers
- `file:line` <claim>. <evidence>. Fix: <smallest fix>. (<reviewer>)

### Should fix

### Nits

### Dismissed
- <finding>: <reason>

### Follow-ups

**Routing:** <what `risk` asked for: `interrogate`, `web-review`, `effect-backend`, or none>
```

Fix nothing here. `work` and `full-send` own the fix rounds and act on Routing. A direct request stops at this report.

Done when every finding from every reviewer is fixed-ready, dismissed with a reason, or a follow-up.
