---
id: decision-34
title: Upgrade scriptc to 0.6.0
date: '2026-12-17T05:09:05Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Four releases shipped after 0.4.17 (0.5.0, 0.5.1, 0.5.2, 0.6.0). On clang 23.1.7 they grow 2048 from 510,904 to 527,528 bytes and wordgame from 605,552 to 626,248 (text and data +17 KB and +23 KB), mostly at 0.5.0 and 0.5.1; 0.5.2 changes neither, and 0.6.0 shrinks 2048 by 3 KB. Neither game has any dynamic-tier code on either version, yet 0.6.0 links about 29 KB more of the dynamic runtime (95 new scr_dyn_* symbols: Reflect, Proxy, has-own and property-descriptor helpers) into 2048, while a minimal program shrinks from 114 KB to 86 KB. The 0.5.0 breaking changes (void-result reads, conditional spreads, destructured stream methods) touch nothing in the games. Measurements are in TASK-4.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Take the upgrade and raise 2048's budget one step to 576 KB; wordgame stays within 640 KB. Both games stay fully static, build clean under the new --strict flag and pass every test unchanged, and dynamic-tier code got about 30% cheaper (a tuple .join 247 KB, down from 345 KB).
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: the runtime a fully static game links keeps growing faster than its code (about 20 KB per minor release here), or wordgame crosses 640 KB on clang 23 (29 KB of headroom). Number() on an argv element now compiles static (DRAFT-12), and --strict could replace the coverage check (DRAFT-13). SIGPIPE is still ignored, so decision-28's listener stays.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Staying on 0.4.17.
<!-- SECTION:ALTERNATIVES:END -->

