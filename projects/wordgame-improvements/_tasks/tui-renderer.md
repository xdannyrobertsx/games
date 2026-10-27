---
title: "Draw the screen through a small diffing renderer"
status: todo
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
