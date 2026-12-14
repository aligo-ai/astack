---
name: ask
description: Suggest the astack skill or flow that fits the user's situation, from the conversation so far. Use when the user is unsure which skill to run next.
argument-hint: "[situation or question]"
disable-model-invocation: true
---

# Ask

Name the astack skill, or the short sequence of skills, that fits where the user is now, then stop. Do not run it.

## Read the situation

- Use the argument if there is one. Otherwise read the conversation so far: the goal, what is done, what is open, and what the user last asked for.
- When the answer turns on the state of the work, run `git status` and `git log --oneline -5`, and `gh pr view` for an open PR on the branch.
- Read the `## astack` block in `AGENTS.md` or `CLAUDE.md` if there is one.
- If two situations fit and they lead to different skills, ask one question that tells them apart. Otherwise pick one.

## Check before you claim

The map below orients you. It is not the authority. Before you say what a skill does, or that a step can be skipped, read that skill's SKILL.md at `../<name>/SKILL.md`. For astack-web skills, read the copy your skill list points to.

Skills with `disable-model-invocation: true` (`work`, `full-send`, `how`, `why`, `retro`, `reframe`, `sharpen`, `handoff`, `rephrase-last-message`, `setup`, and this one) do not appear in your skill list. They are installed. Never tell the user an astack skill is missing because your list lacks it.

## The map

### Goal to PR

`work` is the entry point for any change. It frames the goal, picks the process, runs a playbook, proves the change, reviews it, and opens a PR. It runs `grill`, `wayfinder`, `prototype`, `tdd`, `review`, and `pr` on its own when the task earns them, so the user rarely needs to run those first.

`full-send` does the same work unattended through to a merged PR, adding `council` and `babysit`. Recommend it only when the user wants no questions. It skips `grill` and `wayfinder`, so an ambiguous goal goes to `grill` or `work` first.

### Before the work is clear

- **The user cannot name what they are building, or lacks the field's words for it**: `reframe`. It teaches the expert terms and rewrites the description, then hands off to `grill` or `work`.
- **The user has a prompt ready but wants it aimed deeper before sending it**: `sharpen`. It names what a top professional would add, their raw material, methods, and an outside check, then rewrites the prompt. It does not do the task.
- **Two readings, a one-way door, or no observable "done"**: `grill`. It interviews the user to shared understanding and writes the spec.
- **Several independent decisions that will not fit one session**: `wayfinder`. It charts decision tickets in a spec and resolves them one at a time. A well-scoped feature goes to `work` instead.
- **A question that running code would settle**, such as whether a state model holds or what a screen should look like: `prototype`.
- **One artifact where the first attempt could lock in the wrong shape**: `arena`.

### Questions with no code change

- **How this code works, or where something belongs**: `how`.
- **Why it is shaped this way, where a number came from, what regressed**: `why`.
- **Facts outside the repo**, such as libraries, vendors, versions, or papers: `research`.

A question that needs two of these gets both, in the order the answer depends on.

### After a change exists

- **Review a branch or diff**: `review`. Its report names any deeper review the change needs under Routing.
- **Auth, data, money, concurrency, or "what could this break"**: `interrogate`.
- **A second opinion from other model providers**: `council`.
- **Open a PR**: `pr`. **Watch a PR through CI and review**: `babysit`.
- **Finish someone else's PR or branch, or bring an old one up to date**: `takeover`.

### Around the session

- **The same correction keeps coming back, or the session went sideways**: `retro`, in this session, before clearing it.
- **The last answer did not land**: `rephrase-last-message`.
- **The work has to move to a new session, model, harness, or person**: `handoff`.
- **First use on this machine, or changing models**: `setup`.

### Underneath

Other skills pull these in. Recommend one directly only when its subject is the problem.

- `tdd`: test-first work, one vertical slice at a time.
- `principles`: a design call that is hard to make.
- `domain-modeling`: fuzzy or conflicting terms, `CONTEXT.md`, ADRs, lessons worth keeping.
- `writing`: docs, PR text, and GitHub comments, in English or Korean.
- `visualize`: a Mermaid diagram for GitHub, or an HTML page for the conversation. The user can add it to another skill's request, as in `/astack:how /astack:visualize <question>`.
- astack-web, when installed: `web-ui` builds screens, `web-review` reviews them, `effect-backend` covers Effect backend code.

## Phase boundaries

When the user asks what to do with a long session, work through these in order. The first yes wins.

1. **Continue** when the next phase needs this session's reasoning verbatim, or there is room left. Grilling into implementation is the standard case.
2. **Clear** when nothing in this session matters to what comes next.
3. **`handoff`** when the work has to travel: a new harness, a new directory, another person, or a side task found mid-phase.
4. **Subagent** when the next task is scoped tightly enough to run without the user.
5. **Compact** otherwise, with an instruction naming what the next phase needs.

Decide at the boundary between two phases. In the middle of one, continue.

## Answer

- Lead with the one skill or the short sequence, and give the reason in one sentence tied to the user's situation.
- When two skills are close, name the other one and the fact that rules it out.
- Give the exact command with the goal filled in from the conversation: `/astack:<name> <goal>` in Claude Code and Antigravity, `$astack:<name> <goal>` in Codex.
- Say where the flow will stop for the user's decision, if it does.
- If no astack skill fits, say so. Do not stretch a skill to cover it.
- Do not list the map back. Reply in the conversation's language and follow `../writing/SKILL.md`.
