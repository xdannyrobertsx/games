---
type: Playbook
title: Upgrade scriptc
description: The routine for moving the pinned scriptc version and recording what changed.
tags: [contributors, scriptc]
sources:
  - id: d16
    resource: ../../backlog/decisions/decision-16 - Pin-scriptc-to-an-exact-version.md
    title: decision-16, pin scriptc to an exact version
  - id: task4
    resource: ../../backlog/tasks/task-4 - Upgrade-scriptc-from-0.4.17-to-0.6.0.md
    title: TASK-4, the upgrade to 0.6.0
  - id: llms
    resource: https://scriptc.dev/llms.txt
    title: scriptc documentation for agents
generated: { by: anamnesis/0.3.0, at: "2026-12-17T05:57:16Z" }
---

# Upgrade scriptc

scriptc is pre-1.0 and releases every few days. It is pinned to an exact version in `package.json`, because
a release can change the binary size with no game code changed.[^d16] Upgrade it on purpose, as its own
piece of work, and don't fall far behind: a larger jump is harder to attribute.

When something about scriptc seems off, check its current docs at
[scriptc.dev/llms.txt](https://scriptc.dev/llms.txt) before assuming.[^llms] Release notes are on its
GitHub releases page.

## Steps

1. Compare the pinned version (`package.json`) with the latest (`npm view scriptc version`), and read the
   release notes in between for breaking changes and for anything the games touch.
2. Create a Backlog task for the upgrade (see [Workflow](workflow.md)).
3. Install each release in between into a scratch directory and build both games with each, recording file
   size, text plus data (`size`), and the dynamic-tier count from `scriptc coverage --explain-dynamic`. This
   shows which release moved the size.
4. Re-measure every scriptc cost or behavior that a decision record, a code comment or the docs cite (the
   table in [Binary size](binary-size.md), SIGPIPE handling, and so on), on the old and new versions with
   the same toolchain.
5. Pin the new version: `npm install --save-exact scriptc@<version>`.
6. Run `npm run check`, `npm run coverage`, `npm test` and `npm run build`. Raise any size budget the build
   crosses by one step.
7. Update every figure that changed: code comments, decision records, and these docs.
8. Record the upgrade as a decision that supersedes the previous upgrade's, and commit with a `Size:` line
   for both games.

TASK-4 is a complete example, with its measurements in its notes.[^task4]

[^d16]: decision-16
[^task4]: TASK-4
[^llms]: scriptc.dev/llms.txt
