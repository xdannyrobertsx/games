---
type: Reference
title: Playing without a terminal
description: What the games read and print when stdin or stdout is a pipe, and how they exit.
tags: [players, scripting]
sources:
  - id: wordgame
    resource: ../../src/wordgame/main.ts
    title: src/wordgame/main.ts · playLines
  - id: twenty48
    resource: ../../src/2048/main.ts
    title: src/2048/main.ts · playPiped
  - id: app
    resource: ../../src/tui/app.ts
    title: src/tui/app.ts · runInTerminal
  - id: render
    resource: ../../src/tui/render.ts
    title: src/tui/render.ts · plain
generated: { by: anamnesis/0.3.0, at: "2026-12-17T05:57:16Z" }
---

# Playing without a terminal

A game plays in the terminal only when both stdin and stdout are a terminal. Otherwise it reads its moves
from stdin and prints a board after each one, which makes it scriptable:

```sh
printf 'slate\ncrane\n' | bin/wordgame crane
printf '\033[A\033[D' | bin/2048 42
```

## What each game reads

- **wordgame** reads one guess per line, trimmed and lowercased. A refused guess prints the reason and
  doesn't use up a try.[^wordgame] A last line with no newline after it is not played.
- **2048** reads the bytes an arrow key sends (`ESC [ A` to `ESC [ D` for up, down, right, left) and ignores
  everything else.[^twenty48]

## What each game prints

The board, as lines of text, once at the start and again after each line (wordgame) or each chunk of input
(2048).[^wordgame][^twenty48] The text keeps its colors as SGR escape sequences, and trailing blanks are
trimmed.[^render] Boards are always the small layout, at a fixed width.

## When it stops

- When the game ends, input that follows is ignored and the game exits once it has printed the last board.
- If whoever reads stdout goes away (piped into `head`, say), the game exits at its next board instead of
  playing on.

## Exit status

| Status | When |
|---|---|
| 0 | the game ended, the player quit, or input ran out before the game ended |
| 1 | a refused secret word (wordgame) or seed (2048) |
| 141 | piped output that nobody reads any more |
| 143, 129 | in a terminal, the game was sent SIGTERM or SIGHUP; it gives the terminal back first[^app] |

When piped, SIGTERM and SIGHUP end the game the default way, with no handler of its own.

[^wordgame]: `src/wordgame/main.ts · playLines`
[^twenty48]: `src/2048/main.ts · playPiped`
[^render]: `src/tui/render.ts · plain`
[^app]: `src/tui/app.ts · runInTerminal`
