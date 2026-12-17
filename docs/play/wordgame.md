---
type: Reference
title: wordgame
description: How to play wordgame: guessing the five-letter word of the day in six tries.
tags: [players, wordgame]
sources:
  - id: main
    resource: ../../src/wordgame/main.ts
    title: src/wordgame/main.ts
  - id: daily
    resource: ../../src/wordgame/daily.ts
    title: src/wordgame/daily.ts · localDay, answerFor
  - id: score
    resource: ../../src/wordgame/score.ts
    title: src/wordgame/score.ts · score
  - id: screen
    resource: ../../src/wordgame/screen.ts
    title: src/wordgame/screen.ts
  - id: words
    resource: ../../src/wordgame/words.ts
    title: src/wordgame/words.ts (generated word lists)
  - id: keys
    resource: ../../src/tui/keys.ts
    title: src/tui/keys.ts · isQuit
generated: { by: anamnesis/0.3.0, at: "2026-12-17T05:57:16Z" }
---

# wordgame

Guess the five-letter word in six tries. After each guess, every letter is marked.

```sh
bin/wordgame            # today's word
bin/wordgame crane      # a word you choose, e.g. to play with a friend
```

The word you choose can be in any case: `CRANE` plays the same as `crane`.[^main]

## Keys

| Key | Does |
|---|---|
| a–z | types a letter into the current row (up to five) |
| Backspace | deletes the last letter |
| Enter | plays the row as a guess |
| Ctrl+C, Ctrl+D | quits |

Esc does not quit.[^keys] A guess that is not five letters, or not in the word list, is refused with a
message, and its letters stay so you can fix them.[^main]

## Marks

Each guessed letter, and its key on the keyboard below the board, takes a color:[^screen]

- **green**: the letter is in the word, in that spot
- **yellow**: the letter is in the word, in another spot
- **gray**: the letter is not in the word (its key fades)

A repeated letter is only marked yellow as many times as the word has it.[^score] A key keeps the best mark
its letter has had.

After each guess, the line under the board says how many answers are still possible ("12 words left").

## The word of the day

Everyone gets the same word on the same day, and it changes at **your** local midnight.[^daily] No word
repeats until all 2,315 answers have been played, about 6.3 years.

A word given on the command line must be one of those 2,315 answers; any other word exits with status 1 and
says why.[^main] The game also accepts 10,657 other words as guesses, which are never the answer.[^words]
The lists are the original Wordle word lists, as `words.ts` records,[^words] and they are fixed: they are not
expected to change.

## Ending

The game ends when you solve it or after six guesses, and says which. Press any key to exit; the final board
stays on the screen.

## Terminal size

The game picks its layout from the terminal's height: full-size tiles from 32 rows, smaller tiles below
that.[^screen] Anything that doesn't fit is cut off.

To play without a terminal (scripted, or from a pipe), see [Playing without a terminal](piped.md).

[^main]: `src/wordgame/main.ts`
[^daily]: `src/wordgame/daily.ts · localDay, answerFor`
[^score]: `src/wordgame/score.ts · score`
[^screen]: `src/wordgame/screen.ts · draw, LARGE`
[^words]: `src/wordgame/words.ts`, list headers
[^keys]: `src/tui/keys.ts · isQuit`
