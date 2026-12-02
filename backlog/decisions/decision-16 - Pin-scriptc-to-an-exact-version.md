---
id: decision-16
title: Pin scriptc to an exact version
date: '2026-12-02T02:35:50Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
A scriptc release can move the binary size with no game code changed, which the size budget would blame on the wrong commit.

First recorded in commit 81f8606.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Pin scriptc to an exact version in `package.json` rather than a range. Upgrade it on purpose, in its own commit with a `Size:` line.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: scriptc reaches 1.0 and keeps its output stable across patch releases.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
A caret range such as `^0.4.4`.
<!-- SECTION:ALTERNATIVES:END -->

