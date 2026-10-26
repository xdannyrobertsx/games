---
title: "Show how many answers are still possible"
status: todo
priority: medium
---

Show "N words left" under the board after each guess. An answer is still
possible when `score(guess, candidate)` matches the marks shown for every
guess so far, which is correct by definition and reuses `score.ts`. (The
other Wordle project builds constraints and a regex for this; don't port
that.)

Done when the count is shown, `game.ts` has tests for it (including repeated
letters), and the commit records the size change.
