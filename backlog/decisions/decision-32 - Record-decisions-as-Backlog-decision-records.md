---
id: decision-32
title: Record decisions as Backlog decision records
date: '2026-12-02T02:37:21Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Decisions were paragraphs in commit messages (`Decision:`, `Revisit if:`, `Supersedes:`), searched with `git log --grep`. With Backlog.md tracking work, a second decision log would split the record.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Each decision is a Backlog decision record, created in the commit that makes it; the commit names it on a `Decision: decision-<n>` line and the code comment names it too. The 29 decisions still in force were carried over from commit messages as decision-1 to decision-29.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Every live decision is listed with `npx backlog decision list`, with explicit status and supersession. Revisit if: records drift from the code comments that should name them.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Keep `Decision:` paragraphs in commits and not use Backlog's decision records.
<!-- SECTION:ALTERNATIVES:END -->

