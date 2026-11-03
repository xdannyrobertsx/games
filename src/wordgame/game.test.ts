import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { letterIndex, wordAt, wordCount } from "./dictionary.ts";
import { MAX_GUESSES, isOver, isSolved, newGame, play, rejectionFor } from "./game.ts";
import type { Game } from "./game.ts";
import { CORRECT, score } from "./score.ts";
import { ANSWERS } from "./words.ts";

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

describe("candidates", () => {
  const countLeft = (answer: string, guesses: string[]): number => gameAfter(answer, guesses).candidates.length;

  test("start as the whole answer list", () => {
    assert.equal(newGame("crane").candidates.length, wordCount(ANSWERS));
  });

  test("always include the answer itself", () => {
    const game: Game = gameAfter("crane", ["slate", "those"]);
    assert.ok(game.candidates.some((index: number) => wordAt(ANSWERS, index) === "crane"));
  });

  test("are the answers that would have scored the same", () => {
    assert.equal(countLeft("crane", ["slate"]), 28);
  });

  test("narrow with each guess", () => {
    assert.ok(countLeft("crane", ["slate", "brace"]) < countLeft("crane", ["slate"]));
  });

  test("a guess that is the answer leaves only the answer", () => {
    assert.equal(countLeft("crane", ["crane"]), 1);
  });

  test("a repeated letter marked absent caps how many the answer has", () => {
    // "geese" against "crane": two Es absent and one correct, so the answer has exactly one E, at the end
    assert.equal(countLeft("crane", ["geese"]), 175);
  });

  test("a letter found twice needs two copies in the answer", () => {
    // "kebab" against "abbey": one B is correct and the other only present, which pins the answer's B count at two
    assert.equal(countLeft("abbey", ["kebab"]), 1);
  });

  test("a letter found three times needs three copies in the answer", () => {
    // "geese" against "eerie": only words with three Es fit, which a plain has-the-letter filter would miss
    assert.equal(countLeft("eerie", ["geese"]), 3);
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
