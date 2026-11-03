// Terminal Wordle. usage: wordgame [secret-word]
// In a terminal, letters are typed straight into the tiles; with piped input, each line is a guess.
import { clear, newGrid } from "../tui/grid.ts";
import type { Grid } from "../tui/grid.ts";
import { BACKSPACE, ENTER, QUIT, keysIn, newKeyDecoder } from "../tui/keys.ts";
import type { KeyDecoder } from "../tui/keys.ts";
import { ENTER_SCREEN, LEAVE_SCREEN, diff, plain, unknownScreen } from "../tui/render.ts";
import { todaysAnswer } from "./daily.ts";
import { CODE_A, CODE_Z, WORD_LENGTH, isAnswer } from "./dictionary.ts";
import { MAX_GUESSES, isOver, newGame, play, rejectionFor } from "./game.ts";
import type { Game } from "./game.ts";
import { PALETTE, SMALL_HEIGHT, SMALL_WIDTH, draw, endMessage } from "./screen.ts";

const PLAYING_HINT: string = "type a word · enter to guess · ctrl+c to quit";
const OVER_HINT: string = "press any key to exit";

// Play the word of the day unless one was given on the command line. A given word must be one the
// daily game could pick, so the words-left count always includes it.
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
  let frame: Grid = newGrid(process.stdout.columns, process.stdout.rows);
  let screen: Grid = unknownScreen(frame.width, frame.height);

  function redraw(): void {
    clear(frame);
    draw(frame, game, entry, message, isOver(game) ? OVER_HINT : PLAYING_HINT);
    const out: string = diff(screen, frame, PALETTE);
    if (out !== "") process.stdout.write(out);
  }

  const decoder: KeyDecoder = newKeyDecoder();

  // gives the shell its screen and terminal settings back
  function restore(): void {
    process.stdout.write(LEAVE_SCREEN);
    process.stdin.setRawMode(false);
  }

  // Runs work and gives the terminal back if it throws, then lets the error crash the game as
  // usual. Cheaper than an 'uncaughtException' listener, which cost about 16 KB of binary.
  function guarded(work: () => void): void {
    let isDone: boolean = false;
    try {
      work();
      isDone = true;
    } finally {
      if (!isDone) restore();
    }
  }

  // leaves the final board on the shell's screen when the game was played out
  function quit(): void {
    restore();
    if (isOver(game)) process.stdout.write(frameText(endMessage(game), ""));
    process.exit(0);
  }

  function press(key: number): void {
    if (key === QUIT) quit();
    else if (key === BACKSPACE) entry = entry.slice(0, -1);
    else if (key === ENTER) {
      const rejection: string = rejectionFor(entry);
      if (rejection !== "") {
        message = rejection;
        return;
      }
      play(game, entry);
      entry = "";
      message = isOver(game) ? endMessage(game) : "";
    } else if (isLetterKey(key) && entry.length < WORD_LENGTH) {
      // setting bit 5 lowercases an ASCII letter
      entry += String.fromCharCode(key | 32);
      message = "";
    }
  }

  process.stdin.setRawMode(true);
  process.stdout.write(ENTER_SCREEN);
  process.stdin.on("data", (chunk: Buffer) => {
    // Once the game is over, the next keypress exits. Keys that came in with the last guess don't
    // count, or the final frame would never be drawn.
    if (isOver(game)) quit();
    guarded(() => {
      for (const key of keysIn(decoder, chunk)) {
        press(key);
        if (isOver(game)) break;
      }
      redraw();
    });
  });
  process.on("SIGWINCH", () => {
    guarded(() => {
      frame = newGrid(process.stdout.columns, process.stdout.rows);
      screen = unknownScreen(frame.width, frame.height);
      redraw();
    });
  });
  // a closed terminal or a kill must not leave the shell in raw mode on the alternate screen
  process.on("SIGTERM", () => {
    restore();
    process.exit(143);
  });
  process.on("SIGHUP", () => {
    restore();
    process.exit(129);
  });
  guarded(redraw);
}

// Splits stdin into lines itself: readline cost about 20 KB of binary for this alone.
// A last line without a newline is never played; an 'end' listener for it cost 4 KB.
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
    // exit rather than stop reading: process.stdin.pause() cost about 164 KB of binary
    if (isOver(game)) process.exit(0);
  }

  show(firstMessage);
  process.stdin.on("data", (chunk: Buffer) => {
    const lines: string[] = (pending + chunk.toString("utf8")).split("\n");
    pending = lines.pop() ?? "";
    for (const line of lines) guess(line);
  });
}

// the one-line layout as plain text
function frameText(message: string, hint: string): string {
  const grid: Grid = newGrid(SMALL_WIDTH, SMALL_HEIGHT);
  draw(grid, game, "", message, hint);
  return plain(grid, PALETTE);
}

function isLetterKey(key: number): boolean {
  const lower: number = key | 32;
  return key > 0 && lower >= CODE_A && lower <= CODE_Z;
}
