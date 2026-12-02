---
id: DRAFT-10
title: '2048, wordgame: under Node a piped game stays alive after it ends'
status: Draft
assignee: []
created_date: '2026-12-02T02:39:37Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/37
priority: low
type: bug
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Since #35 a piped game calls `process.stdin.pause()` when it ends, in place of `process.exit(0)` (decision-10). The scriptc binary then exits in a few milliseconds even while stdin stays open. Node does not: with a stdin pipe that stays open and quiet, `node src/2048/main.ts 1` (the `npm run dev` path) plays to game over and then waits until the pipe closes. So the comment "with nothing left to read, the process ends by itself" is true of the binary and false of Node, and the two runtimes disagree about what `pause()` means for process lifetime.

Only Node with a pipe held open is affected; a terminal, or input that closes, ends as before. The binary is the source of truth, so this is low priority, but `npm run dev` is supposed to show the same game.

Migrated from GitHub issue #37.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A piped game ends the same way under Node and in the binary once it is over, or the difference is recorded where the pause() call is made, with the reason it was left
<!-- AC:END -->
