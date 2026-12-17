What is true about the games, the code and the tooling is in `docs/` (start at `docs/index.md`); this file
says how to work here.

## Goal: a love letter to JavaScript

These games show that JavaScript, which started as the web page's language, can express a game's logic anywhere,
starting with the terminal. They are written in TypeScript and compiled to native executables by scriptc
(pre-1.0, experimental). Ideas from web development should carry over and stay visible: `src/tui/render.ts` diffs
each frame against the screen the way React reconciles the DOM, layouts switch at a height breakpoint like a media
query, and input arrives as events that update state and trigger a redraw. Reach for the idiomatic JavaScript way
to express an idea first. Where it and scriptc pull apart (a callback that falls to the dynamic tier, an API that
costs 20 KB), that is a finding worth recording in the task, not only a workaround.

Small binaries are the constraint that keeps this fair, not the purpose: writing a game in JavaScript shouldn't
mean shipping a hundred megabytes. Weigh binary size whenever you add code.
Current sizes, budgets and how to measure are in `docs/develop/binary-size.md`. Each game's `main.test.ts` enforces
its own size budget that ratchets in 64 KB steps: a change that crosses it raises it one step in the same commit.
Any change in size gets a `Size:` line.

## Choosing what to work on

When there is room to choose (which task, which technique, how far to take a measurement), favor what you
find most interesting, checked against what an expert engineer would also find interesting. Where the two meet
is the default. Interesting means a real question with a measurable answer: how naturally JavaScript expresses
an idea, what a technique costs in binary size or buys in speed, whether a clever approach earns its place over a
plain one. It does not mean novelty for its own sake. Say which way a choice leaned and why, so it can be redirected.

## scriptc comes first

Game code in `src/` (everything except `*.test.ts`) is compiled by scriptc, which embeds no JavaScript engine
and implements only a subset of Node's APIs natively.

- Use Node APIs (`node:fs`, `process`). `tsconfig.json` loads only Node's types.
  Some cost far more binary than they look (`docs/develop/binary-size.md` lists measured costs).
  One new API can pull in tens of KB of runtime, so measure it with `npm run build` before keeping it.
  On clang 23 the file grows in 4 KB pages when code grows (on clang 18, in 8-byte steps), so measure a
  small change with `size` (text plus data) rather than the file size.
- The binary is the source of truth. Node runs code that scriptc can't compile, and unsupported code can
  still build, then throw at runtime. Running `npm run dev` only shows the game works in Node; `npm test` builds
  and exercises the real binary.
- Keep code fully typed. `any` and untyped values fall to scriptc's slower dynamic tier;
  `npm run coverage` fails if likely-hot code does (SC6101).
- Unsupported: `eval` and `new Function` (throw `EvalError`), `WeakRef`, `FinalizationRegistry` callbacks,
  changing class prototypes, object-to-primitive `==`.
- Measure an idiom in the game itself, not a minimal program, which pays for runtime a game has usually linked
  already. Type would-be tuples as `number[]`: a method call on a tuple type falls to the dynamic tier. Measured
  idiom costs and the dynamic-tier tools (`--explain-dynamic`, `--strict`) are in `docs/develop/binary-size.md`.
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
- The commands (`npm ci`, `dev`, `check`, `test`, `coverage`, `build`, `preview`) are in `docs/develop/setup.md`.
  `tools/` is Node-only tooling (shared with the tests), never compiled.

## Commit messages

Short by default; a decision always gets written down, as a Backlog decision record (see Tracking work) added in
the same commit as the code it governs. The comment at that code holds the decision's current state and names its
record (`decision-12`); the commit's `Decision:` line ties the record to when it changed.

```
<area>: <imperative summary, under 60 chars>

<What changed, only what the subject and diff don't make obvious. 1-3 lines, or omit.>

Decision: decision-<n> <title>   (one line per record this commit adds or supersedes)
Size: <before> -> <after> stripped   (whenever the binary size changes)
```

