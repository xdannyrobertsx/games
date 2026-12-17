---
id: TASK-5
title: Audit code comments against Ousterhout chapters 12-13
status: Needs Review
assignee:
  - '@claude'
created_date: '2026-12-17T05:40:27Z'
updated_date: '2026-12-17T05:42:56Z'
labels: []
dependencies: []
priority: medium
type: chore
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The clean-code-conventions skill asks that comments follow chapters 12 and 13 of "A Philosophy of Software Design": a comment earns its place by saying what the code cannot (why, units, boundaries, invariants, intent at a higher level than the code), not by repeating it. The comments in src/ and tools/ grew over many tasks and scriptc upgrades, and several carry measurements, version numbers and history that may have drifted into repetition of the code or of decision records, while some interfaces may lack the comment that would make them usable without reading their bodies.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every comment in src/ and tools/ (except the generated words.ts) has been read against chapters 12-13, and each one that only repeats its code is removed or rewritten to add what the code does not say
- [x] #2 Exported functions and types whose use is not obvious from their signature carry an interface comment saying what they do, not how
- [x] #3 Comments that cite a decision keep naming its record, and no measured figure is lost without remaining in its decision record or task
- [x] #4 npm run check and npm test pass, and the binary size is unchanged
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read every comment in src/ and tools/ (not words.ts) against chapters 12-13: drop or rewrite any that repeat their code, add precision (units, bounds, preconditions) where an interface leaves it out, and keep the why.
2. Where a comment states a decision, name its record (Ousterhout's cross-module design decisions; CLAUDE.md asks for it too).
3. npm run check, npm test, npm run build to confirm nothing but comments changed.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Audit result: the comments were mostly already non-obvious (why, warnings, invariants); none was pure repetition of its code. Changes:
- Interface precision added where a caller would otherwise read the body: App.palette/draw/keydown (when draw is called and with what grid; keydown never runs once the game is over), runInTerminal returns at once, setCell takes a UTF-16 code and ignores off-grid cells, fill blanks the characters it covers, centered rounds left, isLetters is lowercase-only and passes "", play() and score() preconditions, 2048 Slid and Game.random.
- No comment in code named its decision record, though CLAUDE.md requires it and Ousterhout ch. 13 says cross-module decisions should live in one place and be referenced. 22 references added (decision-5 to -29, where the comment already stated the decision).
- History trimmed to current state: the wordgame end-listener comment (version-by-version costs) and the 2048 seed comment, whose cause and effect were tangled.
- Two decision-8 guards got a comment saying why (a chunk can carry input past the end), not what.
- "one-line layout" (wordgame) renamed to "small layout", the name the code uses (SMALL).
Binary sizes unchanged (2048 527,528, wordgame 626,248); 141 tests pass.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Every comment in src/ and tools/ was read against chapters 12-13 of A Philosophy of Software Design. None only repeated its code; the gaps were missing precision at interfaces (App handlers, runInTerminal, grid cells, isLetters, play/score preconditions) and no decision-record references anywhere, which CLAUDE.md requires. Added interface comments, 22 record references, trimmed two history-laden comments to current state, and fixed one name that disagreed with the code. Comments only: check, 141 tests and binary sizes unchanged. Test comments were read and left as they are.
<!-- SECTION:FINAL_SUMMARY:END -->
