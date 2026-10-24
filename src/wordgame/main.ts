// Terminal Wordle. usage: src/wordgame/main.ts [secret-word]
import * as readline from "node:readline";
import { isLetters, score } from "./score.ts";

const words: string[] = [
  "crane",
  "slate",
  "pride",
  "ghost",
  "flame",
  "stone",
  "brave",
  "light",
  "pearl",
  "storm",
  "mango",
  "river",
  "cloud",
  "tiger",
  "plant",
  "dream",
  "swift",
  "charm",
  "frost",
  "glide",
  "novel",
  "spark",
  "trace",
  "vivid",
  "whale",
  "zesty",
  "amber",
  "bloom",
  "coral",
  "drift",
];

const GREEN: string = "\x1b[30;48;2;106;170;100m";
const YELLOW: string = "\x1b[30;48;2;201;180;88m";
const GRAY: string = "\x1b[97;48;2;90;90;90m";
const RESET: string = "\x1b[0m";

// pick the word of the day unless one was given on the command line
const dayNumber: number = Math.floor(Date.now() / 86400000);
const secret: string =
  process.argv.length > 2
    ? process.argv[2].toLowerCase()
    : words[dayNumber % words.length];

const maxGuesses: number = 6;
const guesses: string[] = [];
// best known state per letter: 0 unknown, 1 absent, 2 present, 3 correct
const letterState: number[] = [];
for (let i = 0; i < 26; i++) letterState.push(0);

function tiles(guess: string, result: number[]): string {
  let out: string = "";
  for (let i = 0; i < 5; i++) {
    const color: string =
      result[i] === 2 ? GREEN : result[i] === 1 ? YELLOW : GRAY;
    out += color + " " + guess.charAt(i).toUpperCase() + " " + RESET + " ";
  }
  return out;
}

function keyboard(): string {
  const letters: string = "abcdefghijklmnopqrstuvwxyz";
  let out: string = "";
  for (let i = 0; i < 26; i++) {
    const s: number = letterState[i];
    const ch: string = letters.charAt(i).toUpperCase();
    out +=
      s === 3
        ? GREEN + ch + RESET
        : s === 2
          ? YELLOW + ch + RESET
          : s === 1
            ? "\x1b[90m" + ch + RESET
            : ch;
    out += " ";
  }
  return out;
}

// Clear the screen and redraw the whole game in one write.
// message sits on a fixed line under the board; askNext adds the input prompt.
function render(target: string, message: string, askNext: boolean): void {
  let out: string = "\x1b[2J\x1b[H";
  out +=
    "\n  WORDGAME  \x1b[90m" +
    guesses.length +
    "/" +
    maxGuesses +
    "\x1b[0m\n\n";
  for (let g = 0; g < maxGuesses; g++) {
    if (g < guesses.length)
      out += "  " + tiles(guesses[g], score(guesses[g], target)) + "\n";
    else out += "  \x1b[90m_ _ _ _ _\x1b[0m\n";
  }
  out += "\n  " + keyboard() + "\n\n";
  out += "  " + message + "\n\n";
  if (askNext) out += "  guess> ";
  process.stdout.write(out);
}

render(secret, "guess the 5-letter word in " + maxGuesses + " tries", true);

const rl = readline.createInterface({ input: process.stdin });
let finished: boolean = false;
rl.on("line", (line: string) => {
  if (finished) return;
  const guess: string = line.trim().toLowerCase();
  if (guess.length !== 5 || !isLetters(guess)) {
    render(secret, "need exactly 5 letters (a-z)", true);
    return;
  }
  guesses.push(guess);
  const result: number[] = score(guess, secret);
  for (let i = 0; i < 5; i++) {
    const c: number = guess.charCodeAt(i) - 97;
    const next: number = result[i] + 1; // 1 absent, 2 present, 3 correct
    if (next > letterState[c]) letterState[c] = next;
  }
  if (guess === secret) {
    render(
      secret,
      "Solved in " + guesses.length + "/" + maxGuesses + "!",
      false,
    );
    finished = true;
    rl.close();
  } else if (guesses.length >= maxGuesses) {
    render(
      secret,
      "Out of guesses. The word was " + secret.toUpperCase(),
      false,
    );
    finished = true;
    rl.close();
  } else {
    render(secret, "", true);
  }
});
