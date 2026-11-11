// End-to-end tests against the scriptc binary, since Node accepts code that scriptc can't compile.
// The strongest check replays the same keys through the binary and through the same code in Node:
// the boards must match exactly, which covers the seeded tiles, the rules and the renderer at once.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { statSync } from "node:fs";
import { before, describe, test } from "node:test";
import { endOfPiped, hasScript, lastFrame, playInTerminal, textOf } from "../../tools/terminal.ts";
import { newGrid } from "../tui/grid.ts";
import type { Grid } from "../tui/grid.ts";
import { plain } from "../tui/render.ts";
import { isOver, move, newGame } from "./game.ts";
import type { Direction, Game } from "./game.ts";
import { PALETTE, PLAYING_HINT, SMALL_HEIGHT, SMALL_WIDTH, draw } from "./screen.ts";

const BIN = "bin/2048";
// A ratchet: the next 64 KB step above the largest size expected across toolchains. clang 18 builds
// about 445 KB and clang 23 built 29 KB more than it on scriptc 0.4.5 (#30). The step is wide so that
// only a real slip trips it, like the 174 KB of a method call that falls to scriptc's dynamic tier.
// Any change that crosses it raises it one step in the same commit.
const SIZE_BUDGET = 8 * 64 * 1024;

const UP = "\x1b[A";
const DOWN = "\x1b[B";
const RIGHT = "\x1b[C";
const LEFT = "\x1b[D";
const MOVES: string = UP + LEFT + DOWN + RIGHT + UP + UP + LEFT;
const DIRECTIONS: Direction[] = ["up", "left", "down", "right", "up", "up", "left"];

function play(args: string[], input: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(BIN, args, { input, encoding: "utf8" });
}

// the game Node reaches from the same seed and moves
function nodeGame(seed: number): Game {
  const game: Game = newGame(seed);
  for (const direction of DIRECTIONS) move(game, direction);
  return game;
}

// what the binary prints for a game when its output is piped: the small layout and a blank line
function pipedFrame(game: Game): string {
  const grid: Grid = newGrid(SMALL_WIDTH, SMALL_HEIGHT);
  draw(grid, game, "");
  return plain(grid, PALETTE) + "\n";
}

before(() => {
  execFileSync("npm", ["run", "build", "--silent", "--", "2048"], { stdio: "ignore" });
});

describe("2048 binary", () => {
  test("stays within the size budget", () => {
    const size: number = statSync(BIN).size;
    assert.ok(size <= SIZE_BUDGET, `${size} bytes is over the ${SIZE_BUDGET}-byte budget`);
  });

  test("starts with the same board as Node from the same seed", () => {
    assert.equal(play(["1"], "").stdout, pipedFrame(newGame(1)));
  });

  test("plays the same game as Node from the same seed and keys", () => {
    assert.ok(play(["1"], MOVES).stdout.endsWith(pipedFrame(nodeGame(1))));
  });

  // Cycling the four arrows fills the board; from seed 1 no move is left after 144 keys. Keys after
  // that are ignored, so the binary's last frame is the one Node reaches.
  const CYCLES: string = (UP + LEFT + DOWN + RIGHT).repeat(50);

  test("ends the game when no move is left, as Node does", () => {
    const game: Game = newGame(1);
    const cycle: Direction[] = ["up", "left", "down", "right"];
    for (let n = 0; !isOver(game); n++) move(game, cycle[n % cycle.length]);
    assert.ok(play(["1"], CYCLES).stdout.endsWith(pipedFrame(game)));
  });

  test("says the game is over and gives the final score", () => {
    assert.match(play(["1"], CYCLES).stdout, /No moves left\. Final score 1400/);
  });

  test("exits cleanly once the game is over", () => {
    assert.equal(play(["1"], CYCLES).status, 0);
  });

  // spawnSync closes stdin, which ends the game anyway; a game fed by a program that stays open must still end
  test("exits once the game is over even while stdin stays open", async () => {
    assert.equal(await endOfPiped([BIN, "1"], CYCLES, false), 0);
  });

  // 141 is how a shell reports a program that SIGPIPE ended
  test("stops playing once nobody reads its output", async () => {
    assert.equal(await endOfPiped([BIN, "1"], "x", true), 141);
  });

  test("ignores keys that aren't arrows", () => {
    assert.equal(play(["1"], "x\r ").stdout, pipedFrame(newGame(1)).repeat(2));
  });

  test("refuses a seed that isn't a number", () => {
    assert.equal(play(["soon"], "").status, 1);
  });

  test("refuses a seed that only starts with a number", () => {
    assert.equal(play(["1.5"], "").status, 1);
  });

  test("says why it refused the seed", () => {
    assert.match(play(["soon"], "").stderr, /the seed must be a whole number: soon/);
  });

  describe("in a terminal", { skip: !hasScript && "needs util-linux script" }, () => {
    const COLS = 60;

    // the last frame the binary drew, and the frame Node draws for the same game, as rows of text
    async function framesAfter(rows: number): Promise<{ binary: string[]; node: string[] }> {
      const output: string = await playInTerminal([BIN, "1"], MOVES, COLS, rows);
      const grid: Grid = newGrid(COLS, rows);
      draw(grid, nodeGame(1), PLAYING_HINT);
      return { binary: textOf(lastFrame(output, COLS, rows)), node: textRows(grid) };
    }

    // a grid's characters without their styles, row by row, as textOf reads a terminal
    function textRows(grid: Grid): string[] {
      const rows: string[] = [];
      for (let y = 0; y < grid.height; y++) {
        rows.push(String.fromCharCode(...grid.chars.subarray(y * grid.width, (y + 1) * grid.width)).trimEnd());
      }
      return rows;
    }

    test("slides the tiles with the arrow keys, as Node does", async () => {
      const frames = await framesAfter(32);
      assert.deepEqual(frames.binary, frames.node);
    });

    test("falls back to smaller tiles in a short terminal, as Node does", async () => {
      const frames = await framesAfter(20);
      assert.deepEqual(frames.binary, frames.node);
    });
  });
});
