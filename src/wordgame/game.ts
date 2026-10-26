// Game state and rules, with no terminal I/O.
import { ALPHABET_SIZE, WORD_LENGTH, isLetters, isWord, letterIndex, zeros } from "./dictionary.ts";
import { score } from "./score.ts";

export const MAX_GUESSES: number = 6;

export type Game = {
  answer: string;
  guesses: string[];
  // marks[n] is the score of guesses[n]
  marks: number[][];
  // best mark seen per letter, a-z, for the keyboard
  keys: number[];
};

export function newGame(answer: string): Game {
  return { answer, guesses: [], marks: [], keys: zeros(ALPHABET_SIZE) };
}

// why a guess can't be played, or "" if it can
export function rejectionFor(guess: string): string {
  if (guess.length !== WORD_LENGTH || !isLetters(guess)) {
    return "need exactly " + WORD_LENGTH + " letters (a-z)";
  }
  if (!isWord(guess)) return guess.toUpperCase() + " is not in the word list";
  return "";
}

export function play(game: Game, guess: string): void {
  const marks: number[] = score(guess, game.answer);
  game.guesses.push(guess);
  game.marks.push(marks);
  for (let i = 0; i < WORD_LENGTH; i++) {
    const letter: number = letterIndex(guess, i);
    game.keys[letter] = Math.max(game.keys[letter], marks[i]);
  }
}

export function isSolved(game: Game): boolean {
  return game.guesses.includes(game.answer);
}

export function isOver(game: Game): boolean {
  return isSolved(game) || game.guesses.length >= MAX_GUESSES;
}
