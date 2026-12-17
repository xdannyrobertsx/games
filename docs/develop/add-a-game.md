---
type: Playbook
title: Add a game
description: Steps for adding a new game directory that the tooling picks up.
tags: [contributors]
sources:
  - id: games
    resource: ../../tools/games.ts
    title: tools/games.ts · GAMES
  - id: app
    resource: ../../src/tui/app.ts
    title: src/tui/app.ts · App, runInTerminal
  - id: test2048
    resource: ../../src/2048/main.test.ts
    title: src/2048/main.test.ts
generated: { by: anamnesis/0.3.0, at: "2026-12-17T05:57:16Z" }
---

# Add a game

A game is any directory `src/<game>/` that holds a `main.ts`. The tooling finds it by that alone, so
`npm run build`, `coverage` and `dev` take it with no change to `package.json` or `tools/`.[^games]

New work starts as a Backlog task, and a new game's plan is reviewed before code is written; see
[Workflow](workflow.md).

## Steps

1. Create `src/<game>/main.ts`.
2. Split it the way the existing games are split (see [How a game runs](how-a-game-runs.md)): rules in
   `game.ts` with no terminal I/O, drawing in `screen.ts`, and `main.ts` choosing between terminal and piped
   play.
3. For terminal play, pass `runInTerminal` an `App`: a palette and the `draw`, `keydown`, `isOver` and
   `farewell` handlers.[^app] Use `OVER_HINT` from `src/tui/app.ts` as the hint once the game is over.
4. For piped play, follow 2048's `playPiped` or wordgame's `playLines`.
5. Add tests (see [Testing](testing.md)). Both existing games have a `main.test.ts` that builds the binary,
   checks it against Node, and enforces a size budget.[^test2048] The budget is a constant such as
   `const SIZE_BUDGET = 9 * 64 * 1024;`, set to the next 64 KiB step above the binary's size; see
   [Binary size](binary-size.md).
6. Run `npm run check`, `npm test`, `npm run coverage` and `npm run build`, and note the binary size.

## Conventions the existing games follow

These are what both games do, not rules the tooling enforces:

- a piped mode that a test can replay exactly, which is what makes the binary-against-Node tests possible
- a size budget in `main.test.ts` that ratchets in 64 KB steps (see [Binary size](binary-size.md))
- full static compilation: `npm run coverage` passes
- code fully typed, with no npm dependencies

[^games]: `tools/games.ts · GAMES`
[^app]: `src/tui/app.ts · App`
[^test2048]: `src/2048/main.test.ts`
