// Terminal Wordle. usage: wordgame [secret-word]
import * as readline from "node:readline";
import { todaysAnswer } from "./daily.ts";
import { WORD_LENGTH, isWord } from "./dictionary.ts";
import { MAX_GUESSES, isOver, newGame, play, rejectionFor } from "./game.ts";
import type { Game } from "./game.ts";
import { PROMPT, endMessage, screen } from "./screen.ts";

// play the word of the day unless one was given on the command line
const answer: string = process.argv.length > 2 ? process.argv[2].toLowerCase() : todaysAnswer();
if (!isWord(answer)) {
  process.stderr.write("not a " + WORD_LENGTH + "-letter word from the word list: " + answer + "\n");
  process.exit(1);
}

const game: Game = newGame(answer);
const input: readline.Interface = readline.createInterface({ input: process.stdin });

function ask(message: string): void {
  process.stdout.write(screen(game, message) + PROMPT);
}

function finish(): void {
  process.stdout.write(screen(game, endMessage(game)));
  input.close();
}

ask("guess the " + WORD_LENGTH + "-letter word in " + MAX_GUESSES + " tries");

input.on("line", (line: string) => {
  // Node keeps emitting already-buffered lines after close() (the scriptc binary doesn't), so ignore them
  if (isOver(game)) return;
  const guess: string = line.trim().toLowerCase();
  const rejection: string = rejectionFor(guess);
  if (rejection !== "") {
    ask(rejection);
    return;
  }
  play(game, guess);
  if (isOver(game)) finish();
  else ask("");
});
