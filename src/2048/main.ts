// 2048 in the terminal. usage: 2048 [seed]
// In a terminal, the arrow keys slide the tiles. With piped input the same key bytes are read from
// stdin, and the board is printed after each chunk, so a test can replay a game exactly.
import { OVER_HINT, runInTerminal } from "../tui/app.ts";
import { newGrid } from "../tui/grid.ts";
import type { Grid } from "../tui/grid.ts";
import { keysIn, newKeyDecoder } from "../tui/keys.ts";
import type { KeyDecoder, KeyEvent } from "../tui/keys.ts";
import { plain } from "../tui/render.ts";
import { isOver, move, newGame } from "./game.ts";
import type { Direction, Game } from "./game.ts";
import { PALETTE, PLAYING_HINT, SMALL_HEIGHT, SMALL_WIDTH, draw } from "./screen.ts";

// A fresh game each time unless a seed was given on the command line. parseInt, chosen when scriptc
// ran Number(text) in its dynamic tier; 0.6.0 compiles Number() statically (DRAFT-12). parseInt
// stops at the first character that isn't a digit ("1.5" and "1e3" read as 1), so a given seed must
// also read back as typed.
const isSeeded: boolean = process.argv.length > 2;
const seed: number = isSeeded ? parseInt(process.argv[2], 10) : Date.now();
if (isSeeded && !(Number.isInteger(seed) && String(seed) === process.argv[2])) {
  process.stderr.write("the seed must be a whole number: " + process.argv[2] + "\n");
  process.exit(1);
}

const game: Game = newGame(seed);
if (process.stdin.isTTY === true && process.stdout.isTTY === true) {
  runInTerminal({
    palette: PALETTE,
    draw: (grid: Grid): void => draw(grid, game, isOver(game) ? OVER_HINT : PLAYING_HINT),
    keydown,
    isOver: (): boolean => isOver(game),
    // the final board stays on the shell's screen
    farewell: frameText,
  });
} else playPiped();

function keydown(event: KeyEvent): void {
  const direction: Direction | null = directionOf(event.key);
  if (direction !== null) move(game, direction);
}

function directionOf(key: string): Direction | null {
  if (key === "ArrowUp") return "up";
  if (key === "ArrowDown") return "down";
  if (key === "ArrowLeft") return "left";
  if (key === "ArrowRight") return "right";
  return null;
}

function playPiped(): void {
  const decoder: KeyDecoder = newKeyDecoder();
  // scriptc 0.6.0 ignores SIGPIPE and says nothing when a write to a closed pipe fails, where Node
  // throws EPIPE: piped into `head`, the game would play on with nobody reading. Exit as the signal would.
  process.on("SIGPIPE", () => process.exit(141));
  process.stdout.write(frameText());
  process.stdin.on("data", (chunk: Buffer) => {
    for (const event of keysIn(decoder, chunk)) {
      if (!isOver(game)) keydown(event);
    }
    process.stdout.write(frameText());
    // with nothing left to read, the process ends by itself
    if (isOver(game)) process.stdin.pause();
  });
}

// the small layout as text, a blank line after it to separate the frames
function frameText(): string {
  const grid: Grid = newGrid(SMALL_WIDTH, SMALL_HEIGHT);
  draw(grid, game, "");
  return plain(grid, PALETTE) + "\n";
}
