---
id: decision-11
title: Don't play a final piped line that lacks a newline
date: '2026-12-02T02:35:48Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Hand-split piped input only plays complete lines. Playing a trailing partial line needs an 'end' listener, which cost 4 KB.

First recorded in commit c92b039.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
A final piped line without a newline isn't played.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: A real use pipes in input without a trailing newline (#36).
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
<!-- SECTION:ALTERNATIVES:END -->

