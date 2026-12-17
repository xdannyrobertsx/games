---
type: Reference
title: Testing
description: How the unit, binary and terminal tests check the compiled games against Node.
tags: [contributors, testing]
sources:
  - id: test2048
    resource: ../../src/2048/main.test.ts
    title: src/2048/main.test.ts
  - id: testword
    resource: ../../src/wordgame/main.test.ts
    title: src/wordgame/main.test.ts
  - id: terminal
    resource: ../../tools/terminal.ts
    title: tools/terminal.ts · playInTerminal, endOfPiped, lastFrame
generated: { by: anamnesis/0.3.0, at: "2026-12-17T05:57:16Z" }
---

# Testing

`npm test` runs every `src/**/*.test.ts` with `node:test`. Tests run under Node; the games they check run as
scriptc binaries, because Node accepts code that scriptc can't compile.

## Kinds of test

- **Unit tests** (`game.test.ts`, `score.test.ts`, `keys.test.ts`, ...) call game and tui code directly
  under Node.
- **Binary tests** (`main.test.ts`) build the game with `npm run build -- <game>` and play `bin/<game>`
  through pipes.[^test2048] The strongest of them replays the same input through the binary and through the
  same game code under Node, and requires the printed boards to match exactly: that one check covers seeded
  tiles, rules and rendering at once. wordgame does the same for the daily word, in time zones 26 hours
  apart.[^testword]
- **Terminal tests** (the "in a terminal" suites in `main.test.ts`) play the binary on a real
  pseudo-terminal and read back the last frame it drew.[^terminal] They need util-linux `script` and are
  skipped without it; see [Development setup](setup.md#the-terminal-tests).
- **Piped endings** use pipes the test keeps open, to check that a game exits when it ends even though
  stdin stays open, and exits 141 when nobody reads its output.[^terminal]

## Size budgets

Each `main.test.ts` also fails when its binary outgrows the game's size budget; see
[Binary size](binary-size.md).

## Waiting without guessing

The terminal helper waits for the game rather than sleeping: it sends the keys once the first frame is
drawn, then Ctrl+C once a frame after them is drawn and the game has been quiet for 100 ms. So keys given to
it must change the screen.[^terminal]

[^test2048]: `src/2048/main.test.ts`
[^testword]: `src/wordgame/main.test.ts`, the daily-word suite
[^terminal]: `tools/terminal.ts · playInTerminal, endOfPiped`
