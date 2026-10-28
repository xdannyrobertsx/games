---
title: "Draw the screen through a small diffing renderer"
status: done
priority: medium
---

A spike to see how much of an OpenTUI-style renderer fits in the size
budget. Write a `src/tui/` module in plain typed TypeScript: a cell buffer
in typed arrays (front and back), a diff pass that writes only changed
cells in one `stdout.write` per frame, alternate screen, hidden cursor,
synchronized output (`?2026`), and box drawing with clipping. Then move
`src/wordgame/screen.ts` onto it in place of clear-and-redraw.

Out of scope: wide characters (emoji, CJK; width tables cost size), mouse,
the Kitty keyboard protocol, flexbox layout (fixed sizes and splits are
enough), and linking OpenTUI's Zig core through FFI.

The scriptc docs list TTY raw mode, `SIGWINCH` listeners and `TextEncoder`
`encodeInto`, but not `process.stdout.columns`/`rows`; check that in the
binary, and fall back to a cursor-position query if it's missing. Pairs
naturally with [raw-mode-input](raw-mode-input.md): input and redraw are
the same loop.

Done when the wordgame draws through the renderer, piped-input tests still
pass, `npm run coverage` is clean, and the commit records the size change.
Cancel if the size cost isn't worth it against the current `screen.ts`.

## Work

Done together with [raw-mode-input](raw-mode-input.md). `src/tui/` has the
grid (`Uint16Array` chars, `Uint8Array` style indexes into a palette), the
diff renderer, and the raw-mode key decoder. Tiles are solid color with
half-block (`▄`/`▀`) top and bottom edges, so a 5x3-cell tile looks square
and every tile has the same shape; a terminal under 30 rows gets 3x2
tiles. The game redraws on `SIGWINCH`. Piped output prints each frame as
plain lines.

Checked in the binary: `isTTY`, `columns`/`rows`, `getWindowSize()`, raw
mode and `SIGWINCH` work; `stdout.write` takes strings only, and stdout's
`'resize'` event doesn't compile.

Size: 484,336 -> 502,064 bytes (+18 KB). The binary grows in 4 KB pages.
Measured costs: `readline` ~20 KB (replaced by splitting stdin lines by
hand), `process.stdin.pause()` ~164 KB (exit instead), an `'end'` listener
4 KB (dropped: a last piped line without a newline isn't played), and an
`'uncaughtException'` listener ~16 KB (callbacks restore the terminal in
`try`/`finally` instead, for 4 KB).

A first frame is ~5.5 KB; a keystroke after that is ~80 bytes.

Verdict: worth it. Terminal tests run the binary on a pseudo-terminal
through util-linux `script` and replay its output to check the screen.
