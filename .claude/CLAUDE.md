## Goal: a love letter to JavaScript

These games show that JavaScript, which started as the web page's language, can express a game's logic anywhere,
starting with the terminal. They are written in TypeScript and compiled to native executables by scriptc
(pre-1.0, experimental). Ideas from web development should carry over and stay visible: `src/tui/render.ts` diffs
each frame against the screen the way React reconciles the DOM, layouts switch at a height breakpoint like a media
query, and input arrives as events that update state and trigger a redraw. Reach for the idiomatic JavaScript way
to express an idea first. Where it and scriptc pull apart (a callback that falls to the dynamic tier, an API that
costs 20 KB), that is a finding worth recording in the issue, not only a workaround.

Small binaries are the constraint that keeps this fair, not the purpose: a JavaScript game shouldn't cost what
`bun build --compile` does (measured once at about 109 MB). Weigh binary size whenever you add code.
The wordgame binary is about 540 KB stripped (tens of KB more or less on another toolchain), about 65 KB of it
the word lists; 2048 is about 445 KB. Each game's `main.test.ts` enforces its own size budget that ratchets in 64 KB steps,
wide enough to ignore toolchains and small scriptc releases and narrow enough to catch a method call that falls to the dynamic tier:
a change that crosses it raises it one step in the same commit. Any change in size gets a `Size:` line.

## Choosing what to work on

When there is room to choose (which issue, which technique, how far to take a measurement), favor what you
find most interesting, checked against what an expert engineer would also find interesting. Where the two meet
is the default. Interesting means a real question with a measurable answer: how naturally JavaScript expresses
an idea, what a technique costs in binary size or buys in speed, whether a clever approach earns its place over a
plain one. It does not mean novelty for its own sake. Say which way a choice leaned and why, so it can be redirected.

## scriptc comes first

Game code in `src/` (everything except `*.test.ts`) is compiled by scriptc, which embeds no JavaScript engine
and implements only a subset of Node's APIs natively.

- Use Node APIs (`node:fs`, `process`). `tsconfig.json` loads only Node's types.
  Some cost far more binary than they look: `node:readline` about 11 KB, an `'uncaughtException'` listener
  about 26 KB.
  Stripped size moves in 8-byte steps, but one new API can pull in tens of KB of runtime,
  so measure it with `npm run build` before keeping it.
- The binary is the source of truth. Node runs code that scriptc can't compile, and unsupported code can
  still build, then throw at runtime. Running `npm run dev` only shows the game works in Node; `npm test` builds
  and exercises the real binary.
- Keep code fully typed. `any` and untyped values fall to scriptc's slower dynamic tier;
  `npm run coverage` fails if likely-hot code does (SC6101).
- Unsupported: `eval` and `new Function` (throw `EvalError`), `WeakRef`, `FinalizationRegistry` callbacks,
  changing class prototypes, object-to-primitive `==`.
