---
superseded_by: decision-36
updated_date: '2026-12-17T06:24:20Z'
id: decision-30
title: Track work with Backlog.md instead of GitHub Issues
date: '2026-12-02T02:37:20Z'
status: superseded
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Work was tracked in GitHub Issues on a project board (decided in f08ea50). Issues live outside the repo: they don't version with the code, and reading them needs `gh` and a network.

First raised in #38.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Track work with Backlog.md: tasks, drafts and decision records as Markdown under `backlog/`, run with `npx backlog` from a pinned dev dependency. Ideas and bugs are drafts; picked-up work is a task; a task moves to Done in its own pull request, so the status change merges with the code.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Loses `Closes #N`, the GitHub project board (now closed) and its auto-add. GitHub Issues stays open as the bug board for other people: an outside report worth keeping becomes a draft that links it, and the issue closes with a pointer. Revisit if: the backlog stops being read at session start, or outside reports outgrow being copied into drafts by hand.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Stay on GitHub Issues; git-bug, which stores issues as git objects and bridges to GitHub; a plain `TODO.md`.
<!-- SECTION:ALTERNATIVES:END -->

