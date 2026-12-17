---
superseded_by: decision-34
updated_date: '2026-12-17T05:09:37Z'
id: decision-33
title: Upgrade scriptc to 0.4.17
date: '2026-12-02T03:03:25Z'
status: superseded
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Six releases shipped after 0.4.11 (0.4.15 was a broken publish, fixed in 0.4.16). On clang 23.1.5 they add 24,576 bytes to each game's file (26 KB to 2048's text and data, 25 KB to wordgame's), in 12 KB steps at 0.4.13 and 0.4.16; 0.4.12 and 0.4.14 change neither size. Their release notes are mostly http, tls, fs and stream parity and speed, with nothing these games call for. Measurements are in TASK-2.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Take the upgrade and raise wordgame's budget one step to 640 KB; 2048 stays within 512 KB. Both games stay fully static and pass every test unchanged, and falling further behind a compiler that releases every few days only makes the next upgrade larger.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Dynamic-tier code costs about twice what it did on 0.4.11 (a tuple `.join` 345 KB, up from 171 KB), which the 64 KB budget step still catches. SIGPIPE is still ignored, so decision-28's listener stays. Revisit if: the runtime floor keeps growing about 25 KB per few releases, or 2048 crosses 512 KB on clang 23 (13 KB of headroom).
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Staying on 0.4.11.
<!-- SECTION:ALTERNATIVES:END -->

