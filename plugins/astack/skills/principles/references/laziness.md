# Laziness

Make the smallest change that solves the problem, and remove before you add.

- **Minimize the diff.** Fewer lines beat elegant boilerplate.
- **Consolidate decisions.** Put a choice behind one source of truth and pass the result along, instead of repeating it in several places.
- **Subtract first.** Remove what is dead or unneeded, then build. Cut to the minimum before you polish.
- **Design for observed usage.** Add no validator, parser, or guard the requirement does not call for, and no option nobody asked for.
- **Leave it simpler.** The design you leave should be a little simpler and no less capable, behind the same or a smaller interface.
- **Delete rather than stub.** A reference with nothing new in it goes away entirely. The same holds for prompts and instructions.

Laziness shortens the solution, never the reading. Understand what the change touches, then take the smallest route. The smallest change in the wrong place is a second bug.

Input validation at trust boundaries, data-loss handling, and security are not candidates for cutting.
