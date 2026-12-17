---
type: Reference
title: Why
description: "Why these games exist: a love letter to JavaScript, kept honest by small binaries."
tags: [about]
sources:
  - id: readme
    resource: ../README.md
    title: the README's "why" section, by the maintainer
  - id: task4
    resource: ../backlog/tasks/task-4 - Upgrade-scriptc-from-0.4.17-to-0.6.0.md
    title: TASK-4, binary sizes on scriptc 0.6.0
generated: { by: anamnesis/0.3.0, at: "2026-12-17T06:07:50Z" }
---

# why

it's a love letter to JavaScript.

JavaScript started as the language of the web page, and it's easy to keep thinking of it that way.
but it grew up alongside Node into a language that can express just about anything,
and these games are here to show it in the place you'd least expect: a terminal, with no browser, no DOM and no canvas.

the fun part is that ideas from web development carry over.
the screen is redrawn the way React updates a page: the game describes the whole frame,
and the renderer diffs it against what's already showing and writes only the cells that changed.
the board picks a big or small layout from the terminal's height, like a media query.
keypresses arrive as events with the browser's own key names, like `"ArrowUp"`: they update the game's state,
then the screen redraws.
if you came to programming through the web, the code should feel familiar.

TypeScript is JavaScript with types: Node strips them to run the code, and scriptc uses them to compile it to native code.
small binaries are the constraint that keeps this honest. the wordgame binary is about 626 KB
(65 KB of that is the word lists) and 2048 about 528 KB.[^task4]
writing a game in JavaScript shouldn't mean shipping a hundred megabytes.

[^task4]: TASK-4 notes, stripped binaries on scriptc 0.6.0 and clang 23
