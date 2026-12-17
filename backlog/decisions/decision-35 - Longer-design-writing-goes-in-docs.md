---
id: decision-35
title: Longer design writing goes in docs/
date: '2026-12-17T06:16:51Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
CLAUDE.md sent longer design writing to Backlog docs (npx backlog doc create), written before the repo had a docs/ bundle. Since TASK-6, docs/ is the canonical home for how the games and the tooling work, and backlog/docs/ is empty. Two homes for the same kind of writing would split what a reader has to search.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Longer design writing goes in docs/, as a page in the bundle's format next to its siblings and linked from its index. Backlog keeps tasks, drafts and decision records; a task's notes keep its measurements and progress.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: design writing turns out to be mostly about work in progress rather than how things are, which Backlog docs tie to tasks more naturally.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Backlog docs (npx backlog doc create), the previous rule.
<!-- SECTION:ALTERNATIVES:END -->

