# Hand-over 1: who is speaking, dark counts, which parser

Built by the main session (Opus 5.6) on 2026-12-24, US Central, in a worktree
on branch `0.5/speaker-and-report`, from `1dbd1c3` (0.4.0). Uncommitted.
Nothing here is ratified: N3 and D49 to D51 are marked `[I]`.

## Why

The JavaScript runner's session ran gt 0.4.0 on its own corpus on 2026-12-05
and sent findings. Three have an answer that follows from what gt already
promises. The rest need a ruling and are not here.

## Built

1. **D49.** `humanAuthored` (`src/util.js`) refuses a row whose `_door` is
   `hooks`. The three places in `src/refresh.js` that turn a journal hit into
   an entry carry the door along.
2. **D50.** `src/report.js` says "dark" in place of the two review counts when
   review status is dark, and counts apart what the fence alone makes reviewed.
3. **D51.** `src/parser.js` records, at refresh, the version that read the
   corpus and the copy the project resolves; the report prints one line.

## Measured on the runner's corpus (scratch clone, copy of its journal)

| | 0.4.0 | this build |
|---|---|---|
| Scenarios reported reviewed | 4 of 272 | 0 of 272 |
| Fence-under-pressure flags | 2 | 0 |

Each of the four rested on one ticket to a review worker; the four rows were
read by hand.

## Rejected

- **Telling a ticket by its kind, `turn-prompt`.** The findings report proposed
  it. treecontext gives that kind to every Antigravity prompt, the developer's
  included (`hooks/agy.js`, `persistence/capture-marks.js`), so the rule would
  have silenced the developer there. A scenario holds this.
- **Mining with a user-role filter**, to get round the 500-result bound. On
  both corpora measured it finds no ruling the present query misses, and 224 of
  272 titles still hit the bound.
- **Printing where the parser is installed.** The report is made to be
  committed; the path is the machine's.

## Deliberate breaks

Twelve, in scratch copies. Ten were caught. One was equivalent (a `realpath`
Node already does; the line is gone). One survived, the door dropped from the
ruling pool; a scenario was added for it.

## What a reviewer may question

- The door rule trusts a mark treecontext writes. `_door: hooks` is also on
  rows that are not prompts; only rows with role `user` reach the rule.
- A worker started without treecontext's ticket is still read as the
  developer. The README and CHANGELOG say so.
- Picture meta gains a `parser` key, so the first refresh after an upgrade
  rewrites the picture with sources unchanged.
- The full suite, the two run manifests and the README's "383/383" are not
  refreshed yet: the machine was loaded by other work.
