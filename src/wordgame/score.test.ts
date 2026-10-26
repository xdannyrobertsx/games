import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { isLetters, score } from "./score.ts";

describe("score", () => {
  test("marks every letter correct for an exact match", () => {
    assert.deepStrictEqual(score("stone", "stone"), [2, 2, 2, 2, 2]);
  });

  test("marks every letter absent when none are in the word", () => {
    assert.deepStrictEqual(score("built", "crane"), [0, 0, 0, 0, 0]);
  });

  test("marks misplaced letters as present", () => {
    assert.deepStrictEqual(score("slate", "stone"), [2, 0, 0, 1, 2]);
  });

  test("a letter already matched in place is not also counted elsewhere", () => {
    // crane has one E, at the end, so the two earlier Es are absent
    assert.deepStrictEqual(score("eerie", "crane"), [0, 0, 1, 0, 2]);
  });

  test("a repeated guess letter is only present as often as the word has it", () => {
    // abide has one E, so only the first misplaced E counts
    assert.deepStrictEqual(score("speed", "abide"), [0, 0, 1, 0, 1]);
  });
});

describe("isLetters", () => {
  test("accepts lowercase a-z", () => {
    assert.equal(isLetters("crane"), true);
  });

  test("rejects digits, uppercase, and punctuation", () => {
    assert.equal(isLetters("12345"), false);
    assert.equal(isLetters("Crane"), false);
    assert.equal(isLetters("cra-e"), false);
  });
});
