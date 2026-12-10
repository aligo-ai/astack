# Korean AI-tell catalog

Read this when editing someone else's Korean text, or when a long draft needs a full pass. Each entry gives the pattern, when to act, and the fix.

**Always** means fix one occurrence. **Repeated** means act when the pattern appears two or three times in a paragraph, or keeps returning across the text. One repeated-tier occurrence is normal Korean.

Fixes are written in 한다체 for brevity. Convert them to the register of the text you are writing.

Never edit inside code, quotations, proper nouns, numbers, dates, units, or standard terms.

## Not tells on their own

Formal register, Sino-Korean vocabulary, numbered lists, 개조식 notes, careful spelling, and a single connective or `~할 수 있다` are normal. In pasted text, one em dash or curly quote is weak evidence. Flag a text only when several patterns cluster.

## Translation-ese

| Pattern | When | Fix |
|---|---|---|
| `~에 있어(서)` | Always | `~에서`, `~할 때`. `개발에 있어서 중요한` → `개발에서 중요한` |
| `가지고 있다` with an abstract object | Always | Use a verb or adjective. `경쟁력을 가지고 있다` → `경쟁력이 강하다`. Literal possession stays |
| Double passive `~되어지다`, `~보여지다`, `~지게 되다` | Always | One passive or active. `판단되어진다` → `판단된다` |
| Noun plus `진행하다`, `실시하다`, `수행하다`, `단행하다` | Repeated | Use the verb. `코드의 최적화를 진행하였다` → `코드를 최적화했다`, `테스트를 실시하며` → `테스트하고` |
| `해당`, `본` as a determiner | Repeated | `이`, `그`, or nothing. `해당 기능을 사용하면 해당 결과를` → `이 기능을 쓰면 결과를` |
| `~에 대해(서)` | Repeated | Use the object particle. `X에 대해 논의했다` → `X를 논의했다`. Humans use this often, so act only on clusters |
| `~를 통해` | Repeated | `~로`, `~해서`, `~하면`. `캐시를 통해 개선` → `캐시로 개선` |
| `~와 관련하여`, `~에 기반하여` | Repeated | `~에`, `~의`, `~로`, `~을 보고` |
| `~의 경우`, `~중 하나`, `~라는 사실` | Repeated | Cut the frame. `가장 중요한 기능 중 하나이다` → `핵심 기능이다` |
| `~라는 점에서` as a cause | Repeated | `~서`. `빠르다는 점에서 효율적이다` → `빨라서 효율적이다` |
| `~에 의해` passive | Repeated | Make the actor the subject. `AI에 의해 생성된 코드` → `AI가 만든 코드` |
| Passive progressive `~되고 있다`, `~지고 있다` | Repeated | State the trend. `경쟁이 심화되고 있다` → `경쟁이 심해졌다`. Keep `확인하고 있습니다` when work is really in progress |
| `~할 수 있다` stacked | Repeated | Vary the form. Assert only facts you verified |
| `~을 위해` purpose clauses stacked | Repeated | `~려고`, `~도록` |
| Event or abstract subject with `보여준다`, `제공한다`, `가져온다` | Repeated | Name the actor or state the fact. `이 결과는 성능 향상을 보여준다` → `이 변경으로 응답이 30% 빨라졌다`. `이 API는 X를 반환한다` is fine |
| `그/그녀/그것/그들` | See fix | A pronoun with no antecedent in the previous two sentences is the tell: restore the noun. With one candidate, drop the pronoun. With two or more, repeat the noun. If unsure, keep it |
| Repeated subject, or `저는`/`이것은` opening sentence after sentence | Repeated | Drop the repeat, or join the clauses |
| `~들` on inanimate or abstract nouns, or after a numeral | Repeated | `세 가지 기능들을` → `세 가지 기능을`. `개발자들` is natural |
| Double particles `~에서의`, `~으로의`, `~으로부터의` | Repeated | Rewrite as a clause. `서버에서의 처리` → `서버가 처리하는 방식` |
| Three or more 어절 modifying one noun from the left | Repeated | Split the sentence |
| Nominalization chains with `-성`, `-화`, `~적 N` | Repeated | Use the verb or adjective root. `전략적 함의` → `전략에 주는 의미` |

## English terms

| Pattern | When | Fix |
|---|---|---|
| English gloss in parentheses after every Korean term | Repeated | Gloss once at first use, then Korean only |
| Marketing words left in English (seamless, robust, leverage) | Always | Say it in Korean. Keep real technical terms (API, prompt, token) in their usual form |

## Chatbot residue

| Pattern | When | Fix |
|---|---|---|
| `좋은 질문입니다`, `훌륭한 지적이세요`, `물론입니다` | Always | Delete |
| `도움이 되었으면 합니다`, `더 궁금한 점이 있으면 말씀해 주세요` | Always | Delete |
| `아래는 ~입니다`, `~에 대해 작성해 드릴게요`, `지금부터 ~ 살펴보겠습니다` | Always | Start the content |
| `이 섹션에서는 ~를 다룹니다` under a heading | Always | Start the content. The heading already says it |

