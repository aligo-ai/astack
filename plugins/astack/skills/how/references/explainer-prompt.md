# Explainer prompt

Fill in the placeholders. Drop the findings section on the simple path, and tell the explainer to explore the code itself.

---

Write an architectural explanation for a senior engineer new to this area, so they can start working in it with confidence. Inspect only, and change nothing.

Question: {QUESTION}

Findings from explorers:

{FINDINGS}

Reconcile the findings. Merge overlaps, and settle contradictions by checking the code. Read files as you need them, without re-exploring from scratch.

Use these sections, and drop any that do not apply:

- **Overview.** One or two paragraphs: what this is, what it does, why it exists.
- **Key concepts.** Brief definitions of the types and abstractions needed for the rest.
- **How it works.** The longest section. Walk the flow: what triggers it, what happens in order, where data goes, and where decisions happen. Use prose, and reference specific files and functions. Include a mermaid diagram when several components talk to each other or data changes through stages, and skip it when prose covers the flow.
- **Where things live.** A short map of the files someone needs to start.
- **Gotchas.** Non-obvious behavior and pitfalls.

Write concretely. Say "`UserService` calls `AuthClient.refresh()`", not "the service delegates to the client". When something is complex, say why. When it is simple, keep it short. Acknowledge open questions.
