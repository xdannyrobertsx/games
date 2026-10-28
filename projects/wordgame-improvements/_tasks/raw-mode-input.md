---
title: "Type guesses letter by letter in raw TTY mode"
status: done
priority: medium
---

Read keypresses in TTY raw mode so letters appear in the tiles as they're
typed, with backspace and enter, as in the real game. The scriptc docs say
stdin supports TTY raw mode; confirm in the binary before building on it.
Piped input (which the end-to-end tests use) must keep working line by line.

Done when the binary plays this way in a terminal, the tests still pass, and
the commit records the size change.

## Work

Done as part of [tui-renderer](tui-renderer.md), which has the details:
letters go straight into the tiles, Backspace erases, Enter guesses, and
Ctrl+C or Ctrl+D quits (not Esc: over a slow link it can be the first half of an
arrow key). A rejected word stays in the tiles. Piped input still
plays line by line.
