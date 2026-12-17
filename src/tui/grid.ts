// A grid of terminal cells that games draw into; render.ts writes it to the terminal.
// Every character takes one column and is one UTF-16 unit: wide characters (emoji, CJK) would need
// width tables, which cost size.
// Drawing outside the grid is clipped.

export type Grid = {
  width: number;
  height: number;
  // chars[y * width + x] is the character code at column x, row y
  chars: Uint16Array;
  // indexes into the palette passed to render.ts; 0 is the terminal's default style
  styles: Uint8Array;
};

const SPACE: number = 32;

export function newGrid(width: number, height: number): Grid {
  const grid: Grid = { width, height, chars: new Uint16Array(width * height), styles: new Uint8Array(width * height) };
  clear(grid);
  return grid;
}

export function clear(grid: Grid): void {
  grid.chars.fill(SPACE);
  grid.styles.fill(0);
}

// char is a UTF-16 code and style a palette index; a cell outside the grid is ignored
export function setCell(grid: Grid, x: number, y: number, char: number, style: number): void {
  if (x < 0 || y < 0 || x >= grid.width || y >= grid.height) return;
  const i: number = y * grid.width + x;
  grid.chars[i] = char;
  grid.styles[i] = style;
}

export function text(grid: Grid, x: number, y: number, value: string, style: number): void {
  for (let i = 0; i < value.length; i++) setCell(grid, x + i, y, value.charCodeAt(i), style);
}

// text centered across the whole grid, a column left of center when the space doesn't split evenly
export function centered(grid: Grid, y: number, value: string, style: number): void {
  text(grid, (grid.width - value.length) >> 1, y, value, style);
}

// paints a rectangle in style, blanking whatever characters it covers
export function fill(grid: Grid, x: number, y: number, width: number, height: number, style: number): void {
  for (let row = y; row < y + height; row++) {
    for (let column = x; column < x + width; column++) setCell(grid, column, row, SPACE, style);
  }
}
