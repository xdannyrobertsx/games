---
updated_date: '2026-12-17T05:09:42Z'
id: decision-29
title: zeros() uses Array.from with an arrow
date: '2026-12-02T02:35:57Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Wordgame and 2048 share `zeros()`. On 0.4.11 a push loop was 4208 bytes smaller in wordgame and 16 in 2048; on 0.4.17 (TASK-2) 3,356 bytes of text and data smaller in wordgame and 8 bytes larger in 2048; on 0.6.0 (TASK-4) 3,420 bytes smaller in wordgame and 16 larger in 2048. `new Array(length).fill(0)` adds about 3.4 KB to 2048 on 0.6.0.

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

