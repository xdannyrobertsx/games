---
id: DRAFT-12
title: '2048: read the seed with Number() instead of parseInt'
status: Draft
assignee: []
created_date: '2026-12-17T05:08:12Z'
labels: []
dependencies: []
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
src/2048/main.ts reads the seed with parseInt because scriptc 0.4.17 ran `Number(process.argv[2])` in its dynamic tier (decision-21; about 185 KB alone, 1.7 KB in 2048). On scriptc 0.6.0 (TASK-4) Number() on an argv element compiles statically and is 1,072 bytes of text and data smaller than parseInt in 2048 (about 1.3 KB more than parseInt in a minimal program), so the idiomatic form now also wins on size. decision-25 still requires the seed to read back exactly as typed, which holds with either parser; the seed tests should cover "1e3", " 5", "" and "0x10".
<!-- SECTION:DESCRIPTION:END -->
