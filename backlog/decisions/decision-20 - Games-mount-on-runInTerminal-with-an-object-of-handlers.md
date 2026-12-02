---
id: decision-20
title: Games mount on runInTerminal with an object of handlers
date: '2026-12-02T02:35:52Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
The terminal lifecycle (raw mode, alternate screen, resizes, signals, restoring on a crash) lived inside wordgame.

First recorded in commit 5d9849f.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
A game passes `runInTerminal` an object of handlers, like props to a mounted component. It compiles fully static and cost 2.3 KB in wordgame, which a second game earns back by not copying it.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: A game needs a lifecycle hook the others don't.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
<!-- SECTION:ALTERNATIVES:END -->

