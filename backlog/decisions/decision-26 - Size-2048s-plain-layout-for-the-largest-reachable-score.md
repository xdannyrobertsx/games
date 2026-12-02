---
id: decision-26
title: Size 2048's plain layout for the largest reachable score
date: '2026-12-02T02:35:56Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
The plain layout was 31 columns, so the end message lost its edges from a 5-digit score on.

First recorded in commit 2525e19.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Size the plain layout once for the largest score a 4x4 game can reach, so every frame of a game is the same width.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: The board stops being 4x4.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Widening the layout as the score grows.
<!-- SECTION:ALTERNATIVES:END -->

