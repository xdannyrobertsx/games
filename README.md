# games!

this is a collection of small terminal games written in TypeScript.
they are compiled to native executables using [scriptc](https://scriptc.dev/).

currently, there's a wordle clone in `src/wordgame/`.
play it with `bun run dev`.
build a binary with `bun run build`,
which runs `bunx scriptc build src/wordgame/main.ts -o bin/wordgame`.
run the tests with `bun test`
and type check with `bun run check`.

if scriptc says its native installation is incomplete after `bun install`,
run `bun pm trust scriptc`.

game code uses Node APIs rather than Bun's,
because scriptc compiles it and doesn't support `Bun.*` or `bun:test`.
tests are the exception, since only Bun runs them.

###### check [scriptc docs](https://scriptc.dev/llms.txt) often - they're constantly updating!
