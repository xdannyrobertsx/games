---
id: decision-19
title: Name keys like the browser's KeyboardEvent
date: '2026-12-02T02:35:52Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
The key decoder returned numeric codes.

First recorded in commit 81acfa4.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
`keysIn` returns `{ key, ctrlKey }` events with KeyboardEvent's names ("a", "Enter", "ArrowUp"), so game input reads like a keydown handler. Measured at 3.7 KB, which the project's purpose is worth.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: A game needs key events by the thousand per frame.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Numeric key codes.
<!-- SECTION:ALTERNATIVES:END -->

