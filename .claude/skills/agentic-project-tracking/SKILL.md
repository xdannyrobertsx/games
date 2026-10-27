---
name: agentic-project-tracking
description: Create, update, and read projects and their tasks under this repo's projects/ folder — plain markdown + frontmatter. Use when asked what's left on a project, to pick up work from an earlier session, to start or close a task, to break a project into tasks, or to change a task's status.
metadata:
  beta: true
  version: "0.2"
---

# Agentic project tracking

A project is a folder of markdown files. Agents and people read and write the
files directly; there is no app, board, or server. This skill defines the format.

## Layout

```
projects/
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

To see what's open: `grep -r '^status:' projects/*/_tasks`.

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

To create a project, write `projects/<project>/<project>.md` from the template
above, then its tasks in `projects/<project>/_tasks/`.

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
| `title`        | yes      | quoted string                                                   |
| `status`       | yes      | `todo`, `in-progress`, `blocked`, `review`, `done`, `cancelled` |
| `priority`     | yes      | `critical`, `high`, `medium`, `low`                             |
| `dependencies` | no       | slugs of tasks that must finish first; omit when there are none |

`done` and `cancelled` close a task. A project is closed when every task is
closed. Pick up open work highest priority first, skipping tasks whose
dependencies aren't closed.

As work happens, append to the task body: what was done, the commits, and the
verdict. Dates come from git; don't add date fields. The body is also where
screenshots and diagrams go — anything git can't hold.
