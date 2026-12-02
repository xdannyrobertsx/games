---
id: decision-12
title: Restore the terminal with try/finally, not an uncaughtException listener
date: '2026-12-02T02:35:48Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
A crash in raw mode must still restore the terminal. An 'uncaughtException' listener does it in one place but costs about 26 KB of binary.

First recorded in commit c92b039.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Restore the terminal with try/finally in each callback (now inside `runInTerminal` in `src/tui/app.ts`).
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: scriptc makes the listener cheap.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
An 'uncaughtException' listener.
<!-- SECTION:ALTERNATIVES:END -->

