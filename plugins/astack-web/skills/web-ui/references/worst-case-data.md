# Worst-case data

Demo data is chosen to make a design look good: names that fit on one line, counts under 1,000, every optional field filled. Before calling a list, card, row, or form done, render it with the realistic worst case and look.

## Rules

- **Plausible or schema-backed, never random.** Each value is something a real user could produce, or the actual limit from the validation schema, DB column, or API type. `"aaaa…"` proves nothing. No limit found is itself a finding ("unbounded"); note where front-end `maxLength` and backend limits disagree.
- **Change the data, not the component.** Swap the fixture, mock, or props at the same boundary demo data enters. Hand-editing markup to provoke a break tests your edit.
- **Spread failures across rows** (row 1 long name, row 2 long email, row 3 one-letter name), as real data does.
- Also check **empty** (0 items), **one** (1 item, every count at exactly 1), and **huge** (the realistic upper bound; 1,000+ rows if unpaginated).
- Check at the component's real container width, at 320px, at the widest layout, at 200% zoom, and in dark mode and `dir="rtl"` if the product supports them.
- A dev-only fixture toggle (`?data=worst`) is fine; it never ships. Keep the worst-case fixture as the regression test.

## Values that break things

Use `example.com` / `.test` domains.

| Kind        | Values                                                                                                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Names       | `Aleksandra Wiśniewska-Kowalczyk`, `Christopher Alexander Montgomery III`, `Jo`, `J`, `Đặng Thị Ngọc Hân`, `王秀英`, `نور الهدى عبد الرحمن`, `🦊 Fox`, `👩🏽‍💻 Priya`, `  Sam   Lee `, missing name (email only) |
| Identifiers | `bartholomew.fitzgerald@northwind-industries-holdings.example.com`, `a@b.co`, `first.last+billing@example.com`, a long URL with query string, a UUID, `Q3 Board Deck FINAL (revised) v12.pdf`            |
| Labels      | `Senior Product Design Engineer, Platform Infrastructure`, `Benachrichtigungseinstellungen`, ~30% longer translations, 12 tags on one item, empty or whitespace title, `<script>`, `&amp;`, `**bold**`, newline in a single-line field |
| Numbers     | `0`, `1`, `1284`, `1000000`, `12345678.9` as currency, `-42.5`, `0.1 + 0.2`, `142%`, `null`/`NaN`, a live value going `99` → `100`, `de-DE` vs `en-US` separators                                       |
| Time        | now, 12 days ago, 3 years ago, a future date, `1970-01-01`, a timestamp near midnight in another timezone                                                                                              |
| Media       | avatar URL that 404s, no avatar, 4000×200 and 200×4000 images, dark logo in dark mode, slow image                                                                                                       |
| States      | loading, API error, partial optional fields, every enum value in one list, no permission, the current user in the list                                                                                  |

## Failure signatures

| What you see                                          | Fix                                                                                         |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Avatar or icon squished into an oval                  | `flex-shrink: 0` on fixed-size boxes                                                        |
| Text overflows instead of wrapping or truncating      | `min-width: 0` on the flex child (`minmax(0, 1fr)` in grid)                                 |
| Email or URL runs past the edge                       | `overflow-wrap: anywhere` (not `word-break: break-all`)                                     |
| Trailing action pushed off-screen                     | `min-width: 0` on the middle, `flex-shrink: 0` on the action                                |
| Badge wraps onto two lines                            | `white-space: nowrap; flex-shrink: 0`, and decide what yields instead                       |
| Avatar adrift beside a three-line name                | `align-items: flex-start` once text can wrap                                                |
| Wrong initials (`J` for Jo, `CI`, `�` for emoji)      | Graphemes via `Intl.Segmenter`, first + last word, fallback icon                            |
| Orphaned dash or empty line for a missing field       | Omit the line, or reserve its height on purpose                                             |
| "1 members", "0 member"                               | `Intl.PluralRules` or per-count strings                                                     |
| `1284`, `0.30000000000000004`, `NaN`                  | `Intl.NumberFormat` in the user's locale; guard null                                        |
| Numbers jitter or columns misalign                    | `font-variant-numeric: tabular-nums`                                                        |
| "340 days ago"                                        | `Intl.RelativeTimeFormat`, switching to an absolute date after about a week                 |
| Translated button label overflows                     | Width from content with `min-width`, never a fixed `width`                                  |
| Diacritics or tall scripts clipped                    | Looser `line-height`; no `overflow: hidden` on text boxes                                   |
| Broken-image icon                                     | `onError` fallback to initials; `object-fit: cover` and a fixed `aspect-ratio`              |
| Truncated text with no way to read it                 | `title` or tooltip, plus the full value in a detail view                                    |
| 1,000 rows stutter                                    | Virtualize or paginate, and say which                                                       |
| Raw `<b>` or `&amp;` shown                            | Escape once, at render; never inject user HTML                                              |

## Truncate, wrap, or clamp

Choose per field:

- **Wrap** what identifies the item (names, titles in a detail view). Two lines is fine; four means the column is too narrow.
- **End-truncate** secondary metadata where the start carries meaning (role, preview), with a way to see the full value.
- **Middle-truncate** when items differ at the end: file names, paths, hashes, emails sharing a domain.
- **Clamp** (`line-clamp: 2`) multi-line previews in cards so heights stay predictable.
- **Never truncate** numbers, amounts, dates, or anything the user compares.
