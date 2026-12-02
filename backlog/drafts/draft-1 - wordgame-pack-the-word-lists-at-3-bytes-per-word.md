---
id: DRAFT-1
title: 'wordgame: pack the word lists at 3 bytes per word'
status: Draft
assignee: []
created_date: '2026-12-02T02:38:55Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/4
priority: low
type: enhancement
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Only needed if a feature would push wordgame over its size budget. 26^5 fits in 24 bits, so each word packs into 3 bytes: about 39 KB for both lists, against 65 KB as packed strings now (decision-4). Archive as not planned if the budget is never at risk.

Migrated from GitHub issue #4.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The lists are packed at 3 bytes per word
- [ ] #2 Lookups and the daily pick give the same results as before
- [ ] #3 The commit records the size saved
<!-- AC:END -->
