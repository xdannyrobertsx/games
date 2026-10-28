import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { centered, newGrid, text } from "./grid.ts";
import type { Grid } from "./grid.ts";

function rows(grid: Grid): string[] {
  const out: string[] = [];
  for (let y = 0; y < grid.height; y++) {
    out.push(String.fromCharCode(...grid.chars.subarray(y * grid.width, (y + 1) * grid.width)));
  }
  return out;
}

describe("grid", () => {
  test("clips text at the edges", () => {
    const grid: Grid = newGrid(4, 1);
    text(grid, -1, 0, "abcdef", 1);
    assert.deepEqual(rows(grid), ["bcde"]);
    assert.deepEqual([...grid.styles], [1, 1, 1, 1]);
  });

  test("ignores rows outside the grid", () => {
    const grid: Grid = newGrid(2, 1);
    text(grid, 0, 1, "xx", 1);
    assert.deepEqual(rows(grid), ["  "]);
  });

  test("centers text", () => {
    const grid: Grid = newGrid(7, 1);
    centered(grid, 0, "abc", 0);
    assert.deepEqual(rows(grid), ["  abc  "]);
  });
});
