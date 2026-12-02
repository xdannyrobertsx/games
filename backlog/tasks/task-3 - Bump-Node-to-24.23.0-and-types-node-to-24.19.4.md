---
id: TASK-3
title: Bump Node to 24.23.0 and @types/node to 24.19.4
status: Needs Review
assignee: []
created_date: '2026-12-02T03:57:30Z'
updated_date: '2026-12-02T03:57:40Z'
labels: []
dependencies: []
priority: low
type: chore
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
`.nvmrc` pinned Node 24.14.0, fourteen releases behind the Node 24 LTS line, including five security releases (24.14.1, 24.17.0, 24.18.1, 24.22.1, 24.22.3). `@types/node` had a patch release inside its `^24` range. Node only runs the dev loop, tests and scriptc's install, so the binaries should not change.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 .nvmrc pins 24.23.0 and the lockfile resolves @types/node 24.19.4
- [x] #2 npm run check, npm run coverage and npm test pass under Node 24.23.0
- [x] #3 Both binaries are byte-identical in size to the build under 24.14.0
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Bumped .nvmrc to Node 24.23.0 (latest 24 LTS, 2026-11-30) and @types/node to 24.19.4. Under 24.23.0: check, coverage and all 141 tests pass, and the binaries stay 510,904 and 605,552 bytes. backlog.md (1.57.4) and TypeScript (7.0.2) are already the latest stable releases. Moving to Node 26, now LTS, is a major change kept for DRAFT-11.
<!-- SECTION:FINAL_SUMMARY:END -->
