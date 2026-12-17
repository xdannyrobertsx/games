// Scoring a guess against the answer.
import { ALPHABET_SIZE, WORD_LENGTH, letterIndex } from "./dictionary.ts";
import { zeros } from "../common/arrays.ts";

// One scale for tiles and keyboard keys (decision-7). Higher means more is known, so a key keeps the
// highest mark it has seen.
export const UNKNOWN: number = 0;
export const ABSENT: number = 1;
export const PRESENT: number = 2;
export const CORRECT: number = 3;

// Both words are WORD_LENGTH lowercase letters. Exact matches are marked first, so a repeated letter
// is only PRESENT as many times as the answer has it.
export function score(guess: string, answer: string): number[] {
  const marks: number[] = [];
  const unmatched: number[] = zeros(ALPHABET_SIZE);
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess.charAt(i) === answer.charAt(i)) {
      marks.push(CORRECT);
    } else {
      marks.push(ABSENT);
      unmatched[letterIndex(answer, i)]++;
    }
  }
  for (let i = 0; i < WORD_LENGTH; i++) {
    const letter: number = letterIndex(guess, i);
    if (marks[i] === ABSENT && unmatched[letter] > 0) {
      marks[i] = PRESENT;
      unmatched[letter]--;
    }
  }
  return marks;
}
