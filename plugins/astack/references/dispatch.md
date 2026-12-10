# Dispatch

How any astack skill starts a subagent.

## Roles

Skills name roles, never models. List roles take several entries, one child per entry.

| Role | Used by | T3 `role` |
|---|---|---|
| `feature, refactoring` | `work` feature and refactor children, `parallel` units | `implementation` |
| `bug-fix` | `work` bug children, `parallel` units that fix a bug | `implementation` |
| `perf-issue` | `work` perf children | `implementation` |
| `judgment and prose` | Design, prose, and `review`'s reviewers | `design` or `review` |
| `how` | The `how` child, and code lookups for `grill` and `wayfinder` | `research` |
| `researchers` | `research` subtopics, and `why` public-web lookups | `research` |
| `research synthesizer` | `research` report | `research` |
| `arena runners` (list) | `arena` candidates | `implementation` |
| `arena cross-judge pool` (list) | `arena` judge, one entry chosen | `review` |
| `interrogate reviewers` (list) | `interrogate` adversaries | `review` |
| `council members` (list) | `council` members | `review` |
| `external` | `council` single reviewer from another provider | `review` |

## Sheet

Each harness has its own sheet in `${XDG_CONFIG_HOME:-~/.config}/astack/`, because each can run different models. Read only the one for where you are:

| Where | Sheet | Entry | How to run it |
|---|---|---|---|
| T3 (`orchestrator_capabilities` answers) | `models.t3.md` | `claudeAgent/claude-opus-5-5 effort=high` | Split it into `providerInstanceId`, `model`, and `options` |
| Claude Code | `models.claude.md` | `opus effort=high` | `model` is the alias (`opus`, `sonnet`, `haiku`, `fable`), `effort` its option |
| Codex | `models.codex.md` | `gpt-6.1-sol reasoningEffort=high` | The model ID, with its reasoning effort when the tool takes it |
| Antigravity (`agy`, `invoke_subagent` answers) | `models.agy.md` | `pro` | `invoke_subagent` with `TypeName: self` and `Model` set to the entry: `pro`, `flash`, or `flash_lite`, and `inherit` for `inherit-parent` or `auto`. It takes no effort option |

A sheet holds one `role: entry` line per role, and a list role separates entries with commas. Entries take the form in the table. `setup` writes the sheet. `inherit-parent` and `auto` mean the parent's model. With no sheet or no line, run on the parent's model. An entry this harness cannot run also runs on the parent's model, so a list role keeps its length. With no `external` line, use the first `council members` entry from another family.

## Route

T3 tools can load late, and on Claude Code they sit behind ToolSearch. Try `orchestrator_capabilities` once before you call T3 absent.

- **T3.** Call `delegate_task` with `mode: "async"`, the T3 `role` from the table, a `target` split from the sheet entry into `providerInstanceId`, `model`, and `options`, and a stable `clientRequestId`. A child that writes gets `isolation: "worktree"`, which starts from the parent commit, so copy in any uncommitted changes it needs. Its completion wakes this thread, so end your turn instead of polling. Before ending a turn, start a `delegate_task` for every unblocked unit already within your scope, or state what wakes this thread next (`watch_pull_request`, a schedule, or the user). Leaving an unblocked unit with nothing running is a stop, so report it as a stop instead of a finished round. Stop a child with `task_cancel`. A new review round is a new `delegate_task`, never a message to an old child.
- **Elsewhere.** Use the harness's own subagent tool.

## Brief

A child knows only its brief. Give it the goal, the scope, a checkable success criterion, and absolute paths. Start each one with a fresh context. Tell a read-only child to inspect and change nothing. A child never watches a PR. When its work waits on one, it reports the wait to its parent. It starts no subagents unless its brief says to.

These rules hold for every child, even where its brief does not repeat them:

- Never show a person a question. Make any choice you can undo, then report what you chose and why.
- The bar in the brief is the whole bar. Add no check, gate, sign-off, or review round above it.
- Stop early only for a check you would have to weaken (see **Tests**), a deploy, deleted data, a force-push to a shared branch, or a message to someone outside the run.
- Open every PR ready for review, never as a draft.

A child that writes code also gets the rule in **Tests**.

## Tests

A child that writes code never weakens an existing check to get green. Weakening means removing or loosening an assertion, changing an expected value, skipping or deleting a case, updating a snapshot, or editing a fixture, helper, or test or CI config so less is checked. Moving a test, renaming, fixing imports, adding cases, deleting checks of code the change deletes, and replacing a check with a stricter one are not weakening. Every brief for a child that writes code, including fix rounds, `parallel` units, and mergers, says: when passing an existing check would mean weakening it, stop and report it instead of changing it. When the goal itself changes a behavior, such as a removed API or a changed output, the brief names the checks the child may change.

When you read a child's diff, read every weakening hunk. Keep it only when the goal changes that behavior. Otherwise send it back. When a child stops on a check, decide whether the goal changes that behavior. If it does, brief a fresh child that names the checks it may change. If it does not, the code is wrong. Ask the user only when the goal does not settle it.

## Named agents

`../agents/` holds the reviewers `correctness`, `tests`, `simplicity`, and `risk`. It also holds `researcher`, the read-only web researcher.

| Harness | How to start one |
|---|---|
| Claude Code | Subagent type `astack:<name>` |
| Codex | Agent `<name>`, installed by `setup` into `~/.codex/agents/` |
| T3 | `delegate_task` with a brief that opens "Read `<absolute path to ../agents/<name>.md>` in full and act as it says" |
| Antigravity | `invoke_subagent` with `TypeName: self` and the same opening line. `agy plugin install` copies the agents but does not load them |

If a named agent is not available, start a general subagent with the same opening line.

## Read-only fan-outs

Claude Code's tool limits leave Bash open, and Codex, T3, and Antigravity rely on instructions alone, so check the result. Save `git status --porcelain` and `git stash list` before the fan-out and compare them after. If either changed, report it, restore nothing silently, and treat that child's findings as unverified.

## Results

You own a child's work. Read its diff yourself, and treat its report as a claim to verify.

A list role needs at least two model families to count as independent. When it runs on one family, use fresh subagents and say "single-provider" in the report.

A timeout, an error, or an empty reply is not approval.
