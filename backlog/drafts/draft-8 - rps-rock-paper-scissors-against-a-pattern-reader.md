---
id: DRAFT-8
title: 'rps: rock paper scissors against a pattern reader'
status: Draft
assignee: []
created_date: '2026-12-02T02:39:36Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/23
priority: low
type: feature
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build rock paper scissors in `src/rps/`. The player picks rock, paper or scissors each round with the r, p and s keys, and the computer tries to predict the pick from the player's history and beat it. A running score shows who is ahead. It needs no clock and no arrow keys.

The computer wins by learning, not by calculating. The simple version looks at the player's last few picks and counts what followed that same sequence before, then plays what beats the likeliest next pick. How many picks of history to use is a decision worth recording: too few misses patterns, too many never sees the same sequence twice. Against a player who picks truly at random, nothing wins in the long run, and the game should not pretend otherwise. The score is the point.

The predictor belongs in a `game.ts` with no terminal I/O: a function from the history of picks to the computer's next pick. Break ties with the seeded PRNG in `src/common/random.ts`, so tests are repeatable.

Migrated from GitHub issue #23.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 bin/rps is playable in a terminal
- [ ] #2 game.ts has a test that the computer plays something sensible on the first round with no history
- [ ] #3 game.ts has tests that it beats a player who repeats one pick, and one who cycles rock, paper, scissors after a few rounds
- [ ] #4 npm run coverage is fully static for rps
- [ ] #5 The commit records the binary size
<!-- AC:END -->
