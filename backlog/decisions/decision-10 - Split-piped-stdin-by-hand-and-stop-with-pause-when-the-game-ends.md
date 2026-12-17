---
updated_date: '2026-12-17T05:09:38Z'
id: decision-10
title: Split piped stdin by hand and stop with pause() when the game ends
date: '2026-12-02T02:35:47Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Piped games read stdin line by line. On scriptc 0.4.5 readline cost about 20 KB and `process.stdin.pause()` about 164 KB, so games split lines by hand and called `process.exit(0)`. On 0.4.11 `pause()` cost 48 bytes in 2048 and readline about 11 KB. On 0.4.17 (TASK-2) `pause()` cost 24 bytes of text and data in 2048, and readline about 13 KB in wordgame. On 0.6.0 (TASK-4) `pause()` costs nothing over `exit(0)` in 2048, and readline about 7 KB in wordgame.

First recorded in commits c92b039, c79f082.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Split piped stdin into lines by hand, and stop reading stdin with `process.stdin.pause()` when the game ends.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: scriptc makes readline cheap, or a release makes `pause()` costly again.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
`node:readline`; `process.exit(0)` at the end of the game.
<!-- SECTION:ALTERNATIVES:END -->

