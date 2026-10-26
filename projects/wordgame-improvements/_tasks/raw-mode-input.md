---
title: "Type guesses letter by letter in raw TTY mode"
status: todo
priority: medium
---

Read keypresses in TTY raw mode so letters appear in the tiles as they're
typed, with backspace and enter, as in the real game. The scriptc docs say
stdin supports TTY raw mode; confirm in the binary before building on it.
Piped input (which the end-to-end tests use) must keep working line by line.

Done when the binary plays this way in a terminal, the tests still pass, and
the commit records the size change.
