# Logic prototype

One self-contained HTML file that lets anyone drive a state model by clicking buttons. Use it for business logic, state transitions, and data shape: things that look fine on paper and feel wrong when you push real cases through them.

It is one file with nothing to install, so a designer or domain expert can use it. It speaks their language.

## Steps

1. **State the question** in a paragraph, visible at the top of the page. A prototype of the wrong question is waste, so make the question checkable.
2. **Isolate the logic** in one `<script>` block, written as a small pure module with no DOM access. The page calls into it and nothing flows back. Pick the shape the question needs:
   - A reducer `(state, action) => state`, when actions are discrete events.
   - A state machine, when "which actions are legal now" is part of the question.
   - A few pure functions over a plain type, when there is no current state.
   - A class, when the logic owns ongoing internal state.
3. **Build the page** in plain HTML, CSS, and JS, inline, with no framework or server. Every label uses domain language. From top to bottom:
   1. Title and one line on what this explores.
   2. Current state as a labelled panel, re-rendered after every click, with the last change called out.
   3. Free-play buttons, one per action, always available.
   4. Guided walkthroughs, one tab per scenario. Each has a short description of what to watch for, then its steps as real buttons in order. Starting one resets to a known state.

   Choose scenarios that are hard to reason about on paper: the happy path, a tricky edge case, and an attempt at something that should be illegal.

   Keep it clean: good type, generous spacing, one accent color, no animation.
4. **Hand it over.** The useful moments are "wait, that should not be possible" and "I assumed X". Those are bugs in the idea. Add actions or scenarios when asked.

## Finish

The validated module lifts into the real code. The HTML shell goes to the throwaway branch with the rest, and it stays runnable there because it is one file.

Keep the module free of the page, or it will not lift. Keep tests, real databases, and "what if we later support X" out of the prototype.
