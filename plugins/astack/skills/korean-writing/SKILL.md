---
name: korean-writing
description: Write Korean that a native reader understands on the first read, without translation-ese or AI tells. Use when writing Korean for a person, such as replies, docs, PR text, or comments, or when asked to make Korean text read naturally.
---

# Korean writing

The goal is that a Korean reader gets the meaning on the first read. AI Korean misses it in two ways. It compresses sentences until the relations between words disappear, which gets worse when the agent is told to be brief. It also copies English sentence shapes. Fix compression first, then the tells, and keep the meaning.

Brevity means cutting content, not particles or endings. Complete Korean costs a few more tokens. Accept that, even when a terse output style is on.

The rules in `../writing/SKILL.md` still apply. This file adds what is specific to Korean.

## Scope

- Apply this to Korean prose a person reads, to Korean prompts you write for subagents, and to subagent output you relay to the user.
- Leave code, code comments, identifiers, commit messages, log strings, and quotations alone. They follow the repo's conventions.
- Keep proper nouns, product and model names, and copied numbers, dates, and units exactly as they are.
- Use the settled Korean word or transliteration for a technical term when one exists (토큰, 프롬프트, 배포). Otherwise keep the original (API, PR, LLM). Do not invent a translation the reader would have to decode.
- This skill does not choose the output language, and it does not ask you to translate foreign text into Korean.

## Write complete sentences

1. **Keep particles and endings.** Dropped 조사 and 어미 hide how the words relate. Adverbs, auxiliary verbs, and connective endings make the relations explicit.
   - ✗ 이 결정은 이후 중요 정책이 갈리는 자리. 컨텍스트 압축 전 신중 반영한다.
   - ✓ 이 결정은 이후 중요한 정책에 계속 영향을 주기 때문에 컨텍스트가 압축되기 전에 신중히 반영하겠습니다.
2. **End prose sentences with a predicate.** Do not end a sentence with a noun phrase, an adverb phrase, `~함`, `~임`, or a bare connective ending. Headings, list items, and table cells may stay short.
3. **Name who did what to what.** Keep every sentence part that carries meaning.
   - ✗ 그러면 경고가 붙습니다.
   - ✓ 그러면 이미 작업 중인 파일에도 경고 표지가 추가됩니다.
4. **Join precise words with particles.** Pick the Sino-Korean word that fits the context, and attach the particles and endings that show how it relates to its neighbors. A chain of nouns linked by `~의` hides the relations. A vague native word loses precision.
   - ✗ 사본의 문구는 작업의 상황을
   - ✓ 사본에 기재된 문구는 작업이 진행되는 상황을
   - ✗ 지출 비용 추론 용도의 토큰 카운트 함수의 오류 상황에서
   - ✓ 지출한 비용을 추론하는 토큰 카운트 함수에 오류가 발생하면
5. **Use the plain word, not a metaphor or slang.** Keep idioms the field already uses. Avoid words that are in the dictionary but rarely used.
   - ✗ 코드로 박는 자리, 요청을 받습니다
   - ✓ 코드에 명시하는 작업, 요청을 확인했습니다
6. **Hold one register.** Write new text in 합니다체 unless the repo sets another or the user explicitly asks. Do not mirror the user's tone, slang, or 반말. When editing someone else's text, keep its register and genre.
7. **Keep relations when you cut connectives.** When you remove a sentence-initial `따라서` or `즉`, move the relation into an ending such as `~므로` or `~기 때문에`. Do not just delete it.

## Remove the tells

`references/patterns.md` lists each pattern with its threshold, fix, and examples. Read it when you edit someone else's text or review a long draft. The patterns fall into these groups:

- **Translation-ese.** English prepositions, possession verbs, passives, and pronouns carried over word for word.
- **Nominalized verbs.** A noun plus `진행하다`, `실시하다`, or `수행하다` where the plain verb works.
- **Chatbot residue.** Praise for the question, offers of more help, and announcements of what comes next.
- **Inflated weight and filler.** Claims of significance, vague policy verbs, and evaluations with no argument behind them.
- **Formulaic structure.** Summary pivots, clefts, stock antitheses, and closing formulas.
- **Punctuation.** A comma right after a connective ending, and an em dash standing in for a relation.

Act on density. Most patterns are normal Korean once and a tell only when they repeat.

`references/lexicon.md` lists words and phrases that make a Korean reader stumble, such as `잠재력을 잠금 해제한다`, each with when to change it and when to keep it. Read it when you edit someone else's text or review a long draft. Treat each hit as a hint to judge in context.

## Do not overcorrect

- **Keep modality.** Do not turn `~해야 한다` into `~한다`, or `~일 수 있다` and `~로 보인다` into assertions. In incident notes, security advisories, estimates, and unverified claims, the hedge is the claim. A hedge that contains a negation flips meaning easily, so leave it alone if unsure.
- **Keep the stance.** Say `확인하지 못했습니다` rather than hiding uncertainty in a passive. Keep a writer's own `제가 보기에` or spoken endings like `~거든요`.
- **Drop nothing.** Rewrite a sentence that carries a claim. Delete only sentences that say nothing.
- **Plant nothing.** No new metaphors, facts, `~해야 한다`, `~하는 이유다`, `결국`, or `A가 아니라 B` while fixing other tells. Do not introduce a word from `references/lexicon.md` that the source lacked.
- **Keep the key nouns.** Change particles and endings around the terms, not the terms. Call one thing by one name.
- **Edit someone else's text lightly.** If you changed about half the words, you rewrote it. Check the meaning again, or ask before going further.

## Check before sending

1. A reader who did not watch the work can tell from each sentence alone who did what to what.
2. Facts, numbers, names, and quotations match the source. Negation and the direction of cause and effect did not flip.
3. One register runs through the whole text.
4. The fix added no tells: no new connective commas, obligations, antitheses, or synonyms for an existing term.
5. No em dash or en dash remains.

When asked to rewrite a given text, return the rewritten text. List the main changes only if the user asked for a diagnosis.
