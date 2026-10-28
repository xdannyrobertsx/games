import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { newGrid, text } from "./grid.ts";
import type { Grid } from "./grid.ts";
import { diff, plain, unknownScreen } from "./render.ts";

const PALETTE: string[] = ["\x1b[0m", "\x1b[0;1m"];
const BEGIN: string = "\x1b[?2026h";
const END: string = "\x1b[?2026l";

describe("diff", () => {
  test("draws every cell of an unknown screen, moving at each row start", () => {
    const frame: Grid = newGrid(2, 2);
    text(frame, 0, 0, "ab", 0);
    text(frame, 0, 1, "c", 1);
    const out: string = diff(unknownScreen(2, 2), frame, PALETTE);
    assert.equal(out, BEGIN + "\x1b[1;1H\x1b[0mab\x1b[2;1H\x1b[0;1mc\x1b[0m " + END);
  });

  test("writes nothing when nothing changed", () => {
    const frame: Grid = newGrid(3, 1);
    const screen: Grid = unknownScreen(3, 1);
    diff(screen, frame, PALETTE);
    assert.equal(diff(screen, frame, PALETTE), "");
  });

  test("writes only the changed cells", () => {
    const frame: Grid = newGrid(5, 2);
    const screen: Grid = unknownScreen(5, 2);
    diff(screen, frame, PALETTE);
    text(frame, 3, 1, "x", 1);
    assert.equal(diff(screen, frame, PALETTE), BEGIN + "\x1b[2;4H\x1b[0;1mx" + END);
  });
});

describe("plain", () => {
  test("writes styled lines without trailing blanks", () => {
    const frame: Grid = newGrid(6, 2);
    text(frame, 1, 0, "a", 1);
    text(frame, 0, 1, "b", 0);
    assert.equal(plain(frame, PALETTE), " \x1b[0;1ma\x1b[0m\nb\n");
  });
});
