---
id: decision-31
title: Drop OpenSpec
date: '2026-12-02T02:37:21Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
OpenSpec was added in 1605a3c to plan new games and features before code. It never planned a change: `openspec/changes/archive/` and `openspec/specs/` stayed empty, and its skills called a global binary rather than the pinned dev dependency.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Remove OpenSpec, its skills and its dev dependency. A Backlog task holds the plan for picked-up work, and danny reviews it before code for new games and features with real design options.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
No living specs; the tests pin each game's behavior. Revisit if: plans in tasks prove too thin for a new game, or behavior needs a spec the tests can't express.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Keep OpenSpec for plans and Backlog.md for tracking, with thin tasks linking to OpenSpec changes.
<!-- SECTION:ALTERNATIVES:END -->

