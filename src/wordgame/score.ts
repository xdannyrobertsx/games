// Pure word game logic, kept apart from the terminal code so it can be tested.
import { ANSWERS, GUESSES } from "./words.ts";

// score a guess: 0 absent, 1 present, 2 correct (handles repeated letters properly)
export function score(guess: string, target: string): number[] {
  const result: number[] = [0, 0, 0, 0, 0];
  const left: number[] = [];
  for (let i = 0; i < 26; i++) left.push(0);
  for (let i = 0; i < 5; i++) {
    if (guess.charAt(i) === target.charAt(i)) result[i] = 2;
    else left[target.charCodeAt(i) - 97]++;
  }
  for (let i = 0; i < 5; i++) {
    if (result[i] === 2) continue;
    const c: number = guess.charCodeAt(i) - 97;
    if (left[c] > 0) {
      result[i] = 1;
      left[c]--;
    }
  }
  return result;
}

// binary search a packed list of sorted 5-letter words (see words.ts)
export function inList(list: string, word: string): boolean {
  let lo: number = 0;
  let hi: number = list.length / 5 - 1;
  while (lo <= hi) {
    const mid: number = (lo + hi) >> 1;
    const w: string = list.slice(mid * 5, mid * 5 + 5);
    if (w === word) return true;
    if (w < word) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}

// any word the game knows: answers plus the extra accepted guesses
export function isWord(word: string): boolean {
  return inList(ANSWERS, word) || inList(GUESSES, word);
}

export function isLetters(s: string): boolean {
  for (let i = 0; i < s.length; i++) {
    const c: number = s.charCodeAt(i);
    if (c < 97 || c > 122) return false;
  }
  return true;
}
