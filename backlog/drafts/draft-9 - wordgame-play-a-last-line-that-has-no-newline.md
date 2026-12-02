---
id: DRAFT-9
title: 'wordgame: play a last line that has no newline'
status: Draft
assignee: []
created_date: '2026-12-02T02:39:37Z'
updated_date: '2026-12-02T03:03:44Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/36
priority: low
type: enhancement
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
With piped input, wordgame never plays a final line that doesn't end in a newline: `printf 'crane' | bin/wordgame crane` shows the opening frame and exits without guessing. decision-11 chose this because an `'end'` listener to flush the last line cost 4 KB of binary. On scriptc 0.4.11 it cost 640 bytes (measured in #34), and 664 on 0.4.17 (TASK-2), so the reason no longer holds, and dropping input silently is surprising for anything that pipes a word in without a trailing newline.

Migrated from GitHub issue #36.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 printf 'crane' | bin/wordgame crane plays the guess
- [ ] #2 A test against the binary covers it
- [ ] #3 The comment in src/wordgame/main.ts no longer cites the 4 KB cost, and decision-11 is superseded
<!-- AC:END -->
