// Terminal Wordle. usage: wordgame [secret-word]
// In a terminal, letters are typed straight into the tiles; with piped input, each line is a guess.
import { OVER_HINT, runInTerminal } from "../tui/app.ts";
import { newGrid } from "../tui/grid.ts";
import type { Grid } from "../tui/grid.ts";
import type { KeyEvent } from "../tui/keys.ts";
import { plain } from "../tui/render.ts";
import { todaysAnswer } from "./daily.ts";
import { WORD_LENGTH, isAnswer, isLetters } from "./dictionary.ts";
import { MAX_GUESSES, isOver, newGame, play, rejectionFor } from "./game.ts";
import type { Game } from "./game.ts";
import { PALETTE, SMALL_HEIGHT, SMALL_WIDTH, draw, endMessage } from "./screen.ts";

const PLAYING_HINT: string = "type a word · enter to guess · ctrl+c to quit";

// Play the word of the day unless one was given on the command line. A given word must be one the
// daily game could pick, so the words-left count always includes it (decision-15).
const answer: string = process.argv.length > 2 ? process.argv[2].toLowerCase() : todaysAnswer();
if (!isAnswer(answer)) {
  process.stderr.write("not a " + WORD_LENGTH + "-letter word from the answer list: " + answer + "\n");
  process.exit(1);
}

const game: Game = newGame(answer);
const firstMessage: string = "guess the " + WORD_LENGTH + "-letter word in " + MAX_GUESSES + " tries";
if (process.stdin.isTTY === true && process.stdout.isTTY === true) playInTerminal();
else playLines();

function playInTerminal(): void {
  let entry: string = "";
  let message: string = firstMessage;

  function keydown(event: KeyEvent): void {
    if (event.key === "Backspace") entry = entry.slice(0, -1);
    else if (event.key === "Enter") {
      const rejection: string = rejectionFor(entry);
      if (rejection !== "") {
        message = rejection;
        return;
      }
      play(game, entry);
      entry = "";
      message = isOver(game) ? endMessage(game) : "";
    } else if (isLetterKey(event) && entry.length < WORD_LENGTH) {
      entry += event.key.toLowerCase();
      message = "";
    }
  }

  runInTerminal({
    palette: PALETTE,
    draw: (grid: Grid): void => draw(grid, game, entry, message, isOver(game) ? OVER_HINT : PLAYING_HINT),
    keydown,
    isOver: (): boolean => isOver(game),
    // the final board stays on the shell's screen
    farewell: (): string => frameText(endMessage(game), ""),
  });
}

// Splits stdin into lines itself: readline costs about 7 KB of binary for this alone (decision-10).
// A last line without a newline is never played (decision-11), though the 'end' listener that would
// play it now costs only about 1.4 KB (DRAFT-9).
function playLines(): void {
  let pending: string = "";

  function show(message: string): void {
    process.stdout.write(frameText(message, "") + "\n");
  }

  function guess(line: string): void {
    const word: string = line.trim().toLowerCase();
    const rejection: string = rejectionFor(word);
    if (rejection !== "") {
      show(rejection);
      return;
    }
    play(game, word);
    show(isOver(game) ? endMessage(game) : "");
    // with nothing left to read, the process ends by itself (decision-10)
    if (isOver(game)) process.stdin.pause();
  }

  // scriptc 0.6.0 ignores SIGPIPE and says nothing when a write to a closed pipe fails, where Node
  // throws EPIPE: piped into `head`, the game would play on with nobody reading. Exit as the signal
  // would (decision-28).
  process.on("SIGPIPE", () => process.exit(141));
  show(firstMessage);
  process.stdin.on("data", (chunk: Buffer) => {
    const lines: string[] = (pending + chunk.toString("utf8")).split("\n");
    pending = lines.pop() ?? "";
    for (const line of lines) {
      // the chunk that ends the game can carry more lines; they don't count (decision-8)
      if (!isOver(game)) guess(line);
    }
  });
}

// the small layout as plain text
function frameText(message: string, hint: string): string {
  const grid: Grid = newGrid(SMALL_WIDTH, SMALL_HEIGHT);
  draw(grid, game, "", message, hint);
  return plain(grid, PALETTE);
}

function isLetterKey(event: KeyEvent): boolean {
  return !event.ctrlKey && event.key.length === 1 && isLetters(event.key.toLowerCase());
}
