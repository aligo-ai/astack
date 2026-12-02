# Report

Write for a user who comes back after the run and reads only this message. Use the language of the user's request, and follow `../../writing/SKILL.md`. Write full sentences even when a terse output style is on.

1. **Result.** In one or two sentences, say whether the change works and where it stands: the PR link, or the local branch and why you stopped. For a check or a measurement, give the verdict before any table.
2. **Where it lives.** Give the branch name and the absolute path of the worktree or checkout that holds it, each in inline code on its own line, so the user can copy either one and start testing. Do this every time, under `full-send` too. If you deleted the branch or removed the worktree, say so and give the merge commit instead.
3. **What changed**, grouped by what the user will see or use, not by file or child.
4. **What the user must do.**
   - List each decision you made for them, so they can reverse it, and each open question with its options.
   - When shipping waits on the user's check, or the change touches a screen, give a test checklist. Start with the command to run and the URL. Write each item as an action and the result the user should see. Put the items you did not check yourself first, and mark them. When nothing needs the user's check, say so and why.
   - Before you name a running server or URL, check it from your own session. A server that a child started stops when that child ends.
   - When the user corrected the same kind of thing twice or more in this session, end with one line offering `retro`, so the next session does not repeat it. Do not run it yourself.
5. **What stays open.** Gaps in proof, and known risks.
6. **Record**, last and brief: each child with its role and model, the proof, the first review round's tally when review ran, and what you cleaned up or left running.
