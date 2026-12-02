---
id: DRAFT-7
title: 'chess: a small engine, as the end goal'
status: Draft
assignee: []
created_date: '2026-12-02T02:39:36Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/22
priority: low
type: feature
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build chess in `src/chess/`, played against a small engine. This is the end goal of the thinking-opponent games, not the next one: it should wait for DRAFT-6 (Connect Four), which measures how deep a search runs under the binary and how far the size budget stretches.

The aim is a compact engine, not a strong one: legal move generation, alpha-beta search to a fixed depth, and an evaluation of material plus piece positions. No opening book, no endgame tables, no clock.

The rules are where it is easy to be subtly wrong: castling (and when it is no longer allowed), en passant, promotion, check, checkmate and stalemate. Draws by repetition and by the fifty-move rule can come in later work. Move generation is checked the standard way, with perft: count the positions reachable in N moves from known positions and compare with the published numbers. That check is the main safety net, so build it first.

Everything above belongs in a `game.ts` with no terminal I/O: a function that takes a position and returns the legal moves, and one that takes a position and a depth and returns a move. The engine should be deterministic, with ties broken in a fixed order, so tests can name the move it must pick.

Input is the open question: typing moves like `e2e4` costs the least code, and a movable cursor uses the arrow keys. Record the choice as a decision, and measure the binary either way.

Migrated from GitHub issue #22.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 bin/chess is playable in a terminal
- [ ] #2 perft counts match the published numbers for the start position and for at least two positions with castling, en passant and promotion
- [ ] #3 game.ts has tests for checkmate, stalemate and the engine taking a mate in one
- [ ] #4 npm run coverage is fully static for chess
- [ ] #5 The commit records the binary size and the search depth reached in a fixed time
<!-- AC:END -->
