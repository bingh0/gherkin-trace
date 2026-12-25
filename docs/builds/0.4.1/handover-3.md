# Hand-over 3: the entries as accepted

By the main session (Opus 5.6), 2026-12-24, US Central. Uncommitted, on
`1dbd1c3`. The entries N3 and D49 to D51 were attacked before they were ruled
on, reworded, and accepted by the owner with a new D52 and D53. The docket
holds the wording; this says what the code does for it.

## Built

- **D49**: the behaviour of hand-over 1, unchanged. New words only: the
  prompt is refused *whoever wrote it*.
- **D50**: `developerHeard` in `src/refresh.js` decides whether review status
  is dark: no row that `humanAuthored` accepts was read. Review states are not
  computed then, `reviewedAtClosure` is null, `gt invariant` refuses and the
  sidecar is dark, all from the one dark set. In `src/report.js` the contested
  regions follow heat (dark or withheld) and the closed threads follow rename
  tracking.
- **D51**: `src/parser.js` hashes the code each copy ships (its entry and the
  code files its manifest lists) and records `same` and `sameCode`. The note
  goes out only when the code differs.
- **D52**: `refusedWorkerRuling` in `src/review.js`. It counts a prompt that
  would have ruled had it not come through the worker's door.
- **D53**: no code. The scenario on pastes carries the tag.
- Dev dependencies at the latest: `@types/node` 26.6.12, `oxlint` 1.99.0,
  `typescript` 7.1.2.

## Checked

21 deliberate breaks, one for each clause: 20 caught at once. The one that
survived (a title that holds a ruling word is counted as a ruling) is now held
by the title the D52 scenario uses.

## Choices a reviewer will question

- **Dark is a statement about what was read.** The enumeration of the journal
  goes through a search of common words, so a journal in which the developer
  typed only "ok" can read as dark.
- **The developer is heard on any subject.** One question typed about anything
  makes review status lit and the reviewed set a real 0.
- **The attention list loses "also unreviewed"** on a journal with only others'
  words, as it does with no journal: it is keyed to the same dark set.
- **Break 9 of review 1 is left**: a door other than `hooks` still reads as the
  developer's. treecontext's own reading does the same, and pinning it would
  promise something about doors nobody has seen on a prompt.
- **`sameCode` over-reports**: a change to a shipped adapter that does not parse
  counts as different code. The sentence stays true.
