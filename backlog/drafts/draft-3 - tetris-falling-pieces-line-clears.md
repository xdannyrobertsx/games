---
id: DRAFT-3
title: 'tetris: falling pieces, line clears'
status: Draft
assignee: []
created_date: '2026-12-02T02:39:34Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/18
priority: low
type: feature
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build tetris in `src/tetris/`. Pieces fall on a timer, the arrow keys move and rotate them, full rows clear, and the game ends when the stack reaches the top.

It builds on the cost of a timer, measured in DRAFT-2 (snake). Do it after that, so it reuses the answer.

What is new here is the rules. Rotation, collision against walls and the stack, and clearing several rows at once are all easy to get subtly wrong, so they belong in a `game.ts` with no terminal I/O, stepped by a function call, with piece order from a seeded PRNG so tests are repeatable.

Keep the first version small: no hold piece, no ghost piece, no wall kicks beyond what rotation needs.

Migrated from GitHub issue #18.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 bin/tetris is playable in a terminal
- [ ] #2 game.ts has tests for rotation, collision, clearing one and several rows, and game over
- [ ] #3 npm run coverage is fully static for tetris
- [ ] #4 The commit records the binary size
<!-- AC:END -->
