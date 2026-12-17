---
updated_date: '2026-12-17T05:09:40Z'
id: decision-21
title: Prefer idiomatic array methods; record where scriptc doesn't compile them
date: '2026-12-02T02:35:53Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Idiomatic JavaScript and scriptc sometimes pull apart. On 0.4.5 an arrow passed to `.some` fell to a dynamic adapter, so 2048 used a top-level `isGoal`. On 0.4.11 (#34), 0.4.17 (TASK-2) and 0.6.0 (TASK-4) arrows passed to array methods compile static and cost the same as a top-level function; a method call on a tuple type, even `.join`, falls to the dynamic tier (about 174 KB in a game on 0.4.11, 345 KB on 0.4.17, 247 KB on 0.6.0). `Number()` on a `process.argv` element was dynamic where `parseInt` was not; on 0.6.0 it compiles static and is about 1 KB smaller than `parseInt` in 2048 (DRAFT-12).

First recorded in commits ce5d092, 4c6a31b, c79f082.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Keep idiomatic array methods and inline arrows where scriptc compiles them natively (2048 passes `.some` an inline arrow), type would-be tuples as `number[]`, and record each place it doesn't compile natively with its measured cost.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: A scriptc upgrade changes what these compile to, or coverage reports a dynamic adapter again.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Plain loops everywhere.
<!-- SECTION:ALTERNATIVES:END -->

