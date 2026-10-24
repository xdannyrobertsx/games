import { describe, expect, test } from "bun:test";
import { isLetters, score } from "./score.ts";

describe("score", () => {
  test("marks every letter correct for an exact match", () => {
    expect(score("stone", "stone")).toEqual([2, 2, 2, 2, 2]);
  });

  test("marks every letter absent when none are in the word", () => {
    expect(score("built", "crane")).toEqual([0, 0, 0, 0, 0]);
  });

  test("marks misplaced letters as present", () => {
    expect(score("slate", "stone")).toEqual([2, 0, 0, 1, 2]);
  });

  test("a letter already matched in place is not also counted elsewhere", () => {
    // crane has one E, at the end, so the two earlier Es are absent
    expect(score("eerie", "crane")).toEqual([0, 0, 1, 0, 2]);
  });

  test("a repeated guess letter is only present as often as the word has it", () => {
    // abide has one E, so only the first misplaced E counts
    expect(score("speed", "abide")).toEqual([0, 0, 1, 0, 1]);
  });
});

describe("isLetters", () => {
  test("accepts lowercase a-z", () => {
    expect(isLetters("crane")).toBe(true);
  });

  test("rejects digits, uppercase, and punctuation", () => {
    expect(isLetters("12345")).toBe(false);
    expect(isLetters("Crane")).toBe(false);
    expect(isLetters("cra-e")).toBe(false);
  });
});
