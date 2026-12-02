---
id: decision-15
title: A secret given on the command line must be an answer
date: '2026-12-02T02:35:50Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Wordgame accepts a secret word on the command line, and counts the answers still possible.

First recorded in commit de9f5a3.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
The secret must pass `isAnswer()`, so the count always includes it.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Testing needs secrets the daily game would never pick.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Accepting GUESSES words too, which would mean a count that can point away from the answer.
<!-- SECTION:ALTERNATIVES:END -->

