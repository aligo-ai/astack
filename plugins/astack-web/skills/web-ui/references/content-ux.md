# Content and microcopy

Rules for interface copy: labels, errors, empty states, loading feedback. Route user-facing strings through the project's i18n library; these rules apply to the message content in every locale.

## Voice

- Active voice, second person: "Install the CLI", not "The CLI will be installed".
- Front-load the verb and object; users scan, they don't read.
- Same nouns and verbs as the rest of the product. A "Workspace" here can't be a "Project" three screens away.
- Numerals for counts ("8 deployments"); consistent capitalization scheme across all labels; periods on sentences, not on labels.
- No blame, no jargon, no internal error codes as the primary message.
- Navigation labels name what's inside ("Invoices", "Library"), not umbrellas ("Home", "Hub"). Every screen answers where am I, where can I go, and how do I get out.

## Buttons and actions

- Labels state the specific outcome: "Save API key", "Invite 3 members", never "Continue", "OK", "Yes".
- Destructive confirms repeat the object: "Delete project 'Acme'?" with actions "Delete project" / "Cancel", never "Are you sure?" with Yes/No.
- In-progress labels end with `…`: "Saving…", "Inviting…".

## Error messages

Formula: **what happened + why (if known) + what to do next.** An error without a next step is a dead end.

- Inline next to the field/action that caused it; toast only for errors with no anchored location.
- Say what to fix, not what failed internally: "Email needs an @, like name@company.com", not "Validation failed".
- Recoverable failure offers the recovery: retry action, link to settings, support contact, as an actual control, not prose.
- Never wipe user input on failure; preserve the form state.
- Validation errors are specific per field, not a summary blob only.

## Empty states

An empty state is a UI state to design, never a blank region.

- **First use**: say what this area will show and give one clear action to get started (primary button, not a paragraph).
- **Cleared/complete** (inbox zero): confirm the good state; no call-to-action needed.
- **No search/filter results**: echo the query, offer to clear or adjust filters.
- **Error-empty** (failed to load): distinct from genuinely empty. Say it failed and offer retry. Never render "No items" when the fetch errored.
- One next action per empty state; two maximum.

## Loading and success

Each row adds to the one before it. The skeleton stays when the text appears.

| Time since the work started | Show |
|---|---|
| 0–300ms | Nothing yet. A spinner that flashes reads as a glitch. |
| 300ms | A skeleton or spinner. Once shown, keep it at least 500ms so it doesn't flicker. |
| 1s | Text saying what is happening ("Uploading 3 files…"). |
| 10s | Progress as a percentage or steps. If progress can't be measured, update the text with the current step. |

- A submit button shows its pending state (spinner or "Saving…" label) right away, with no 300ms wait. The table applies to the rest of the screen.
- Skeletons mirror the coming content's structure; spinners only for sub-content or unknown-shape waits.
- Keep the user's context while loading; don't blank the screen.
- Success confirmation matches the action's weight: inline state change or toast for routine saves; a full screen only for rare, significant completions.
- Optimistic UI for low-stakes reversible actions; explicit pending state for payments/destructive/irreversible ones.
