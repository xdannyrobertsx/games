---
id: decision-9
title: Plain numbers and lookups, not classes, for marks and styles
date: '2026-12-02T02:35:46Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Marks and styles could be modeled as classes with polymorphic behavior.

First recorded in commit bcf1c43.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Use plain numbers and small lookup tables. They are simpler and cost less binary size.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Marks grow behavior beyond comparison.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Classes and polymorphism.
<!-- SECTION:ALTERNATIVES:END -->

