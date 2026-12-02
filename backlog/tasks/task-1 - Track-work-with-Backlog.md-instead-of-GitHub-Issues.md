---
id: TASK-1
title: Track work with Backlog.md instead of GitHub Issues
status: Needs Review
assignee: []
created_date: '2026-12-02T02:37:29Z'
updated_date: '2026-12-02T02:45:43Z'
labels: []
dependencies: []
references:
  - https://github.com/xdannyrobertsx/games/issues/38
priority: medium
type: chore
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Ideas and bugs lived in GitHub Issues, outside the repo: they did not version with the code and needed `gh` and a network to read. OpenSpec, set up to plan picked-up work, never planned a change. Started as GitHub issue #38 on branch 38-backlog-md.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 CLAUDE.md describes tracking work, ideas and decisions with Backlog.md, run through npx, and no longer mentions GitHub Issues or OpenSpec
- [x] #2 OpenSpec, its skills and its dev dependency are removed
- [x] #3 Decisions still in force from commit messages exist as Backlog decision records
- [x] #4 Open GitHub issues exist as Backlog drafts or tasks
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Open GitHub issues #4, #17-#23, #36, #37 moved to DRAFT-1..DRAFT-10 and closed on GitHub as not planned with a pointer comment; #38 closed pointing here. Bodies updated where facts had changed: issue refs between drafts now use draft IDs, #16 is noted as done, mulberry32 is noted as already shared, 'Decision: block' became 'record a decision', and the stale 164 KB pause() figure is gone.

After review: danny closed the project board and kept GitHub Issues as a bug board for other people. CLAUDE.md now says to check gh issue list at session start and turn reports into drafts; decision-30's consequences say the same. AC #1's 'no longer mentions GitHub Issues' holds for the project's own work.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Work is now tracked with Backlog.md in `backlog/`, run through `npx backlog` from a pinned dev dependency. CLAUDE.md's Tracking work and Commit messages sections describe drafts for ideas, tasks for picked-up work, a Needs Review status, `task-<n>-slug` branches, and decisions as Backlog records named by a `Decision: decision-<n>` line in the commit. OpenSpec, its skills and its dev dependency are removed; it had never planned a change. The 29 decisions still in force were carried over from commit messages (decision-1..29), plus decision-30..32 for this change. The ten open GitHub issues are DRAFT-1..10 and are closed on GitHub, as is #38.

Verified: CLAUDE.md has no mention of OpenSpec or GitHub Issues; `openspec/` and the openspec skills are gone and package.json no longer lists it; `npx backlog decision list` shows 32 records; `npm run check` passes. No game code changed. Risk: a backlog.md upgrade may rewrite the generated CLAUDE.md block back to bare `backlog` commands.
<!-- SECTION:FINAL_SUMMARY:END -->
