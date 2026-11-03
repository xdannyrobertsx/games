// What counts as a word, and how words and letters are indexed.
// Lists are packed runs of sorted 5-letter words with no separators (see words.ts).
import { ANSWERS, GUESSES } from "./words.ts";

export const WORD_LENGTH: number = 5;
export const ALPHABET_SIZE: number = 26;
export const CODE_A: number = 97;
export const CODE_Z: number = 122;

export function wordCount(list: string): number {
  return list.length / WORD_LENGTH;
}

export function wordAt(list: string, index: number): string {
  const start: number = index * WORD_LENGTH;
  return list.slice(start, start + WORD_LENGTH);
}

// binary search, so the lists must stay sorted
export function inList(list: string, word: string): boolean {
  let low: number = 0;
  let high: number = wordCount(list) - 1;
  while (low <= high) {
    const middle: number = (low + high) >> 1;
    const candidate: string = wordAt(list, middle);
    if (candidate === word) return true;
    if (candidate < word) low = middle + 1;
    else high = middle - 1;
  }
  return false;
}

// any word the game knows: answers plus the extra accepted guesses
export function isWord(word: string): boolean {
  return isAnswer(word) || inList(GUESSES, word);
}

// a word the daily game could pick
export function isAnswer(word: string): boolean {
  return inList(ANSWERS, word);
}

export function isLetters(text: string): boolean {
  for (let i = 0; i < text.length; i++) {
    const code: number = text.charCodeAt(i);
    if (code < CODE_A || code > CODE_Z) return false;
  }
  return true;
}

// 0 for "a" through 25 for "z"
export function letterIndex(word: string, position: number): number {
  return word.charCodeAt(position) - CODE_A;
}

export function zeros(length: number): number[] {
  const values: number[] = [];
  for (let i = 0; i < length; i++) values.push(0);
  return values;
}
