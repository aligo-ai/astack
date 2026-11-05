---
name: wayfinder
description: Chart work too big for one session as a map of decision tickets in a spec, then resolve them one at a time until the way is clear. Use for "wayfinder", or when `work` finds several independent decisions.
---

# Wayfinder

A loose idea has arrived, too big for one session and wrapped in fog. Wayfinding finds the way from here to the **destination**. It charts a **map** of **decision tickets** in a spec, and works them one at a time until the route is clear.

The output is decisions. The pull to start building is usually the edge of the map, so hand off to `work` there. A map's notes can override this for one effort.

## The map

The map is the `## Map` section of one spec, written per `../../references/specs.md`. Goal, Decisions, Non-goals, and Open questions keep their usual meaning. A resolved ticket's answer becomes one line under `## Decisions`. Work ruled past the destination goes under `## Non-goals`, with why.

```markdown
## Map

**Destination:** <what reaching the end looks like: the spec, decision, or change this effort is finding its way to>

**Notes:** <skills to consult, standing preferences for this effort>

### Tickets

- [ ] **<name>** (grilling): <the question>
- [ ] **<name>** (research): <the question>. Blocked by <name>.
- [x] **<name>** (prototype): <the question>

### Not yet specified

- <the dim view: a suspected question or an area to revisit>
```

Refer to tickets by name. The **frontier** is every open ticket with no open blocker.

## Ticket types

- **grilling** (with the user). The default. Run `../grill/SKILL.md` and `domain-modeling`.
- **prototype** (with the user). Use when "how should it look" or "how should it behave" is the question. Run `prototype` and record the verdict.
- **research** (alone). Run `../research/SKILL.md` on the question, for docs, third-party APIs, or other repos. Keep it to the single-fact path or one researcher, unless the question names several entities. A question about this repo's own code goes to a `how explorer` per `../../references/dispatch.md` instead. The ticket's line under `## Decisions` links the report's path, or the cited source when the answer was a single fact, so the evidence survives.
- **task** (alone when you can, otherwise a checklist for the user). Work that must happen before a decision can be made: signing up for a service to judge its API, or provisioning access. It unblocks a decision and delivers nothing else. Record the facts later tickets need.

The user answers grilling and prototype tickets themselves. A ticket that you answer for them has not been resolved.

## Fog of war

Keep the map deliberately incomplete. The test is whether you can state the question precisely now, not whether you can answer it. A sharp question is a ticket, even when it is blocked. A question you cannot phrase yet stays under **Not yet specified**, coarser than a ticket. One patch of fog may become several tickets, or none.

## Chart the map

1. Name the destination. Run `../grill/SKILL.md` to pin it down, because the destination fixes the scope.
2. Grill again, breadth-first, across the whole space. Surface the open decisions and the first steps you can take now. If no fog appears and the journey fits one session, drop the map, write the spec without it, say so, and return to `work`.
3. Write the spec with its map: Goal, Destination, Notes, and the fog.
4. Add every ticket you can specify now, then a second pass for blockers.
5. Run the research tickets, and record their answers.

Stop there. Charting is one session's work.

## Work the map

The input is a spec path. With none, take the newest spec with a `## Map`.

1. Read the map, not every linked artifact.
2. Choose the ticket the user named, or the first ticket on the frontier.
3. Resolve it as its type says. Zoom into related material as you need it.
4. Check the ticket off, add the answer under `## Decisions`, and move anything superseded.
5. Add tickets the answer surfaced, and graduate fog it made specifiable. A ticket past the destination moves to `## Non-goals`. If the answer invalidates other tickets, update or delete them.

Resolve one ticket per session, except research tickets. Done when no ticket remains, nothing stays under **Not yet specified**, and the user agrees the way is clear. Then hand the spec to `/astack:work`.
