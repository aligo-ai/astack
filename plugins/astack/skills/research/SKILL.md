---
name: research
description: Answer a question about the world outside this repo from the web, with cited and dated sources. Use for "research X", comparing libraries or vendors, checking what a dependency version supports, or a market or literature question.
argument-hint: "<question>"
---

# Research

Answer from sources fetched in this session, not from memory. Use the harness's web search and page-fetch tools, and `gh` for other repositories.

Read `../../references/epistemics.md`. It governs every claim here.

## Scope

This skill covers facts outside this repo: a library or API and its versions, a technical topic, a market, or a body of literature. How this repo's code works belongs to `../how/SKILL.md`. Why it is shaped this way belongs to `../why/SKILL.md`. A question can need both. For "can we upgrade X", research the library here, and run `how` for our usage of it.

## 1. Frame

- Restate the question and the deliverable in a sentence or two.
- Set the as-of date to today. Every brief carries it.
- When the question is about a dependency of this repo, read the installed version from the lockfile or the manifest, and carry it into every brief.
- Look in `specs/research/` for an earlier report on the topic. If one exists, this run is a follow-up, and that report's path goes to the synthesizer.
- Ask the user only when the answer would change the method, through the native question tool (`AskUserQuestion`, `request_user_input`). Otherwise state your reading and proceed.

Done when the question, the deliverable, the as-of date, any versions, and any earlier report are written down.

## 2. Size

A single checkable fact, such as "does library X 4.2 support Y", gets no fan-out and no files. Answer it yourself with web search, cite the source with its date or version, and skip to step 8 (Present).

Otherwise split the question into distinct subtopics that do not overlap. Start 3 researchers, or one per named entity, such as a vendor or a library, up to 6. For a follow-up, split only what this run adds or must re-check. Before the fan-out, tell the user the planned researcher count in one line.

## 3. Notes location

Each run gets a new folder, `specs/research/YYYY-MM-DD-<slug>/`. Use the main checkout and the ignore check from `../../references/specs.md`, with `specs/research/` in place of `specs/changes/`. Outside a git repo, use `research/YYYY-MM-DD-<slug>/` under the current directory. If the folder name is taken, choose another slug.

The folder holds `notes/<subtopic>.md` for each researcher's reply and `report.md` from the synthesizer.

## 4. Brief

Start one `researchers` child per subtopic at once, as the named `researcher` agent, per `../../references/dispatch.md`. Fill every placeholder in `references/researcher-prompt.md`, with absolute paths. Researchers write nothing, so run the read-only fan-out check from the dispatch file. Skip that check outside a git repo, since it uses git.

Each researcher returns its notes as its reply. Save each reply verbatim to `notes/<subtopic>.md`.

## 5. Gap round

Read the notes, not the pages behind them. If a gap blocks the answer, run at most one more round of researchers for those gaps only, and tell the user you are running it. Save their replies to `notes/<subtopic>-gaps.md`, never over the first round's notes. Then go to synthesis, whatever comes back.

## 6. Synthesize

Start one `research synthesizer` child, and fill every placeholder in `references/synthesizer-prompt.md`. Pass every notes file, including any gap notes. The report language is the one set by the `## astack` block, Korean by default. The earlier report is the one found in step 1, or "none".

## 7. Verify

Open `report.md` and pick the 2 or 3 citations the answer rests on. Fetch each one and confirm it says what the report claims, for the stated version or date. Fix a claim that fails, or move it down to the tier its evidence supports. Note each change in the report.

Done when every load-bearing citation you fetched holds, or the report says it does not.

## 8. Present

Lead with the answer in 3 to 5 sentences, then give the report's absolute path. Keep the confidence language. On the single-fact path, the answer and its citation are the whole reply.

Conclusions that should outlast this run go to committed docs through `../domain-modeling/SKILL.md`.
