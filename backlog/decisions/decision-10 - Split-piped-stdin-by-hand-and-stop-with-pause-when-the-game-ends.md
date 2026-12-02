---
updated_date: '2026-12-02T02:36:10Z'
id: decision-10
title: Split piped stdin by hand and stop with pause() when the game ends
date: '2026-12-02T02:35:47Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Piped games read stdin line by line. On scriptc 0.4.5 readline cost about 20 KB and `process.stdin.pause()` about 164 KB, so games split lines by hand and called `process.exit(0)`. On 0.4.11 `pause()` costs 48 bytes in 2048; readline still costs about 11 KB.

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

