---
id: decision-5
title: Pick the daily word from a fixed mulberry32 shuffle
date: '2026-12-02T02:35:44Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Wordgame needs a word of the day that is the same for everyone and doesn't repeat.

First recorded in commit 483e4f5.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Shuffle the answers once with Fisher-Yates driven by mulberry32 and a fixed seed; day N plays entry N, so no answer repeats for about 6.3 years. mulberry32 is a few lines of 32-bit integer math: no dependency, negligible size, and the same sequence in Node and the binary, which `main.test.ts` checks. Not for security: the source reveals every day's word. Changing the seed, the list or the algorithm reassigns every day.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Answers must stay unguessable from the source.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
seedrandom, an untyped npm package that would fall to scriptc's dynamic tier.
<!-- SECTION:ALTERNATIVES:END -->

