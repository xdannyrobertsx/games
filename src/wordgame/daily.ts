// Choosing the word of the day.
//
// PRNG decision: the answer list is shuffled once with a seeded Fisher-Yates using mulberry32,
// and day N plays entry N of the shuffled list (wrapping after ANSWERS.length days, ~6.3 years).
// - Why shuffle at all: walking the sorted list in order would make tomorrow's word obvious.
//   A shuffle (instead of hashing each day to an index) also means no answer repeats until all have been played.
// - Why mulberry32: it's a few lines of 32-bit integer math (Math.imul, >>>), so it adds almost nothing to the binary,
//   needs no dependency (the seedrandom package would be an untyped npm dependency for scriptc), and gives the
//   same sequence under Node and the scriptc binary; main.test.ts checks that they agree.
// - Not for security: anyone with the source can compute any day's word. It only has to look unpredictable to players.
// - Changing SEED, ANSWERS, or this algorithm reassigns every day's word.
import { ANSWERS } from "./words.ts";

const SEED: number = 0x5eed2026;

// mulberry32: returns a function yielding uniform floats in [0, 1)
function mulberry32(seed: number): () => number {
  let a: number = seed >>> 0;
  return (): number => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t: number = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// days since 1970-01-01 in local time, so the word changes at the player's midnight
export function localDay(nowMs: number, tzOffsetMinutes: number): number {
  return Math.floor((nowMs - tzOffsetMinutes * 60000) / 86400000);
}

let order: number[] = [];

// the answer for a given day number
export function answerFor(day: number): string {
  const count: number = ANSWERS.length / 5;
  if (order.length === 0) {
    const rand: () => number = mulberry32(SEED);
    for (let i = 0; i < count; i++) order.push(i);
    for (let i = count - 1; i > 0; i--) {
      const j: number = Math.floor(rand() * (i + 1));
      const tmp: number = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }
  }
  const index: number = order[((day % count) + count) % count];
  return ANSWERS.slice(index * 5, index * 5 + 5);
}

export function todaysAnswer(): string {
  const now: Date = new Date();
  return answerFor(localDay(now.getTime(), now.getTimezoneOffset()));
}
