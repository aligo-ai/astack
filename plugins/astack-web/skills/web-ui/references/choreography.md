# Choreography

How several elements move in response to one event: what moves, in what order, how much they overlap, and what stays still. A single animation's easing, duration, and origin come from `motion.md`; every token and duration here is defined there.

Agents choreograph by adding: each child gets `delay: i * 0.1`, the panel slides in and then its items trickle in, the old view waits for the new one. Each piece is smooth and the whole makes the user wait for the interface to finish performing. Good choreography cuts moving parts and runs the rest in parallel. Sequence only when order carries meaning. A sequence that feels right reads as one gesture; one that feels wrong reads as a queue.

## Hard rules

1. **One entrance per container.** If the panel slides in, its content is already there. A parent entrance plus staggered children is two entrances in series.
2. **No stagger on high-frequency or keyboard-driven UI.** Menu rows, dropdown items, command palettes, tab content, and list rows appear together or not at all (frequency table in `motion.md`).
3. **No uniform stagger.** Equal delay, distance, duration, and easing on every item reads as a metronome, the way `linear` does on a single element. Vary by importance.
4. **Never block interaction.** Everything visible is clickable now. A delayed item must not hold back a button the user is already reaching for.
5. **Survive interruption.** A sequence that breaks or replays out of order when triggered mid-flight is unfinished.

## Cast the elements

List every element that moves on the event and give it a role before writing any timing.

| Role       | What it is                                                                      | Treatment                                          |
| ---------- | ------------------------------------------------------------------------------- | -------------------------------------------------- |
| Lead       | The one thing the user must notice: the title, the new view, the item acted on  | Moves first, travels most, stays on screen longest |
| Support    | Content that follows the lead: subtitle, actions, the rest of the list          | Follows with shorter, smaller motion               |
| Decoration | Pills, badges, accents, dividers                                                | Fades in place, or does nothing                    |
| Static     | Everything else, including containers whose content animates                    | Does not animate                                   |

If two elements both want to be the lead, the hierarchy is the problem and motion won't fix it; say so. Most groups shrink here: a side panel with eight items becomes one move, and the items are just there.

## Relate each pair

Ask in order for each pair of moving parts:

1. Do both belong to the same visual object or the same moment? Run them **together**: same start, same timing family.
2. Does the order carry meaning (reading order, cause then effect, one arrives before the other)? If not, run them together. Order without meaning is delay.
3. Would showing both at once look broken (overlap, passing through, two rich views fighting)? Then **sequence**. Otherwise **overlap** them as a stagger.

**Carry** is not a timing. When you can't control a child's motion (shared `layoutId` animations), animate the parent and let the children come along. Images flying into a bin drop into it because the bin moves.

### Together

- **An exiting element stops taking up space at removal.** Siblings close the gap while it fades, not after. Motion: `AnimatePresence mode="popLayout"`. Without a library, set the element to `position: absolute` at its current offset before animating it out.
- **A view swap in one container is a crossfade.** The old view exits while the new one enters (`popLayout`). The default `sync` mode keeps the exiting view in flow, so both stack until it finishes.
- **Sub-animations of one component share a timing family.** A drawer that opens in 500ms and resizes in 200ms reads as two objects. Inner motion may use a lighter curve, but stay in one easing family: an `--ease-in-out` body inside an `--ease-out` container feels out of sync. Set the family once with `MotionConfig` or a shared custom property.

### Overlap: the stagger

- Step 30–80ms between items, last item's delay capped at 300ms. Items past the cap enter with the last staggered one, so item 20 never waits 20 steps. Marketing and first-run entrances may use the longer durations in the Duration table; the step and the cap stay.
- Order follows importance, not DOM order, and two items that read as one unit (title and first paragraph) share a beat. Vary the treatment as well as the delay: the lead travels furthest, support less, decoration fades in place. Gaps that shrink as the group goes on read as a wave.
- Direction follows reading order for content, and runs outward from the point of interaction for things the user triggered.

### Sequence: when to wait

- **Two rich states in a container that resizes in both dimensions.** The old content leaves before the new starts (`mode="wait"`). Crossfading them looks chaotic.
- **One element would visibly pass through another.** Items flying into a container with a front face show that face only as they almost land. Use a delay, not a full sequence.
- **Cause and effect in drawing.** A checkbox square draws, then the checkmark. Both need `fill-mode: both` to hold their end state.

