# Review 1 of the 0.4.0 build: need tags are read

An independent review of the working tree against `main`, by the brief in
this folder and `features/DOCKET.md`. Everything marked REPRODUCED was run:
about sixty git worlds of my own through the real `refresh`, on a copy of
the tree and on an extract of `main`; 41 behaviour mutants and one control,
one at a time, in a copy that was diffed clean after each.

## Verdict

The engine is sound. Every docket entry that is not `!` holds in a world I
built, every `!` entry does not happen, all eight findings of the second
review are fixed, and no two commits are compared by date in new code.
Suite 360 pass, 0 fail; lint and typecheck clean.

Not ready as it stands, for one small reason: a scenario **moved to another
file** now has its earlier runs read by the dilution judgments (on `main` a
quiet edit, here a verdict-coupled edit). That is a change for a project
with no need tag. The documents state it only for a *retitle*, and no
scenario holds it. One sentence and one scenario close it.

## Findings, most serious first

### 1. A move to another file changes sightings; unstated and unheld

- Address: `blind:surface` (no scenario), and the brief's "the CHANGELOG
  states every change against 0.3.2 for a project that uses no need tag".
- World (no need tag): reviewed scenario passes, fails; its file is
  deleted and the scenario, unchanged, is committed in another feature
  file; it is reworded; it passes under the new file.
- REPRODUCED. `main`: a quiet edit, and a timeline without the two runs
  before the move. This tree: a verdict-coupled edit, and both runs listed.
- The behaviour follows from D20 as built (a move is a `renamed` event,
  like a retitle) and is defensible. But D20, the CHANGELOG and the README
  all say "retitled" and "former title", and a moved scenario keeps its
  title. A reader whose file moved cannot find this change in the list.
- Unheld: a mutant that skips `renamed` events whose title did not change
  survives the whole suite (360 pass).
- Where: `runsOfThread` in `src/dilution.js`.

### 2. A healed rename that moved only the needs is held by no scenario

- Address: `cino:binding`.
- World: two scenarios with identical steps; one fails; one commit retitles
  it and gives it a need, steps unchanged (the sibling makes the retitle
  ambiguous, so only a journal ruling heals it); `unmet` since.
- REPRODUCED that the code holds: the change is recorded, the run is read
  not green, and the failure tagged out is sighted.
- Unheld: replacing `healedSteps || !sameNeeds(...)` by `healedSteps`
  survives the whole suite. The healed-rename outline always rewords the
  steps, so that branch is never the one deciding.
- Where: the healing block of `collectHistory` in `src/history.js`.

### 3. A depth-1 clone says nothing where a depth-2 clone gives the note

- Address: `blind:surface`.
- World: pass, failed, need, `unmet`, `unmet`. Cloned at depth 2 or 3: the
  note "the boundary hides when its need arrived" is given. Cloned at
  depth 1 (the boundary is the last `unmet` run): no note, no sighting.
- REPRODUCED. The failing-span note is equally silent at depth 1, so this
  matches "as the failing-span path does"; it is still the commonest
  shallow clone. A question for the owner, not a defect against a ruling.
- Where: the truncated-history block in `readHistory`, `src/dilution.js`
  (`sinceBoundary.length > 0`).

### 4. D12 is held for the `needs` field and the status, not for a new field

- Address: `cino:binding`.
- A mutant that adds a field naming one need as the one lacked, on each
  `unmet` timeline row, survives the whole suite. No step compares a row's
  keys. The natural forms (a need dropped from `needs`, needs on a scenario
  that names none, no `needs` on a lookup row) are all killed.

### 5. Smaller, on paper

- A `changed` row of a timeline carries `needs: {from, to}` when the needs
  moved. The README and CHANGELOG name that shape only for confirmations
  and violations, and name `needs` on run rows as a list. Same key, two
  shapes, one undocumented.
- D15's last clause ("a commit whose place is not known leaves the reading
  not green") is in effect D28's dark path: the whole dilution family goes
  dark. Nothing is misread, and no feature scenario can reach it. Worth a
  line in the docket's next sitting.
