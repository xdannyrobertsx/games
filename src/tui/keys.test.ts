import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { isQuit, keysIn, newKeyDecoder } from "./keys.ts";
import type { KeyDecoder, KeyEvent } from "./keys.ts";

// the keys in each chunk, decoded in order by one decoder, written the way a browser would name them
function keys(...chunks: string[]): string[] {
  const decoder: KeyDecoder = newKeyDecoder();
  return chunks.flatMap((chunk) => keysIn(decoder, Buffer.from(chunk, "latin1"))).map(named);
}

function named(event: KeyEvent): string {
  return event.ctrlKey ? "Ctrl+" + event.key : event.key;
}

describe("keysIn", () => {
  test("reads several keys from one chunk", () => {
    assert.deepEqual(keys("ab\r"), ["a", "b", "Enter"]);
  });

  test("keeps a letter's case", () => {
    assert.deepEqual(keys("A"), ["A"]);
  });

  test("reads CR LF as one Enter, and a lone LF as Enter", () => {
    assert.deepEqual(keys("a\r\nb\n"), ["a", "Enter", "b", "Enter"]);
  });

  test("reads CR LF as one Enter when split across chunks", () => {
    assert.deepEqual(keys("a\r", "\n"), ["a", "Enter"]);
  });

  test("reads backspace from either byte terminals send", () => {
    assert.deepEqual(keys("\x7f\x08"), ["Backspace", "Backspace"]);
  });

  test("reads Tab", () => {
    assert.deepEqual(keys("\t"), ["Tab"]);
  });

  test("reads Ctrl+letter as the letter with ctrlKey", () => {
    assert.deepEqual(keys("\x03\x04\x01"), ["Ctrl+c", "Ctrl+d", "Ctrl+a"]);
  });

  test("reads the arrow keys", () => {
    assert.deepEqual(keys("\x1b[A\x1b[B\x1b[C\x1b[D"), ["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft"]);
  });

  test("reads the arrow keys in application cursor mode", () => {
    assert.deepEqual(keys("\x1bOA\x1bOD"), ["ArrowUp", "ArrowLeft"]);
  });

  test("reads an arrow with a modifier as the plain arrow", () => {
    assert.deepEqual(keys("\x1b[1;5C"), ["ArrowRight"]);
  });

  test("reads an arrow split across chunks", () => {
    assert.deepEqual(keys("a\x1b", "[A", "b"), ["a", "ArrowUp", "b"]);
  });

  test("reads an arrow split inside its parameters", () => {
    assert.deepEqual(keys("\x1b[1;", "5C"), ["ArrowRight"]);
  });

  test("reads an arrow pressed after a lone Esc", () => {
    assert.deepEqual(keys("\x1b", "\x1b[A"), ["ArrowUp"]);
  });

  test("reads a control key that cuts an unfinished sequence short", () => {
    assert.deepEqual(keys("\x1b[", "\x03"), ["Ctrl+c"]);
  });

  test("drops a lone Esc", () => {
    assert.deepEqual(keys("\x1b"), []);
  });

  test("drops function keys and Alt+key", () => {
    assert.deepEqual(keys("\x1bOPb\x1b[15~c\x1bxd"), ["b", "c", "d"]);
  });

  test("drops an escape sequence split inside its parameters", () => {
    assert.deepEqual(keys("\x1b[15", "~c"), ["c"]);
  });
});

describe("isQuit", () => {
  test("quits on Ctrl+C", () => {
    assert.equal(isQuit({ key: "c", ctrlKey: true }), true);
  });

  test("quits on Ctrl+D", () => {
    assert.equal(isQuit({ key: "d", ctrlKey: true }), true);
  });

  test("doesn't quit on a plain c", () => {
    assert.equal(isQuit({ key: "c", ctrlKey: false }), false);
  });
});
