---
id: decision-14
title: Count remaining answers by re-scoring candidates
date: '2026-12-02T02:35:49Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Wordgame shows how many answers are still possible after each guess.

First recorded in commit de9f5a3.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Keep the surviving ANSWERS indexes in the game and narrow them by asking `score()` whether each would have shown the newest guess's marks. Correct by definition, repeated letters included.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Candidates must come from more than ANSWERS.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Building letter constraints from the marks.
<!-- SECTION:ALTERNATIVES:END -->

