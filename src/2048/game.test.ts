import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { mulberry32 } from "../common/random.ts";
import { GOAL, isOver, move, newGame, slide } from "./game.ts";
import type { Game } from "./game.ts";

// a game on a board given row by row
function gameWith(cells: number[]): Game {
  return { cells: [...cells], score: 0, won: false, random: mulberry32(1) };
}

function tileCount(game: Game): number {
  return game.cells.filter((value) => value !== 0).length;
}

// one tile, a 2, in the second row and column
const ONE_TILE: number[] = [0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

// full, and no two neighbors are equal
const STUCK: number[] = [2, 4, 2, 4, 4, 2, 4, 2, 2, 4, 2, 4, 4, 2, 4, 2];

describe("slide", () => {
  test("moves tiles to the start of the line", () => {
    assert.deepEqual(slide([0, 2, 0, 4]).tiles, [2, 4, 0, 0]);
  });

  test("merges a pair", () => {
    assert.deepEqual(slide([2, 2, 0, 0]).tiles, [4, 0, 0, 0]);
  });

  test("merges across a gap", () => {
    assert.deepEqual(slide([2, 0, 0, 2]).tiles, [4, 0, 0, 0]);
  });

  test("merges each tile at most once per move", () => {
    assert.deepEqual(slide([2, 2, 4, 0]).tiles, [4, 4, 0, 0]);
  });

  test("merges the pair nearest the start first", () => {
    assert.deepEqual(slide([2, 2, 2, 0]).tiles, [4, 2, 0, 0]);
  });

  test("merges two pairs in one line", () => {
    assert.deepEqual(slide([2, 2, 2, 2]).tiles, [4, 4, 0, 0]);
  });

  test("leaves a line with no equal neighbors alone", () => {
    assert.deepEqual(slide([2, 4, 2, 4]).tiles, [2, 4, 2, 4]);
  });

  test("scores the value of each merged tile", () => {
    assert.equal(slide([2, 2, 4, 4]).points, 12);
  });
});

describe("move", () => {
  test("slides left", () => {
    const game: Game = gameWith(ONE_TILE);
    move(game, "left");
    assert.equal(game.cells[4], 2);
  });

  test("slides right", () => {
    const game: Game = gameWith(ONE_TILE);
    move(game, "right");
    assert.equal(game.cells[7], 2);
  });

  test("slides up", () => {
    const game: Game = gameWith(ONE_TILE);
    move(game, "up");
    assert.equal(game.cells[1], 2);
  });

  test("slides down", () => {
    const game: Game = gameWith(ONE_TILE);
    move(game, "down");
    assert.equal(game.cells[13], 2);
  });

  test("adds the merged points to the score", () => {
    const game: Game = gameWith([4, 4, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    move(game, "left");
    assert.equal(game.score, 12);
  });

  test("adds one new tile after a move that changes the board", () => {
    const game: Game = gameWith(ONE_TILE);
    move(game, "left");
    assert.equal(tileCount(game), 2);
  });

  test("a move that changes nothing doesn't count", () => {
    assert.equal(move(gameWith(STUCK), "left"), false);
  });

  test("a move that changes nothing adds no tile", () => {
    const game: Game = gameWith(STUCK);
    move(game, "up");
    assert.deepEqual(game.cells, STUCK);
  });

  test("reaching the goal wins", () => {
    const half: number = GOAL / 2;
    const game: Game = gameWith([half, half, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    move(game, "left");
    assert.equal(game.won, true);
  });
});

describe("newGame", () => {
  test("starts with two tiles", () => {
    assert.equal(tileCount(newGame(7)), 2);
  });

  test("starts with only 2s and 4s", () => {
    assert.ok(newGame(7).cells.every((value) => value === 0 || value === 2 || value === 4));
  });

  test("starts the same way from the same seed", () => {
    assert.deepEqual(newGame(7).cells, newGame(7).cells);
  });

  test("starts differently from another seed", () => {
    assert.notDeepEqual(newGame(7).cells, newGame(8).cells);
  });
});

describe("isOver", () => {
  test("a board with an empty cell isn't over", () => {
    assert.equal(isOver(gameWith(ONE_TILE)), false);
  });

  // An 8 matches none of STUCK's 2s and 4s, so each of these boards has exactly one equal pair.
  test("a full board with equal neighbors in a row isn't over", () => {
    assert.equal(isOver(gameWith([8, 8, ...STUCK.slice(2)])), false);
  });

  test("a full board with equal neighbors in a column isn't over", () => {
    const cells: number[] = [...STUCK];
    cells[0] = 8;
    cells[4] = 8;
    assert.equal(isOver(gameWith(cells)), false);
  });

  test("a full board with no equal neighbors is over", () => {
    assert.equal(isOver(gameWith(STUCK)), true);
  });
});
