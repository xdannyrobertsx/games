// Drawing 2048 into a grid; main.ts writes the grid to the terminal.
import { centered, fill, setCell, text } from "../tui/grid.ts";
import type { Grid } from "../tui/grid.ts";
import { GOAL, SIZE, isOver } from "./game.ts";
import type { Game } from "./game.ts";

// style indexes into PALETTE
const DIM: number = 1;
const BOLD: number = 2;
// A tile's style is its color as background with its number on top; the next index is the color as
// foreground, for the half blocks that make the tile's top and bottom edges (see wordgame/screen.ts).
const EMPTY: number = 3;
// a 2 is the first tile color, a 4 the second, and so on; the last color serves every bigger tile
const FIRST_TILE: number = 5;

// red, green, blue. An array, not a [number, number, number] tuple: scriptc 0.6.0 sends a method
// call on a tuple (even .join) to its dynamic tier, which costs about 247 KB of binary (decision-21).
type Rgb = number[];
const EMPTY_COLOR: Rgb = [58, 58, 60];
// The classic 2048 colors, light to warm to gold. The first two are pale, so their numbers are dark.
const TILE_COLORS: Rgb[] = [
  [238, 228, 218],
  [237, 224, 200],
  [242, 177, 121],
  [245, 149, 99],
  [246, 124, 95],
  [246, 94, 59],
  [237, 207, 114],
  [237, 204, 97],
  [237, 200, 80],
  [237, 197, 63],
  [237, 194, 46],
  [60, 58, 50],
];
const DARK_NUMBERS: number = 2;

export const PALETTE: string[] = [
  "\x1b[0m",
  "\x1b[0;90m",
  "\x1b[0;1m",
  ...tileStyles(EMPTY_COLOR, "97"),
  ...TILE_COLORS.flatMap((color: Rgb, i: number): string[] => tileStyles(color, i < DARK_NUMBERS ? "30" : "97")),
];

const LOWER_HALF: number = 0x2584; // ▄
const UPPER_HALF: number = 0x2580; // ▀

// As in wordgame, a tile whose top and bottom rows are half blocks looks square when it is about
// twice as wide as its full rows are tall, and the half rows left over space the rows of tiles as
// wide as the columns between them. A short terminal gets flatter tiles with the same idea.
type Layout = { tileWidth: number; tileHeight: number; columnGap: number };
const LARGE: Layout = { tileWidth: 8, tileHeight: 5, columnGap: 2 };
const SMALL: Layout = { tileWidth: 6, tileHeight: 3, columnGap: 1 };

// no 4x4 game can score more (the most is under 4 million), so every frame is one width (decision-26)
const MOST_SCORE: number = 9999999;

// the small layout with a margin, for output that isn't a terminal, and wide enough for the end
// message at any score, or a high score would lose its first and last characters
export const SMALL_WIDTH: number = Math.max(boardWidth(SMALL) + 4, overMessage(MOST_SCORE).length);
export const SMALL_HEIGHT: number = heightOf(SMALL);

export const PLAYING_HINT: string = "arrow keys to slide · ctrl+c to quit";

export function draw(grid: Grid, game: Game, hint: string): void {
  const layout: Layout = grid.height >= heightOf(LARGE) ? LARGE : SMALL;
  let y: number = Math.max(0, (grid.height - heightOf(layout)) >> 1);
  title(grid, y, game);
  y += 2;
  board(grid, y, layout, game);
  y += boardHeight(layout) + 1;
  centered(grid, y, message(game), BOLD);
  centered(grid, y + 2, hint, DIM);
}

export function message(game: Game): string {
  if (isOver(game)) return overMessage(game.score);
  if (game.won) return "You made " + GOAL + "! Keep going";
  return "";
}

function overMessage(score: number): string {
  return "No moves left. Final score " + score;
}

// rows: title, gap, board, gap, message, gap, hint
function heightOf(layout: Layout): number {
  return 2 + boardHeight(layout) + 1 + 2 + 1;
}

function boardHeight(layout: Layout): number {
  return SIZE * layout.tileHeight;
}

function boardWidth(layout: Layout): number {
  return SIZE * (layout.tileWidth + layout.columnGap) - layout.columnGap;
}

function title(grid: Grid, y: number, game: Game): void {
  const name: string = "2048  ";
  const score: string = "score " + game.score;
  const x: number = (grid.width - name.length - score.length) >> 1;
  text(grid, x, y, name, BOLD);
  text(grid, x + name.length, y, score, DIM);
}

function board(grid: Grid, top: number, layout: Layout, game: Game): void {
  const left: number = (grid.width - boardWidth(layout)) >> 1;
  for (let row = 0; row < SIZE; row++) {
    for (let column = 0; column < SIZE; column++) {
      const x: number = left + column * (layout.tileWidth + layout.columnGap);
      tile(grid, x, top + row * layout.tileHeight, layout, game.cells[row * SIZE + column]);
    }
  }
}

// a half-block top edge, full rows in the tile's color with the number on the middle one, and a
// half-block bottom edge
function tile(grid: Grid, x: number, y: number, layout: Layout, value: number): void {
  const style: number = tileStyle(value);
  const middle: number = y + (layout.tileHeight >> 1);
  const label: string = value === 0 ? "" : String(value);
  fill(grid, x, y + 1, layout.tileWidth, layout.tileHeight - 2, style);
  text(grid, x + ((layout.tileWidth - label.length) >> 1), middle, label, style);
  for (let column = x; column < x + layout.tileWidth; column++) {
    setCell(grid, column, y, LOWER_HALF, style + 1);
    setCell(grid, column, y + layout.tileHeight - 1, UPPER_HALF, style + 1);
  }
}

function tileStyle(value: number): number {
  if (value === 0) return EMPTY;
  const color: number = Math.min(Math.log2(value) - 1, TILE_COLORS.length - 1);
  return FIRST_TILE + 2 * color;
}

// a tile's two styles: the color behind a bold number, and the color alone for its edges
function tileStyles(color: Rgb, number: string): string[] {
  const rgb: string = color.join(";");
  return ["\x1b[0;1;" + number + ";48;2;" + rgb + "m", "\x1b[0;38;2;" + rgb + "m"];
}
