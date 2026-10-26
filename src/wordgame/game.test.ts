import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { letterIndex } from "./dictionary.ts";
import { MAX_GUESSES, isOver, isSolved, newGame, play, rejectionFor } from "./game.ts";
import type { Game } from "./game.ts";
import { CORRECT, score } from "./score.ts";

function gameAfter(answer: string, guesses: string[]): Game {
  const game: Game = newGame(answer);
  for (const guess of guesses) play(game, guess);
  return game;
}

describe("rejectionFor", () => {
  test("accepts a known word", () => {
    assert.equal(rejectionFor("crane"), "");
  });

  test("rejects the wrong length", () => {
    assert.equal(rejectionFor("abc"), "need exactly 5 letters (a-z)");
  });

  test("rejects non-letters", () => {
    assert.equal(rejectionFor("cr4ne"), "need exactly 5 letters (a-z)");
  });

  test("rejects words not in the list", () => {
    assert.equal(rejectionFor("aaaaa"), "AAAAA is not in the word list");
  });
});

describe("play", () => {
  test("records the score of each guess", () => {
    assert.deepStrictEqual(gameAfter("crane", ["slate"]).marks, [score("slate", "crane")]);
  });

  test("a key keeps its best mark when a later guess shows less", () => {
    // E is correct in "those", then only present in "react"
    const game: Game = gameAfter("crane", ["those", "react"]);
    assert.equal(game.keys[letterIndex("e", 0)], CORRECT);
  });
});

describe("isSolved and isOver", () => {
  test("a game in progress is not over", () => {
    assert.equal(isOver(gameAfter("crane", ["slate"])), false);
  });

  test("guessing the answer solves the game", () => {
    assert.equal(isSolved(gameAfter("crane", ["slate", "crane"])), true);
  });

  test("running out of guesses ends the game", () => {
    assert.equal(isOver(gameAfter("crane", Array<string>(MAX_GUESSES).fill("slate"))), true);
  });

  test("running out of guesses leaves the game unsolved", () => {
    assert.equal(isSolved(gameAfter("crane", Array<string>(MAX_GUESSES).fill("slate"))), false);
  });
});
