// Playing a game binary in a real terminal and reading back what it showed. Shared by the
// end-to-end tests (as text) and preview.ts (as HTML). The tests also use it to play a binary on
// pipes they keep hold of. Runs in Node only; no game imports it.
import { spawn, spawnSync } from "node:child_process";

export type Rgb = [number, number, number];
export type Cell = { char: string; fg: Rgb | null; bg: Rgb | null; bold: boolean };

// util-linux `script` runs a command on a pseudo-terminal; macOS's `script` takes other arguments
export const hasScript: boolean = spawnSync("script", ["--version"]).status === 0;

// The colors SGR names by number that src/tui palettes use; everything else is 24-bit.
const NAMED: Record<number, Rgb> = { 30: [0, 0, 0], 90: [110, 110, 118], 97: [255, 255, 255] };
const SEQUENCE: RegExp = /\x1b\[([?\d;]*)([@-~])/y;

// the end of every frame src/tui/render.ts writes
const END_FRAME: string = "\x1b[?2026l";
// how long a game must stay quiet after its keys before it counts as done drawing them
const SETTLE_MS: number = 100;
const TIMEOUT_MS: number = 10_000;

// Runs argv on a cols x rows terminal and returns everything it wrote. Rather than guessing at
// delays, it waits for the game: the keys go once the first frame is drawn (raw mode is on by
// then; before it, the terminal itself would act on Ctrl+C and Backspace), and Ctrl+C follows,
// to quit, once a frame after them is drawn and the game has gone quiet. So the keys must change
// the screen.
export async function playInTerminal(argv: string[], keys: string, cols: number, rows: number): Promise<string> {
  const env = {
    ...process.env,
    // script runs its command with $SHELL; the command passes argv through intact
    SHELL: "/bin/sh",
    GAME: argv.map(quoted).join(" "),
    COLS: String(cols),
    ROWS: String(rows),
  };
  const command: string = 'stty cols "$COLS" rows "$ROWS"; eval "$GAME"';
  const child = spawn("script", ["-qec", command, "/dev/null"], { env, stdio: "pipe" });
  let output: string = "";
  let lastData: number = Date.now();
  child.stdout.setEncoding("utf8");
  child.stdout.on("data", (chunk: string) => {
    output += chunk;
    lastData = Date.now();
  });
  const exited: Promise<number | null> = new Promise((resolve) => child.on("close", resolve));
  const frames = (): number => output.split(END_FRAME).length - 1;
  const deadline: number = Date.now() + TIMEOUT_MS;
  async function until(isReady: () => boolean, what: string): Promise<void> {
    while (!isReady()) {
      if (Date.now() > deadline) {
        child.kill();
        throw new Error(`timed out waiting for ${what}: ${argv.join(" ")}`);
      }
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  }
  await until(() => frames() > 0, "the first frame");
  const before: number = frames();
  child.stdin.write(keys);
  await until(() => frames() > before && Date.now() - lastData >= SETTLE_MS, "the keys to be drawn");
  child.stdin.write("\x03");
  const status: number | null = await exited;
  if (status !== 0) throw new Error(`${argv.join(" ")} exited with ${status}`);
  return output;
}

// one shell word, whatever the argument holds
function quoted(argument: string): string {
  return "'" + argument.replace(/'/g, "'\\''") + "'";
}

// Runs argv on pipes that stay open, for the endings spawnSync can't show: it closes stdin after its
// input, which ends a game whether or not the game would have stopped by itself. Here stdin stays
// open after the input. With isReaderGone, stdout's only reader also leaves after the first frame
// and the input keeps coming, so the game's next frame has nowhere to go.
// Resolves with the exit status, or null if the game played on and had to be killed.
export function endOfPiped(argv: string[], input: string, isReaderGone: boolean): Promise<number | null> {
  const child = spawn(argv[0], argv.slice(1), { stdio: ["pipe", "pipe", "inherit"] });
  let repeating: NodeJS.Timeout | undefined;
  // a game that has exited no longer reads; the write that finds out must not fail the test
  child.stdin.on("error", () => {});
  child.stdin.write(input);
  child.stdout.once("data", () => {
    // a game that exited already (a refused argument, say) has no next frame to wait for
    if (!isReaderGone || child.exitCode !== null || child.signalCode !== null) return;
    child.stdout.destroy();
    repeating = setInterval(() => child.stdin.write(input), 10);
  });
  const timeout: NodeJS.Timeout = setTimeout(() => child.kill("SIGKILL"), TIMEOUT_MS);
  return new Promise((resolve) => {
    child.on("exit", (status: number | null) => {
      clearTimeout(timeout);
      clearInterval(repeating);
      child.stdin.destroy();
      resolve(status);
    });
  });
}

// What the alternate screen showed when the game left it. Understands the sequences src/tui
// writes (cursor moves and SGR styles) and skips the other escapes; one UTF-16 unit per cell.
export function lastFrame(output: string, cols: number, rows: number): Cell[][] {
  const screen: Cell[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, (): Cell => ({ char: " ", fg: null, bg: null, bold: false })),
  );
  const start: number = output.indexOf("\x1b[?1049h");
  const leave: number = output.indexOf("\x1b[?1049l");
  const end: number = leave === -1 ? output.length : leave;
  let style: Omit<Cell, "char"> = { fg: null, bg: null, bold: false };
  let row = 0;
  let column = 0;
  let i = Math.max(start, 0);
  while (i < end) {
    if (output[i] === "\x1b") {
      SEQUENCE.lastIndex = i;
      const sequence = SEQUENCE.exec(output);
      if (sequence === null) throw new Error("unexpected escape at " + i);
      if (sequence[2] === "H") [row, column] = sequence[1].split(";").map((n) => Number(n) - 1);
      if (sequence[2] === "m") style = styled(style, sequence[1]);
      i = SEQUENCE.lastIndex;
    } else {
      if (row < rows && column < cols) screen[row][column] = { char: output[i], ...style };
      column++;
      i++;
    }
  }
  return screen;
}

export function textOf(frame: Cell[][]): string[] {
  return frame.map((cells) => cells.map((cell) => cell.char).join("").trimEnd());
}

function styled(style: Omit<Cell, "char">, params: string): Omit<Cell, "char"> {
  const codes: number[] = params === "" ? [0] : params.split(";").map(Number);
  let { fg, bg, bold } = style;
  for (let i = 0; i < codes.length; i++) {
    const code: number = codes[i];
    if (code === 0) [fg, bg, bold] = [null, null, false];
    else if (code === 1) bold = true;
    else if (code in NAMED) fg = NAMED[code];
    else if ((code === 38 || code === 48) && codes[i + 1] === 2) {
      const color: Rgb = [codes[i + 2], codes[i + 3], codes[i + 4]];
      if (code === 38) fg = color;
      else bg = color;
      i += 4;
    }
  }
  return { fg, bg, bold };
}
