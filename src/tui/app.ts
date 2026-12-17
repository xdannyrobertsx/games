// Running a game in the terminal, the way a page mounts a component: the game draws its state into a
// grid and handles key events, and this owns the rest: raw mode, the alternate screen, resizes,
// signals, and giving the terminal back however the game ends (decision-20).
import { clear, newGrid } from "./grid.ts";
import type { Grid } from "./grid.ts";
import { isQuit, keysIn, newKeyDecoder } from "./keys.ts";
import type { KeyDecoder, KeyEvent } from "./keys.ts";
import { ENTER_SCREEN, LEAVE_SCREEN, diff, unknownScreen } from "./render.ts";

// the hint for a game that is over: runInTerminal exits on the next keypress (decision-24)
export const OVER_HINT: string = "press any key to exit";

export type App = {
  // the SGR sequence for each style index the game draws with (see render.ts)
  palette: string[];
  // called at start, after each chunk of keys and on resize, with a cleared grid the terminal's size
  draw: (grid: Grid) => void;
  // called for each key but Ctrl+C and Ctrl+D, which quit; never once isOver() is true
  keydown: (event: KeyEvent) => void;
  isOver: () => boolean;
  // what to leave on the shell's screen once a game is played out, or "" for nothing
  farewell: () => string;
};

// Takes over the terminal and returns at once: the game then runs from stdin and signal events until
// the player quits, and the process exits from there.
export function runInTerminal(app: App): void {
  let frame: Grid = newGrid(process.stdout.columns, process.stdout.rows);
  let screen: Grid = unknownScreen(frame.width, frame.height);
  const decoder: KeyDecoder = newKeyDecoder();

  function redraw(): void {
    clear(frame);
    app.draw(frame);
    const out: string = diff(screen, frame, app.palette);
    if (out !== "") process.stdout.write(out);
  }

  // gives the shell its screen and terminal settings back
  function restore(): void {
    process.stdout.write(LEAVE_SCREEN);
    process.stdin.setRawMode(false);
  }

  // Runs work and gives the terminal back if it throws, then lets the error crash the game as
  // usual. Cheaper than an 'uncaughtException' listener, which costs about 38 KB of binary
  // (decision-12).
  function guarded(work: () => void): void {
    let isDone: boolean = false;
    try {
      work();
      isDone = true;
    } finally {
      if (!isDone) restore();
    }
  }

  function quit(): void {
    restore();
    if (app.isOver()) process.stdout.write(app.farewell());
    process.exit(0);
  }

  process.stdin.setRawMode(true);
  process.stdout.write(ENTER_SCREEN);
  process.stdin.on("data", (chunk: Buffer) => {
    // Once the game is over, the next keypress exits. Keys that came in with the last move don't
    // count, or the final frame would never be drawn.
    if (app.isOver()) quit();
    guarded(() => {
      for (const event of keysIn(decoder, chunk)) {
        if (isQuit(event)) quit();
        app.keydown(event);
        if (app.isOver()) break;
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
