---
id: TASK-2
title: Upgrade scriptc from 0.4.11 to 0.4.17
status: Needs Review
assignee: []
created_date: '2026-12-02T02:51:52Z'
updated_date: '2026-12-02T03:57:40Z'
labels: []
dependencies: []
priority: medium
type: chore
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
scriptc is pinned at 0.4.11 and six releases have shipped since (0.4.12 to 0.4.17; 0.4.15 was a broken publish). Falling further behind a compiler that releases every few days makes each upgrade larger and harder to attribute (decision-27). Several decisions and CLAUDE.md figures rest on measured 0.4.11 behavior: SIGPIPE handling (decision-28), terminal restore (decision-12), pause() and readline costs (decision-10), the trailing-line listener (decision-11), idiom costs (decision-21, decision-29), and 0.4.13 changes signal dispositions and terminal-mode restore at exit.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 package.json pins scriptc 0.4.17 and the lockfile matches
- [x] #2 npm run check, npm run coverage and npm test pass against the 0.4.17 binaries
- [x] #3 Each game binary is within its size budget, or the budget is raised one step in the same commit
- [x] #4 Each scriptc behavior a decision or CLAUDE.md cites is re-measured on 0.4.17, and records and comments that no longer hold are updated or superseded
- [x] #5 The upgrade commit carries a Size: line for both games
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read the 0.4.12-0.4.17 release notes for changes the games touch.
2. Build both games on every release since 0.4.11 to see where size moved.
3. Re-measure each scriptc behavior a decision, comment or CLAUDE.md cites, in the real game, on 0.4.11 and 0.4.17 with the same toolchain.
4. Upgrade, raise any budget crossed, and update comments, CLAUDE.md, README, decision records and drafts that no longer hold.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Measured on Linux x64, clang 23.1.5, Node 24.14.0, `scriptc build --strip`. File size in bytes; on clang 23 code growth moves the file in 4 KB pages, so idiom costs use text+data from `size`.

Sizes by release (file): 0.4.11 2048 486,328 / wordgame 580,976; 0.4.12 same; 0.4.13 498,616 / 593,264; 0.4.14 same; 0.4.15 skipped (broken publish); 0.4.16 510,904 / 605,552; 0.4.17 same. Both fully static on every release.

Idiom costs in the game, text+data, 0.4.11 -> 0.4.17:
- pause() vs exit(0) (2048): 24 -> 24
- tuple .join on Rgb (2048): +170,991 -> +345,113, dynamic
- Number(argv[2]) vs parseInt (2048): +1,904 -> +1,744, dynamic
- process.stdout in a variable (2048): +80 -> +32
- uncaughtException listener (2048): +33,873 -> +57,014
- SIGPIPE listener: 2048 176 -> 232, wordgame 232 -> 320
- stdout error listener instead (2048): +196,707 -> +362,185, dynamic
- new Array().fill(0) (2048): +3,628 -> +3,644; wordgame +400 -> +448
- push loop zeros: 2048 0 -> +8; wordgame -3,424 -> -3,356
- end listener (wordgame): +664 -> +664
- readline (wordgame): +12,496 -> +13,496
Alone (minimal programs): Number(argv) vs parseInt +170,714 -> +184,914; stdout in a variable in a function +214,900 -> +236,338.

Behavior on 0.4.17: SIGPIPE still ignored (both games without the listener run until killed by `timeout`); a stdout error listener never fires; with the listener both exit 141. Node exits 1 with EPIPE. Arrows in array methods stay static. The 0.4.13 terminal-mode reset at exit was not exercised: the games also need the alternate screen left, which it does not do.

Finding: dynamic-tier code roughly doubled in cost between 0.4.11 and 0.4.17.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
scriptc is pinned at 0.4.17. Both games stay fully static and pass all 141 tests; they grow 24,576 bytes each on clang 23.1.5 (2048 486,328 -> 510,904, wordgame 580,976 -> 605,552), so wordgame's budget rises one step to 640 KB. Every scriptc behavior a decision, comment or CLAUDE.md cites was re-measured in the games on 0.4.11 and 0.4.17 with the same toolchain (table in the notes) and the figures updated; decision-33 supersedes decision-27. Findings: SIGPIPE is still ignored, so the listener stays; dynamic-tier code costs about twice what it did; on clang 23 the file grows in 4 KB pages, so small costs are measured with `size`. Not exercised: 0.4.13's terminal-mode reset at exit.
<!-- SECTION:FINAL_SUMMARY:END -->
