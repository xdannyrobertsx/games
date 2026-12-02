---
id: decision-25
title: A 2048 seed must read back exactly as typed
date: '2026-12-02T02:35:55Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
`parseInt` reads leading digits and stops, so "1.5", "12abc" and "1e3" played seed 1 and "0x10" played seed 0, all with exit status 0.

First recorded in commit 0365683.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
A seed must read back exactly as typed, so it is the one spelling of its number; "007" and "+7" are refused along with the rest.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Revisit if: Seeds get shared somewhere that pads or signs them, or scriptc compiles `Number(text)` natively.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
`Number(text)`, which parses "1e3" whole but runs in scriptc's dynamic tier and accepts "0x10" too.
<!-- SECTION:ALTERNATIVES:END -->

