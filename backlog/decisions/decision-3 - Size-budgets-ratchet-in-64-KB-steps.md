---
updated_date: '2026-12-17T05:09:38Z'
id: decision-3
title: Size budgets ratchet in 64 KB steps
date: '2026-12-02T02:35:43Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Each game's `main.test.ts` enforces a size budget. A 16 KB step was finer than the tens of KB between toolchains (#30) and tripped on compiler releases, while the slips worth catching (a call falling to the dynamic tier) cost 150 KB or more: about 345 KB on scriptc 0.4.17 and 247 KB on 0.6.0.

First recorded in commit 06a2d7e.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Budgets ratchet in 64 KB steps (2048 at 576 KB since the scriptc 0.6.0 upgrade, decision-34; wordgame at 640 KB since the 0.4.17 upgrade, decision-33). A change that crosses one raises it one step in the same commit. The `Size:` line in commits keeps the fine-grained record.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: A costly change lands unnoticed inside one step.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
16 KB steps; no budget at all.
<!-- SECTION:ALTERNATIVES:END -->