Overlap the handoff slightly: start the second move just before the first ends. That turns a queue into one gesture.

## Sync secondary motion to the moment that matters

Hook each supporting animation onto a moment of the lead (its start, impact, or settle) instead of a delay that looks about right.

- **Sync to the cause, not the earlier trigger.** In hover-then-click, the background pulses on the click, with the press, not on hover.
- **Land accents with the lead.** Sparkles or motion lines finish as the main shape finishes its move: a short burst near the end of its timeline, the most important line first, the others about 40ms behind.
- **A repeat action skips the buildup.** With the hover state in place, the click plays at once. Keep the proportions and move the whole thing earlier.

## Adapt timing to what changed

- **Scale duration by distance.** A container that jumps far needs the full fade; a tiny jump with the same fade flickers. Derive the duration from the delta and clamp it to 150–270ms.
- **Scale bounce by size.** Where the repo's springs bounce, small elements take more and large ones less. With few states, hardcode values per transition; a formula only pays off when there are too many to tune by hand.

## Direction and exits

- **Direction follows the mental model.** Forward enters from the right and moves content left; back reverses it. Next and Back sliding the same way contradicts the action. Sibling menus enter from the side the user came from.
- **Exits read state when they start.** Pass the direction through `custom` on both `AnimatePresence` and the child, or the leaving element uses the old direction.
- **Exits are simultaneous, shorter, and simpler.** Never reverse-stagger items out; the user already decided to leave. Durations in `motion.md`.
- **An exit matches its entry.** What slid in from the right leaves toward the right.

## Interruption

- **Re-trigger mid-sequence.** Hover out halfway, click Next twice fast, switch menus while the first is opening. Each run stops the in-flight animations before starting new ones, and animates from the current on-screen value (Interruptibility in `motion.md`).
- **Await every step before chaining.** A follow-up that must run after a reset starts after `Promise.all` of all of them, not one.
- **Rapid view switching** can leave two children mounted in `AnimatePresence`. Give each a stable, unique `key` and test it.

## Reduced motion

Collapse the choreography instead of shortening it. Drop the delays and the movement, keep the opacity, and let the group appear together. If the sequence is the explanation (a step-by-step illustration), jump between its frames.

## Recipes

Pick the lightest tool: a CSS delay variable for one-shot entrances, Motion variants for groups that enter and exit with state, `useAnimate` only when several elements coordinate across several events and you must await completion. Values are starting points; tune them on a recording.

### CSS stagger with a delay variable

The title and lead paragraph share a beat; gaps then shrink from 50ms to 40ms.

```html
<div class="stagger">
  <h1 style="--delay: 0ms">Title</h1>
  <p style="--delay: 0ms">Lead paragraph</p>
  <p style="--delay: 50ms">Supporting paragraph</p>
  <div style="--delay: 90ms">Actions</div>
</div>
```

```css
.stagger > * {
  animation: enter 300ms var(--ease-out-quart) both; /* both: later items don't flash their end state during the delay */
  animation-delay: var(--delay, 0ms);
}
@keyframes enter { from { opacity: 0; transform: translateY(10px); } }
@keyframes fade { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .stagger > * { animation-name: fade; animation-delay: 0ms; } }
```

### Motion variants with non-uniform delays

The container is static. Each role sets its own distance and duration; the delay table sets when each starts.

```tsx
const ease = [0.25, 1, 0.5, 1]; // --ease-out-quart, travel under 24px
const delays = [0, 0.05, 0.09, 0.12, 0.15, 0.18]; // gaps 50 to 30ms; later items reuse the last
const role = (y: number, duration: number) => ({
  hidden: { opacity: 0, y },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: delays[Math.min(i, delays.length - 1)], duration, ease },
  }),
});
const lead = role(12, 0.3), support = role(6, 0.25), decoration = role(0, 0.2);

<motion.section initial="hidden" animate="show">
  <motion.span variants={decoration} custom={0}>New</motion.span>
  <motion.h1 variants={lead} custom={0}>Title</motion.h1>
  <motion.p variants={support} custom={1}>Subtitle</motion.p>
  <motion.div variants={support} custom={2}>Actions</motion.div>
</motion.section>
```

