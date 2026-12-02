---
updated_date: '2026-12-02T02:36:08Z'
id: decision-2
title: JavaScript anywhere is the purpose; small binaries are the constraint
date: '2026-12-02T02:35:42Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
The project first framed smallest binaries as the point. That made every choice a size contest, and missed why the games exist.

First recorded in commits 87e9943, 34611c7.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
The purpose is showing that JavaScript can express a game's logic anywhere, with web development ideas carried into the terminal. Small binaries are the constraint that keeps it fair, not the point. The scriptc binary is the source of truth: Node runs code scriptc can't compile, so tests exercise the binary. Size budgets and `Size:` lines stay.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: The project's audience or language changes.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
<!-- SECTION:ALTERNATIVES:END -->

