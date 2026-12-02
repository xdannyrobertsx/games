---
id: DRAFT-5
title: 'maze: a daily maze, same for everyone'
status: Draft
assignee: []
created_date: '2026-12-02T02:39:35Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/20
priority: low
type: feature
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build a daily maze in `src/maze/`. Everyone who plays on a given day gets the same maze, the way everyone gets the same wordgame word. The player walks from the start to the exit with the arrow keys, and the game reports how many steps it took against the shortest path.

Arrow keys and per-game tooling are already in place (#16). It needs no clock, so it doesn't depend on DRAFT-2.

The daily part reuses the idea in `src/wordgame/daily.ts`: a seeded PRNG, with the local day as the seed so the maze changes at the player's midnight (decision-5, decision-6). mulberry32 is already shared in `src/common/random.ts`. `main.test.ts` checks that the binary and Node pick the same word of the day, and the maze needs the same check.

Maze generation and the shortest path are plain logic and belong in a `game.ts` with no terminal I/O. A depth-first carve is the simple choice for generation, and a breadth-first search gives the shortest path.

Migrated from GitHub issue #20.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 bin/maze is playable in a terminal
- [ ] #2 The maze for a given day is the same under Node and the binary
- [ ] #3 game.ts has tests that every maze is solvable and that the shortest-path length is right on a small known maze
- [ ] #4 npm run coverage is fully static for maze
- [ ] #5 The commit records the binary size
<!-- AC:END -->
