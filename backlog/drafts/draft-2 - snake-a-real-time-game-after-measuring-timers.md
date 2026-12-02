---
id: DRAFT-2
title: 'snake: a real-time game, after measuring timers'
status: Draft
assignee: []
created_date: '2026-12-02T02:39:33Z'
updated_date: '2026-12-02T03:03:44Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/17
priority: low
type: feature
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build snake in `src/snake/`. The snake moves on its own on a timer, the arrow keys steer it, eating food makes it longer, and hitting a wall or itself ends the game.

It is the first real-time game here. Arrow keys and per-game tooling are already in place (#16).

The open question is the timer. Nothing in the repo uses one yet, and CLAUDE.md warns that some Node APIs cost far more binary than they look (an `'uncaughtException'` listener about 57 KB on scriptc 0.4.17). Measure `setInterval` or `setTimeout` with `npm run build` before building on it, and record what it cost in the task's notes. If a timer is too expensive, that is a finding worth recording, and the task can end with that as the outcome.

The movement and collision rules should live in a `game.ts` with no terminal I/O, taking a step as a function call, so tests don't need to wait on a clock.

Migrated from GitHub issue #17.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The timer's binary cost is recorded in the task's notes
- [ ] #2 bin/snake is playable in a terminal
- [ ] #3 game.ts has tests for movement, growth and both ways to lose
- [ ] #4 npm run coverage is fully static for snake
- [ ] #5 The commit records the binary size
<!-- AC:END -->
