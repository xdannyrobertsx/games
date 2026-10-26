import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { answerFor, localDay } from "./daily.ts";
import { inList } from "./score.ts";
import { ANSWERS } from "./words.ts";

const COUNT: number = ANSWERS.length / 5;

describe("localDay", () => {
  test("rolls over at local midnight, not UTC midnight", () => {
    const utcMidnight: number = Date.UTC(2026, 9, 25);
    // 23:00 on Oct 24 in UTC-5 (offset +300) is already Oct 25 in UTC
    assert.equal(localDay(utcMidnight + 4 * 3600000, 300), localDay(utcMidnight, 0) - 1);
    assert.equal(localDay(utcMidnight + 5 * 3600000, 300), localDay(utcMidnight, 0));
  });
});

describe("answerFor", () => {
  test("is deterministic and always an answer word", () => {
    assert.equal(answerFor(20386), answerFor(20386));
    assert.ok(inList(ANSWERS, answerFor(20386)));
  });

  test("plays every answer exactly once per cycle, then wraps", () => {
    const seen = new Set<string>();
    for (let day = 0; day < COUNT; day++) seen.add(answerFor(day));
    assert.equal(seen.size, COUNT);
    assert.equal(answerFor(COUNT), answerFor(0));
    assert.equal(answerFor(-1), answerFor(COUNT - 1));
  });

  test("does not walk the sorted list in order", () => {
    assert.notEqual(answerFor(1), ANSWERS.slice(5, 10));
  });
});
