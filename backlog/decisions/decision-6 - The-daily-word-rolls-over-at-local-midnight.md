---
id: decision-6
title: The daily word rolls over at local midnight
date: '2026-12-02T02:35:45Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
A daily word needs a day boundary.

First recorded in commit 483e4f5.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Days roll over at local midnight, not UTC.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Players in different time zones need the same word at the same moment.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
UTC midnight, the same moment everywhere.
<!-- SECTION:ALTERNATIVES:END -->

