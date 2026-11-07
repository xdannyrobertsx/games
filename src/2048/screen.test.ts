import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { mulberry32 } from "../common/random.ts";
import { newGrid } from "../tui/grid.ts";
import type { Grid } from "../tui/grid.ts";
import type { Game } from "./game.ts";
import { SMALL_HEIGHT, SMALL_WIDTH, draw, message } from "./screen.ts";

// full, and no two neighbors are equal
const STUCK: number[] = [2, 4, 2, 4, 4, 2, 4, 2, 2, 4, 2, 4, 4, 2, 4, 2];

function rowsOf(grid: Grid): string[] {
  const rows: string[] = [];
  for (let y = 0; y < grid.height; y++) {
    rows.push(String.fromCharCode(...grid.chars.subarray(y * grid.width, (y + 1) * grid.width)).trim());
  }
  return rows;
}

describe("draw", () => {
  test("fits the end message at a 7-digit score in the plain layout", () => {
    const game: Game = { cells: [...STUCK], score: 3932156, won: false, random: mulberry32(1) };
    const grid: Grid = newGrid(SMALL_WIDTH, SMALL_HEIGHT);
    draw(grid, game, "");
    assert.ok(rowsOf(grid).includes(message(game)));
  });
});