- Idiom costs, measured on 0.4.11 (#34). A minimal program pays for runtime a game has usually linked already,
  so measure in the game itself: `Number(process.argv[2])` costs 174 KB alone and 1.8 KB in 2048, and holding
  `process.stdout` in a variable costs 240 KB alone and about 600 bytes in 2048.
  A method call on a tuple type, even `.join`, falls to the dynamic tier (about 174 KB in a game), so type such
  values as `number[]`. `Number()` on a `process.argv` element is dynamic where `parseInt` is not.
  An arrow passed to an array method compiles static and costs the same bytes as a top-level function.
  `process.stdin.pause()` is free once a game reads stdin.
  `npm run coverage` passes dynamic code unless it's hot; `scriptc coverage <file> --explain-dynamic` names each
  piece, and its `in dynamic tier` line counts them even when the headline says 100% static.
- No npm dependencies by default. If one is worth it, it needs type declarations, a clean
  `npm run coverage`, a test against the binary, and a look at the size change.
- `src/wordgame/words.ts` is generated (see its header): packed, sorted strings rather than arrays, so the lists cost one byte per letter.
  Don't hand-edit it, and don't convert it to `string[]` without measuring the size.
- `scriptc run` does not pass command-line arguments to the program; build and run `bin/<game>` instead.
- Prerequisites: clang (scriptc links with it) and Node 24+ (scriptc's install script runs under Node).
- scriptc changes quickly. When something seems off, check https://scriptc.dev/llms.txt before assuming.
- scriptc is pinned to an exact version in `package.json`, because a release can move the binary size with no
  game code changed. Upgrade it on purpose, in its own commit with a `Size:` line.

## Node is the tooling

Node 24 (pinned in `.nvmrc`) runs the dev loop and tests; npm is the package manager.

- Node runs `.ts` files directly by stripping types, so use only erasable syntax: no enums, namespaces,
  or constructor parameter properties. `tsc` enforces this (`erasableSyntaxOnly`).
- `npm install`, `npm run <script>`, `npx <package> <command>`
- `npm test` runs `node:test` tests (each game's binary test builds that game first)
- `npm run check` type checks game code and tests with `tsc`
- A game is any `src/<game>/` with a `main.ts`; `src/tui/` and `src/common/` hold what games share.
  `npm run build` builds each game's stripped binary to `bin/` and prints its size, and `npm run coverage` checks
  each compiles fully static; both take game names to do fewer (`npm run build -- 2048`).
  `npm run dev -- <game> [args]` plays one in Node
- `npm run preview -- <out.html> <keys> <command...>` plays a binary in a terminal and writes its last frame as HTML,
  so a design can be checked by screenshot. `tools/` is Node-only tooling (shared with the tests), never compiled

## Commit messages

Short by default; a decision always gets written down. The comment at the code a decision governs holds its
current state; the commit records when and why it changed, so `git log --grep '^Decision:'` is the decision log.

```
<area>: <imperative summary, under 60 chars>

<What changed, only what the subject and diff don't make obvious. 1-3 lines, or omit.>

Decision: <the choice, and why, in a sentence or two; name the rejected alternative if there was a real one>.
Revisit if: <the condition that would change it>.
Supersedes: <short sha> <subject>   (only when replacing an earlier decision)
Size: <before> -> <after> stripped   (whenever the binary size changes)
```

- `area` is a directory in `src/` (`wordgame`, `2048`, `tui`, `common`) or `tooling`, `docs`.
- Wrap the body at 72 columns. No restating the diff, no file lists, no "this commit".
- One `Decision:` block per decision. A commit with no decision gets no block.
- Changing a decision: update its code comment in the same commit and add `Supersedes:`.

## Tracking work

GitHub is the project management tool. Work is
tracked in GitHub Issues, on the `games` project
board linked to this repo
(https://github.com/users/xdannyrobertsx/projects/1).

- Start a session with `gh issue list` and pick
  from open work.
- Every piece of work has an issue before it
  starts. If something new comes up mid-task, open
  an issue for it instead of expanding scope.
- Issues hold what isn't committed to yet: game
  ideas and bugs. `openspec/` holds the plan for
  picked-up work that needs one. Call what's in
  Issues ideas: a proposal here means an OpenSpec
  `proposal.md`.
- Picking up an issue leaves it open and as
  written. Once a change exists, its specs are
  authoritative, so correct anything stale there
  and not in the issue.
- A new game, or a feature whose design has real
  options to weigh, goes through an OpenSpec
  change. On the issue's
  branch: `/openspec-propose` (the proposal links
  the issue), danny reviews the plan,
  `/openspec-apply-change`, then
  `/openspec-archive-change` before merging, so the
  code, plan and specs land in one pull request.
- Everything else (bugs, small changes to a game,
  size budgets, docs, tooling) goes straight to a
  pull request: the issue and a commit's
  `Decision:` line hold what a spec would.
- Specs grow only through changes. Don't write
  specs for existing games up front: their tests
  already pin that behavior.
- The board auto-adds new issues from this repo,
  so `gh issue create` needs no `--project`. Set
  an issue's Status to In Progress when work on it
  starts; closing it (or merging its PR) moves it
  to Done.
- An issue body says what and why, and ends with
  `**Done when:**`, naming the observable result
  (a behavior, a passing check, a merged change).
  Keep it thin: the problem and the outcome.
  Algorithms, file layout and test lists belong in
  the OpenSpec change.
- Labels: `priority:high|medium|low`, plus
  GitHub's defaults (`bug`, `enhancement`, ...)
  for type. `needs-review` means the work exists
  and waits on danny's verdict.
- Work happens on a branch named
  `<issue>-<short-slug>` (e.g. `12-router-setup`)
  and lands through a pull request whose
  description says `Closes #<issue>`, so merging
  closes the issue.
- While an OpenSpec change is open, its options
  and measurements go in the change's `design.md`,
  and the choice that lasts goes in a commit's
  `Decision:` line. Other decisions, findings and
  progress go in the issue or PR thread, not in
  ad-hoc notes files. A decision that should govern
  all future work belongs in this file.

The git remote is named `origin`.

