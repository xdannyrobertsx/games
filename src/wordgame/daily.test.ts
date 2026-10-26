import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { answerFor, localDay } from "./daily.ts";
import { inList, wordAt, wordCount } from "./dictionary.ts";
import { ANSWERS } from "./words.ts";

const CYCLE: number = wordCount(ANSWERS);
const UTC_MIDNIGHT: number = Date.UTC(2026, 9, 25);
const HOUR: number = 3600000;
const UTC_MINUS_5: number = 300;

describe("localDay", () => {
  test("is still the previous day just before local midnight", () => {
    // 23:00 on Oct 24 in UTC-5 is already Oct 25 in UTC
    assert.equal(localDay(UTC_MIDNIGHT + 4 * HOUR, UTC_MINUS_5), localDay(UTC_MIDNIGHT, 0) - 1);
  });

  test("rolls over at local midnight", () => {
    assert.equal(localDay(UTC_MIDNIGHT + 5 * HOUR, UTC_MINUS_5), localDay(UTC_MIDNIGHT, 0));
  });
});

describe("answerFor", () => {
  test("is deterministic", () => {
    assert.equal(answerFor(20386), answerFor(20386));
  });

  test("always picks an answer word", () => {
    assert.ok(inList(ANSWERS, answerFor(20386)));
  });

  test("plays every answer exactly once per cycle", () => {
    const seen = new Set<string>();
    for (let day = 0; day < CYCLE; day++) seen.add(answerFor(day));
    assert.equal(seen.size, CYCLE);
  });

  test("wraps after a full cycle", () => {
    assert.equal(answerFor(CYCLE), answerFor(0));
  });

  test("wraps negative days into the cycle", () => {
    assert.equal(answerFor(-1), answerFor(CYCLE - 1));
  });

  test("does not walk the sorted list in order", () => {
    assert.notEqual(answerFor(1), wordAt(ANSWERS, 1));
  });
});
