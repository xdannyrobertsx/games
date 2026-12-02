---
id: decision-4
title: Store the word lists as packed, sorted strings
date: '2026-12-02T02:35:44Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Wordgame checks guesses against 2,315 answers and 10,657 extra guesses, compiled into the binary.

First recorded in commit 483e4f5.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Store each list as one packed, sorted string and binary search it, rather than a `string[]`. Measured at 1 byte per letter (65 KB). `src/wordgame/words.ts` is generated.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Size gets tight; 3 bytes per word would save about 26 KB (#4).
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
`string[]`.
<!-- SECTION:ALTERNATIVES:END -->

