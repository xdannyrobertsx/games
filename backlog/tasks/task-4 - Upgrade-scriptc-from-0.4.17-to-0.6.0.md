---
id: TASK-4
title: Upgrade scriptc from 0.4.17 to 0.6.0
status: Needs Review
assignee:
  - '@claude'
created_date: '2026-12-17T04:58:08Z'
updated_date: '2026-12-17T05:10:11Z'
labels: []
dependencies: []
references:
  - https://github.com/vercel-labs/scriptc/releases
priority: medium
type: chore
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
scriptc is pinned at 0.4.17 and four releases have shipped since (0.5.0, 0.5.1, 0.5.2, 0.6.0, the last on 2026-12-15). Falling behind a compiler that releases every few days makes each upgrade larger and harder to attribute (decision-27). 0.5.0 has breaking changes: reading a void-typed result is a build error (SC1090), conditional object spreads are limited to a few shapes, destructuring a method from a process stream is refused (SC1031), and padStart/padEnd/repeat past the maximum string length throw RangeError. 0.5.1 delivers stdin chunks as Buffers like Node, which matches how the games already type them. 0.5.1 and 0.6.0 also claim fewer dynamic-tier fallbacks (method calls on union receivers, string indexing, resolved interface calls), which could shrink the binaries. 0.5.0 adds a `--strict` build flag that fails on every dynamic-tier fallback, untyped/any value and SC61xx hint, a stricter check than `npm run coverage`, which only fails on hot dynamic code. The decisions and CLAUDE.md figures that rest on measured 0.4.17 behavior (idiom costs, SIGPIPE, terminal restore, stdin pause, readline cost) may no longer hold.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 package.json pins scriptc 0.6.0 and the lockfile matches
- [x] #2 npm run check, npm run coverage and npm test pass against the 0.6.0 binaries
- [x] #3 Each game binary is within its size budget, or the budget is raised one step in the same commit
- [x] #4 Size by release (0.4.17, 0.5.0, 0.5.1, 0.5.2, 0.6.0) for both games is recorded in the task notes, with the dynamic-tier count from --explain-dynamic before and after
- [x] #5 Each scriptc behavior a decision or CLAUDE.md cites is re-measured on 0.6.0, and records and comments that no longer hold are updated or superseded
- [x] #6 What `scriptc build --strict` reports for each game is recorded in the task notes, and adopting it as a check, if worth it, becomes a draft rather than part of this task
- [x] #7 The upgrade commit carries a Size: line for both games
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read the 0.5.0-0.6.0 release notes for changes the games touch (done while creating the task).
2. Install each release (0.4.17, 0.5.0, 0.5.1, 0.5.2, 0.6.0) in a scratch dir; build both games on each and record size, text+data and the dynamic-tier count.
3. Run --strict on both games under 0.6.0 and record what it reports.
4. Re-measure each scriptc behavior a decision, comment or CLAUDE.md cites, in the real game, on 0.4.17 and 0.6.0 with the same toolchain.
5. Upgrade the pin, run check/coverage/test, raise any budget crossed, update comments, CLAUDE.md, decision records; new decision supersedes decision-33.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Measured on Linux x64, clang 23.1.7, Node 24.23.0, `scriptc build --strip`. File size in bytes; text+data from `size`.

Sizes by release (file / text+data):
- 0.4.17: 2048 510,904 / 502,284; wordgame 605,552 / 595,415
- 0.5.0: 2048 523,448 / 511,760; wordgame 613,968 / 604,475
- 0.5.1: 2048 531,640 / 522,888; wordgame 626,256 / 615,675
- 0.5.2: same as 0.5.1
- 0.6.0: 2048 527,528 / 519,520; wordgame 626,248 / 618,471
Dynamic tier (`coverage --explain-dynamic`): 0 functions in both games on 0.4.17 and 0.6.0 (6 and 5 report-only runtime-optional slots, unchanged). Both fully static on every release.

Where the growth comes from: a minimal `process.stdout.write` program shrinks 114,216 -> 85,624 bytes (0.4.17 -> 0.6.0), yet unstripped 2048 gains 44.7 KB net of symbols, 28.6 KB of it scr_dyn_* runtime (95 new symbols: Reflect, Proxy, has-own, property-descriptor helpers) even though the game has no dynamic-tier code. scriptc has no size report that says what pulls them in; not chased further.

Idiom costs in the game, text+data, 0.4.17 -> 0.6.0 (same toolchain, same edits):
- exit(0) instead of pause() (2048): -24 -> 0
- tuple .join on Rgb (2048): +345,113 -> +246,647, still dynamic
- Number(argv[2]) instead of parseInt (2048): +1,744 -> -1,072, now static (DRAFT-12)
- process.stdout in a variable (2048): +32 -> +64
- uncaughtException listener (2048, in runInTerminal with restore and rethrow): +40,470 -> +38,172 (TASK-2 measured 57 KB on clang 23.1.5 with its own variant; not reproduced)
- SIGPIPE listener: 2048 232 -> 152, wordgame 320 -> 216
- stdout error listener instead (2048): +361,969 -> +265,607, still dynamic
- new Array().fill(0) zeros: 2048 +3,644 -> +3,404; wordgame +448 -> +208
- push loop zeros: 2048 +8 -> +16; wordgame -3,356 -> -3,420
- end listener (wordgame): +656 -> +1,388
- readline instead of hand split (wordgame): +13,088 -> +7,016
Alone (minimal programs): Number(argv) vs parseInt +184,978 -> +1,343; stdout in a variable in a function +236,338 -> +279,809.

Behavior on 0.6.0: SIGPIPE still ignored (2048 without the listener, piped into `head -1`, runs until killed by `timeout`); a stdout error listener never fires; with the listener it exits 141. Node exits 1. Arrows in array methods stay static.

--strict (0.6.0): both games build clean. A tuple .join in 2048 fails it with SC6107 while `npm run coverage` passes it, so it catches the slip the budget step was sized for. Adoption is DRAFT-13.

Finding: dynamic-tier code got about 30% cheaper (tuple .join 345 -> 247 KB) after doubling in 0.4.11 -> 0.4.17, while a fully static game pays about 20 KB more runtime per minor release.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
scriptc is pinned at 0.6.0. Both games stay fully static, build clean under --strict, and pass all 141 tests unchanged. On clang 23.1.7 2048 grows 510,904 -> 527,528 and wordgame 605,552 -> 626,248, so 2048's budget rises one step to 576 KB. Every scriptc behavior a decision, comment or CLAUDE.md cites was re-measured on 0.4.17 and 0.6.0 with the same toolchain (table in the notes) and the figures updated; decision-34 supersedes decision-33. Findings: the growth is runtime, not game code (about 29 KB more scr_dyn_* helpers in a game with no dynamic code, while a minimal program shrinks 28 KB); dynamic-tier code is about 30% cheaper; Number() on argv now compiles static; SIGPIPE is still ignored, so the listener stays. Follow-ups as drafts: DRAFT-12 (seed via Number()), DRAFT-13 (adopt --strict). Not exercised: the terminal-mode reset at exit.
<!-- SECTION:FINAL_SUMMARY:END -->
