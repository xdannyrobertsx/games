---
updated_date: '2026-12-17T05:09:40Z'
id: decision-12
title: Restore the terminal with try/finally, not an uncaughtException listener
date: '2026-12-02T02:35:48Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
A crash in raw mode must still restore the terminal. An 'uncaughtException' listener does it in one place but costs binary: about 26 KB on scriptc 0.4.11, about 57 KB on 0.4.17 (TASK-2, clang 23.1.5) and about 38 KB on 0.6.0 (TASK-4, clang 23.1.7, where 0.4.17 measured 40 KB the same way). scriptc 0.4.13 began resetting the terminal mode at exit, as Node does, but that resets only raw mode, not the alternate screen the games enter.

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

