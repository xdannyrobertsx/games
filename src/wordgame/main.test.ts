// End-to-end tests against the scriptc binary, since Node accepts code that scriptc can't compile.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { statSync } from "node:fs";
import { before, describe, test } from "node:test";
import { endOfPiped, hasScript, lastFrame, playInTerminal, textOf } from "../../tools/terminal.ts";
import { LEAVE_SCREEN } from "../tui/render.ts";
import { answerFor, localDay } from "./daily.ts";

const BIN = "bin/wordgame";
// a ratchet: the next 64 KB step above the largest size expected across toolchains (see 2048's main.test.ts).
// Any change that crosses it raises it one step in the same commit.
const SIZE_BUDGET = 10 * 64 * 1024;

function play(secret: string, input: string, tz?: string): string {
  const args: string[] = secret === "" ? [] : [secret];
  const env = { ...process.env, TZ: tz ?? process.env.TZ };
  const proc = spawnSync(BIN, args, { input, encoding: "utf8", env });
  assert.equal(proc.status, 0);
  return proc.stdout;
}

const COLS = 60;

// the last frame the game showed in a COLS x rows terminal, as rows of text
async function frameAfter(keys: string, rows: number): Promise<string[]> {
  return textOf(lastFrame(await playInTerminal([BIN, "crane"], keys, COLS, rows), COLS, rows));
}

before(() => {
  execFileSync("npm", ["run", "build", "--silent", "--", "wordgame"], { stdio: "ignore" });
});

describe("wordgame binary", () => {
  test("stays within the size budget", () => {
    const size: number = statSync(BIN).size;
    assert.ok(size <= SIZE_BUDGET, `${size} bytes is over the ${SIZE_BUDGET}-byte budget`);
  });

  test("solves when the secret is guessed", () => {
    assert.match(play("crane", "slate\ncrane\n"), /Solved in 2\/6!/);
  });

  test("reveals the word after six misses", () => {
    const out = play("crane", "slate\n".repeat(6));
    assert.match(out, /Out of guesses\. The word was CRANE/);
  });

  test("ignores lines that follow the last guess", () => {
    assert.equal(play("crane", "crane\nslate\n"), play("crane", "crane\n"));
  });

  // spawnSync closes stdin, which ends the game anyway; a game fed by a program that stays open must still end
  test("exits once the game is over even while stdin stays open", async () => {
    assert.equal(await endOfPiped([BIN, "crane"], "crane\n", false), 0);
  });

  // 141 is how a shell reports a program that SIGPIPE ended
  test("stops playing once nobody reads its output", async () => {
    assert.equal(await endOfPiped([BIN, "crane"], "abc\n", true), 141);
  });

  test("shows how many words are left after a guess", () => {
    assert.match(play("crane", "slate\n"), /28 words left/);
  });

  test("says 'word' when one is left", () => {
    assert.match(play("eerie", "geese\nmelee\n"), /1 word left/);
  });

  test("rejects guesses that aren't five letters", () => {
    assert.match(play("crane", "abc\n"), /need exactly 5 letters \(a-z\)/);
  });

  test("rejects guesses that aren't in the word list", () => {
    assert.match(play("crane", "aaaaa\n"), /AAAAA is not in the word list/);
  });

  test("exits with status 1 for a secret word that isn't in the word list", () => {
    assert.equal(spawnSync(BIN, ["zzzzz"], { input: "" }).status, 1);
  });

  test("says why it refused the secret word", () => {
    const proc = spawnSync(BIN, ["zzzzz"], { input: "", encoding: "utf8" });
    assert.match(proc.stderr, /not a 5-letter word from the answer list: zzzzz/);
  });

  test("refuses a secret word the daily game would never pick", () => {
    // "aahed" is an accepted guess but not an answer
    assert.equal(spawnSync(BIN, ["aahed"], { input: "" }).status, 1);
  });

  describe("in a terminal", { skip: !hasScript && "needs util-linux script" }, () => {
    // a tile's letter row, as text: the letters, the width of a tile plus its gap apart
    const row = (frame: string[], letters: string): boolean => frame.some((line) => line.trim() === letters);
    const shows = (frame: string[], words: string): boolean => frame.some((line) => line.includes(words));

    test("shows typed letters in the tiles, with backspace", async () => {
      assert.ok(row(await frameAfter("slx\x7fa", 40), "S      L      A"));
    });

    test("falls back to smaller tiles in a short terminal", async () => {
      assert.ok(row(await frameAfter("sla", 24), "S   L   A"));
    });

    test("solves and shows it in the last frame", async () => {
      assert.ok(shows(await frameAfter("slate\rcrane\r", 40), "Solved in 2/6!"));
    });

    test("leaves the final board on the shell's screen after the game", async () => {
      const out: string = await playInTerminal([BIN, "crane"], "slate\rcrane\r", COLS, 40);
      assert.match(out.slice(out.indexOf(LEAVE_SCREEN)), /Solved in 2\/6!/);
    });

    test("reads a pasted CR LF as one Enter", async () => {
      assert.ok(row(await frameAfter("slate\r\n", 40), "S      L      A      T      E"));
    });

    test("doesn't take the LF of a pasted CR LF as a second Enter", async () => {
      assert.ok(!shows(await frameAfter("slate\r\n", 40), "need exactly"));
    });

    test("shows the end of the game even when more keys came with the last guess", async () => {
      assert.ok(shows(await frameAfter("crane\rxyz", 40), "Solved in 1/6!"));
    });

    test("waits for a key to exit even when more keys came with the last guess", async () => {
      assert.ok(shows(await frameAfter("crane\rxyz", 40), "press any key to exit"));
    });

    test("shows the words left mid-game", async () => {
      assert.ok(row(await frameAfter("slate\r", 40), "28 words left"));
    });

    test("drops the words left once solved", async () => {
      assert.ok(!shows(await frameAfter("slate\rcrane\r", 40), "words left"));
    });

    test("says why it rejected a word", async () => {
      assert.ok(shows(await frameAfter("aaaaa\r", 40), "AAAAA is not in the word list"));
    });

    test("keeps the letters of a rejected word", async () => {
      assert.ok(row(await frameAfter("aaaaa\r", 40), "A      A      A      A      A"));
    });
  });

  // The binary must pick the same daily word as Node, at the player's local midnight.
  // These zones are 26 hours apart, so they are always on different dates.
  const zones: { name: string; offsetMinutes: number }[] = [
    { name: "Etc/GMT+12", offsetMinutes: 720 },
    { name: "Pacific/Kiritimati", offsetMinutes: -840 },
  ];
  for (const zone of zones) {
    test(`picks the same word of the day as Node in ${zone.name}`, () => {
      const expected: string = answerFor(localDay(Date.now(), zone.offsetMinutes));
      assert.match(play("", expected + "\n", zone.name), /Solved in 1\/6!/);
    });
  }
});
