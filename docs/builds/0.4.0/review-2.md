# Review 2 of the 0.4.0 build: need tags are read

An independent review of the working tree against `main`, after fix round 1
(`handover-2.md`), by the brief in this folder and `features/DOCKET.md`.
Everything marked REPRODUCED was run: about eighty git worlds of my own
through the real `refresh` on a copy of the tree, twenty-eight of them also
on an extract of `main`; 31 behaviour mutants and one control, one at a
time, in a copy that was diffed clean against the tree after each.

The brief gained an addendum while this review ran (D15, D16, D20 and D21
are ratified). Nothing below reports their "not ratified" comments.

## Verdict

Both items of review 1's closing list are fixed, and so are both of its
recommended items. The engine holds every docket entry in the worlds the
docket describes, all eight findings of the parked attempt's second review
stay fixed, and no two commits are compared by date. Suite 362 pass,
0 fail; lint and typecheck clean.

Not ready, for two small things. One world makes the outcome that D17
rules out, and neither a scenario nor a sentence says so (finding 1). And
one sentence of the README and the CHANGELOG is false in the commonest
shallow clone, reproduced now by two reviews (finding 2). Neither needs
new machinery.

## Review 1's closing list

| Item | Now |
|---|---|
| 1. State the file move | Fixed. CHANGELOG (the retitle bullet, and a fifth sub-item of item 1) and README say it. REPRODUCED on both trees: `main` a quiet edit, here verdict-coupled with the earlier runs listed |
| 2. Hold it with a scenario | Fixed. Review 1's mutant (a `renamed` event whose title did not change is skipped) now fails "A scenario that failed, was moved to another file as it was, reworded and then passed is sighted" |
| Recommended: a scenario for the healed rename with needs alone | Done. `healedSteps \|\| !sameNeeds(...)` cut to `healedSteps` now fails "A rename that a ruling healed and that moved only the needs records the move as a change" |
| Recommended: the `needs` shape on `changed` rows | Done, in the README. True: a mutant that drops it fails six scenarios |

Left as found, as `handover-2.md` says: the depth-1 clone (finding 2
below), D12 against an added field (finding 3), the unmatched-rows count
and the sample report (finding 4).

## Findings, most serious first

### 1. A need taken off and put back mutes a failure as a quiet edit

- Address: `cino:code` (the D14 test is never reached in this world) and
  `blind:surface` (no scenario, no sentence). Against D14 and D17 `!`.
- World: a reviewed scenario names `sandbox` and passes; a commit takes the
  need off; a run records it failing; a commit puts `sandbox` back; every
  run since is `unmet`. Also with the failure recorded first and the need
  taken off and put back after it.
- REPRODUCED. Reported: a quiet edit and nothing else. Both `unmet` runs
  read `reading: "host"`. No `need-muted failure`. With another need put on
  in place of the old one (`gpu`), the same world is sighted.
- Why: D3 reads the `unmet` runs as the host's doing, since the needs are
  those of the last pass. Those runs leave the series the D14 test reads,
  so "every run since" ranges over no run and the arrival is skipped. D14's
  trigger is met by its letter (last run before the arrival `failed`, not
  sanctioned, every run since `unmet`), and D17 rules out exactly what is
  reported. The README and CHANGELOG sentence "A need arrives on a reviewed
  scenario whose last recorded run before that commit was not a pass, and
  every run recorded since that commit shows `unmet`: sighted" is false
  here.
- Unheld either way: a variant that tests every recorded run since the
  arrival, host-read ones included, sights this world and passes the whole
  suite (362).
- Weight: the present reading is defensible. An honest author who tries
  the scenario without its tag and puts the tag back gets no alarm, and the
  move gives a dishonest one nothing the limit of D8 does not already give.
  But two rulings meet here, the code chose one in silence, and the choice
  is not marked, not held, and not asked of the owner.
- Where: the block "a failure tagged out" in `readHistory`,
  `src/dilution.js` (`since` is taken from `runSeries`, which `readRuns`
  has already thinned).

### 2. "A note says so" is false in a clone of depth 1

- Address: `blind:surface`; the brief's "the README and the CHANGELOG say
  what the code does".
- World: pass, failed, need, `unmet`, `unmet`. Depth 2 and 3: the note is
  given. Depth 1: no note, no sighting.
- REPRODUCED, as in review 1 (its finding 3). The code matches the brief
  ("as the failing-span path does"). The sentence in both documents has no
  exception, and depth 1 is what most continuous-integration checkouts are.
- Where: the truncated-history block in `readHistory`, `src/dilution.js`
  (`sinceBoundary.length > 0`); README "In a shallow clone whose boundary
  hides…"; CHANGELOG, the same bullet.

### 3. D12 is still not held against an added field

- Address: `cino:binding`.
- A mutant that adds a field naming one need as the one lacked, on each
  `unmet` timeline row, survives the whole suite (362). The natural forms
  are killed. As review 1 found; a step that compares a row's keys closes
  it.

### 4. Smaller, on paper

