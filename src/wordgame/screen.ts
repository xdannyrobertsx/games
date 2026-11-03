// Drawing the game into a grid; main.ts writes the grid to the terminal.
import { centered, fill, setCell, text } from "../tui/grid.ts";
import type { Grid } from "../tui/grid.ts";
import { WORD_LENGTH, letterIndex } from "./dictionary.ts";
import { MAX_GUESSES, isOver, isSolved } from "./game.ts";
import type { Game } from "./game.ts";
import { ABSENT, CORRECT, PRESENT } from "./score.ts";

// style indexes into PALETTE
const NORMAL: number = 0;
const DIM: number = 1;
const BOLD: number = 2;
// Tiles and keys are a color: a bold white letter on it as background. Each color's index + 1 is
// the color as foreground, for the half blocks that make a tile's top and bottom edges.
const EMPTY: number = 3;
const TYPING: number = 5;
const ABSENT_COLOR: number = 7;
const PRESENT_COLOR: number = 9;
const CORRECT_COLOR: number = 11;
const KEY_COLOR: number = 13;
// an absent letter's key: still a key, but its letter faded
const ABSENT_KEY: number = 15;

export const PALETTE: string[] = [
  "\x1b[0m",
  "\x1b[0;90m",
  "\x1b[0;1m",
  "\x1b[0;1;97;48;2;40;40;44m",
  "\x1b[0;38;2;40;40;44m",
  "\x1b[0;1;97;48;2;86;86;92m",
  "\x1b[0;38;2;86;86;92m",
  "\x1b[0;1;97;48;2;58;58;60m",
  "\x1b[0;38;2;58;58;60m",
  "\x1b[0;1;97;48;2;181;159;59m",
  "\x1b[0;38;2;181;159;59m",
  "\x1b[0;1;97;48;2;83;141;78m",
  "\x1b[0;38;2;83;141;78m",
  "\x1b[0;1;97;48;2;129;131;132m",
  "\x1b[0;38;2;129;131;132m",
  "\x1b[0;38;2;120;120;126;48;2;58;58;60m",
];

const LOWER_HALF: number = 0x2584; // ▄
const UPPER_HALF: number = 0x2580; // ▀

type Layout = { tileWidth: number; tileHeight: number; columnGap: number; keyRowGap: number };
// A terminal cell is about twice as tall as it is wide, so a 5x3 tile whose top and bottom rows are
// half blocks looks square, and the half rows left over space the rows of tiles as wide as the
// two columns between them. A short terminal gets 3x2 tiles with only a top edge: the same idea, smaller.
const LARGE: Layout = { tileWidth: 5, tileHeight: 3, columnGap: 2, keyRowGap: 1 };
const SMALL: Layout = { tileWidth: 3, tileHeight: 2, columnGap: 1, keyRowGap: 0 };

const KEY_ROWS: string[] = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const KEY_WIDTH: number = 3;
const KEY_ROW_WIDTH: number = KEY_ROWS[0].length * (KEY_WIDTH + 1) - 1;

// the size of the one-line layout with a margin, for output that isn't a terminal
export const SMALL_WIDTH: number = KEY_ROW_WIDTH + 4;
export const SMALL_HEIGHT: number = heightOf(SMALL);

// entry is the guess being typed; message and hint go under the keyboard
export function draw(grid: Grid, game: Game, entry: string, message: string, hint: string): void {
  const layout: Layout = grid.height >= heightOf(LARGE) ? LARGE : SMALL;
  let y: number = Math.max(0, (grid.height - heightOf(layout)) >> 1);
  title(grid, y, game);
  y += 2;
  board(grid, y, layout, game, entry);
  y += boardHeight(layout) + 1;
  centered(grid, y, wordsLeft(game), DIM);
  y += 2;
  keyboard(grid, y, layout, game.keys);
  y += keyboardHeight(layout) + 1;
  centered(grid, y, message, NORMAL);
  centered(grid, y + 2, hint, DIM);
}

export function endMessage(game: Game): string {
  if (isSolved(game)) return "Solved in " + game.guesses.length + "/" + MAX_GUESSES + "!";
  return "Out of guesses. The word was " + game.answer.toUpperCase();
}

