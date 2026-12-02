---
id: DRAFT-11
title: 'tooling: move from Node 24 to Node 26 LTS'
status: Draft
assignee: []
created_date: '2026-12-02T03:57:31Z'
labels: []
dependencies: []
priority: low
type: chore
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Node 26 became LTS (Lithium); the project pins Node 24 in `.nvmrc`, `@types/node` follows it at `^24`, and CLAUDE.md and decision-1 name Node 24. scriptc needs Node 24 or later to install, so 26 should work, but the move changes the type definitions the games compile against and is worth doing on purpose rather than as a patch bump.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 scriptc installs and builds both games under Node 26
- [ ] #2 .nvmrc, @types/node, CLAUDE.md and decision-1 name Node 26
- [ ] #3 npm run check, npm run coverage and npm test pass, and the commit records any size change
<!-- AC:END -->