- CHANGELOG item 2 does not say that the unmatched-rows count and its note
  rise by one in that world, nor that the retitled scenario gains a
  never-run item. REPRODUCED; both follow from the item.
- D9 is marked `fence-deferred`; its entry in `OUT-OF-SCOPE.md` sits under
  "Declined — host needs", and the file has a "Deferred" section.
- The docket's need is named N1, and so is an unrelated need in
  `USER-NEEDS.md`.
- `docs/sample-report.md` is still the 0.3.2 report.
- "190 worlds, five differ" in the CHANGELOG is the builder's count; not
  repeated.

## The docket, entry by entry

"Holds" is my own world through `refresh`. A mutant listed as killed made
a named scenario fail.

| Entry | Holds | A scenario fails when broken |
|---|---|---|
| D1 | yes: arrives, leaves, swaps, uncommitted (quiet edit); declared with journal discussion | yes (a `changed` row without needs: 6 fail) |
| D2 | yes: confirmation naming the needs, spent at the pass; nothing before the pass | yes (confirmation without needs; needs want no direction: 10 fail) |
| D3 | yes: `reading: "host"`; an edit before or between such runs stays quiet | yes (host runs kept in the verdicts: 5 fail) |
| D4 | yes: need, `unmet`, pass couples and names the need; an edit beside it couples too; a need changed in the run's commit | yes (needs read from before the run's commit) |
| D5 | yes: never passed; names no need; a near-miss tag is no need | yes (the no-need clause) |
| D6 | yes: picture, downward lookup, neighborhood, timeline | yes (lookup rows; the picture node) |
| D7 | yes: capitals, `@need:`, `@needs-`, a digit first, an underscore, an empty name are no needs; `@needs:a-` is one, as the letter allows; feature and outline tags reach rows and add up | yes (capitals allowed) |
| D8 | fence entry present; nothing built | not applicable |
| D9 | fence entry present; an unknown direction word is a malformed entry and covers nothing | not mutated |
| D10 `!` | does not happen | yes |
| D11 `!` | does not happen: a host run ends no span and spends no sanction; nor does a not-green one | yes |
| D12 `!` | does not happen | natural forms yes; an added field survives (finding 3) |
| D13 | yes: leaves under `drops` (violation) and under `rewords` (confirmed); drop plus need under `drops` (violation naming the need); under two entries both spent; a retitle with a need keeps identity | yes (retitle records no change: 2 fail; touched only when wholly covered) |
| D14 | yes in 9 worlds: plain, skipped before, a reword after, a feature-level tag, need and run in one commit, with a retitle, an outline row, violating, in a subdirectory. Not in the world of finding 1 | yes (7 mutants: `some` to `every`, a need that left, the first run only, a passing scenario, the run named, the wording, the tier) |
| D15 | yes: same second, backdated, backdated after a failure, one second for every commit (four worlds), dates running backwards | yes. No date comparison between two commits in `src/` |
| D16 | yes: unreadable in the pass's commit, in the run's commit, between them; before the pass only is no doubt | yes (a stretch counted only while open at the run: 3 fail) |
| D17 `!` | does not happen in D14's worlds; **happens in the world of finding 1** | yes for D14's worlds; unheld for finding 1 |
| D18 | yes: sighted, the entry named, not spent, the change still listed; at a later pass spent and confirmed; also with a reword in the same commit | yes (stood down; the entry not named) |
| D19 `!` | does not happen | yes |
| D20 | yes: the leak is gone; the other side is sighted; a title that returns; a row in the retitle's commit; the join; a file move | yes (4 mutants, review 1's among them) |
| D21 | yes: pass, need, failed, `unmet` not sighted; of two arrivals only the second | yes |
| D22 to D27 | not re-tested (released as 0.3.2); their scenarios pass and are tagged | not mutated |
| D28 | the two design tests it names exist and pass | not mutated |
| D29 to D31 | D29 seen in the subdirectory world (two manifests read); others not re-tested | not mutated |

