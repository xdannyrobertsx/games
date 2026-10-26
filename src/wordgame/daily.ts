// Choosing the word of the day.
//
// PRNG decision: the answer list is shuffled once with a seeded Fisher-Yates using mulberry32,
// and day N plays entry N of the shuffled list (wrapping once every answer has played, ~6.3 years).
// - Why shuffle at all: walking the sorted list in order would make tomorrow's word obvious.
//   A shuffle (instead of hashing each day to an index) also means no answer repeats until all have been played.
// - Why mulberry32: it's a few lines of 32-bit integer math (Math.imul, >>>), so it adds almost nothing to the binary,
//   needs no dependency (the seedrandom package would be an untyped npm dependency for scriptc), and gives the
//   same sequence under Node and the scriptc binary; main.test.ts checks that they agree.
// - Not for security: anyone with the source can compute any day's word. It only has to look unpredictable to players.
// - Changing SEED, ANSWERS, or this algorithm reassigns every day's word.
import { wordAt, wordCount } from "./dictionary.ts";
import { ANSWERS } from "./words.ts";

const SEED: number = 0x5eed2026;
const MS_PER_MINUTE: number = 60 * 1000;
const MS_PER_DAY: number = 24 * 60 * MS_PER_MINUTE;
const UINT32_RANGE: number = 4294967296;

// mulberry32: returns a function yielding uniform floats in [0, 1)
function mulberry32(seed: number): () => number {
  let state: number = seed >>> 0;
  return (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t: number = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / UINT32_RANGE;
  };
}

// Fisher-Yates: a seeded permutation of 0..count-1
function shuffledIndexes(count: number, seed: number): number[] {
  const random: () => number = mulberry32(seed);
  const indexes: number[] = [];
  for (let i = 0; i < count; i++) indexes.push(i);
  for (let i = count - 1; i > 0; i--) {
    const j: number = Math.floor(random() * (i + 1));
    const swapped: number = indexes[i];
    indexes[i] = indexes[j];
    indexes[j] = swapped;
  }
  return indexes;
}

const ORDER: number[] = shuffledIndexes(wordCount(ANSWERS), SEED);

// days since 1970-01-01 in local time, so the word changes at the player's midnight
export function localDay(nowMs: number, tzOffsetMinutes: number): number {
  return Math.floor((nowMs - tzOffsetMinutes * MS_PER_MINUTE) / MS_PER_DAY);
}

export function answerFor(day: number): string {
  // wraps negative days too, so every day maps into the cycle
  const cycleDay: number = ((day % ORDER.length) + ORDER.length) % ORDER.length;
  return wordAt(ANSWERS, ORDER[cycleDay]);
}

export function todaysAnswer(): string {
  const now: Date = new Date();
  return answerFor(localDay(now.getTime(), now.getTimezoneOffset()));
}