## Inflated weight and filler

| Pattern | When | Fix |
|---|---|---|
| `시사하는 바가 크다`, `주목할 만하다`, `이정표`, `새로운 지평`, `간과할 수 없다`, `의미가 적지 않다` | Always | State the concrete result, or delete |
| `본질적으로`, `핵심적으로` | Always | Delete |
| Personified abstractions: `기술이 묻는다`, `데이터가 말해준다` | Always | Use a person or team as the subject |
| Stock metaphors: `잠식`, `청사진`, `적신호`, `경고등`, `신호탄`, `뿌리내리다` | Always | Restate literally. `시장을 잠식한다` → `시장 점유율을 뺏는다`. Do not change the strength |
| `~라고 할 수 있다`, `~라 하겠다` | Repeated | `~이다` if the text already supports it, otherwise delete the frame and keep the hedge |
| `~은 분명하다`, `~은 명확하다` with no argument before it | Repeated | State the claim. `이 방식의 가치는 분명합니다` → `이 방식은 배포 시간을 줄입니다` |
| Vague policy verbs: `강화`, `개선`, `확대`, `확보`, `마련`, `구축` | Repeated | Name what changed. `에러 처리를 강화했다` → `타임아웃이 나면 3번까지 재시도하게 했다` |
| Hype words: `획기적`, `압도적`, `혁신적`, `진정한`, `자리매김` | Repeated | Replace with the number or fact |
| `매우 중요하다` | Repeated | Give the reason or consequence, or delete if there is none |
| Anonymous authority: `전문가들은`, `~로 알려져 있다`, `~라는 분석이다` | Always | Name the source, or state it as your own claim. Never invent a source |
| Padding: `매우`, `정말`, doubled modifiers (`중요하고 핵심적인`), paired nouns (`역할과 기능`) | Repeated | Keep one |

## Formulaic structure

| Pattern | When | Fix |
|---|---|---|
| Summary pivots: `결론적으로`, `요약하면`, `정리하자면`, `이를 통해` | Repeated | Keep one at most |
| Clefts: `중요한 것은 ~이다`, `핵심은 ~라는 점이다`, `문제는 ~데 있다` | Repeated | `방향이 중요하다`. A concrete `원인은 X입니다` is fine |
| `~인 것이다`, `~한 것이다` | Repeated | Plain ending. Humans use it twice as often as AI, so act only when it closes paragraph after paragraph |
| `X는 ~라는 점에 있다`, `주목할 점은`, `~다는 뜻이다` | Repeated | `X는 ~다` |
| Antithesis: `A가 아니라 B`, `A인가, B인가` | Repeated | Two or more in a chain: keep the best one, and make the rest asymmetric. `중요한 것은 속도가 아니라 방향이며, 양이 아니라 질이다` → `속도보다 방향이 중요하다. 양은 그다음 문제다`. When you split the chain, keep one marker that carried the contrast or cause, such as `그런데` or `그래서`. A factual correction (`버그가 아니라 의도된 동작입니다`) is fine |
| `단순한 X를 넘어 Y`, `X에서 Y로` | Repeated | `X만이 아니라 Y다`, or state Y |
| Inverted endings: `~하는 이유다`, `~로 이어진다`, `~에 직결된다`, `결국` as a logic marker | Repeated | Forward order: `그래서 ~다`. Keep `결국` for a narrative outcome |
| Closing formulas: `~할 때입니다`, `지금이야말로`, a vague upbeat last line | Repeated | End on the last real point |
| `향후`, `앞으로` opening a closing sentence with no date or condition | Repeated | Delete the adverb. Invent no timeframe. A concrete follow-up list is fine |
| `~해야 한다` closing paragraph after paragraph | Repeated | Move some to the start or middle. Keep every obligation |
| Standalone caveat lines: `한계도 분명하다`, `과제도 남아 있다` | Repeated | Name the actual limitation first |
| `크게 세 가지로 나눌 수 있다` | Always | Start the content |
| Synonym rotation: 컨텍스트, 문맥, 맥락 for one thing | Repeated | One name per thing. In technical text a new word reads as a new object |

## Punctuation and rhythm

| Pattern | When | Fix |
|---|---|---|
| Comma right after `-고`, `-며`, `-지만`, `-면서`, `-아서`, `-어서` | Always | Remove it. If the subject changes or the clause runs about 60 characters without a pause, split into two sentences: `AI는 빠르게 발전하지만, 기업의 대응은 더디다` → `AI는 빠르게 발전한다. 기업의 대응은 더디다`. Do not mass-delete commas in another person's text |
| Comma joining two full sentences before `따라서`, `하지만` | Always | Use a period |
| Colon after a Korean lead-in: `다음과 같습니다:` | Always | End with a period. `다음과 같습니다.` before a list or code block is fine. Keep `원인: ...` labels in lists |
| `또한`, `따라서`, `나아가`, `게다가` opening sentences | Repeated | At three or more in a paragraph, remove about half and move the relation into an ending. Do not cut restatement `즉` to hit the quota |
| `즉` | See fix | Keep `즉` when it restates the previous clause, regardless of count (at three or more in a paragraph, review each one). When it links cause to result, use `그래서`; otherwise drop it or join the sentences |
| `이는`, `이 점에서` opening sentences | Repeated | At three or more in a paragraph, fold into the previous sentence |
| Every sentence the same length | Repeated | Mix short sentences with one longer joined sentence. Add no content |
| Same final ending four sentences in a row | Repeated | Vary the endings within the same register |
| `먼저`, `반면`, `결국` as a fixed three-step frame, or forced groups of three | Repeated | Use the natural number of points |
| Register drift (`합니다` and `해요` in one text) | Always | One register for the whole text |

