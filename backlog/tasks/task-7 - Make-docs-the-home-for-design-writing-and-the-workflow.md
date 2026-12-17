---
id: TASK-7
title: Make docs/ the home for design writing and the workflow
status: Done
assignee:
  - '@claude'
created_date: '2026-12-17T06:16:39Z'
updated_date: '2026-12-17T06:24:37Z'
labels: []
dependencies: []
priority: low
type: chore
ordinal: 7000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
With the docs/ bundle in place (TASK-6), two things were left open: CLAUDE.md sent longer design writing to Backlog docs, and its "Commit messages" and "Tracking work" sections repeated docs/develop/workflow.md, so the two would drift. danny decided that design writing goes in docs/ and that those CLAUDE.md sections become links to workflow.md.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 docs/develop/workflow.md says longer design writing goes in docs/, and nothing in CLAUDE.md or docs/ sends it to a Backlog doc
- [x] #2 CLAUDE.md "Commit messages" and "Tracking work" sections are links to docs/develop/workflow.md, and every rule they held is in workflow.md
- [x] #3 A decision record states where design writing goes
- [x] #4 The anamnesis bundle check passes with no errors or warnings
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Record decision-35 (design writing goes in docs/).
2. Move every rule from CLAUDE.md "Commit messages" and "Tracking work" into docs/develop/workflow.md, then reduce both sections to links.
3. Run the bundle check.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rules that were only in CLAUDE.md and now live in workflow.md: auto_commit off, remote origin, read "backlog" as "npx backlog", start a session with task list and gh issue list, the GitHub Issues to draft routine, plan per the execution guide, what Needs Review means, no "this commit", no Decision: line without a decision, decisions 1-29 provenance, all-future-work decisions also go in CLAUDE.md. Bundle check: 12 concept files, 0 errors, 0 warnings.

Added at danny's request in the same PR: decision-36 supersedes decision-30, making the Done commit the last commit of the work's own pull request (one merge per task); workflow.md step 6 updated. Bundle check: 0 errors, 0 warnings.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Longer design writing now goes in docs/ (decision-35). CLAUDE.md's "Commit messages" and "Tracking work" sections are links to docs/develop/workflow.md, which now holds every rule they had, including the ones that were only in CLAUDE.md. Bundle check passes with no errors or warnings; no code changed.
<!-- SECTION:FINAL_SUMMARY:END -->
