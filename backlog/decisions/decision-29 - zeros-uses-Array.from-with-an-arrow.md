---
updated_date: '2026-12-02T02:36:11Z'
id: decision-29
title: zeros() uses Array.from with an arrow
date: '2026-12-02T02:35:57Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Wordgame and 2048 share `zeros()`. On 0.4.11 a push loop is 4208 bytes smaller in wordgame and 16 in 2048; `new Array(length).fill(0)` added 4096 bytes to each game on 0.4.5.

First recorded in commits 9c33f93, 515c6f2.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
`zeros()` is `Array.from({ length }, () => 0)`, the idiomatic form. The size gap isn't enough to give it up.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: The gap grows past a few KB, or `zeros()` lands in hot code.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
A push loop; `new Array(length).fill(0)`.
<!-- SECTION:ALTERNATIVES:END -->

