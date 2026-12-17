---
type: Reference
title: How a game runs
description: How a game hands its state and keys to src/tui, and how a frame reaches the terminal.
tags: [contributors, architecture]
sources:
  - id: app
    resource: ../../src/tui/app.ts
    title: src/tui/app.ts · App, runInTerminal
  - id: keys
    resource: ../../src/tui/keys.ts
    title: src/tui/keys.ts · keysIn
  - id: grid
    resource: ../../src/tui/grid.ts
    title: src/tui/grid.ts · Grid
  - id: render
    resource: ../../src/tui/render.ts
    title: src/tui/render.ts · diff, plain
  - id: wordgame
    resource: ../../src/wordgame/main.ts
    title: src/wordgame/main.ts
  - id: twenty48
    resource: ../../src/2048/main.ts
    title: src/2048/main.ts
generated: { by: anamnesis/0.3.0, at: "2026-12-17T05:57:16Z" }
---

# How a game runs

The design borrows from web development on purpose: the game describes the whole frame, a renderer diffs it
against what is showing like React reconciling the DOM, the layout switches at a height breakpoint like a
media query, and keys arrive as events named like the browser's `KeyboardEvent`.

## The pieces

| Module | Role |
|---|---|
| `src/<game>/game.ts` | the rules and state, with no terminal I/O |
| `src/<game>/screen.ts` | draws the state into a grid, and owns the game's palette and layouts |
| `src/<game>/main.ts` | reads the command line and picks terminal or piped play |
| `src/tui/app.ts` | runs a game in the terminal |
| `src/tui/keys.ts` | turns raw stdin bytes into key events |
| `src/tui/grid.ts` | the grid of cells a game draws into |
| `src/tui/render.ts` | turns grids into terminal output |
| `src/common/` | helpers more than one game uses (seeded randomness, arrays) |

## In a terminal

`main.ts` calls `runInTerminal` with an `App`: a palette and four handlers, the way a page passes props to a
component it mounts.[^app]

```ts
type App = {
  palette: string[];                    // an SGR sequence per style index the game draws with
  draw: (grid: Grid) => void;           // draw the whole frame into a cleared grid the terminal's size
  keydown: (event: KeyEvent) => void;   // KeyEvent is { key: string; ctrlKey: boolean }
  isOver: () => boolean;
  farewell: () => string;               // text left on the shell's screen at the end, or ""
};
```

`src/2048/main.ts` is the shortest complete example: it builds an `App` and a piped loop in about 70 lines.

1. `runInTerminal` switches stdin to raw mode and the terminal to the alternate screen, then returns; from
   there the game runs on stdin and signal events.
2. Each stdin chunk goes through the key decoder, which emits `{ key, ctrlKey }` events with browser names
   (`"a"`, `"Enter"`, `"Backspace"`, `"ArrowUp"`) and keeps its place when an escape sequence is split
   across chunks.[^keys] Ctrl+C and Ctrl+D quit; every other key goes to the game's `keydown`.
3. After the chunk, `runInTerminal` clears a grid the size of the terminal and calls the game's `draw`.
4. `diff` compares that grid with the one on screen and writes only the cells that changed, inside a
   synchronized-output frame.[^render] A resize starts again from an unknown screen, so the next frame
   redraws every cell.
5. Once `isOver()` is true, the next key exits, leaving the game's `farewell` text on the shell's screen.

A grid holds one UTF-16 character and one palette index per cell; wide characters are not
supported.[^grid] Palette entries are complete SGR sequences that start with a reset, so no style inherits
from the one before.

If a handler throws, the terminal is restored before the error crashes the game; SIGTERM and SIGHUP restore
it too.[^app]

## Piped

When stdin or stdout isn't a terminal, each game's `main.ts` runs its own loop instead: it reads lines
(wordgame) or key bytes (2048), and prints the small layout with `plain`, which writes a grid as styled lines
of text.[^wordgame][^twenty48] Both loops ignore input after the game ends, stop reading stdin so the process
can exit, and exit 141 on SIGPIPE, which scriptc otherwise ignores. What this looks like from outside is in
[Playing without a terminal](../play/piped.md).

The decisions behind these choices are in `backlog/decisions/` (decision-8, -10, -12, -19, -20, -23, -24,
-28), and each is named at the code it governs.

[^app]: `src/tui/app.ts · App, runInTerminal`
[^keys]: `src/tui/keys.ts · keysIn`
[^grid]: `src/tui/grid.ts · Grid`
[^render]: `src/tui/render.ts · diff, unknownScreen`
[^wordgame]: `src/wordgame/main.ts · playLines`
[^twenty48]: `src/2048/main.ts · playPiped`
