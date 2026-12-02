---
id: decision-22
title: 2048 tiles appear from a seed
date: '2026-12-02T02:35:53Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Tests replay the same keys through the binary and through Node and compare boards exactly.

First recorded in commit ce5d092.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Tiles appear from a seed, `Date.now()` unless one is given, so a game can be replayed exactly.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: A daily shared board is wanted, like wordgame's word.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
<!-- SECTION:ALTERNATIVES:END -->

