# Hand-over 1: the first build of 0.3.2 (the main session)

## What was built

- `src/dilution.js`: `commitOrder(root)` (position of each commit on the
  first-parent line) and `inCommitOrder(order)` (a comparator over
  `{commit, date}`); `computeDilution` takes `order` and uses the comparator
  for: the order of a scenario's edits, the search for the green that spends
  a sanction, the equality "the latest run is the spending run", the start
  and end of a failing span, the pick of the last judged drop and the
  decline window, deletion retirement, and the truncation boundary (which
  now also takes the boundary commit). `collectVerdicts` attaches `commit`
  to every verdict and sorts several manifests' runs by the comparator.
- `src/refresh.js`: builds the order once and passes it; an outline's rows
  are gathered per run by commit, not by date.
- A fix found on the way: a sanction entry stays live for edits committed
  before the run that spends it (`inWindow` in `computeDilution`). On `main`
  the entry was marked spent as soon as its first covered edit was judged,
  so a second covered edit ahead of the first green read as uncovered.
- Nine scenario blocks (ten rows) in `features/dilution.feature` under
  "Order is the order of commits, never of their dates", with step code.
- `README.md`, `CHANGELOG.md` (a 0.3.2 entry) and the version were written
  BEFORE the review and the rulings A1, B1, C1. They still say "a run and
  an edit in one commit are one moment — that run is not after that edit".
  That is now false and must be rewritten.

## What was tried and rejected

- Falling back to dates when a commit's position is unknown. It is in the
  code and the review showed it is never reached in a real refresh and is
  not a consistent ordering when mixed with positions. My intent for the
  fix round: date comparison only when NO order was given at all (a caller
  that passes none, as `test/design/classifiers.test.js` may); with an
  order, a committed moment whose commit is not on the line fails the
  refresh loudly (history moved while it was read); the working tree
  (commit `''`) is after every commit.
- Rebasing the parked 0.4.0 work (a stash named "0.4.0 parked work"). It
  carried need-tag code patched onto date comparisons. This branch starts
  clean from `main`; the stash is a reference for the NEXT step only.

## What was surprising

- A scenario I wrote to hold the decline window failed against code that
  looked right, and exposed the early-spend bug above.
- A fixture that alternated a bystander's status per STEP, not per run,
  wrote identical manifest bytes for two runs, so one run silently did not
  exist. The story fixture now asserts that every run left a manifest
  commit.
- The review's most serious finding was not in the engine but in how the
  engine tells `refresh.js` which edits were covered: by date string.

## What a reviewer is likely to question

- **The same-commit rule.** I first made "same commit = same moment"
  explicit and wrote a scenario for it ("A passing run recorded in the very
  commit of a sanctioned edit does not spend the sanction"). Ruling A1
  reverses that; the scenario's outcome flips and its title must change.
- **Timeline order and bytes.** Ruling C1 adds a commit to every verdict
  event and moves `sanction-spent` events into place, so pictures of
  watched scenarios change in bytes even on ordinary histories. The
  CHANGELOG must say so; the claim "an ordinary history reads as it did"
  can only be about signals, not bytes.
- **Sanction-entry rows in the timeline.** They have a day, not a commit.
  My intent: order the commit-bearing rows by history, then place each
  day-only row before the first row whose date is later than its day,
  which reproduces the old order on an ordinary history.
- **Four comparisons left as time on purpose**: a commit against a fence
  entry's day (`dilution.js`, three places), and a commit against a
  journal time (`review.js`, `heat.js`, `fence.js`, `refresh.js` closure
  intervals). Ruling 1 allows this; the review's finding 8 shows what it
  leaves open.
