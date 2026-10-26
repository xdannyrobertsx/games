// End-to-end tests against the scriptc binary, since Node accepts code that scriptc can't compile.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { statSync } from "node:fs";
import { before, describe, test } from "node:test";
import { answerFor, localDay } from "./daily.ts";

const BIN = "bin/wordgame";
// smallest binary is the point of this project, so growth past this should be a deliberate choice
const SIZE_BUDGET = 512 * 1024;

function play(secret: string, input: string, tz?: string): string {
  const args: string[] = secret === "" ? [] : [secret];
  const env = { ...process.env, TZ: tz ?? process.env.TZ };
  const proc = spawnSync(BIN, args, { input, encoding: "utf8", env });
  assert.equal(proc.status, 0);
  return proc.stdout;
}

before(() => {
  execFileSync("npm", ["run", "build", "--silent"], { stdio: "ignore" });
});

describe("wordgame binary", () => {
  test("stays within the size budget", () => {
    assert.ok(statSync(BIN).size < SIZE_BUDGET);
  });

  test("solves when the secret is guessed", () => {
    assert.match(play("crane", "slate\ncrane\n"), /Solved in 2\/6!/);
  });

  test("reveals the word after six misses", () => {
    const out = play("crane", "slate\n".repeat(6));
    assert.match(out, /Out of guesses\. The word was CRANE/);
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
    assert.match(proc.stderr, /not a 5-letter word from the word list: zzzzz/);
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
