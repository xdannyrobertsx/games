---
title: "wordgame-improvements"
description: "Gameplay improvements to the terminal Wordle, within the binary size budget"
---

Follow-ups to the terminal Wordle in `src/wordgame/` that came out of the
first sessions: features worth adding now that the game has real word lists,
and the size work that may be needed to make room for them. Every change
still has to compile fully static and stay under the 512 KB budget enforced
in `src/wordgame/main.test.ts`.

**Done when:** each task below is shipped or cancelled with a reason, and the
binary is still under the size budget.

## Tasks

- [Show how many answers are still possible](_tasks/words-left-hint.md)
- [Type guesses letter by letter in raw TTY mode](_tasks/raw-mode-input.md)
- [Pack the word lists at 3 bytes per word](_tasks/pack-word-lists.md)
- [Draw the screen through a small diffing renderer](_tasks/tui-renderer.md)
