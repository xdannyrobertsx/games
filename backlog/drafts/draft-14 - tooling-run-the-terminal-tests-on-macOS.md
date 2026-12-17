---
id: DRAFT-14
title: 'tooling: run the terminal tests on macOS'
status: Draft
assignee: []
created_date: '2026-12-17T05:57:18Z'
labels: []
dependencies: []
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The terminal tests (the "in a terminal" suites in each main.test.ts, and npm run preview) run the binary under util-linux `script` (tools/terminal.ts · hasScript). macOS ships BSD `script`, which takes other arguments, so on a Mac those suites are skipped and preview refuses to run. danny wants macOS supported (TASK-6). Options to weigh: support BSD script's arguments, or open a pseudo-terminal another way that needs no npm dependency.
<!-- SECTION:DESCRIPTION:END -->
