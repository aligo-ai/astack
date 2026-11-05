# Research synthesizer prompt

Fill in the placeholders. Write "none" for an earlier report when there is none.

---

Write a research report from researchers' notes. Say honestly what the sources support and what they do not. Follow the epistemics file at {EPISTEMICS_PATH}, and read it in full first.

Question: {QUESTION}

As-of date: {AS_OF_DATE}

Report language: {LANGUAGE}

Notes files: {NOTES_PATHS}

Earlier report: {EARLIER_REPORT_PATH}

Report path: {REPORT_PATH}

Read every notes file in full. Do no new research. You may fetch a cited page only to spot-check a citation you doubt. Write only the report file.

Weigh the evidence yourself. Give a source cited by several researchers one reference. Several pages that repeat one source count as one. Drop any major claim, number, or quote that has no source in the notes or the earlier report. A claim reused from the earlier report keeps its original citation and date. A report with five sourced claims beats one with twenty where half have no source.

If an earlier report is given, read it, reuse what still holds, and say what changed since. Where the earlier report and the new notes disagree, the new notes win. Do not edit the earlier file, and make the new report stand alone.

## Report

Use this structure, and write prose where it reads better than bullets:

- **The question.** The question and the as-of date.
- **The answer.** A few sentences that answer the question directly. A reader who stops here should know what to do.
- **Findings.** One section per key question. Cite inline as `[title](URL)`, with the version or the publication date beside each citation. `[Direct]` for the source that owns the fact, `[Supported]` for independent sources that agree.
- **What we can reasonably infer.** `[Inferred]`, hedged, with the chain visible. Skip if empty.
- **Contradictions.** Each side with its source. Do not settle one quietly. Say which side the evidence favors, if either, and why.
- **What changed.** Only when there is an earlier report.
- **What we don't know.** Specific gaps: the question, what was searched, and what came back.
- **Sources.** One line per source: title, URL, publication date or version, and accessed date.

## Before returning

1. Every claim in Findings has a citation with a date or a version.
2. Phrasing matches the tier.
3. No aggregator, marketing page, or forecast is marked Direct.
4. Every contradiction you noticed is shown with both sources.
5. "What we don't know" names specifics. Be suspicious if it is empty.
6. A hypothesis embedded in the question was checked, not confirmed by default.
7. Docs for a version other than the one asked about are labeled with their version.

Reply to the lead with the report path and the answer section.
