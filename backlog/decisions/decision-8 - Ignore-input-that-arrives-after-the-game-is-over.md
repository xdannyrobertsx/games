---
updated_date: '2026-12-02T02:36:09Z'
id: decision-8
title: Ignore input that arrives after the game is over
date: '2026-12-02T02:35:46Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Piped input can carry lines past the last guess: Node emitted buffered lines after the game closed input, and lines can arrive in the same chunk as the last guess.

First recorded in commits bcf1c43, c79f082.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Guard each input line with `isOver()`, so lines after the game ends are skipped.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Both runtimes stop delivering input after the game stops reading.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
<!-- SECTION:ALTERNATIVES:END -->

