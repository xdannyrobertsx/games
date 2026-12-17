---
okf_version: "0.3"
title: games
description: How to build and play the terminal games (wordgame, 2048), and how they are built, tested and kept small, for players first and contributors second.
---

# games

Small terminal games written in TypeScript and compiled to native executables by
[scriptc](https://scriptc.dev/).

## Playing

[All pages for players](play/index.md)

- [Install](play/install.md) — Build the game binaries from source on Linux or macOS.
- [wordgame](play/wordgame.md) — How to play wordgame: guessing the five-letter word of the day in six tries.
- [2048](play/2048.md) — How to play 2048: sliding and merging tiles, and replaying a game from a seed.
- [Playing without a terminal](play/piped.md) — What the games read and print when stdin or stdout is a pipe, and how they exit.

## Contributing

[All pages for contributors](develop/index.md)

- [Development setup](develop/setup.md) — The dev loop: playing in Node, type checking, testing, coverage, building and previewing.
- [How a game runs](develop/how-a-game-runs.md) — How a game hands its state and keys to src/tui, and how a frame reaches the terminal.
- [Add a game](develop/add-a-game.md) — Steps for adding a new game directory that the tooling picks up.
- [Testing](develop/testing.md) — How the unit, binary and terminal tests check the compiled games against Node.
- [Binary size](develop/binary-size.md) — Size budgets, how to measure a change, and what common idioms cost under scriptc.
- [Upgrade scriptc](develop/upgrade-scriptc.md) — The routine for moving the pinned scriptc version and recording what changed.
- [Workflow](develop/workflow.md) — Tasks, branches, pull requests, commit messages and decision records.

## About

- [Why](why.md) — Why these games exist: a love letter to JavaScript, kept honest by small binaries.
