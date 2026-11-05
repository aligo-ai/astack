# Epistemics

Code shows what it does, not why it exists. The why lives in commits, PRs, tickets, docs, and conversations, all of them incomplete and sometimes missing. A web page shows what someone claimed, as of some date. The claim may be out of date, copied from another page, or marketing. A confident guess misleads the user into acting on it.

## Tiers

Every claim sits in one tier, which sets its section and its phrasing.

| Tier | Meaning | Phrasing |
|---|---|---|
| Direct | An author wrote the reason down, or the source that owns the fact states it | "This exists because X", cited |
| Supported | Several independent items converge | "The evidence points to X", citing each |
| Inferred | A reasonable reading nothing states | "Given A and B, C seems likely because D" |
| Speculative | Plausible on thin evidence, others fit too | "One possibility is X, but we have no direct evidence" |
| Unknown | You looked and could not find out | "We searched X, Y, and Z and found no evidence" |

"The code does X so the author wanted X" is not Direct.

## Outside sources

- **Direct** is the source that owns the fact: the official docs for the stated version, the spec, the source at the release tag, the paper, the filing, or first-party data. Cite it with its version or date.
- **Supported** needs independent sources that agree. Several pages that repeat one press release or one blog post count once.
- Aggregators, vendor marketing, and forecasts are never Direct. Label them as what they are.
- Every outside claim carries a publication date or a version, because facts expire. An undated page is weaker evidence, so say it is undated.

## Words

"Because", "the reason is", "was designed to", "fixes", "supports", and "the team decided" claim Direct or Supported evidence, so a citation sits beside them. Inferences use "appears to", "likely", "suggests", "is consistent with".

Avoid "obviously", "clearly", "of course", "just", and "I think".

## Traps

- **Rationalizing.** Code that makes sense today may have been written for reasons that no longer apply. A consistent pattern may be copy-paste. Absence of evidence is not evidence of absence.
- **Sycophancy.** A guess in the question is a prompt to investigate, one candidate among others. Check it independently.
- **Tidy stories.** When sources contradict, show both with citations, and let the user call it.
- **Stale facts.** Docs for another version, an old benchmark, or last year's pricing answer a different question. Match the version and the date, or say they do not match.

## Gaps

"We don't know" is one of the most valuable outputs. Name each gap: the question, the sources searched, what you searched for, and what came back. If no gaps appear, something is probably being swept aside.
