// 2048's rules, with no terminal I/O.
import { mulberry32 } from "../common/random.ts";

export const SIZE: number = 4;
export const GOAL: number = 2048;
// a new tile is a 4 this often, otherwise a 2
const FOUR_CHANCE: number = 0.1;

export type Direction = "up" | "down" | "left" | "right";

export type Game = {
  // cells[row * SIZE + column] is the tile's value, or 0 for an empty cell
  cells: number[];
  score: number;
  // a tile has reached GOAL; play goes on
  won: boolean;
  random: () => number;
};

export type Slid = { tiles: number[]; points: number };

export function newGame(seed: number): Game {
  const game: Game = { cells: [], score: 0, won: false, random: mulberry32(seed) };
  for (let i = 0; i < SIZE * SIZE; i++) game.cells.push(0);
  spawn(game);
  spawn(game);
  return game;
}

// Every move is the same slide, applied to each row or column read from the edge the tiles move
// toward. A move that changes nothing isn't a move: no tile appears and the player tries another.
export function move(game: Game, direction: Direction): boolean {
  let isChanged: boolean = false;
  for (const line of linesToward(direction)) {
    const values: number[] = [];
    for (const cell of line) values.push(game.cells[cell]);
    const slid: Slid = slide(values);
    for (let i = 0; i < SIZE; i++) {
      if (game.cells[line[i]] !== slid.tiles[i]) isChanged = true;
      game.cells[line[i]] = slid.tiles[i];
    }
    game.score += slid.points;
  }
  if (!isChanged) return false;
  if (game.cells.some(isGoal)) game.won = true;
  spawn(game);
  return true;
}

// Slides a line's tiles toward its start, merging equal neighbors. Each tile merges at most once per
// move and the pair nearest the start merges first, so [2, 2, 4, 0] becomes [4, 4, 0, 0], not [8, 0, 0, 0],
// and [2, 2, 2, 0] becomes [4, 2, 0, 0].
export function slide(line: number[]): Slid {
  const tiles: number[] = [];
  let points: number = 0;
  let waiting: number = 0;
  for (const value of line) {
    if (value === 0) continue;
    if (value === waiting) {
      tiles.push(value * 2);
      points += value * 2;
      waiting = 0;
    } else {
      if (waiting !== 0) tiles.push(waiting);
      waiting = value;
    }
  }
  if (waiting !== 0) tiles.push(waiting);
  while (tiles.length < SIZE) tiles.push(0);
  return { tiles, points };
}

export function isOver(game: Game): boolean {
  for (let row = 0; row < SIZE; row++) {
    for (let column = 0; column < SIZE; column++) {
      const value: number = game.cells[row * SIZE + column];
      if (value === 0) return false;
      if (column + 1 < SIZE && game.cells[row * SIZE + column + 1] === value) return false;
      if (row + 1 < SIZE && game.cells[(row + 1) * SIZE + column] === value) return false;
    }
  }
  return true;
}

// the cell indexes of each row or column, starting from the edge the tiles move toward
function linesToward(direction: Direction): number[][] {
  const last: number = SIZE - 1;
  const lines: number[][] = [];
  for (let n = 0; n < SIZE; n++) {
    if (direction === "left") lines.push(line(n * SIZE, 1));
    else if (direction === "right") lines.push(line(n * SIZE + last, -1));
    else if (direction === "up") lines.push(line(n, SIZE));
    else lines.push(line(last * SIZE + n, -SIZE));
  }
  return lines;
}

// A top-level function, not an arrow: scriptc 0.4.5 compiles an arrow or a nested function passed to an
// array method through its dynamic tier, about 4 KB each; a top-level function stays native.
function isGoal(value: number): boolean {
  return value >= GOAL;
}

function line(start: number, step: number): number[] {
  const cells: number[] = [];
  for (let i = 0; i < SIZE; i++) cells.push(start + i * step);
  return cells;
}

function spawn(game: Game): void {
  const empty: number[] = [];
  for (let i = 0; i < game.cells.length; i++) {
    if (game.cells[i] === 0) empty.push(i);
  }
  const cell: number = empty[Math.floor(game.random() * empty.length)];
  game.cells[cell] = game.random() < FOUR_CHANCE ? 4 : 2;
}
