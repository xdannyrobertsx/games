// Drawing the game as one string of ANSI text; main.ts writes it to the terminal.
import { ALPHABET_SIZE, WORD_LENGTH } from "./dictionary.ts";
import { MAX_GUESSES, isSolved } from "./game.ts";
import type { Game } from "./game.ts";
import { ABSENT, CORRECT, PRESENT } from "./score.ts";

const CLEAR_SCREEN: string = "\x1b[2J\x1b[H";
const RESET: string = "\x1b[0m";
const DIM: string = "\x1b[90m";
const GREEN: string = "\x1b[30;48;2;106;170;100m";
const YELLOW: string = "\x1b[30;48;2;201;180;88m";
const GRAY: string = "\x1b[97;48;2;90;90;90m";
const KEY_LABELS: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const INDENT: string = "  ";

export const PROMPT: string = INDENT + "guess> ";

export function screen(game: Game, message: string): string {
  let out: string = CLEAR_SCREEN + "\n" + INDENT + "WORDGAME  ";
  out += styled(DIM, game.guesses.length + "/" + MAX_GUESSES) + "\n\n";
  for (let row = 0; row < MAX_GUESSES; row++) {
    const isPlayed: boolean = row < game.guesses.length;
    out += INDENT + (isPlayed ? tiles(game.guesses[row], game.marks[row]) : emptyRow()) + "\n";
  }
  out += "\n" + INDENT + keyboard(game.keys) + "\n\n";
  out += INDENT + message + "\n\n";
  return out;
}

export function endMessage(game: Game): string {
  if (isSolved(game)) return "Solved in " + game.guesses.length + "/" + MAX_GUESSES + "!";
  return "Out of guesses. The word was " + game.answer.toUpperCase();
}

function tiles(guess: string, marks: number[]): string {
  let out: string = "";
  for (let i = 0; i < WORD_LENGTH; i++) {
    out += styled(tileStyle(marks[i]), " " + guess.charAt(i).toUpperCase() + " ") + " ";
  }
  return out;
}

function emptyRow(): string {
  return styled(DIM, "_ ".repeat(WORD_LENGTH).trimEnd());
}

function keyboard(keys: number[]): string {
  let out: string = "";
  for (let i = 0; i < ALPHABET_SIZE; i++) {
    out += styled(keyStyle(keys[i]), KEY_LABELS.charAt(i)) + " ";
  }
  return out;
}

function tileStyle(mark: number): string {
  if (mark === CORRECT) return GREEN;
  if (mark === PRESENT) return YELLOW;
  return GRAY;
}

// unknown keys stay unstyled
function keyStyle(mark: number): string {
  if (mark === CORRECT) return GREEN;
  if (mark === PRESENT) return YELLOW;
  if (mark === ABSENT) return DIM;
  return "";
}

function styled(style: string, text: string): string {
  if (style === "") return text;
  return style + text + RESET;
}
