---
id: TASK-6
title: Distill the repo into a docs/ bundle
status: Needs Review
assignee:
  - '@claude'
created_date: '2026-12-17T05:57:17Z'
updated_date: '2026-12-17T06:08:28Z'
labels: []
dependencies: []
priority: medium
type: chore
ordinal: 6000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What a player or contributor needs is spread across the README, .claude/CLAUDE.md, code comments and decision records, and some of it is written nowhere: how to play the binaries, piped play, that the terminal tests need util-linux script (so they are skipped on macOS), how a game plugs into src/tui. danny chose an OKF docs/ bundle (anamnesis) as the canonical home, players first and contributors second; the README becomes a landing page with a quick start, and CLAUDE.md keeps its rules and points into docs/ for facts.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 docs/ is an OKF 0.3 bundle and the anamnesis bundle check passes with no errors or warnings on its pages
- [x] #2 README.md keeps a title, short description, the games, a quick start and a link to docs/index.md; its other facts live in docs/
- [x] #3 .claude/CLAUDE.md links docs/index.md, keeps its rules, moves measured figures and the command list into docs/, and says a task moves to Done in its own pull request (decision-30)
- [x] #4 Unchecked claims (macOS support) are marked Unconfirmed where written
- [x] #5 Only Markdown and Backlog files change; npm test passes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Audit README, CLAUDE.md, comments, decisions and code into a claim ledger (anamnesis begin, phases 0-2).
2. Ask danny the blocking questions; he chose an OKF bundle, players first, decision-30's Done rule, no regeneration docs for words.ts, macOS wanted.
3. Write docs/ (12 concept pages, root and area indexes), slim the README with a quick start, point CLAUDE.md at docs/ (E1-E5), create DRAFT-14.
4. Verify: bundle check, links, npm test, cold read by a fresh agent.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Written 2026-12-17: docs/index.md (OKF 0.3), play/{install,wordgame,2048,piped}.md, develop/{setup,how-a-game-runs,add-a-game,testing,binary-size,upgrade-scriptc,workflow}.md, why.md, area indexes play/index.md and develop/index.md. README slimmed to intro, games, quick start, link. CLAUDE.md: pointer to docs/, sizes, measured costs and command list replaced by links, Done rule fixed to its own pull request (decision-30).
Checks: bundle check 12 concept files, 0 errors, 0 warnings; every relative link and source path resolves; npm test 141 pass. `scriptc run` not passing argv re-checked on 0.6.0 (true).
Unconfirmed in docs: the 109 MB bun figure (why.md), macOS build and play (play/install.md).
Left for danny: CLAUDE.md "Commit messages" and "Tracking work" now overlap develop/workflow.md (not in the approved items, so unchanged).

Cold read (fresh agent, docs only): both tasks doable; binary matched the docs in every case it checked (solve, refused word exit 1, unterminated last line, refused guesses, 141). Fixed in docs: a dependency wording clash, exit 0 when input runs out, secret word case, clang versions, how a new game sets its size budget and that KB is 1,024 bytes, running one test file, the App type with a pointer to src/2048/main.ts, signals when piped. Left for danny: where longer design writing goes (CLAUDE.md says a Backlog doc; workflow.md now says the same); no PATH install story for players.

danny dropped the bun build --compile comparison (109 MB, never re-measured) from why.md, binary-size.md and CLAUDE.md; the "a hundred megabytes" line carries the point without a figure.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
docs/ is now an OKF 0.3 bundle (anamnesis), players first: install, how to play each game, piped play and exit codes; then setup, how a game runs, adding a game, testing, binary size, upgrading scriptc and the workflow. The README is a landing page with a quick start, and CLAUDE.md points into docs/ for sizes, costs and commands and states that a task moves to Done in its own pull request (decision-30). The bun comparison was dropped at danny's request. Checks: bundle check 0 errors and 0 warnings, all links and sources resolve, 141 tests pass, and a cold read by a fresh agent matched the docs to the binary; its gaps were fixed. Unconfirmed: macOS (DRAFT-14). Open for danny: where longer design writing goes, and whether CLAUDE.md's commit and tracking sections should become links to workflow.md.
<!-- SECTION:FINAL_SUMMARY:END -->