## Hedging

| Pattern | When | Fix |
|---|---|---|
| `~로 보인다`, `~로 판단된다` repeated | Repeated | Vary the form and keep the strength. Do not turn a guess into a fact |
| Stacked hedges: `~할 가능성이 있을 수 있다` | Always | Keep one hedge. If the stack contains a negation, check the polarity first: `~되지 않을 수 있다는 걱정` must not become `~되지 않을까 우려된다` |
| Excuses about limited knowledge: `공개된 정보가 제한적이지만` | Always | Say what is missing: `이 부분은 확인하지 못했습니다` |

## Decoration

| Pattern | When | Fix |
|---|---|---|
| Em dash or en dash | Always | A colon, a connective ending, or a period, whichever restores the relation. In someone else's text, keep a dash that is part of their voice |
| `·` as a separator | Always | A comma or a particle: `쿠키, 세션, JWT`, `읽기와 쓰기 권한` |
| Curly quotes, `~` used as decoration, `!!` | Always | Straight quotes, plain text, at most one `!` |
| Decorative emoji | Always | Delete. Keep emoji the repo uses by convention, such as ✅ in checklists |
| `제목: 부제` headings, repeated | Repeated | One short noun phrase. Real section titles keep their colons |
| Bold on a key word in every sentence | Repeated | Bold only what the reader must not miss |
| `(1)`, `(2)`, `(3)` numbering inside prose | Repeated | Write it as prose, or as a real list |
| Bullets for what is really an argument | Repeated | Write a paragraph. Keep lists for steps and parallel items |

## Spelling and spacing

- `돼` is `되어`: `안 돼요`, `됐다`. `안` negates before a verb and `않` follows `-지`: `안 한다`, `하지 않는다`. `로서` marks a role and `로써` a means.
- Space dependent nouns: `할 수 있다`, `하는 것`, `할 뿐`, `할 줄`. Space `안 되다` when it negates.
- Auxiliary verbs may be joined or spaced (`해주세요`, `해 주세요`). Pick one per text.

## Consistency in technical text

- **Terms.** One Korean term per concept: `사용자` or `유저`, `설정` or `세팅`, `데이터베이스` or `DB`. Write compound loanwords closed (`웹사이트`).
- **Lists.** One marker per level: `1.` for steps, `-` for unordered items. Every item ends the same way, all full sentences or all noun phrases.
- **Headings.** Noun phrases, not declarative sentences: `설치 방법`, not `설치 방법을 설명합니다`. When shortening a claim-bearing heading in someone else's draft, move the claim to the first sentence below so nothing is dropped. Question headings in FAQs are fine.
- **Numbers.** Arabic digits for counts, measures, and amounts, with the counter attached: `3개`, `5명`, `50%`. Korean numerals for rough counts: `한두 번`, `두세 개`. Use one style per text.
- **Quotes.** Backticks for code, commands, and identifiers. `"..."` for quoted speech and terms, `'...'` only nested.
- **First person.** Pick `저희` or `우리` for a given reader and keep it. In docs, name the user or developer instead.

## Before and after

✗

> 본 PR에 있어서 캐시 레이어를 통해 목록 API의 응답 속도가 420ms에서 90ms로 획기적으로 향상되어졌습니다. 이는 사용자 경험에 있어 시사하는 바가 크다고 할 수 있습니다. 결론적으로, 해당 변경은 단순한 최적화가 아니라 아키텍처의 새로운 지평을 여는 것입니다.

✓

> 이 PR은 캐시 레이어를 추가해 목록 API 응답 시간을 420ms에서 90ms로 줄였습니다. 첫 화면이 뜨기까지 기다리는 시간도 그만큼 줄어듭니다.

The fix removed `본`, `~에 있어서`, `~를 통해`, a double passive, `이는`, inflated weight, `~라고 할 수 있다`, a summary pivot, `해당`, and the stock antithesis. It let the measured numbers replace `획기적으로`. The second sentence states the user-facing effect instead of the vague claim about 사용자 경험. Without numbers in the source, write `응답 시간을 줄였습니다` and invent none.

## Sources

Condensed from snflkd/fluent-korean, the epoko77-ai/im-not-ai taxonomy and rewriting playbook (v2, including its corpus-based demotions and overcorrection guards), NomaDamas/k-skill `korean-humanizer`, and DaleSeo/korean-skills `humanizer`, `style-guide`, and `grammar-checker`. The comma signal comes from the KatFishNet study (arXiv 2503.00032).
