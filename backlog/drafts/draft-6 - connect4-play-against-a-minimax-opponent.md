---
id: DRAFT-6
title: 'connect4: play against a minimax opponent'
status: Draft
assignee: []
created_date: '2026-12-02T02:39:35Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/21
priority: low
type: feature
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build Connect Four in `src/connect4/`, played against the computer. The player drops discs into one of seven columns, chosen with the number keys 1 to 7, and the computer answers using minimax search. It needs no clock.

This is the first game where speed matters, which makes it a test of what compiling with scriptc buys. Record how deep the search can go in a fixed time under Node and under the binary, in the task's notes. The coverage check's dynamic-tier warning matters most here, since hot search code that falls to the slow tier would hide the difference.

Keep the search in a `game.ts` with no terminal I/O: a function that takes a board and a depth and returns a column. The computer should be deterministic, with ties broken by a fixed order, so tests can name the move it must pick. Add alpha-beta pruning only if plain minimax is too slow at a useful depth, and say in the commit which one was needed.

Migrated from GitHub issue #21.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 bin/connect4 is playable in a terminal
- [ ] #2 game.ts has tests for win detection in all four directions and for a full board
- [ ] #3 game.ts has tests for the computer taking a win in one move and blocking the player's win in one move
- [ ] #4 The Node and binary search-depth comparison is recorded in the task's notes
- [ ] #5 npm run coverage is fully static for connect4
- [ ] #6 The commit records the binary size
<!-- AC:END -->
