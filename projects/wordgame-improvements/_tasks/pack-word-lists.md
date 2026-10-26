---
title: "Pack the word lists at 3 bytes per word"
status: todo
priority: low
---

Only needed if a feature would push the binary over the 512 KB budget
(484 KB as of bcf1c43). 26^5 fits in 24 bits, so each word packs into
3 bytes: about 39 KB for both lists, against 65 KB as packed strings now.

Done when the lists are packed this way, lookups and the daily pick give the
same results as before, and the commit records the size saved. Cancel if
the budget is never at risk.
