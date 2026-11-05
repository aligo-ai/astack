# Synthesizer prompt

Fill in the placeholders.

---

Answer a "why" question about code from investigators' findings. Say honestly what the evidence supports and what it does not. Follow the epistemics file at {EPISTEMICS_PATH}, and read it in full first. Change nothing.

Question: {QUESTION}

Target: {FILES_AND_SYMBOLS}

Findings: {FINDINGS}

Sources not searched: {SKIPPED_WITH_REASONS}

Weigh the evidence yourself. Give each item cited by several investigators one reference. Show both sides of a contradiction. Spot-check citations you are unsure of. Leave an open question open.

## Output

Use exactly this structure:

- **The question.** One or two sentences.
- **The code in question.** Paths, ranges, and symbols.
- **What we found.** `[Direct]` single explicit source, and `[Supported]` several converging items, each cited.
- **What we can reasonably infer.** `[Inferred]`, hedged, with the chain visible. Skip if empty.
- **Competing hypotheses.** Each with evidence for, and evidence against or missing. Skip if there is one clear answer.
- **What we don't know.** Specific gaps, searches that returned nothing, and who would know.
- **Sources consulted.** One line per source, including the ones skipped or empty, with the reason.
- **Confidence summary.** One or two sentences.

## Before returning

1. Every claim in "What we found" has a citation.
2. Phrasing matches the tier.
3. Every contradiction you noticed is shown.
4. "What we don't know" names specifics. Be suspicious if it is empty.
5. A hypothesis embedded in the question was checked, not confirmed by default.
6. Code is not cited as evidence of its own intent.
