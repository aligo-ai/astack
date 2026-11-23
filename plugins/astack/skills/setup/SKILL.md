---
name: setup
description: Configure astack on this machine and optionally in this repo. Writes the model sheet, installs Codex agents, and writes the repo settings block. Use for "setup astack", "configure astack models", or changing model choices.
argument-hint: "[models | agents | repo]"
disable-model-invocation: true
---

# Setup

Everything here is optional. With no sheet, roles run on the parent model. With no repo block, `work` detects defaults. Run only the part the user names, and all three otherwise.

## 1. Model sheet

Write only the sheet for where you are running, per the table in `../../references/dispatch.md`: `models.t3.md`, `models.claude.md`, `models.codex.md`, or `models.agy.md` in `${XDG_CONFIG_HOME:-~/.config}/astack/`. Leave the other sheets alone. The roles are in the same file.

1. **Detect.** Call `orchestrator_capabilities` once. In T3, its provider instances, their models, and their option IDs (such as `effort` or `reasoningEffort`) are the source of truth. Outside T3, the source is this harness's own model list, written in the entry form from the dispatch table: the aliases `opus`, `sonnet`, `haiku`, and `fable` with an `effort` option on Claude Code, model IDs with `reasoningEffort` on Codex, and the `invoke_subagent` tiers `pro`, `flash`, and `flash_lite` on Antigravity. Every entry you write comes from this list. A sheet outside T3 holds one provider, so its list roles are single-provider. Say so in the confirm step.
2. **Read** the existing sheet as the current choices. List any line whose role is no longer in the table, and drop it.
3. **Budget.** Ask through the native question tool, naming the current budget from the sheet's `# budget:` line:
   - `unlimited - max reasoning`
   - `large - xhigh reasoning`
   - `medium - high reasoning`
   - `small - medium reasoning`

   The budget sets the reasoning option of every entry to `max`, `xhigh`, `high`, or `medium`, using the option ID that provider lists. If the provider lacks that value, use its highest value below it. When a provider lists one model ID per effort level instead of an option, such as `gemini-4-neon-high`, pick the ID for that level. `inherit-parent` and `auto` do not change. On Antigravity, skip this step and write no `# budget:` line, because its tiers take no reasoning option.
4. **Propose.** Start from the current choices, else from three tiers:
   - **strongest** for `bug-fix`, `perf-issue`, and `hardest tasks`.
   - **panel**, two or more families, for the list roles.
   - **default** for the rest, with a cheaper model for `how explorer`, `why investigators`, and `retro tooling`. `researchers` stay on the default, because judging web sources needs it.

   A model's family is the first segment of the last `/` part of its ID, such as `claude` or `gpt`. A Claude Code alias is `claude`, and an Antigravity tier is `gemini`. `external` comes from a family other than the one you usually run.
5. **Confirm.** Show every role with its entry and ask whether to accept or change specific roles. Offer the detected targets plus `inherit-parent`. In a list role, one child runs per entry, so the list length sets the count.
6. **Validate.** In T3, check each entry against the catalog: the instance can run a child task, it lists the model, and the option IDs and values exist.
7. **Write** the whole file, so a rerun gives the same result. The example is a T3 sheet. Keep its lines and order, and write each entry in this harness's form from the dispatch table, such as `bug-fix: fable effort=high` on Claude Code:

```markdown
# astack models. One line per role. Delete a line to run that role on the parent model.
# budget: medium - high reasoning
feature, refactoring: claudeAgent/claude-sonnet-5-5 effort=high
bug-fix: codex/<model> reasoningEffort=high
perf-issue: codex/<model> reasoningEffort=high
judgment and prose: claudeAgent/claude-opus-5-5 effort=high
hardest tasks: claudeAgent/claude-fable-5-1 effort=high
how explorer: claudeAgent/claude-haiku-5-5
how explainer: claudeAgent/claude-opus-5-5 effort=high
why investigators: claudeAgent/claude-haiku-5-5
why synthesizer: claudeAgent/claude-opus-5-5 effort=high
researchers: claudeAgent/claude-sonnet-5-5 effort=high
research synthesizer: claudeAgent/claude-opus-5-5 effort=high
retro tooling: claudeAgent/claude-haiku-5-5
retro judgment: claudeAgent/claude-opus-5-5 effort=high
arena runners: claudeAgent/claude-opus-5-5 effort=high, codex/<model> reasoningEffort=high
arena cross-judge pool: claudeAgent/claude-opus-5-5 effort=high, codex/<model> reasoningEffort=high
interrogate reviewers: claudeAgent/claude-opus-5-5 effort=high, codex/<model> reasoningEffort=high
council members: claudeAgent/claude-opus-5-5 effort=high, codex/<model> reasoningEffort=high
external: codex/<model> reasoningEffort=high
```

Done when the file is written, every role in the table has a line, and every entry was seen in detection.

## 2. Codex agents

Codex plugin manifests cannot ship agents, so `setup` copies them. Skip this on a machine with no Codex.

```sh
mkdir -p "${CODEX_HOME:-$HOME/.codex}/agents"
cp <absolute path to this plugin>/agents/*.toml "${CODEX_HOME:-$HOME/.codex}/agents/"
```

The plugin root is two directories above this skill. Compare before copying, and ask before overwriting a different file with the same name. Rerun this after updating the plugin. T3, Claude Code, and Antigravity need no copy.

## 3. Repo block

Read `AGENTS.md`, then `CLAUDE.md`, and detect the base branch, the verify commands, and the docs already in use. Propose this block and write it after the user accepts:

```markdown
## astack

- Language: ko
- Base branch: main
- Verify: <commands that prove a change here>
```

`Language` sets generated docs, specs, PR bodies, and PR comments. The default is Korean. Add a line only for a value that differs from what `work` would detect, and say so to the user. Write the block into the file the repo already uses, replacing any existing `## astack` block. Create nothing else, because `CONTEXT.md`, `docs/adr/`, and `docs/solutions/` appear when they first have content.

Leave the change uncommitted unless the user asked for a commit.

## Report

What you wrote and where, and that the sheet applies to new sessions. Name each role left on the parent model, and each dropped line.
