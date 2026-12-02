---
id: decision-13
title: Esc doesn't quit
date: '2026-12-02T02:35:49Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Over a slow link, a lone Esc byte can be the first half of an arrow key's sequence.

First recorded in commit c92b039.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Esc doesn't quit; Ctrl+C and Ctrl+D do.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Players miss Esc enough to justify a timeout-based decoder.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
A timeout-based decoder that treats a lone Esc as a key after a delay.
<!-- SECTION:ALTERNATIVES:END -->

