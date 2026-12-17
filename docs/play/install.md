---
type: Playbook
title: Install
description: Build the game binaries from source on Linux or macOS.
tags: [setup, players]
sources:
  - id: pkg
    resource: ../../package.json
    title: package.json (scripts, pinned scriptc)
  - id: nvmrc
    resource: ../../.nvmrc
    title: .nvmrc
  - id: games
    resource: ../../tools/games.ts
    title: tools/games.ts · build
generated: { by: anamnesis/0.3.0, at: "2026-12-17T05:57:16Z" }
---

# Install

There are no prebuilt downloads: you build the games from source.

## You need

- **Node.js 24 or later.** The exact version is pinned in `.nvmrc` (24.23.0).[^nvmrc] scriptc's install
  script runs under it.
- **clang.** scriptc compiles to native code and links with clang. clang 18 and clang 23 both build the
  games; clang 23 binaries are tens of KB larger.

## Steps

1. Clone the repository and change into it.
2. `npm ci` installs the pinned scriptc and the dev tools.[^pkg]
3. `npm run build` compiles a stripped binary for each game into `bin/` and prints each one's size in
   bytes.[^games]
4. Play: `bin/wordgame` or `bin/2048`. See [wordgame](wordgame.md) and [2048](2048.md).

To build one game only, name it: `npm run build -- 2048`.

## Platforms

- **Linux** is where the games are developed and tested.
- **macOS** is meant to work. **Unconfirmed:** nobody has recorded building and playing the games on a Mac;
  a build and a game played there would confirm it. The terminal tests do not run on macOS (see
  [Development setup](../develop/setup.md#the-terminal-tests)).

[^nvmrc]: `.nvmrc`
[^pkg]: `package.json`, `dependencies.scriptc` pinned to an exact version
[^games]: `tools/games.ts · build`