- The unmatched-manifest-rows count and its note rise by one in the world
  of CHANGELOG item 2 (two scenarios no longer both claim one row). A
  consequence of that item; `main` undercounted.
- `docs/sample-report.md` is still the 0.3.2 report (the hand-over leaves
  it to the release pass).

## The docket, entry by entry

"Holds" is my own world through `refresh`. "Mutant" is mine; every one
listed as killed made a named scenario fail.

| Entry | Holds | A scenario fails when broken |
|---|---|---|
| D1 | yes: arrival, leaving, uncommitted, all a quiet edit | yes (needs not a change; uncommitted needs ignored) |
| D2 | yes: confirmation naming the needs | yes (confirmation without needs; needs covered by the step direction) |
| D3 | yes: `reading: host`, edit around it stays quiet | yes (host runs left in the verdicts: 5 scenarios fail) |
| D4 | yes: need, `unmet`, pass couples and names the need | yes (needs never compared; needs at a run read from before its commit) |
| D5 | yes: never passed; names no need | yes (both clauses, one mutant each) |
| D6 | yes: picture, both lookups, timeline; no other lookup shows a status | yes (lookup rows, picture, timeline rows, needs trimmed) |
| D7 | yes: the shape; feature and outline tags reach rows. `@needs:a-` and `@needs:a--b` are needs, as the letter allows | yes (shape loosened). Tag reach not mutated: the parser does it |
| D8 | fence entry present; nothing built | not applicable |
| D9 | fence entry present; an unknown direction word is a malformed entry | not mutated |
| D10 `!` | does not happen | yes |
| D11 `!` | does not happen: a host run ends no failing span | yes. "Spends no sanction" has a scenario; I built no world of my own for it |
| D12 `!` | does not happen | natural forms yes; an added field survives (finding 4) |
| D13 | yes: leaves under `adds`, `drops` (violation), `rewords` (confirmed); drop plus need under two entries, both spent; retitle with a need keeps identity | yes (6 mutants); healed needs-only branch survives (finding 2) |
| D14 | yes, in 9 worlds: plain, swap, with a reword, with a retitle, with a file move, need and run in one commit, feature-level tag, outline row, skipped before | yes (passing scenario sighted; a need that left sighted; tier; first run named; note) |
| D15 | yes: same second, backdated, backdated after a failure, every commit in one second | yes. No date comparison in new code |
| D16 | yes: unreadable between the runs is a doubt; unreadable only before the pass is not | yes (stretches ignored; former file ignored) |
| D17 `!` | does not happen | yes |
| D18 | yes: sighted with the entry named, not spent, change still listed; at a later pass spent and confirmed | yes (3 mutants) |
| D19 `!` | does not happen | yes |
| D20 | yes: the leak is gone; the other side is sighted; a title taken later; a former title held by another scenario | yes (3 mutants); the file-move side survives (finding 1) |
| D21 | yes: pass, need, failed, `unmet` not sighted; of two arrivals only the second | yes |
| D22 to D27 | not re-tested (released as 0.3.2); their scenarios pass and are tagged | not mutated |
| D28 | the two design tests it names exist and pass | not mutated |
| D29 to D31 | D29 seen in the subdirectory world (two manifests read); others not re-tested | not mutated |

