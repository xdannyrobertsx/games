// Game state and rules, with no terminal I/O.
import { ALPHABET_SIZE, WORD_LENGTH, isLetters, isWord, letterIndex, wordAt, wordCount } from "./dictionary.ts";
import { zeros } from "../common/arrays.ts";
import { score } from "./score.ts";
import { ANSWERS } from "./words.ts";

export const MAX_GUESSES: number = 6;

export type Game = {
  answer: string;
  guesses: string[];
  // marks[n] is the score of guesses[n]
  marks: number[][];
  // best mark seen per letter, a-z, for the keyboard
  keys: number[];
  // indexes into ANSWERS of the words that could still be the answer
  candidates: number[];
};

// the answer must pass isAnswer(), or the candidates would never include it (decision-15)
export function newGame(answer: string): Game {
  const candidates: number[] = [];
  for (let i = 0; i < wordCount(ANSWERS); i++) candidates.push(i);
  return { answer, guesses: [], marks: [], keys: zeros(ALPHABET_SIZE), candidates };
}

// A word stays a candidate if, as the answer, it would have shown the same marks for this guess.
// Asking score() is correct by definition, repeated letters included, with no constraints to get wrong;
// earlier guesses already removed what they rule out, so only the newest guess is checked (decision-14).
function narrow(candidates: number[], guess: string, marks: number[]): number[] {
  const kept: number[] = [];
  for (const index of candidates) {
    if (sameMarks(score(guess, wordAt(ANSWERS, index)), marks)) kept.push(index);
  }
  return kept;
}

function sameMarks(a: number[], b: number[]): boolean {
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

// why a guess can't be played, or "" if it can
export function rejectionFor(guess: string): string {
  if (guess.length !== WORD_LENGTH || !isLetters(guess)) {
    return "need exactly " + WORD_LENGTH + " letters (a-z)";
  }
  if (!isWord(guess)) return guess.toUpperCase() + " is not in the word list";
  return "";
}

// the guess must pass rejectionFor(): play() records whatever it is given
export function play(game: Game, guess: string): void {
  const marks: number[] = score(guess, game.answer);
  game.guesses.push(guess);
  game.marks.push(marks);
  for (let i = 0; i < WORD_LENGTH; i++) {
    const letter: number = letterIndex(guess, i);
    game.keys[letter] = Math.max(game.keys[letter], marks[i]);
  }
  game.candidates = narrow(game.candidates, guess, marks);
}

export function isSolved(game: Game): boolean {
  return game.guesses.includes(game.answer);
}

export function isOver(game: Game): boolean {
  return isSolved(game) || game.guesses.length >= MAX_GUESSES;
}
