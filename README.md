# games!

this is a collection of small terminal games
written in TypeScript and compiled to small native
executables using [scriptc](https://scriptc.dev/).
it's a love letter to JavaScript:
[here's why](docs/why.md).

- **wordgame**: guess the five-letter word of the
  day in six tries.
  [how to play](docs/play/wordgame.md)
- **2048**: slide the tiles with the arrow keys,
  and equal tiles merge.
  [how to play](docs/play/2048.md)

## quick start

you need Node.js 24 or later and clang
([details](docs/play/install.md)).

```sh
npm ci
npm run build
bin/wordgame
```

everything else, for players and contributors, is
in [the docs](docs/index.md).
