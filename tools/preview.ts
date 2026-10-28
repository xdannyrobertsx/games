// Plays a game binary in a terminal and writes its last frame as an HTML page, for checking a
// design by eye (or by screenshot) without a terminal at hand.
// usage: npm run preview -- <out.html> <keys> <command...>
//   e.g. npm run preview -- /tmp/frame.html 'about\rslate\r' bin/wordgame crane
// Keys take \r, \n, \e and \xNN escapes and must change the screen. COLS and ROWS set the terminal
// size (default 60x32).
import { writeFileSync } from "node:fs";
import { hasScript, lastFrame, playInTerminal } from "./terminal.ts";
import type { Cell, Rgb } from "./terminal.ts";

// The terminal's own colors, for cells that don't set one.
const FOREGROUND: Rgb = [204, 204, 210];
const BACKGROUND: string = "#1b1c21";
// Each cell is drawn as a box this size: terminal cells are about twice as tall as wide.
const CELL_WIDTH: number = 10;
const CELL_HEIGHT: number = 22;
const LOWER_HALF: string = "▄";
const UPPER_HALF: string = "▀";

const [out, keys, ...command] = process.argv.slice(2);
if (out === undefined || keys === undefined || command.length === 0) {
  process.stderr.write("usage: npm run preview -- <out.html> <keys> <command...>\n");
  process.exit(2);
}
if (!hasScript) {
  process.stderr.write("preview needs util-linux script\n");
  process.exit(1);
}
const cols: number = Number(process.env.COLS ?? 60);
const rows: number = Number(process.env.ROWS ?? 32);
const output: string = await playInTerminal(command, unescape(keys), cols, rows);
writeFileSync(out, page(lastFrame(output, cols, rows), cols));
process.stdout.write(`wrote ${out} (${cols}x${rows})\n`);

function unescape(text: string): string {
  return text
    .replace(/\\x([0-9a-fA-F]{2})/g, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\\r/g, "\r")
    .replace(/\\n/g, "\n")
    .replace(/\\e/g, "\x1b");
}

function css(color: Rgb | null): string {
  return color === null ? "transparent" : `rgb(${color.join(",")})`;
}

// Half blocks are drawn as half-filled boxes, since fonts don't fill a cell's full height.
function cellHtml(cell: Cell): string {
  const fg: string = css(cell.fg ?? FOREGROUND);
  const bg: string = css(cell.bg);
  let background: string = bg;
  let char: string = cell.char;
  if (char === LOWER_HALF) [background, char] = [`linear-gradient(${bg} 50%, ${fg} 50%)`, " "];
  if (char === UPPER_HALF) [background, char] = [`linear-gradient(${fg} 50%, ${bg} 50%)`, " "];
  const weight: string = cell.bold ? ";font-weight:700" : "";
  const escaped: string = char.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `<i style="background:${background};color:${fg}${weight}">${escaped}</i>`;
}

function page(frame: Cell[][], cols: number): string {
  const cells: string = frame.map((row) => row.map(cellHtml).join("")).join("");
  return `<!doctype html><meta charset="utf-8"><title>Preview</title><style>
body { margin: 0; background: ${BACKGROUND} }
.screen { display: grid; grid-template-columns: repeat(${cols}, ${CELL_WIDTH}px);
  grid-auto-rows: ${CELL_HEIGHT}px; width: max-content; padding: 12px;
  font: 15px/${CELL_HEIGHT}px "DejaVu Sans Mono", monospace }
.screen i { font-style: normal; text-align: center; white-space: pre }
</style><div class="screen">${cells}</div>
`;
}
