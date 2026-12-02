---
id: decision-17
title: Favor the interesting choice where Claude and an expert agree
date: '2026-12-02T02:35:51Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Without guidance, open choices (which work, which technique, how far to measure) fall back to the safest option.

First recorded in commit 5a8021c.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
When there is room to choose, favor what Claude finds most interesting, checked against what an expert engineer would. The overlap is the default. Interesting means a measurable question, not novelty.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Interesting choices start crowding out work that has to get done.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
<!-- SECTION:ALTERNATIVES:END -->

