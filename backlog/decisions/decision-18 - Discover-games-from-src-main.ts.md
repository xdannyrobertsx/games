---
id: decision-18
title: Discover games from src/*/main.ts
date: '2026-12-02T02:35:51Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Build, coverage and dev scripts were written per game.

First recorded in commit e22a6b2.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
A small Node tool discovers games from `src/*/main.ts`, and `npm run build`, `coverage` and `dev` take game names. A new game is a directory and nothing else.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: A game needs build flags the others don't.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
One npm script per game.
<!-- SECTION:ALTERNATIVES:END -->

