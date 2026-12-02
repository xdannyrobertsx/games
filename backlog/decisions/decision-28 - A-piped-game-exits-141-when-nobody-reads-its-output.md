---
updated_date: '2026-12-02T03:03:15Z'
id: decision-28
title: A piped game exits 141 when nobody reads its output
date: '2026-12-02T02:35:57Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
On scriptc 0.4.11 a write to a closed pipe fails silently: SIGPIPE is ignored, and neither a stdout 'error' listener nor a write callback fires. Piped into `head -1`, a game played on until killed. Still true on 0.4.17 (TASK-2): without the listener both games run until killed, and a stdout 'error' listener never fires and costs about 360 KB, because it falls to the dynamic tier. The SIGPIPE listener costs 232 bytes of text and data in 2048 and 320 in wordgame.

First recorded in commit 26027e3.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
A piped game exits 141 from a SIGPIPE listener, which is what the signal itself did on 0.4.5.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: scriptc reports EPIPE the way Node does.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Staying on 0.4.5; a stdout 'error' listener, Node's own way, which never fires in the binary.
<!-- SECTION:ALTERNATIVES:END -->

