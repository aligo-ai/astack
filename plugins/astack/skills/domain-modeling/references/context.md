# CONTEXT.md format

```markdown
# {Context name}

{One or two sentences on what this context is and why it exists.}

## Language

**Order**:
A customer's request to buy, tracked until delivery.
_Avoid_: Purchase, transaction

**Invoice**:
A request for payment for an **Order**, sent to its **Customer** after delivery.
_Avoid_: Bill, payment request
```

## Rules

- Be opinionated. When several words exist for one concept, pick the best and list the rest under `_Avoid_`.
- Keep definitions to one or two sentences. Say what the term is, not what it does.
- Bold other glossary terms inside a definition, such as `**Order**`, and let the sentence say how the two relate.
- Include only terms specific to this project. General programming concepts do not belong.
- Group terms under subheadings when natural clusters appear.

## Scoped contexts

A repo with distinct areas keeps one file per area at `docs/contexts/<area>/CONTEXT.md`. The frontmatter says what it governs, and the body may add `## Invariants` for what that area must always keep true:

```markdown
---
id: billing
governs:
  - src/billing/**
  - src/invoices/**
---

# Billing

{Description.}

## Language

## Invariants

- An invoice total never changes after it is sent.
```

Read the scoped contexts whose `governs` globs match the files you touch, along with the root file. Keep the same term out of two contexts unless they truly differ, and then say how.
