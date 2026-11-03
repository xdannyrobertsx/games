import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { BACKSPACE, ENTER, QUIT, keysIn, newKeyDecoder } from "./keys.ts";
import type { KeyDecoder } from "./keys.ts";

// the keys in each chunk, decoded in order by one decoder
function keys(...chunks: string[]): number[] {
  const decoder: KeyDecoder = newKeyDecoder();
  return chunks.flatMap((chunk) => keysIn(decoder, Buffer.from(chunk, "latin1")));
}

describe("keysIn", () => {
  test("reads several keys from one chunk", () => {
    assert.deepEqual(keys("ab\r"), [97, 98, ENTER]);
  });

  test("reads CR LF as one Enter, and a lone LF as Enter", () => {
    assert.deepEqual(keys("a\r\nb\n"), [97, ENTER, 98, ENTER]);
  });

  test("reads CR LF as one Enter when split across chunks", () => {
    assert.deepEqual(keys("a\r", "\n"), [97, ENTER]);
  });

  test("reads backspace from either byte terminals send", () => {
    assert.deepEqual(keys("\x7f\x08"), [BACKSPACE, BACKSPACE]);
  });

  test("quits on Ctrl+C", () => {
    assert.deepEqual(keys("\x03"), [QUIT]);
  });

  test("quits on Ctrl+D", () => {
    assert.deepEqual(keys("\x04"), [QUIT]);
  });

  test("drops a lone Esc", () => {
    assert.deepEqual(keys("\x1b"), []);
  });

  test("drops arrows, function keys, and Alt+key", () => {
    assert.deepEqual(keys("\x1b[Aa\x1bOPb\x1b[1;5Cc\x1bxd"), [97, 98, 99, 100]);
  });

  test("drops an escape sequence split after its introducer", () => {
    assert.deepEqual(keys("a\x1b", "[A", "b"), [97, 98]);
  });

  test("drops an escape sequence split inside its parameters", () => {
    assert.deepEqual(keys("\x1b[1;", "5Cc"), [99]);
  });
});
