---
id: DRAFT-4
title: 'typing: a typing test from the word list'
status: Draft
assignee: []
created_date: '2026-12-02T02:39:34Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/19
priority: low
type: feature
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build a typing test in `src/typing/`. It shows a short run of words from the existing lists, the player types them, and it reports words per minute and accuracy when the run ends.

It needs a clock to time the run, so it follows DRAFT-2 (snake), which measures what a timer costs in binary size.

One decision to make early: the word lists live in `src/wordgame/`. Importing them from there is the least code, but it ties one game to another's directory. Moving them somewhere shared costs a small refactor of wordgame. Pick one and record it as a decision. Either way, check that the lists still cost one byte per letter and that only the list this game needs is linked in.

Keep the rules in a `game.ts` with no terminal I/O. The timing should take the current time as an argument, so tests can feed it known values and never wait on a clock.

Migrated from GitHub issue #19.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 bin/typing is playable in a terminal
- [ ] #2 game.ts has tests for the speed and accuracy figures, including a mistyped letter and a corrected one
- [ ] #3 npm run coverage is fully static for typing
- [ ] #4 The commit records the binary size
<!-- AC:END -->
