import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { inList, isAnswer, isLetters, isWord, wordAt, wordCount } from "./dictionary.ts";
import { ANSWERS, GUESSES } from "./words.ts";

function isSortedWordList(list: string): boolean {
  for (let i = 1; i < wordCount(list); i++) {
    if (wordAt(list, i - 1) >= wordAt(list, i)) return false;
  }
  return Number.isInteger(wordCount(list)) && isLetters(list);
}

describe("word lists", () => {
  test("answers are sorted lowercase 5-letter words", () => {
    assert.ok(isSortedWordList(ANSWERS));
  });

  test("extra guesses are sorted lowercase 5-letter words", () => {
    assert.ok(isSortedWordList(GUESSES));
  });
});

describe("inList", () => {
  test("finds the first word", () => {
    assert.equal(inList(ANSWERS, wordAt(ANSWERS, 0)), true);
  });

  test("finds the last word", () => {
    assert.equal(inList(ANSWERS, wordAt(ANSWERS, wordCount(ANSWERS) - 1)), true);
  });

  test("rejects a word before the first", () => {
    assert.equal(inList(ANSWERS, "aaaaa"), false);
  });

  test("rejects a word after the last", () => {
    assert.equal(inList(ANSWERS, "zzzzz"), false);
  });
});

describe("isWord", () => {
  test("accepts an answer", () => {
    assert.equal(isWord("crane"), true);
  });

  test("accepts an extra guess that is never an answer", () => {
    assert.equal(isWord("zymic"), true);
  });

  test("rejects a non-word", () => {
    assert.equal(isWord("aaaaa"), false);
  });
});

describe("isAnswer", () => {
  test("accepts an answer", () => {
    assert.equal(isAnswer("crane"), true);
  });

  test("rejects an extra guess that is never an answer", () => {
    assert.equal(isAnswer("zymic"), false);
  });
});

describe("isLetters", () => {
  test("accepts lowercase a-z", () => {
    assert.equal(isLetters("crane"), true);
  });

  test("rejects digits", () => {
    assert.equal(isLetters("12345"), false);
  });

  test("rejects uppercase", () => {
    assert.equal(isLetters("Crane"), false);
  });

  test("rejects punctuation", () => {
    assert.equal(isLetters("cra-e"), false);
  });
});
