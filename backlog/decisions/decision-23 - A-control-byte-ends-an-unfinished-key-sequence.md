---
id: decision-23
title: A control byte ends an unfinished key sequence
date: '2026-12-02T02:35:54Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
After a stray Esc or a cut-off sequence, the decoder could swallow the keys that followed, including Ctrl+C.

First recorded in commit 0f50f43.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
A control byte ends an unfinished sequence and is read as a key; a terminal never sends one inside a key's sequence, so one there means the sequence was cut short. Another Esc starts a sequence of its own.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: A terminal turns up that sends control bytes inside its key sequences.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
A VT parser's way of acting on the control byte and carrying on, which would still swallow the next letter typed as the sequence's final byte.
<!-- SECTION:ALTERNATIVES:END -->

