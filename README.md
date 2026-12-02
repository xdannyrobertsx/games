# games!

this is a collection of small terminal games written in TypeScript and compiled to small native executables
using [scriptc](https://scriptc.dev/).

## why

it's a love letter to JavaScript.

JavaScript started as the language of the web page, and it's easy to keep thinking of it that way.
but it grew up alongside Node into a language that can express just about anything,
and these games are here to show it in the place you'd least expect: a terminal, with no browser, no DOM and no canvas.

the fun part is that ideas from web development carry over.
the screen is redrawn the way React updates a page: the game describes the whole frame,
and the renderer diffs it against what's already showing and writes only the cells that changed.
the board picks a big or small layout from the terminal's height, like a media query.
keypresses arrive as events with the browser's own key names, like `"ArrowUp"`: they update the game's state,
then the screen redraws.
if you came to programming through the web, the code should feel familiar.

TypeScript is JavaScript with types: Node strips them to run the code, and scriptc uses them to compile it to native code.
small binaries are the constraint that keeps this honest. the wordgame binary is about 600 KB
(65 KB of that is the word lists) and 2048 about 510 KB, against about 109 MB from `bun build --compile`.
writing a game in JavaScript shouldn't mean shipping a hundred megabytes.

## the games

- **wordgame**, in `src/wordgame/`: a wordle clone. it uses the original Wordle word lists,
  and the word of the day changes at local midnight. see `src/wordgame/daily.ts` for how it's picked.
- **2048**, in `src/2048/`: slide the tiles with the arrow keys, and equal tiles merge.
  `bin/2048 <seed>` replays the same game every time.

each game is a directory in `src/` with a `main.ts`. what they share lives in `src/tui/`
(drawing, keys, and running in the terminal) and `src/common/`.

## prerequisites

- Node.js 24 or later, pinned in `.nvmrc`. scriptc's install script runs under it
- clang, which scriptc uses to link

## usage

- `npm install`
- `npm run dev -- <game>` plays a game in Node, e.g. `npm run dev -- 2048`
- `npm run build` builds a stripped binary for each game in `bin/` and prints the sizes
- `npm test` runs the tests. it rebuilds each binary and plays it end to end, and fails if one outgrows its size budget
- `npm run coverage` fails unless every game compiles fully to native code
- `npm run check` type checks

`build` and `coverage` take game names too, to do just those: `npm run build -- 2048`.

Node runs the TypeScript directly, so game code sticks to syntax Node can strip (no enums or namespaces).
the binary is what counts, though: scriptc supports only part of Node's APIs,
so something that works under `npm run dev` can still fail in the binary.

###### check [scriptc docs](https://scriptc.dev/llms.txt) often - they're constantly updating!
