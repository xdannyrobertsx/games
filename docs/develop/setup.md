---
type: Playbook
title: Development setup
description: "The dev loop: playing in Node, type checking, testing, coverage, building and previewing."
tags: [contributors, setup]
sources:
  - id: pkg
    resource: ../../package.json
    title: package.json · scripts
  - id: games
    resource: ../../tools/games.ts
    title: tools/games.ts
  - id: preview
    resource: ../../tools/preview.ts
    title: tools/preview.ts
  - id: terminal
    resource: ../../tools/terminal.ts
    title: tools/terminal.ts · hasScript
  - id: tsconfig
    resource: ../../tsconfig.json
    title: tsconfig.json
generated: { by: anamnesis/0.3.0, at: "2026-12-17T05:57:16Z" }
---

# Development setup

Start from [Install](../play/install.md): Node 24 from `.nvmrc`, clang, and `npm ci`. The games have no npm dependencies
but scriptc; the dev dependencies are TypeScript, Node's types and Backlog. Node runs the tooling and the tests.

## The loop

| Command | Does |
|---|---|
| `npm run dev -- <game> [args]` | plays a game under Node, e.g. `npm run dev -- 2048 42` |
| `npm run check` | type checks game code, tests and tools with `tsc` |
| `npm test` | runs every test; each game's binary tests build that game first |
| `npm run coverage` | fails unless each game compiles fully to native code |
| `npm run build` | builds each game's stripped binary into `bin/` and prints its size |
| `npm run preview -- <out.html> <keys> <command...>` | plays a binary in a terminal and writes its last frame as an HTML page |

The scripts are defined in `package.json`.[^pkg] `build` and `coverage` take game names to do fewer:
`npm run build -- 2048`.[^games] To run one test file, such as one game's binary tests, use
`node --test src/2048/main.test.ts`.

## Node runs it, the binary decides

Node runs the `.ts` files directly by stripping their types, so code uses only syntax Node can strip: no
enums, namespaces or constructor parameter properties. `tsc` refuses the rest
(`erasableSyntaxOnly`).[^tsconfig]

A game that works under `npm run dev` can still fail as a binary: scriptc implements only part of Node's
APIs, and some unsupported code builds and then throws when it runs. `npm test` exercises the real binary;
see [Testing](testing.md). `scriptc run` does not pass command-line arguments to the program (checked on
scriptc 0.6.0), so build and run `bin/<game>` instead.

## Preview

`npm run preview` is for checking a design by eye or by screenshot without a terminal at hand:[^preview]

```sh
npm run preview -- /tmp/frame.html 'about\rslate\r' bin/wordgame crane
```

The keys take `\r`, `\n`, `\e` and `\xNN` escapes, and must change the screen. `COLS` and `ROWS` set the
terminal size (default 60×32).

## The terminal tests

The tests that play a binary in a real terminal, and `npm run preview`, run it under util-linux
`script`.[^terminal] Without it the terminal suites are skipped ("needs util-linux script") and the rest of
the tests still run. macOS ships a different `script`, so on a Mac these suites are always skipped;
DRAFT-14 in the backlog tracks making them run there.

[^pkg]: `package.json · scripts`
[^games]: `tools/games.ts`
[^preview]: `tools/preview.ts`
[^terminal]: `tools/terminal.ts · hasScript`
[^tsconfig]: `tsconfig.json · erasableSyntaxOnly`
