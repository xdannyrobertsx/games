---
type: Reference
title: Binary size
description: Size budgets, how to measure a change, and what common idioms cost under scriptc.
tags: [contributors, size, scriptc]
sources:
  - id: task4
    resource: ../../backlog/tasks/task-4 - Upgrade-scriptc-from-0.4.17-to-0.6.0.md
    title: TASK-4 notes, measured with scriptc 0.6.0 and clang 23.1.7
  - id: budgets
    resource: ../../src/2048/main.test.ts
    title: src/2048/main.test.ts · SIZE_BUDGET (and src/wordgame/main.test.ts)
  - id: d3
    resource: ../../backlog/decisions/decision-3 - Size-budgets-ratchet-in-64-KB-steps.md
    title: decision-3, size budgets ratchet in 64 KB steps
  - id: games
    resource: ../../tools/games.ts
    title: tools/games.ts · coverage
generated: { by: anamnesis/0.3.0, at: "2026-12-17T06:07:50Z" }
---

# Binary size

Small binaries are the constraint that keeps the project fair, not its purpose: writing a game in JavaScript
shouldn't mean shipping a hundred megabytes (see [Why](../why.md)). Weigh size whenever you add code.

## Where the games stand

Stripped, on clang 23 with scriptc 0.6.0 (KB here means 1,024 bytes):[^task4]

| Game | Size | Budget |
|---|---|---|
| wordgame | 626,248 bytes (about 65 KB of it the word lists) | 640 KB |
| 2048 | 527,528 bytes | 576 KB |

clang 18 builds tens of KB smaller. Most of each binary is scriptc's runtime, not game code: a minimal
program is about 86 KB.

## Budgets

Each game's `main.test.ts` fails when its binary passes the budget.[^budgets] Budgets ratchet in 64 KB
steps: wide enough to ignore toolchains and small scriptc releases, narrow enough to catch a call that falls
to the dynamic tier (about 247 KB). A change that crosses a budget raises it one step in the same commit, and
any change in size gets a `Size:` line in its commit message.[^d3]

## Measuring a change

- `npm run build -- <game>` prints the file size.
- On clang 23 the file grows in 4 KB pages, so measure a small change with `size bin/<game>` (text plus
  data) instead. On clang 18 it grows in 8-byte steps.
- Measure in the game itself: a minimal program pays for runtime a game has usually linked already.

## The dynamic tier

scriptc compiles typed code to native code. Untyped values, `any`, and some idioms fall to a slower dynamic
tier that also costs hundreds of KB the first time it is linked.

- `npm run coverage` fails only when it judges dynamic code hot (`--fail-on dynamic`).[^games]
- `scriptc coverage src/<game>/main.ts --explain-dynamic` names each dynamic piece; its `in dynamic tier`
  line counts them even when the headline says 100% static.
- `scriptc build src/<game>/main.ts --strict` fails on any dynamic code at all. Both games pass it.

## What idioms cost

Measured in the games on scriptc 0.6.0, as text plus data:[^task4]

| Idiom | Cost |
|---|---|
| a method call on a tuple type, even `.join` | about 247 KB (dynamic), so type such values as `number[]` |
| a `process.stdout` `'error'` listener | about 266 KB (dynamic), and it never fires |
| an `'uncaughtException'` listener | about 38 KB |
| `node:readline` instead of splitting lines by hand | about 7 KB |
| `new Array(n).fill(0)` instead of `Array.from` | about 3.4 KB in 2048 |
| an `'end'` listener on stdin | about 1.4 KB |
| `Number(process.argv[2])` instead of `parseInt` | about 1 KB smaller; static since 0.6.0 |
| holding `process.stdout` in a variable | under 100 bytes in a game, but about 280 KB in a minimal program |
| an arrow passed to an array method | the same as a top-level function |
| `process.stdin.pause()` | nothing, once a game reads stdin |

A new Node API can pull in tens of KB of runtime, so measure it with `npm run build` before keeping it.
These figures move with every scriptc release; [Upgrade scriptc](upgrade-scriptc.md) re-measures them.

[^task4]: TASK-4 implementation notes
[^budgets]: `src/*/main.test.ts · SIZE_BUDGET`
[^d3]: decision-3
[^games]: `tools/games.ts · coverage`
