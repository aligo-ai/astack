# ADR format

ADRs live in `docs/adr/` as `0001-slug.md`, `0002-slug.md`, and so on. Find the highest number and add one.

```markdown
# {Short title of the decision}

{One to three sentences: the context, what we decided, and why.}
```

That can be the whole file. The value is recording that a decision was made and why, not filling sections. Add these only when they carry something:

- **Status** frontmatter (`proposed`, `accepted`, `deprecated`, `superseded by ADR-NNNN`), when decisions get revisited.
- **Considered options**, when rejected alternatives are worth remembering.
- **Consequences**, when downstream effects are not obvious.

## What qualifies

- Architectural shape: "The write model is event-sourced, and the read model is projected into Postgres."
- Integration between contexts: "Ordering and Billing talk through domain events, not synchronous HTTP."
- Technology with lock-in: the ones that take a quarter to swap, not every library.
- Boundary and scope decisions, including the explicit noes.
- Deliberate deviations from the obvious path, which stop the next engineer from "fixing" them.
- Constraints not visible in code: "We cannot use provider X for compliance reasons."
- Rejections that are not obvious, so nobody proposes the same thing in six months.
