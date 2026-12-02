---
id: decision-1
title: Run tooling on Node 24 and npm, not Bun
date: '2026-12-02T02:35:42Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
The project started on Bun. scriptc needs Node 24 to install anyway, and it implements Node's APIs, not Bun's.

First recorded in commit 34611c7.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Node 24 and npm run the dev loop and tests. One runtime that matches the binary beats two. The version is pinned in `.nvmrc` (read by mise with `idiomatic_version_file_enable_tools`).
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: scriptc stops needing Node, or adds Bun API support.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Keep Bun for the dev loop alongside Node for installing scriptc.
<!-- SECTION:ALTERNATIVES:END -->

