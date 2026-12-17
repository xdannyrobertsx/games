---
id: DRAFT-13
title: 'tooling: fail the build on any dynamic-tier code with --strict'
status: Draft
assignee: []
created_date: '2026-12-17T05:08:36Z'
labels: []
dependencies: []
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
scriptc 0.5.0 added `scriptc build --strict`, which fails on every dynamic-tier fallback, untyped or `any` value, copying conversion, SC61xx hint and Node island, with a per-line `// scriptc-allow <code>` escape. `npm run coverage` (`--fail-on dynamic`) only fails when it judges the dynamic code hot. On 0.6.0 (TASK-4) both games build clean under --strict, and --strict does catch the known slip coverage lets through: a tuple `.join` in 2048 fails it with SC6107, while coverage passes it and the binary grows 247 KB. Open questions: whether to replace the coverage step or add --strict alongside it (in tools/games.ts or the build), what it costs in build time, and whether it is stable enough across scriptc releases to gate on.
<!-- SECTION:DESCRIPTION:END -->
