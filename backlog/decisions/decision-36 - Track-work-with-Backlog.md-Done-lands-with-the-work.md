---
id: decision-36
title: Track work with Backlog.md; Done lands with the work
date: '2026-12-17T06:24:19Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
decision-30 moved tracking from GitHub Issues to Backlog.md and said a task "moves to Done in its own pull request, so the status change merges with the code". That phrase was read two ways: as the task's own pull request (CLAUDE.md once said the branch's last commit), and as a separate pull request after the work merged, which TASK-4 to TASK-7 followed and which took two merges per task. danny wants one merge per task.

First raised in #38; the Done step settled in #44.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Track work with Backlog.md: tasks, drafts and decision records as Markdown under `backlog/`, run with `npx backlog` from a pinned dev dependency. Ideas and bugs are drafts; picked-up work is a task. Once danny approves a pull request, its last commit moves the task to Done, in that same pull request, so one merge lands the work and the status together.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Loses `Closes #N`, the GitHub project board (now closed) and its auto-add. GitHub Issues stays open as the bug board for other people: an outside report worth keeping becomes a draft that links it, and the issue closes with a pointer. A task is Done on main only through the merge that lands its work. Revisit if: the backlog stops being read at session start, outside reports outgrow being copied into drafts by hand, or approval and merge come apart (for example a merge queue), leaving no moment to add the Done commit.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
A separate pull request that moves the task to Done after the work merges (how decision-30 was read for TASK-4 to TASK-7), which costs a second merge per task. Stay on GitHub Issues; git-bug; a plain `TODO.md`.
<!-- SECTION:ALTERNATIVES:END -->

