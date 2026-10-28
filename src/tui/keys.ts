// Decoding the bytes stdin sends in raw mode. A printable ASCII key is its character code;
// the special keys games use are negative, and anything else (Esc, arrows, function keys, Alt+key)
// is dropped. One chunk can hold several keys, as when text is pasted, and a slow link can split
// an escape sequence across chunks, so the decoder keeps its place between chunks.

export const ENTER: number = -1;
export const BACKSPACE: number = -2;
// Ctrl+C or Ctrl+D. Esc isn't one: on its own it looks like the start of a split sequence.
export const QUIT: number = -3;

const ESC: number = 27;
const CR: number = 13;
const LF: number = 10;

// where a decoder is between chunks
const BETWEEN_KEYS: number = 0;
const AFTER_ESC: number = 1;
// in a CSI ("ESC [") or SS3 ("ESC O") sequence, which runs to a final byte from @ to ~
const IN_SEQUENCE: number = 2;
const AFTER_CR: number = 3;

export type KeyDecoder = { state: number };

export function newKeyDecoder(): KeyDecoder {
  return { state: BETWEEN_KEYS };
}

export function keysIn(decoder: KeyDecoder, chunk: Buffer): number[] {
  const keys: number[] = [];
  for (let i = 0; i < chunk.length; i++) {
    const byte: number = chunk[i];
    const state: number = decoder.state;
    decoder.state = BETWEEN_KEYS;
    if (state === AFTER_ESC) {
      // anything but a CSI or SS3 introducer is a one-byte sequence (Alt+key)
      if (byte === 91 || byte === 79) decoder.state = IN_SEQUENCE;
    } else if (state === IN_SEQUENCE) {
      if (byte < 64 || byte > 126) decoder.state = IN_SEQUENCE;
    } else if (byte === CR) {
      keys.push(ENTER);
      decoder.state = AFTER_CR;
    } else if (byte === LF) {
      // CR LF, as pasted text can have it, is one Enter
      if (state !== AFTER_CR) keys.push(ENTER);
    } else if (byte === ESC) decoder.state = AFTER_ESC;
    else if (byte === 127 || byte === 8) keys.push(BACKSPACE);
    else if (byte === 3 || byte === 4) keys.push(QUIT);
    else if (byte >= 32 && byte < 127) keys.push(byte);
  }
  return keys;
}
