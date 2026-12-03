# Review 4 of the 0.4.0 build: need tags are read

An independent review of the working tree against `main`, after fix round 3
(`handover-4.md`), by the brief in this folder and `features/DOCKET.md`.
Everything marked REPRODUCED was run: about 115 git worlds of my own through
the real `refresh` on a copy of the tree, 40 of them also on an extract of
`main`; 18 behaviour mutants and one control at the new code, one at a
time, in a copy whose `src` was diffed clean against the tree after each;
the fixer's mutants for review 3's three items, run again. Nothing under
the repository was changed but this file.

## Verdict

Not ready, for one finding.

Review 3's one required item and its two recommended ones are fixed and
held. The engine holds every docket entry in the worlds the docket
describes, no two commits are compared by date, the subdirectory fix
holds, and the documents are true but for one sentence. Suite 366 pass,
0 fail; lint and typecheck exit 0; both committed manifests are reproduced
byte for byte by a suite run.

What is left is the other half of the leak the brief lists first. A
retitled scenario no longer takes the runs of the scenario that holds its
old title. The scenario that takes the old title still takes the retitled
one's earlier runs, and the new signal of this release fires on them
(finding 1).

## Review 3's closing list

| Item | Now |
|---|---|
| 1. "Nothing else differs": the unmatched-rows count | Fixed. REPRODUCED on both trees: `-1` on `main` and `0` here with the one row; `0` on `main` and `1` with the note here when a row names no scenario. CHANGELOG item 2 and the README say so. Held: the 0.3.2 lookup put back fails both `@D20` count scenarios |
| Recommended: D12 against an added field on the picture node and the lookup rows | Fixed. A field naming one need as the one lacked fails the picture scenario (on the node) and both lookup scenarios (on the row) |
| Recommended: a confirmation over two moves of the needs | Fixed. `from` taken of the last move fails "Two changes of needs under one sanction for rewords are confirmed as one…" |

## Findings, most serious first

### 1. A scenario created under a title another scenario held reads that scenario's earlier runs, and is sighted on them

- Address: `cino:code` on D14 and D20; `blind:surface` (no scenario
  reaches the world); and one false sentence in the CHANGELOG.
- World A, REPRODUCED here: `T` passes, then fails; `T` is retitled `T2`; a
  new scenario is created with the title `T` and reviewed; it is given a
  need; every run since shows it `unmet`. The new `T` has no run before its
  need. The tree reports `need-muted failure` on it, at the verdict-coupled
  tier: `lastRunBefore` is the failed run of the scenario that is now `T2`,
  recorded before the new `T` existed, and the statement says "it stopped
  running where it used to fail". D14 does not read a scenario with no run
  before the need this way, and the tree holds that in every other world
  ("no run before": a quiet edit).
- World B, no need tag, REPRODUCED on both trees: the same history, then the
  new `T` is reworded and passes at its first run. It is reported with a
  verdict-coupled edit on a failing span it never had. `main` does the
  same. The CHANGELOG's item 1 says of this release: "A run recorded under
  the present title before the scenario took that title … is no longer the
  scenario's: a scenario that never failed is not given another scenario's
  failure." That is true of a scenario that took the title by a retitle and
  false of one created with it.
- In both worlds, and in the brief's own first world, the timeline of the
  new `T` lists runs from before its `created` row, and the same runs are
  listed on the timeline of `T2`. Two scenarios showing one run is new on
  this tree: `main` gave them to the title's holder alone.
