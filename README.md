# games!

this is a collection of small terminal games written in TypeScript.
they are compiled to small native executables using [scriptc](https://scriptc.dev/):
the wordgame binary is about 480 KB (65 KB of that is the word lists), against about 109 MB from `bun build --compile`.

currently, there's a wordle clone in `src/wordgame/`.
it uses the original Wordle word lists, and the word of the day changes at local midnight.
see `src/wordgame/daily.ts` for how it's picked.

## prerequisites

- Node.js 24 or later, pinned in `.nvmrc`. scriptc's install script runs under it
- clang, which scriptc uses to link

## usage

- `npm install`
- `npm run dev` plays the game in Node
- `npm run build` builds a stripped binary to `bin/wordgame` and prints its size
- `npm test` runs the tests. it rebuilds the binary and plays it end to end, and fails if it outgrows its size budget
- `npm run coverage` fails unless the game compiles fully to native code
- `npm run check` type checks

Node runs the TypeScript directly, so game code sticks to syntax Node can strip (no enums or namespaces).
the binary is what counts, though: scriptc supports only part of Node's APIs,
so something that works under `npm run dev` can still fail in the binary.

###### check [scriptc docs](https://scriptc.dev/llms.txt) often - they're constantly updating!