// Nothing to say before the first guess (the count is the whole list) or once the end message takes over.
export function wordsLeft(game: Game): string {
  if (game.guesses.length === 0 || isOver(game)) return "";
  const count: number = game.candidates.length;
  return count + (count === 1 ? " word left" : " words left");
}

// rows: title, gap, board, gap, words left, gap, keyboard, gap, message, gap, hint
function heightOf(layout: Layout): number {
  return 2 + boardHeight(layout) + 1 + 2 + keyboardHeight(layout) + 1 + 2 + 1;
}

function boardHeight(layout: Layout): number {
  return MAX_GUESSES * layout.tileHeight;
}

function keyboardHeight(layout: Layout): number {
  return KEY_ROWS.length + (KEY_ROWS.length - 1) * layout.keyRowGap;
}

function title(grid: Grid, y: number, game: Game): void {
  const name: string = "WORDGAME  ";
  const count: string = game.guesses.length + "/" + MAX_GUESSES;
  const x: number = (grid.width - name.length - count.length) >> 1;
  text(grid, x, y, name, BOLD);
  text(grid, x + name.length, y, count, DIM);
}

function board(grid: Grid, top: number, layout: Layout, game: Game, entry: string): void {
  const width: number = WORD_LENGTH * (layout.tileWidth + layout.columnGap) - layout.columnGap;
  const left: number = (grid.width - width) >> 1;
  // the row being typed into, or -1 once the game is over
  const typingRow: number = isOver(game) ? -1 : game.guesses.length;
  for (let row = 0; row < MAX_GUESSES; row++) {
    const y: number = top + row * layout.tileHeight;
    for (let i = 0; i < WORD_LENGTH; i++) {
      const x: number = left + i * (layout.tileWidth + layout.columnGap);
      if (row < game.guesses.length) {
        tile(grid, x, y, layout, game.guesses[row].charAt(i), tileColor(game.marks[row][i]));
      } else if (row === typingRow && i < entry.length) {
        tile(grid, x, y, layout, entry.charAt(i), TYPING);
      } else {
        tile(grid, x, y, layout, "", EMPTY);
      }
    }
  }
}

// a tile of two or three rows: a half-block top edge, the letter's row in color, then a bottom edge
// if there's a third row
function tile(grid: Grid, x: number, y: number, layout: Layout, value: string, color: number): void {
  fill(grid, x, y + 1, layout.tileWidth, 1, color);
  text(grid, x + (layout.tileWidth >> 1), y + 1, value.toUpperCase(), color);
  for (let column = x; column < x + layout.tileWidth; column++) {
    setCell(grid, column, y, LOWER_HALF, color + 1);
    if (layout.tileHeight === 3) setCell(grid, column, y + 2, UPPER_HALF, color + 1);
  }
}

function keyboard(grid: Grid, top: number, layout: Layout, keys: number[]): void {
  for (let row = 0; row < KEY_ROWS.length; row++) {
    const letters: string = KEY_ROWS[row];
    const left: number = (grid.width - (letters.length * (KEY_WIDTH + 1) - 1)) >> 1;
    const y: number = top + row * (1 + layout.keyRowGap);
    for (let i = 0; i < letters.length; i++) {
      const x: number = left + i * (KEY_WIDTH + 1);
      const style: number = keyStyle(keys[letterIndex(letters, i)]);
      fill(grid, x, y, KEY_WIDTH, 1, style);
      setCell(grid, x + 1, y, letters.charCodeAt(i) - 32, style);
    }
  }
}

function tileColor(mark: number): number {
  if (mark === CORRECT) return CORRECT_COLOR;
  if (mark === PRESENT) return PRESENT_COLOR;
  return ABSENT_COLOR;
}

function keyStyle(mark: number): number {
  if (mark === CORRECT) return CORRECT_COLOR;
  if (mark === PRESENT) return PRESENT_COLOR;
  if (mark === ABSENT) return ABSENT_KEY;
  return KEY_COLOR;
}
