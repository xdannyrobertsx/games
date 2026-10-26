import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { ABSENT, CORRECT, PRESENT, score } from "./score.ts";

const A: number = ABSENT;
const P: number = PRESENT;
const C: number = CORRECT;

describe("score", () => {
  test("marks every letter correct for an exact match", () => {
    assert.deepStrictEqual(score("stone", "stone"), [C, C, C, C, C]);
  });

  test("marks every letter absent when none are in the word", () => {
    assert.deepStrictEqual(score("built", "crane"), [A, A, A, A, A]);
  });

  test("marks misplaced letters as present", () => {
    assert.deepStrictEqual(score("slate", "stone"), [C, A, A, P, C]);
  });

  test("a letter already matched in place is not also counted elsewhere", () => {
    // crane has one E, at the end, so the two earlier Es are absent
    assert.deepStrictEqual(score("eerie", "crane"), [A, A, P, A, C]);
  });

  test("a repeated guess letter is only present as often as the word has it", () => {
    // abide has one E, so only the first misplaced E counts
    assert.deepStrictEqual(score("speed", "abide"), [A, A, P, A, P]);
  });
});
