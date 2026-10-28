// Writing grids to the terminal. In a terminal, diff() sends only the cells that changed since the last frame;
// when output is piped, plain() writes the whole grid as lines of text.
// A palette maps each style index to its SGR sequence. Each sequence starts with a reset ("\x1b[0;...m"),
// so switching styles never inherits attributes from the previous one.
import { newGrid } from "./grid.ts";
import type { Grid } from "./grid.ts";

// alternate screen (the shell's screen comes back on exit) and hidden cursor
export const ENTER_SCREEN: string = "\x1b[?1049h\x1b[?25l";
export const LEAVE_SCREEN: string = "\x1b[0m\x1b[?25h\x1b[?1049l";
// Synchronized output: terminals that support it show the frame all at once, the rest ignore it.
const BEGIN_FRAME: string = "\x1b[?2026h";
const END_FRAME: string = "\x1b[?2026l";
// a noncharacter, so every cell of an unknown screen differs from any frame
const UNKNOWN_CHAR: number = 0xffff;

// what's on screen when we don't know: at startup and after a resize. The next diff redraws every cell.
export function unknownScreen(width: number, height: number): Grid {
  const screen: Grid = newGrid(width, height);
  screen.chars.fill(UNKNOWN_CHAR);
  return screen;
}

// The escape sequences that turn screen into frame, or "" when nothing changed; screen is updated to match.
// Both grids must be the same size.
export function diff(screen: Grid, frame: Grid, palette: string[]): string {
  let out: string = "";
  let style: number = -1;
  // where the terminal's cursor is, or -1 when a move is needed
  let cursor: number = -1;
  for (let i = 0; i < frame.chars.length; i++) {
    const char: number = frame.chars[i];
    const cellStyle: number = frame.styles[i];
    if (screen.chars[i] === char && screen.styles[i] === cellStyle) continue;
    // a cell at the start of a row needs a move too: the cursor doesn't wrap reliably after the last column
    if (cursor !== i || i % frame.width === 0) {
      out += "\x1b[" + (Math.floor(i / frame.width) + 1) + ";" + ((i % frame.width) + 1) + "H";
    }
    if (style !== cellStyle) {
      out += palette[cellStyle];
      style = cellStyle;
    }
    out += String.fromCharCode(char);
    screen.chars[i] = char;
    screen.styles[i] = cellStyle;
    cursor = i + 1;
  }
  if (out === "") return "";
  return BEGIN_FRAME + out + END_FRAME;
}

// the grid as lines of styled text, without trailing blanks
export function plain(frame: Grid, palette: string[]): string {
  let out: string = "";
  for (let y = 0; y < frame.height; y++) {
    const start: number = y * frame.width;
    let end: number = start + frame.width;
    while (end > start && frame.chars[end - 1] === 32 && frame.styles[end - 1] === 0) end--;
    let style: number = 0;
    for (let i = start; i < end; i++) {
      if (frame.styles[i] !== style) {
        style = frame.styles[i];
        out += palette[style];
      }
      out += String.fromCharCode(frame.chars[i]);
    }
    out += (style !== 0 ? palette[0] : "") + "\n";
  }
  return out;
}
