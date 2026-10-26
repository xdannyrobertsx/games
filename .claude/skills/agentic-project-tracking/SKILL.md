---
name: agentic-project-tracking
description: Create, update, and read projects and their tasks under this repo's projects/ folder — plain markdown + frontmatter, viewed as a live kanban board through projects/kanban.html. Use when asked what's left on a project, to pick up work from an earlier session, to start or close a task, to break a project into tasks, to change a task's status, or to show the board.
metadata:
  beta: true
  version: "0.1"
---

# Agentic project tracking

A project is a folder of markdown files. Agents read and write the files;
`projects/kanban.html` renders them as a kanban board. No app owns the format —
this skill does.

## Layout

```
projects/
  kanban.html               # the board: all projects, plus one view per project
  serve.ts                  # serves the board: node projects/serve.ts
  <project>/
    <project>.md            # project note
    _tasks/
      <task-slug>.md        # one file per task
```

A task belongs to a project by living in its `_tasks/` folder. There is no id
and no cross-reference to keep in sync.

Task slugs are unique across `projects/`, so a slug in `dependencies` names
exactly one task. Check before creating one:
`find projects -path '*/_tasks/<task-slug>.md'`.

## Project note

```markdown
---
title: "<project>"
description: "<one line>"
---

<what the project is for>

**Done when:** <the end state, stated before work starts>

## Tasks

- [<task title>](_tasks/<task-slug>.md)
```

The task list is links only, with no checkboxes. Status lives in each task file
and nowhere else.

### Creating a project

1. Create `projects/<project>/<project>.md` from the template above.
2. Create its tasks in `projects/<project>/_tasks/`.

The board finds the new folder on its own; there is nothing to register.

## Task note

```markdown
---
title: "<task title>"
status: todo
priority: high
dependencies: [<task-slug>, <task-slug>]
---

<what this task does and what done means for it>
```

| Field          | Required | Values                                                          |
| -------------- | -------- | --------------------------------------------------------------- |
| `title`        | yes      | quoted string; the board shows it as the task's link            |
| `status`       | yes      | `todo`, `in-progress`, `blocked`, `review`, `done`, `cancelled` |
| `priority`     | yes      | `critical`, `high`, `medium`, `low`                             |
| `dependencies` | no       | slugs of tasks that must finish first; omit when there are none |

`done` and `cancelled` close a task. A project is closed when every task is
closed.

Write lists inline, as above. Read both inline lists and `- item` lines, since a
person may write either.

As work happens, append to the task body: what was done, the commits, and the
verdict. Dates come from git; don't add date fields. The body is also where
screenshots and diagrams go — anything git can't hold.

## The board

`projects/kanban.html` is a single page with no build step. `projects/serve.ts`
serves it using only Node's built-in modules, so nothing is installed or
downloaded (it needs Node 24 or later, which runs `.ts` files directly). The
page reads every project's note and `_tasks/*.md` from the server's
`/tasks.json` in one request and shows them as plain HTML tables. It is a
display of information only: no CSS, no branding, no external scripts. Keep it
that way.
It shows:

- **All projects**: every project's tasks in `todo`, `in-progress`, `blocked`,
  `review` and `done` columns, each header with its task count. A task is its
  title, linked to its file, then its priority and project. `cancelled`
  deliberately has no column.
- **One board per project**, named after the project folder, in alphabetical
  order.
- **Off-vocabulary**: a table of tasks whose `status` or `priority` is missing
  or not in the tables above. It appears only when there are any.

To show the board, start the server in the background and give the person the
link:

```bash
node projects/serve.ts
```

The board is at `http://127.0.0.1:3000/kanban`. It re-reads the files every 3
seconds, so a status change shows up without a reload. Opened straight from
disk, the page can't read the files and shows the command above instead.

If `projects/kanban.html` or `projects/serve.ts` doesn't exist, copy it from
[references/kanban.html](references/kanban.html) or
[references/serve.ts](references/serve.ts). Those copies are starting
templates ONLY. Make changes in `projects/`, not here.

A task with an off-vocabulary `status` has no column, so it disappears from
every board and shows only in the Off-vocabulary table. **If you add or rename a
status or priority, change both in the same edit:** the table above, and
`COLUMNS`, `STATUSES` or `PRIORITIES` in the project's `kanban.html`.

Within a column, tasks are sorted by priority: `critical`, `high`, `medium`,
then `low`.