- Why: `runsOfThread`, `src/dilution.js`. `since` starts at minus infinity
  and only a `renamed` event raises it, so a thread that begins with
  `created` reads its title from the start of the history. `handover-1.md`
  names this as a choice for a title a deleted scenario held ("as on
  `main`. D20 rules retitles only"). It was not weighed for a predecessor
  that was retitled and is alive, nor against the new signal.
- A probe, in a copy: raising `since` to the commit of the thread's
  `created` event makes worlds A and B quiet edits and removes the foreign
  rows, and the feature suite and the design tests stay 341 pass, 0 fail.
  So no scenario holds the present behaviour. The probe also changes one
  need-less world against 0.3.2: a scenario deleted after a failure,
  created again under the same title, reworded and passed is a
  verdict-coupled edit on both trees today and a quiet edit under the
  probe. That would need a line in the CHANGELOG, and it is a question for
  the owner.

### 2. Two arrivals that are both failures tagged out: not held

- Address: `cino:binding`. Recommended, not required.
- World: failed; need `a` arrives; `unmet`; need `b` arrives; `unmet`.
  REPRODUCED: two sightings, each naming its own runs, which is what D21
  rules. A mutant that sights only the first arrival (`readHistory`,
  `src/dilution.js`) survives the feature suite and the design tests. In
  both scenarios that carry two arrivals the earlier one is not sighted.

### 3. An `unmet` run row names the needs at that run: not held

- Address: `cino:binding`. Recommended.
- World: `a` named, pass, `unmet`, `a` swapped for `b`, pass. REPRODUCED:
  the `unmet` row shows `needs: ["a"]`, as the README says ("what it
  needed at that run"). A mutant of `readRuns` that shows the latest needs
  on an `unmet` row survives. The same mutant on a row of any other status
  is killed.

### 4. Carried from review 3, unchanged, for the owner

- A scenario reviewed only by a fence entry loses its sighting when the
  entry is deleted. Older than this build; question 1 of `handover-4.md`.
- D9 is `fence-deferred` and its fence entry sits under a heading that
  begins "Declined". The docket's need is named N1, as an unrelated need in
  `USER-NEEDS.md` is. `docs/sample-report.md` is the 0.3.2 report.
- "190 worlds, five differ" in the CHANGELOG: not repeated; I could not
  tell.

## The docket, entry by entry

"Holds" is my own world through `refresh`. "Fails when broken" names a
mutant of this round, or says which review ran one; an entry this round
did not touch is not mutated again.

| Entry | Holds | A scenario fails when broken |
|---|---|---|
| D1 | yes: arrives, leaves, swaps, uncommitted (quiet edit); declared with a journal entry in the interval; tags reordered is no change | yes (the `changed` row without its needs: 6 fail; needs compared by count: 5 fail) |
| D2 | yes: nothing before the pass; a confirmation naming the needs at the pass; two moves confirmed as one | yes (`from` of the last move) |
| D3 | yes: `reading: "host"`; an edit around such runs stays quiet; inside a failing span the run is left out; an assertion decline appears after one | review 3 |
| D4 | yes: a need, a swap, a need that left, a need in the run's own commit; each couples to the pass with no `direction` | review 3; needs by count |
| D5 | yes: never passed; names no need; near-miss tags name no need | review 3 |
| D6 | yes: picture node, downward lookup, neighborhood view, timeline rows and the timeline query; absent where no need is named; no other surface shows a binding status | yes (the neighborhood row without needs; a passed row with the latest needs). An `unmet` row with the latest needs survives (finding 3) |
| D7 | yes: seven near-misses name no need; a feature's tag reaches a scenario and is a tag-out when it arrives on a failing one; outline rows carry the outline's tag. A tag on a `Rule` or an `Examples` block makes the file unreadable to the parser, so nothing else carries a tag | yes (a capital in the name; an underscore) |
| D8 | fence entry present; nothing built | not applicable |
| D9 | fence entry present; the direction words are the four of `main` | not mutated |
| D10 `!` | does not happen | yes |
| D11 `!` | does not happen: neither a host-read nor a not-green `unmet` run spends a sanction or ends a span; the sanction is spent at the next pass | review 2 |
| D12 `!` | does not happen | yes, on all three surfaces now |
| D13 | yes: leaves under `drops` (violation and the "never landed" notice, true there); drop plus need under `drops` (violation naming the need, no notice); one entry for both directions; two entries, both spent, the needs on the `rewords` one (`main` leaves that entry unconsumed); a retitle with a need keeps identity | review 3 |
| D14 | yes in 11 worlds: plain, skipped before, need and run in one commit, with a reword, by a feature tag, across a retitle, violating, in a subdirectory, backdated, one second for every commit, a second arrival. Not when passing, when no run precedes, when the need only left, when a later run is not `unmet`, or with no run since. **Not held in world A of finding 1** | yes (a need that left read as arriving; "used to fail" for any status; the second tier without the signal). Only the first arrival sighted survives (finding 2) |
| D15 | yes: same second, backdated, backdated after a failure, one second for every commit (three worlds), a need dated after a run and committed before it | review 3. `git diff main -- src` adds no comparison of two dates |
| D16 | yes: unreadable between the pass and the run, in the pass's commit, in the run's commit; before the pass only is no doubt | yes (the upper edge moved; a stretch that never ends) |
| D17 `!` | does not happen in D14's worlds; the marked world (a need off and back) is a quiet edit, as stated | review 3 |
| D18 | yes: sighted with the entry named in the statement and a `sanction` field, not spent, the change still listed; at a later pass spent and confirmed; with a journal ruling as well; in a subdirectory | yes (the change stood down: 2 fail; the `sanction` field put on the wrong sightings: 12 fail) |
| D19 `!` | does not happen | review 2 |
| D20 | for a retitled scenario yes: the leak of the brief is gone; the other side is sighted; a title that returns; a host reading and a tag-out carried across a retitle; an uncommitted retitle keeps the runs; a row under a title another scenario holds is not the status. **For the scenario that takes the title: finding 1** | yes (a run in the retitle's own commit kept; the former-title skip removed) |
| D21 | yes: pass, need, failed, `unmet` not sighted; failed, A, failed, B, `unmet` sights only B; failed, A, `unmet`, B, `unmet` sights each | finding 2 for the last world |
| D22 to D27 | not re-tested (released as 0.3.2); their scenarios pass and carry the tags | not mutated |
| D28 | no feature scenario, as the entry says; the design tests it names pass | not mutated |
| D29 to D31 | D29 seen (two manifests read, also in a subdirectory); D30 and D31 not re-tested; their scenarios pass and carry the tags | not mutated |

Every entry but D28 has at least one scenario carrying its tag.

The docket text. Lines 1 to 145 (the header, N1, D1 to D17) are byte for
byte the parked copy. D18 to D21: **I could not tell** whether they stand
as before the build; the file is untracked and no earlier copy holds them.
They agree with what the brief says of them. D22 to D28 say what
`docs/builds/0.3.2/brief.md` says, with the owner's words where the brief
quotes them and D28 marked as not his. D29 to D31 say what the CHANGELOG's
0.3.1 entry says, are marked `[I]`, and a comment says his words are not in
the repository.

## The eight earlier findings

| # | Now |
|---|---|
| 1 | The half the brief describes is fixed, REPRODUCED: the retitled scenario that never failed is a quiet edit, and failed, retitled, reworded, passed is verdict-coupled. The other half is finding 1: in the same world the new `T` lists a run from before it existed |
| 2 | Fixed, REPRODUCED. Pass, need, failed, `unmet`: no sighting. Failed, A, failed, B, `unmet`: only B. Skipped before: "was last recorded as skipped" |
| 3 | Fixed, REPRODUCED in the four worlds with need tags |
| 4 | Fixed, REPRODUCED. Sighted; the statement and a `sanction` field name the fence line; the entry is not spent |
| 5 | Each claim has a scenario; this round's mutants kill all but the two of findings 2 and 3 |
| 6 | Fixed, REPRODUCED on the downward lookup and the neighborhood view; the upward lookup, the exception view and the report show no binding status |
| 7 | Fixed, REPRODUCED. A violation naming the need, and no "never landed" notice |
| 8 | Fixed. No `direction` on a change of needs alone; the shallow note at depth 2 and 3, silence at depth 1; no step of `main` loosened |

## A project with no need tag

Thirty-two need-less worlds on this tree and on `main`; the refresh
summary, every scenario's node, the attention list and each timeline
query compared field by field. Eighteen are identical. The other fourteen:

- `reading: "not-green"` on an `unmet` run row (3 worlds). Item 3.
- Runs under a former title or a former file read, and what follows: a
  longer timeline, a verdict-coupled edit, an assertion decline (8 worlds,
  an uncommitted retitle among them). Item 1.
- A row under a former title another scenario holds: never-run, the count,
  the note (2 worlds). Item 2, now stated in full.
- A project in a subdirectory (1 world): `main` reads no run and no fence
  history. Item 4.

Every difference is one the CHANGELOG states. The sentence of item 1 that
finding 1 quotes claims a change that is not made for a scenario created
under a title: world B reads the same on both trees. The CHANGELOG's two
claims for a project with `unmet` rows were run on both trees: an
assertion decline newly appears after a host-read run, and a confirmation
stays through one. Both true.

## The subdirectory fix

REPRODUCED. A project two directories below the top of its repository,
with a root manifest, a design manifest and a fence with two entries: both
manifests' runs are read, a tag-out under a sanction is sighted in each
tier with its fence line named, a fence entry removed in a later commit is
still read as on a root project (`main` reads none of it), and a shallow
clone is seen as one, also from a linked worktree. Mutants: a bare path for
the manifests fails two scenarios; the old look for `.git/shallow` fails
one.

## The documents

- CHANGELOG 0.4.0 and the README's passages on needs: each sentence checked
  against a world or a mutant. True, with one exception: the sentence of
  item 1 quoted in finding 1.
- README counts are right: 270 authored, 17 outlines, 308 rows, 8 design
  scenarios, suite 366.
- `types/` is identical to a fresh `build:types`. `package.json` and the
  lock are at 0.4.0. `npm outdated` lists only the alias.
- `OUT-OF-SCOPE.md` carries D8 and D9.
- Both committed manifests are reproduced byte for byte by a suite run;
  every row reads `passed`.

## Per rung

| Rung | Catch run | Result |
|---|---|---|
| `cino:code` | the real `refresh`, the lookups, the report and the timeline query on my own worlds | holds, except finding 1 |
| `cino:binding` | 18 behaviour mutants at the new code and one control, each against every feature scenario and the design tests; the fixer's four mutants again, against the named scenarios | control green (341); 16 killed, each by a named scenario; 2 survive (findings 2 and 3); the fixer's four killed |
| `cino:assertion`, output | the mutants are the test: each "names", "is not sighted" and "says nothing else" step I aimed at went red. The Then steps were not all read again | no step found that reads what the build wrote; not every step read |
| `cino:assertion`, input | compared the hand-written rows and tags with the runners' contract text | agrees: the tag's spelling, its near-misses, feature and outline reach, the word `unmet`. No recording exists, since no runner that writes it is released: unverified against a runner, and both documents say so |
| `cino:spec` | `git diff main` on features and step code | features: additions only, no line of `main` removed or changed. Step code: 12 lines removed, all fixture plumbing; no assertion of `main` changed. Every row of both committed manifests reads `passed` |
| `cino:decision` | each "roads not taken" and the brief's "not in this release" against the worlds and the diff | none re-taken, none started: no date tie-break, needs outside the body hash, no need inside a status, four direction words, no step code read |
| `blind:surface` | looked for worlds the docket's words reach and no scenario does | finding 1; finding 4's first point, carried |
| `blind:need` | not run | the docket has one need; `USER-NEEDS.md` is a ledger for another subject |
| `blind:fenced` | read the two new fence entries for verbs | both decline a promise; neither describes code that writes |

## Shortest list of what must change

1. Finding 1. A sighting must not rest on a run recorded before the
   scenario existed, and the CHANGELOG's sentence must be true. The
   narrowest road I found: in `runsOfThread`, start `since` at the commit
   of the thread's `created` event; add a scenario for world A (no
   `need-muted failure`, and the new scenario's timeline lists no run from
   before it was created) and one for world B; state in the CHANGELOG's
   list for a project with no need tag that a scenario created under a
   title no longer reads the runs recorded under that title before it
   existed, the deleted-and-created-again world included. If the owner
   rules instead that such runs are the new scenario's, the CHANGELOG
   sentence is corrected to say so and world A is written into the docket
   as an exception to D14.

Recommended, not required: a scenario in which two arrivals are both
sighted (finding 2); a step that reads the needs on an `unmet` run row
after the needs changed (finding 3).
