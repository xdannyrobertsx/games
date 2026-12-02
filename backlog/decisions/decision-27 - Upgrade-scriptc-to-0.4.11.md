---
superseded_by: decision-33
updated_date: '2026-12-02T03:03:26Z'
id: decision-27
title: Upgrade scriptc to 0.4.11
date: '2026-12-02T02:35:56Z'
status: superseded
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Six releases had shipped since 0.4.5, together adding about 60 KB to each game (0.4.6 alone about 32 KB), so no version in between was a cheaper stop. Measurements are in #34.

First recorded in commit 95c718f.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Take the upgrade and raise the size budgets rather than stay on 0.4.5. It makes `process.stdin.pause()` free and compiles 2048's `.some` arrow statically, and falling further behind a compiler that releases every few days only makes the next upgrade larger.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: The runtime floor keeps growing at this rate.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Staying on 0.4.5.
<!-- SECTION:ALTERNATIVES:END -->

