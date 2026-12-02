---
id: decision-24
title: runInTerminal owns the game-over hint
date: '2026-12-02T02:35:54Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Each game kept its own "press any key to exit", but the behavior it describes belongs to `runInTerminal`.

First recorded in commit 6436774.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Export OVER_HINT from `src/tui/app.ts`, beside the code that makes it true, rather than a copy per game. It cost wordgame 288 bytes and 2048 nothing.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: A game needs to word its ending differently.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
<!-- SECTION:ALTERNATIVES:END -->