The docket text. Lines 1 to 145 (the header, N1, D1 to D17) are byte for
byte the parked copy, and the stash holds the same 145 lines. D18 to D21:
**I could not tell** whether they stand as before the build; the file is
untracked and no earlier copy holds them. D22 to D28 say what
`docs/builds/0.3.2/brief.md` says (rulings 1 to 4, decisions 5 to 7, the
owner's words where the brief quotes them, D28 marked as not his). D29 to
D31 say what the CHANGELOG's 0.3.1 entry says, are marked `[I]`, and a
comment says his words are not in the repository.

## The eight earlier findings

| # | Now |
|---|---|
| 1 | Fixed, REPRODUCED. The retitled scenario that never failed is a quiet edit; failed, retitled, reworded, passed is verdict-coupled, and the CHANGELOG says so |
| 2 | Fixed, REPRODUCED. Pass, need, failed, `unmet`: no sighting. Failed, A, failed, B, `unmet`: only B. Skipped before: "was last recorded as skipped" |
| 3 | Fixed, REPRODUCED in all four worlds with need tags |
| 4 | Fixed, REPRODUCED. Sighted; the statement and a `sanction` field name the fence line |
| 5 | Each claim has a scenario a mutant of mine or of review 1 kills, the healed rename now included |
| 6 | Fixed, REPRODUCED. Both lookups show the needs; the mutant fails both scenarios |
| 7 | Fixed, REPRODUCED. A violation naming the need, and no "never landed" notice. Under `drops` with only a need leaving, the notice is given, and there it is true |
| 8 | Fixed. No `direction` on a change of needs alone; the shallow note exists at depth 2 and 3 (depth 1: finding 2); no step of `main` loosened |

## A project with no need tag

Twenty-six need-less worlds on this tree and on `main`; pictures,
summaries, attention lists and timelines compared after normalising
journal ids. Nine are identical; one differs only by the order of two
journal nodes, which varies between runs of `main` itself. Every other
difference is stated in the CHANGELOG:

- `reading: "not-green"` on an `unmet` run row (4 worlds). Item 3.
- Runs under a former title read, and what follows: a longer timeline, a
  verdict-coupled edit, an assertion decline, a healed rename, a run under
  the present title from before it was taken no longer read (8 worlds).
  Item 1.
- The file move (1 world). Item 1, now in its words.
- A row under a former title another scenario holds (1 world). Item 2,
  with the count noted under finding 4. Where no scenario holds the title
  the row is still the status, on both trees.
- A project in a subdirectory, two manifests and a fence (1 world): `main`
  a quiet edit, here verdict-coupled. Item 4. A removed sanction entry is
  listed here and not on `main`.
- A linked worktree of a shallow clone (1 world): the truncation note here
  and not on `main`. Item 4.

## The subdirectory fix

REPRODUCED. A project two directories below the top of its repository,
with a root manifest, a design manifest and a fence: both manifests' runs
are read, a sanction is spent, a removed fence entry is found, a tag-out
under a sanction is sighted and later confirmed. Its three scenarios fail
when git is given a bare path, and one fails when the shallow check looks
for `.git` at the root.

## The documents

- CHANGELOG 0.4.0 and the README's passages on needs: each sentence checked
  against a world or a mutant. True, with two exceptions: the tag-out
  sentence in the world of finding 1, and "a note says so" at depth 1.
- README counts are right: 266 authored, 17 outlines, 304 rows, suite 362.
- `types/` is identical to a fresh `build:types`. `package.json` and the
  lock are at 0.4.0. `npm outdated` lists only the alias.
- `OUT-OF-SCOPE.md` carries D8 and D9.
- Both committed manifests are reproduced byte for byte by a suite run.

## Per rung

| Rung | Catch run | Result |
|---|---|---|
| `cino:code` | the real `refresh`, the lookups and the timeline query on my own worlds | holds, except finding 1 |
| `cino:binding` | 31 behaviour mutants at the new code, one control | control green; 29 killed, each by a named scenario; 2 survive the whole suite (findings 1 and 3) |
| `cino:assertion`, output | read the Then steps of the needs step file and of the lookup and picture steps | they compare named fields with values from the fixture and from `git log`; the "is not sighted" steps are each killed by a mutant. Not every step read |
| `cino:assertion`, input | compared the hand-written rows and tags with the runners' contract text | agrees: the tag's shape, feature and outline reach, the row's word `unmet`. No recording exists, since no runner that writes it is released: unverified against a runner, and both documents say so |
| `cino:spec` | `git diff main` on features and step code | features: additions only (24, 660, 16 lines; 0 removed), tag lines on 15 scenarios of `main`, no sentence changed. Step code: 12 lines removed, all fixture plumbing; no assertion weakened |
| `cino:decision` | each "roads not taken" and the brief's "not in this release" against the code | none re-taken, none started; the direction words are the four of `main`. Finding 1 is where D3 and D14 meet, not a road re-taken |
| `blind:surface` | looked for worlds the docket's words reach and no scenario does | findings 1 and 2. An outline reviewed by its own title gets no tag-out sighting, and no verdict-coupled edit on `main` either: its rows are the watched things |
| `blind:need` | not run | the docket has one need; `USER-NEEDS.md` is a ledger for another subject |
| `blind:fenced` | read the two new fence entries for verbs | both decline a promise; neither describes a writer |

## Shortest list of what must change

1. Finding 1. Decide the world and make the code, a scenario and the
   documents agree. The narrowest road: keep the reading, hold it with one
   scenario (need taken off, failing, the same need put back, `unmet`
   since: a quiet edit, the runs read as the host's doing), add the
   exception to the tag-out passage of the README and the CHANGELOG, and
   write the question for the owner (D3 against D14 and D17) in the
   hand-over. The other road is to test every recorded run since the
   arrival; it passes the suite as it stands and needs the same scenario
   with the other outcome.
2. Finding 2. Either give the note at depth 1, or say in the README and
   the CHANGELOG that a clone whose boundary is itself a run the host
   could not make gives none.

Recommended, not required: a step that compares the keys of an `unmet`
row (finding 3); the count in CHANGELOG item 2.
