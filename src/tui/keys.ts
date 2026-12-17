// Decoding the bytes stdin sends in raw mode into key events shaped like the browser's KeyboardEvent:
// `key` holds the same names ("a", "Enter", "Backspace", "ArrowUp"), so a game's input handling reads
// like a keydown handler (decision-19). Only the part of KeyboardEvent a terminal can report is here.
// One chunk can hold several keys, as when text is pasted, and a slow link can split an escape
// sequence across chunks, so the decoder keeps its place between chunks. Esc on its own, function
// keys and Alt+key are dropped: a lone Esc looks like the start of a split sequence (decision-13).

export type KeyEvent = { key: string; ctrlKey: boolean };

const ESC: number = 27;
const CR: number = 13;
const LF: number = 10;
const TAB: number = 9;
// Ctrl+H sends the same byte some terminals send for Backspace, so it can only mean Backspace
const CTRL_H: number = 8;
const DELETE: number = 127;
// Ctrl+A to Ctrl+Z send 1 to 26; adding this gives the letter's code
const CTRL_TO_LETTER: number = 96;

// where a decoder is between chunks
const BETWEEN_KEYS: number = 0;
const AFTER_ESC: number = 1;
// in a CSI ("ESC [") or SS3 ("ESC O") sequence, which runs to a final byte from @ to ~
const IN_SEQUENCE: number = 2;
const AFTER_CR: number = 3;

// The final bytes A to D end the arrow keys' sequences, in normal and application cursor mode alike.
// A modifier (Ctrl+Up is "ESC [1;5A") still reads as the plain arrow.
const ARROWS: string[] = ["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft"];
const FINAL_A: number = 65;

export type KeyDecoder = { state: number };

export function newKeyDecoder(): KeyDecoder {
  return { state: BETWEEN_KEYS };
}

export function keysIn(decoder: KeyDecoder, chunk: Buffer): KeyEvent[] {
  const keys: KeyEvent[] = [];
  for (let i = 0; i < chunk.length; i++) {
    const byte: number = chunk[i];
    const state: number = decoder.state;
    decoder.state = BETWEEN_KEYS;
    if (state === AFTER_ESC) {
      // Another Esc starts a sequence of its own, so an arrow pressed after a lone Esc still
      // counts. Anything but a CSI or SS3 introducer is a one-byte sequence (Alt+key).
      if (byte === ESC) decoder.state = AFTER_ESC;
      else if (byte === 91 || byte === 79) decoder.state = IN_SEQUENCE;
    } else if (state === IN_SEQUENCE && byte >= 32) {
      // A control byte can't be part of a sequence, so it ends an unfinished one and is read as a
      // key below: Ctrl+C still quits after a stray Alt+[ (decision-23).
      const arrow: number = byte - FINAL_A;
      if (byte < 64 || byte > 126) decoder.state = IN_SEQUENCE;
      else if (arrow >= 0 && arrow < ARROWS.length) keys.push(plain(ARROWS[arrow]));
    } else if (byte === CR) {
      keys.push(plain("Enter"));
      decoder.state = AFTER_CR;
    } else if (byte === LF) {
      // CR LF, as pasted text can have it, is one Enter
      if (state !== AFTER_CR) keys.push(plain("Enter"));
    } else if (byte === ESC) decoder.state = AFTER_ESC;
    else if (byte === DELETE || byte === CTRL_H) keys.push(plain("Backspace"));
    else if (byte === TAB) keys.push(plain("Tab"));
    else if (byte >= 1 && byte <= 26) keys.push({ key: String.fromCharCode(byte + CTRL_TO_LETTER), ctrlKey: true });
    else if (byte >= 32 && byte < 127) keys.push(plain(String.fromCharCode(byte)));
  }
  return keys;
}

// Ctrl+C or Ctrl+D: raw mode turns off the terminal's own handling of both, so the game has to.
export function isQuit(event: KeyEvent): boolean {
  return event.ctrlKey && (event.key === "c" || event.key === "d");
}

function plain(key: string): KeyEvent {
  return { key, ctrlKey: false };
}
