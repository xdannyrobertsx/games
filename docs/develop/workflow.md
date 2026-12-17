---
type: Playbook
title: Workflow
description: Tasks, branches, pull requests, commit messages and decision records.
tags: [contributors, process]
sources:
  - id: d36
    resource: ../../backlog/decisions/decision-36 - Track-work-with-Backlog.md-Done-lands-with-the-work.md
    title: decision-36, track work with Backlog.md; Done lands with the work
  - id: d32
    resource: ../../backlog/decisions/decision-32 - Record-decisions-as-Backlog-decision-records.md
    title: decision-32, record decisions as Backlog decision records
  - id: d35
    resource: ../../backlog/decisions/decision-35 - Longer-design-writing-goes-in-docs.md
    title: decision-35, longer design writing goes in docs/
  - id: config
    resource: ../../backlog/config.yml
    title: backlog/config.yml
generated: { by: anamnesis/0.3.0, at: "2026-12-17T06:24:28Z" }
---

# Workflow

Work is tracked with Backlog.md (`backlog.md` on npm): tasks, drafts and decision records
are Markdown files under `backlog/`, versioned with the code and committed with the work they
describe.[^d36] Backlog never commits on its own (`auto_commit` is off), so its files go in the commit of the
work they describe. The git remote is named `origin`.

## Running Backlog

It is a pinned dev dependency, so run it as `npx backlog` after `npm ci` (or `npx --no-install backlog`,
since plain `npx` would fetch an unrelated package named `backlog` when `node_modules` is missing).
Backlog's own instructions say `backlog`; read that as `npx backlog`. Edit tasks, drafts and decisions only
through the CLI, never by hand.

- Start a session with `npx backlog task list --plain` and `gh issue list`, and pick from open work.
  `npx backlog board` shows the board.
- Drafts hold what isn't committed to yet, such as game ideas and bugs. Picking one up promotes it:
  `npx backlog draft promote <id>`.

## GitHub Issues

Issues are the bug board for people outside the project; the project's own work isn't tracked there. Turn a
new issue worth keeping into a draft that links it (`--ref`), and close the issue with a comment naming the
draft.

## A piece of work, start to finish

1. **Task first.** Every piece of work has a task before it starts. Its description says what and why; its
   acceptance criteria name an observable result. Set `--priority` and `--type`. Something new that comes up
   mid-task becomes a draft, not more scope.
2. **Plan.** Once work starts, the plan goes in the task, as Backlog's execution guide describes. For a new
   game or a feature with real design options, the maintainer (danny) reviews the plan before code is written; bugs, small changes, size budgets, docs
   and tooling go straight to work.
3. **Branch.** Work happens on a branch named `<task id>-<short-slug>`, e.g. `task-12-router-setup`.
4. **Notes.** Measurements, findings and progress go in the task's notes (`--append-notes`), not ad-hoc
   notes files. Longer design writing goes in [these docs](../index.md), as a page in the format the others
   use (frontmatter with a `type`, `title`, `description`, `sources` and `generated`) and a line in its
   section's index.[^d35]
5. **Pull request.** The work lands through a pull request; opening it moves the task to Needs Review.
6. **Done.** Once the maintainer approves, the pull request's last commit moves the task to Done, so one merge
   lands the work and its status together.[^d36]

Statuses are To Do, In Progress, Needs Review (the work exists and waits on the maintainer's verdict) and
Done.[^config]

## Commit messages

Short by default:

```text
<area>: <imperative summary, under 60 chars>

<What changed, only what the subject and diff don't make obvious. 1-3 lines, or omit.>

Decision: decision-<n> <title>   (one line per record this commit adds or supersedes)
Size: <before> -> <after> stripped   (whenever the binary size changes)
```

- `area` is a directory in `src/` (`wordgame`, `2048`, `tui`, `common`), or `tooling` or `docs`.
- Wrap the body at 72 columns. Don't restate the diff, list files, or say "this commit".
- A commit with no decision gets no `Decision:` line.

## Decision records

A decision is always written down, as a Backlog decision record added in the same commit as the code it
governs.[^d32] The comment at that code states the decision's current state and names its record
(`decision-12`); the commit's `Decision:` line ties the record to when it changed.

- Create one with `npx backlog decision create "<the choice>" -s accepted`, filling `--context` (why it came
  up), `--decision` (the choice and why), `--alternatives` (the rejected option, if there was a real one) and
  `--consequences` (starting with `Revisit if:`).
- Decisions 1-29 were carried over from commit messages; older commits still hold their reasoning in
  `Decision:` paragraphs.
- A decision that should govern all future work also belongs in `.claude/CLAUDE.md`.
- To change a decision, create the new record, mark the old one with
  `npx backlog decision edit decision-<old> --superseded-by decision-<new> -s superseded`, and update the
  code comment in the same commit.

[^d36]: decision-36
[^d32]: decision-32
[^d35]: decision-35
[^config]: `backlog/config.yml · statuses`