`stagger()` from `motion` also takes `from: "center"` or an item index to radiate from the point of interaction. Its `ease` option bends the delays and can push the last gaps under 30ms; check the result against the range.

### Remove the exiting element from flow

```tsx
<AnimatePresence mode="popLayout" initial={false}>
  {chips.map((chip) => (
    <motion.li key={chip.id} layout exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] /* --ease-out */ }}>
      {chip.label}
    </motion.li>
  ))}
</AnimatePresence>
```

A custom child component must forward its ref to the DOM node, or `popLayout` can't measure it.

### Crossfade in a resizing container

Height and content swap are one object: one duration family, one easing family.

```tsx
const [ref, { height }] = useMeasure(); // react-use-measure
const fade = Math.min(Math.max(delta / 500, 0.15), 0.27); // delta: |height change|, tracked where height is measured

<motion.div animate={{ height }} style={{ overflow: "hidden" }}
  transition={{ duration: 0.27, ease: [0.25, 1, 0.5, 1] /* --ease-out-quart */ }}>
  <div ref={ref}>
    <AnimatePresence initial={false} mode="popLayout">
      <motion.div key={view}
        initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: fade, ease: [0.23, 1, 0.32, 1] /* --ease-out */ }}>
        {content}
      </motion.div>
    </AnimatePresence>
  </div>
</motion.div>
```

A missing `key` on the child is the first thing to check when an exit doesn't play. If the container belongs to a larger component (a drawer), match that component's open duration to this one.

### Direction-aware steps

```tsx
const [[step, direction], setStep] = useState([0, 0]);
const go = (d: 1 | -1) => setStep(([s]) => [s + d, d]);
const variants = {
  initial: (d: number) => ({ x: `${110 * d}%`, opacity: 0 }),
  active: { x: "0%", opacity: 1 },
  exit: (d: number) => ({ x: `${-110 * d}%`, opacity: 0 }),
};

<MotionConfig transition={{ type: "spring", duration: 0.3, bounce: 0 }}>
  <AnimatePresence mode="popLayout" initial={false} custom={direction}>
    <motion.div key={step} custom={direction} variants={variants}
      initial="initial" animate="active" exit="exit">{content}</motion.div>
  </AnimatePresence>
  <motion.div layout>{/* Back / Continue follow the height change */}</motion.div>
</MotionConfig>
```

`custom` goes on both `AnimatePresence` and the child; the exiting child reads the latest direction from `AnimatePresence`. For small containers or similar views, swap the 110% slide for a crossfade with an 8px shift and `filter: blur(2px)`.

### `useAnimate` orchestration

```tsx
const [scope, animate] = useAnimate();
const running = useRef<ReturnType<typeof animate>[]>([]);
const ease = [0.23, 1, 0.32, 1]; // --ease-out

function play(steps: ReturnType<typeof animate>[]) {
  running.current.forEach((a) => a.stop()); // never stack sequences
  running.current = steps;
  return Promise.all(steps);
}

const onEnter = () =>
  play([
    animate("[data-animate='icon']", { y: -4 }, { duration: 0.25, ease }),
    // lines finish as the icon settles, 40ms apart
    ...[...scope.current.querySelectorAll("[data-animate='line']")].map((el, i) =>
      animate(el, { strokeDashoffset: [1, 0] }, { duration: 0.15, delay: 0.1 + 0.04 * i, ease })),
  ]);
```

Target `data-animate` selectors inside `scope` instead of a ref per element. A repeat action (a click after hover) plays the same proportions earlier, without the buildup. Idle loops that invite interaction run against the infinite-loop rule in `motion.md`; leave them out.

## Report

Write the timeline before coding: one row per moving element in start order, with role, start, duration, motion, and relationship. List up to five elements you removed motion from, each with its reason ("menu items: the panel carries them"). Done when every moving element has a row. Name what code can't show: whether the stagger reads as a wave, whether the crossfade reads as one object, and the moment to scrub on a recording. Step through it frame by frame, since a wave and a queue sound the same in your head. Then picture the 50th use of the day; if you'd skip it, cut it.