The docket text. Lines 1 to 145 (the header, N1, D1 to D17) are byte for
byte the parked copy: `diff` shows additions only, after line 145. D18 to
D21: **I could not tell** whether they were left as they stood before the
build; the file is untracked and I found no earlier copy that holds them.
D22 to D28 say what `docs/builds/0.3.2/brief.md` says (rulings 1 to 4,
decisions 5 to 7, the owner's quoted words where the brief has them, D28
marked as not the owner's). D29 to D31 say what the CHANGELOG's 0.3.1
entry says, are marked `[I]`, and a comment says the owner's words are not
in the repository.

## The eight earlier findings

| # | Now |
|---|---|
| 1 | Fixed, REPRODUCED. The retitled scenario that never failed is a quiet edit. Failed under the old title, retitled, reworded, passed: verdict-coupled, and the CHANGELOG says so |
| 2 | Fixed, REPRODUCED. Pass, need, failed, `unmet`: no sighting. Failed, A, failed, B, `unmet`: only B. Skipped before: "was last recorded as skipped" |
| 3 | Fixed, REPRODUCED in all four worlds, with need tags |
| 4 | Fixed, REPRODUCED. Sighted; the statement and a `sanction` field name the fence line |
| 5 | Each claim has a scenario that a mutant of mine killed, except the healed rename with needs alone (finding 2) |
| 6 | Fixed. One function serves both lookups; its mutant fails both scenarios |
| 7 | Fixed, REPRODUCED. Violation naming the need, and no "never landed" notice |
| 8 | Fixed. No `direction` on a change of needs alone; the shallow note exists (depth 1 excepted, finding 3); no step of `main` loosened |

## A project with no need tag

Eighteen need-less worlds on this tree and on `main`; pictures, summaries
and attention lists compared after normalising hashes and ids. Seven are
identical. Every difference in the other eleven is one of these:

- `reading: "not-green"` on an `unmet` run row (5 worlds). CHANGELOG item 3.
- Runs under a former title read, and what follows from it (4 worlds).
  Item 1.
- A row under a former title that another scenario holds (1 world). Item
  2, with the count noted under finding 5.
- The file move (1 world). Item 1 by mechanism, **not by its words**
  (finding 1).

The subdirectory world could not be run on `main` with my harness; its
mutants (three) fail three scenarios. A linked worktree of a shallow clone:
the truncation note is given here and not on `main`, as stated.

## The documents

- CHANGELOG 0.4.0: every sentence checked against a world or a mutant.
  True, except that item 1 is short of the file move, and "a note says so"
  does not hold at depth 1. The count "190 worlds, five differ" is the
  builder's; I did not repeat it.
- README: the passages on needs are true with the same two reservations.
  Counts are right: 264 authored, 17 outlines, 302 rows, suite 360.
- `types/` is identical to a fresh `build:types`. `package.json` and the
  lock are at 0.4.0. `npm outdated` lists only the alias.
- `OUT-OF-SCOPE.md` carries D8 and D9.
- Both committed manifests are reproduced byte for byte by a suite run.

## Per rung

| Rung | Catch run | Result |
|---|---|---|
| `cino:code` | the real `refresh`, lookups, report and CLI on my own worlds | holds |
| `cino:binding` | 41 behaviour mutants, one control | control green; 38 killed; 3 survive the whole suite (findings 1, 2, 4) |
| `cino:assertion`, output | read the new Then steps of the needs file and the lookup and picture steps | they compare named fields with values taken from the fixture and from `git log`; none asserts mere presence. Not every step read |
| `cino:assertion`, input | compared the hand-written rows and tags with the runners' contract text | agrees (feature and outline tags reach rows; the row's word is `unmet`). No recording exists, since no runner that writes it is released: unverified against the runner, and both documents say so. A tagged `Examples` block or a `Rule` is refused by the parser of the runner in use, so "nothing else carries a tag" rests on that parser |
| `cino:spec` | `git diff main` on features and step code | features: additions only (24, 636, 16 lines; 0 removed). Step code: 12 lines removed, all fixture plumbing; no assertion weakened |
| `cino:decision` | each "roads not taken" and the brief's "not in this release" against the code | none re-taken; none started. The builder's own departures are written as questions |
| `blind:surface` | looked for surfaces without a scenario | file move, depth-1 clone (findings 1, 3) |
| `blind:need` | not run | one need in the docket and no ledger to sweep; D29 to D31 serve none, as stated |
| `blind:fenced` | read the two new fence entries for verbs | both decline a promise; neither describes running code |

## Shortest list of what must change

1. State the file move. In the CHANGELOG's list for a project with no need
   tag (item 1) and in the README's matching passage, say that a scenario
   moved to another file is read as a retitled one is: the runs recorded
   before the move are its runs.
2. Hold it with one scenario (failed, moved, reworded, passed: sighted),
   so that the mutant of finding 1 fails.

Recommended, not required: a scenario for finding 2; the `needs` shape on
`changed` rows in the README.