- `area` is a directory in `src/` (`wordgame`, `2048`, `tui`, `common`) or `tooling`, `docs`.
- Wrap the body at 72 columns. No restating the diff, no file lists, no "this commit".
- A commit with no decision gets no `Decision:` line.
- Create a record with `npx backlog decision create "<the choice>" -s accepted`, filling `--context` (why it came
  up), `--decision` (the choice and why), `--alternatives` (the rejected one, if there was a real one) and
  `--consequences` (starting with `Revisit if:`). Decisions 1-29 were carried over from commit messages; older
  commits still hold their reasoning in `Decision:` paragraphs.
- Changing a decision: create the new record, mark the old one with
  `npx backlog decision edit decision-<old> --superseded-by decision-<new> -s superseded`, and update the code
  comment in the same commit.

## Tracking work

Backlog.md is the project management tool: tasks, drafts and decision records are Markdown files under `backlog/`,
versioned with the code and committed with the work they describe (`auto_commit` is off).

- Run it as `npx backlog`: it is a pinned dev dependency, not a global install, so a fresh clone needs only
  `npm ci`. Backlog's own instructions say `backlog`; read that as `npx backlog`. Where `node_modules` may be
  missing, use `npx --no-install backlog`, since npx would otherwise fetch the unrelated `backlog` package.
- Start a session with `npx backlog task list --plain` and pick from open work. `npx backlog board` shows the
  board.
- Drafts hold what isn't committed to yet: game ideas and bugs. Picking one up promotes it to a task
  (`npx backlog draft promote <id>`).
- GitHub Issues stays open as the bug board for other people; the project's own work isn't tracked there.
  Start a session with `gh issue list` too. Turn a new issue worth keeping into a draft that links it (`--ref`),
  and close the issue with a comment naming the draft.
- Every piece of work has a task before it starts. If something new comes up mid-task, add a draft for it
  instead of expanding scope.
- A task's description says what and why; its acceptance criteria name the observable result (a behavior, a
  passing check). The plan goes in the task once work starts, as Backlog's execution guide describes. For a new
  game or a feature whose design has real options to weigh, danny reviews that plan before code is written;
  everything else (bugs, small changes, size budgets, docs, tooling) goes straight to work.
- Statuses: To Do, In Progress, Needs Review (the work exists and waits on danny's verdict), Done. Set
  `--priority high|medium|low` and `--type` (`bug`, `feature`, `enhancement`, ...) on each task.
- Work happens on a branch named `<task id>-<short-slug>` (e.g. `task-12-router-setup`) and lands through a
  pull request. Opening it moves the task to Needs Review; once danny approves, the task moves to Done in its own
  pull request (decision-30).
- Measurements, findings and progress go in the task's notes (`--append-notes`), and longer design writing in a
  Backlog doc (`npx backlog doc create`), not ad-hoc notes files. A decision that should govern all future work
  belongs in this file.

The git remote is named `origin`.

## Backlog.md Workflow version: 1.57.4

This project uses Backlog.md for task and project management.

**At the beginning of each conversation in this project, run `npx backlog instructions overview` before answering or taking action. Re-read it only if you have not read it yet in the current conversation.**

Use the overview to decide whether to search, read, create, or update Backlog tasks.

Before task lifecycle actions, read the matching detailed guide:
- `npx backlog instructions task-creation` before creating or splitting tasks
- `npx backlog instructions task-execution` before planning, changing status or assignee, adding a plan or implementation notes, or implementing task work
- `npx backlog instructions task-finalization` before checking acceptance criteria, writing final summaries, or moving tasks to terminal statuses

Use `npx backlog <command> --help` before running unfamiliar commands. Help shows options, fields, and examples.

Do not edit Backlog task, draft, document, decision, or milestone markdown files directly. Use the `npx backlog` CLI so metadata, relationships, and history stay consistent.

