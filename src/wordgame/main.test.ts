// End-to-end tests against the scriptc binary, since Node accepts code that scriptc can't compile.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { statSync } from "node:fs";
import { before, describe, test } from "node:test";

const BIN = "bin/wordgame";
// smallest binary is the point of this project, so growth past this should be a deliberate choice
const SIZE_BUDGET = 512 * 1024;

function play(secret: string, input: string): string {
  const proc = spawnSync(BIN, [secret], { input, encoding: "utf8" });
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
});
