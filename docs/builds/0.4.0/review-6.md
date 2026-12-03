# Review 6 of the 0.4.0 build: need tags are read

An independent review of fix round 5 (`handover-6.md`), by the last
addendum of the brief and D36 and D37 of `features/DOCKET.md`. The question
was whether this round did what it had to and broke nothing; the engine as
a whole was not reviewed again. Everything marked REPRODUCED was run
through the real `refresh`, `dumpPicture` and `queryAttention`, in copies:
34 git worlds of my own for D36 (25 of them with no need tag, also on an
extract of `main`) and 33 for D37 (on this tree and on the tree review 5
read); review 5's 28 D32 worlds and 39 D34 worlds again; its 32 need-less
worlds on this tree and on `main`; `main`'s own feature suite on `main`'s
source and on this tree's source, 190 pictures each; 20 mutants and a
control at this round's lines, one at a time, the whole suite each, the
copy's `src` identical to the tree's afterwards. Nothing under the
repository was changed but this file.

Two things a reader should know about the method. The world builder is
review 5's (a small library that commits feature files, manifests and
journal entries); the worlds are mine, and review 5's were re-run only to
compare. Another test process, not mine, was running on the machine during
the mutant runs; no run failed that should have passed, and the control
was clean.

## Verdict

Not ready, for one sentence in the README (finding 1). No engine change is
required by anything I found, unless the owner rules finding 1 the other
way.

The round did what the work-list orders. D36 holds in the worlds the brief
names: the three-holder world reads as on `main`, deleting a retitled
earlier holder raises nothing, deleted-and-created-again holds twice and
three times over, and the chains read as D36 words them, with one world
excepted (finding 1). D37 holds in every world I built, and D34's own
world is still sighted. No run is on two timelines in any world. Nothing
else moved. Suite 382 pass, 0 fail; lint and typecheck exit 0; both
committed manifests are reproduced byte for byte by a suite run; `types/`
equals a fresh build.

## Findings, most serious first

### 1. A deleted holder that left the title and came back: its earlier runs under the title are not read, against D36's words and the README's

- Address: `cino:decision` on D36 ("reads the runs that holder read under
  the title"), `blind:surface` (no scenario), and one sentence in the
  README.
- World, no need tag, REPRODUCED on this tree and on `main`: `T` passes,
  fails, is retitled `T2`, is retitled back to `T`, and is deleted. A new
  scenario is created as `T`, reviewed, reworded, and passes. `main`: a
  verdict-coupled edit. This tree: a quiet edit, and the new scenario's
  timeline begins at its creation. The same when the holder was created
  under another title, came to `T`, failed there, left and came back.
- The deleted holder read that failure under the title: it was its own
  run. D36 says the new scenario "reads the runs that holder read under
  the title". The code reads only from the holder's last arrival at the
  title. `handover-6.md` says so (tried and rejected; question 2), and the
  mutant that takes the holder's first arrival for its last survives the
  suite and turns this world back into a verdict-coupled edit.
- The CHANGELOG is true of it: "or came to the title by a retitle, the
  runs recorded under the title before that are not the new scenario's …
  a quiet edit now". The README is not. It says the new scenario "reads
  the runs that holder read under the title, no further back than that
  holder did. So a scenario deleted and created again under its title
  reads the title's earlier runs, as it always did", and names one
  exception, a different scenario retitled away earlier. In this world the
  scenario was deleted and created again under its title, and does not
  read the title's earlier runs.
- Where: `readsTitleFrom`, `src/dilution.js`, the line that takes the
  deleted holder's last `renamed` event; README, the third sub-item under
  the retitle bullet.

### 2. D37 also reaches a live sanction: a second need under a `rewords` entry, on a scenario its host had stopped meeting, now reports nothing. For the owner

- Address: `cino:decision`, a question. Not required: it follows D37 as
  written.
- World, REPRODUCED on both trees: a scenario names need `a` and passes;
  its host stops meeting `a` (`unmet`, read as the host's doing); the
  fence holds a live `rewords` entry; a second need `b` arrives; `unmet`
  since. The tree before this round: a failure tagged out, the entry
  named. This tree: no sighting, no confirmation, nothing in the attention
  list.
- By D37 the run tested is the pass, so D18 does not apply and the entry
  covers the arrival until a pass spends it, as for any need that arrives
  under a sanction on a passing scenario. By the letter of D19's trigger
  ("last recorded run before a need arrived was not a pass … nothing is
  reported") the world is the one D19 rules out. D37 lists D14, D21 and
  D34 as touched, not D18 or D19. No document says anything false about
  it.

### 3. Mutants that survive

- Address: `cino:binding`. Recommended, not required.
- The sighting names the last run recorded before the arrival, not the
  run the test rests on. Survives. World, REPRODUCED under the mutant: a
  need named, pass, failed, `unmet` (the host's doing), a second need,
  `unmet`. The tree names the failed run; the mutant names the `unmet`
  run and still says "where it used to fail". No scenario holds the
  sighted side of D37 (a failure, then host-read runs, then an arrival):
  both `@D37` scenarios assert that nothing is sighted.
- A deleted holder's first retitle, not its last, is where it came to the
  title. Survives, as the hand-over says. It is finding 1's world.
- `<=` for `<` between a leaving and the creation. Survives; I believe it
  equivalent, as the hand-over does, and found no world for it.
- A thread closed as an unconfirmed rename is not read as a deletion.
  Survives. I built one world for it (a three-holder world whose middle
  holder changes title and body in one commit) and it read the same under
  the mutant; not shown to differ.

### 4. Could not tell, or did not do

- The full mutation table: not run, as the brief leaves it to the release
  gate.
- Of the 14 need-less worlds of review 4 that differ from `main`, I
  checked that they are the same 14 and that each picture is identical to
  the one the tree before this round built. I did not derive again, world
  by world, which CHANGELOG item states each; reviews 4 and 5 did.
- Question 3 of `handover-6.md` (a stale row between a deletion and the
  creation is read; after a retitle it is not): REPRODUCED as described,
  the same as `main` on the deletion side. The docket does not settle it.

## The two questions asked of D36

- **Is any run shown on two timelines?** No, in my 34 worlds and review
  5's 28, checked by counting, per run commit, the manifest rows under the
  titles against the timelines that list a run there.
- **Does any sighting rest on a run the rulings give to another
  scenario?** No. Where the title's last holder left by a retitle (worlds
  A and B, the holder deleted before, between, in the same commit as, or
  after the new scenario's creation, need and first `unmet` run; the
  holder retitled again and then deleted; a chain retitled, deleted,
  created, retitled, created) the new scenario has no run from before its
  creation and no sighting. Where the last holder was deleted under the
  title the new scenario reads that holder's runs, which D32 and D36 give
  it: with a need and `unmet` since, it is a failure tagged out on the
  deleted holder's failure.
- **The three-holder world reads as on `main`:** a verdict-coupled edit
  naming the same edit commit, the same span and the same flip, also when
  every commit carries one second and when the second holder's failure is
  in its creating commit. The timelines differ as the CHANGELOG says: the
  first holder's runs are on the retitled scenario's timeline alone.
- **Deleted and created again, twice and three times over:** as on
  `main`, a verdict-coupled edit, with runs between the deletions and the
  creations too.
- Against `main`, of my 25 need-less worlds 14 are sighted alike and 11
  are not. Each of the 11 is stated by the CHANGELOG's item 1: the last
  holder left by a retitle (six, two file moves among them), and no
  further back than the deleted holder read (five, finding 1's two among
  them).

## D37 with D34, D35, D14 and D21

REPRODUCED, 33 worlds on this tree and on the tree before the round.

- Not sighted now, sighted before: pass, host-read `unmet`, a second need,
  `unmet` (one host-read run before and three; the need in the commit of a
  run; a reword between; every commit one second; the second need put on
  twice); the need off and back with no run between; one of two needs off
  and back; one need swapped for another.
- Still sighted: D34's own world, also under a live `rewords` entry (the
  entry named). A not-green `unmet` before the arrival (never passed; no
  need named) and a skipped run before it: "was last recorded as …". A
  failure or a skipped run, then a host-read run, then the arrival: now
  named by the failure or the skipped run, where the tree before named the
  `unmet` run.
- No run that is evidence before the arrival: no sighting, as before.
- No other judgment changed what it reads. Of the 33 worlds, 15 differ
  from the tree before the round, every one only in a `need-muted failure`
  signal and its tier; no timeline row differs. Five worlds aimed at the
  other judgments (an edit around host-read runs, a host-read run in a
  failing span, an assertion decline after one, a sanction not spent by
  one, a later pass and reword) are identical on both trees. Of review 5's
  39 worlds, 37 are identical to what it recorded; the two that differ are
  the two D37 rules.

## The four work-list items

| Item | Result |
|---|---|
| 1. D36 | Done as written but for finding 1. Three scenarios; "deletions are not leavings", "the earliest leaving", "retitles of deleted scenarios unread", "a deleted holder that came by a retitle read as created", "a deleted holder read from the start" and "a closed thread keeps no events" each fail a named scenario. The CHANGELOG's sentences are true in every world I ran, the two 0.3.2 claims the hand-over had not run on `main` included; the README's are true but for finding 1 |
| 2. D37 | Done. Both scenarios fail under the tree before the round's line; D34's scenario fails when the runs since are thinned; D34's own world is still sighted. Finding 2 is its reach; finding 3 an unheld side |
| 3. The three survivors of review 5 | Done. Each mutant, rebuilt against the new code, fails exactly its one new scenario |
| 4. "190 test worlds, five differ" | True. Counted again from both sides: `main`'s feature suite (232 tests, all passing on either source) builds 190 pictures; five differ, one by a run row under a former title and four by `reading: "not-green"` on `unmet` rows of scenarios naming no need |

## That nothing else moved

- Suite: 382 pass, 0 fail, about 110 s, twice. Lint and typecheck exit 0.
  `package.json` and the lock at 0.4.0. `npm outdated` lists only the
  alias. Counts in the README are right: 286 authored (269 scenarios, 17
  outlines), 324 rows, 8 design scenarios, 382.
- Review 5's D32 worlds: 19 of the 26 it ran read as it recorded. The
  seven that differ are the worlds D36 rules: its finding 1 (two worlds)
  and its finding 4 (five: the new scenario no longer reads the runs of a
  retitled holder that was deleted).
- Review 4's 32 need-less worlds: every picture identical to the tree
  before this round; against `main`, 18 identical and the same 14 differ.
- The source this round changed: `titlesLeft`, `readsTitleFrom`, the
  first lines of `runsOfThread`, one line of the tagged-out test, and one
  field on a closed thread in `src/history.js`. The field does not reach
  the picture (REPRODUCED: no `events` key in a dumped picture with a
  closed thread).
- The docket: every line before D36 is what review 5 read. D36 and D37
  each have scenarios carrying the tag. `OUT-OF-SCOPE.md` is unchanged.

## Mutants

One at a time, the whole suite each, control 382 pass.

| Mutant | Outcome |
|---|---|
| Retitles of scenarios deleted since are not read | killed, 1 |
| Deletions are not recorded as leavings | killed, 1 |
| Retitles of living scenarios are not read | killed, 7 |
| The earliest leaving, not the last | killed, 1 |
| After a retitle the title is read from the start (D33) | killed, 8 |
| After a deletion the runs begin at the creation (D32's road not taken) | killed, 3 |
| A deleted holder that came by a retitle is read as if created under the title | killed, 1 |
| A deleted holder created under the title is read from the start | killed, 1 |
| A deletion placed before every creation | killed, 4 (a stack overflow among the failures) |
| A closed thread keeps no events | killed, 3 |
| A retitle after the creation counts (review 5) | killed, 1 |
| Only the first retitle of each scenario (review 5) | killed, 1 |
| The last former title, not the first (review 5) | killed, 1 |
| The run before the arrival read as recorded (the tree before) | killed, 2 |
| The runs since the arrival read thinned (D35) | killed, 1 |
| The run before the arrival passes over every `unmet` run | killed, 2 |
| The sighting names the last recorded run, not the run tested | **survives**, finding 3 |
| A deleted holder's first retitle, not its last | **survives**, finding 1 |
| `<=` for `<` | survives, believed equivalent |
| An unconfirmed rename is not a deletion | survives, not shown to differ |

## Per rung, for this round

| Rung | Catch run | Result |
|---|---|---|
| `cino:code` | the real `refresh` on 67 worlds of my own and 99 of earlier reviews, on this tree, the tree before the round and `main` | holds as written, but for finding 1 |
| `cino:binding` | 20 mutants and a control, whole suite each | 16 killed by named scenarios; 2 real survivors (findings 1 and 3); 2 not shown to differ |
| `cino:assertion`, output | read every step added this round | the fixture steps assert, from `git show`, that a commit was a deletion alone or moved one title line; the timeline steps compare the picture with git's order and the manifest rows as git holds them, not with a value the engine wrote |
| `cino:assertion`, input | not run | this round fed no new kind of foreign input: the `unmet` rows are hand-written as before, unverified against a runner, and the documents say so |
| `cino:spec` | `git diff main` on features and step code; the round's diff against the tree review 5 read; `main`'s own 232 feature tests on this tree's source | features: 951 lines added, none removed; no scenario or step of `main` changed or weakened; `main`'s own scenarios with `main`'s own step code all pass on this source. No step file of `main` changed this round. One scenario of fix round 4 was rewritten from the sighting to no sighting, as D37 rules; it keeps both timeline readings and adds the quiet-edit tier |
| `cino:decision` | each road ruled out, against the worlds | D33 and D35 do not happen; D32's road not taken is not taken; D17 and D19 do not happen in D34's world. D36's words are not built in finding 1's world; D19's letter meets D37 in finding 2's |
| `blind:surface` | looked for worlds the two entries' words reach and no scenario does | findings 1, 2 and 3 |
| `blind:need` | not run | the docket has one need and this round added none |
| `blind:fenced` | read `OUT-OF-SCOPE.md` against the tree review 5 read; looked for a new writer | unchanged; the one new field is read by the dilution engine and written nowhere |

## Shortest list of what must change

1. Finding 1. Make the README's third sub-item under the retitle bullet
   true: say that the new scenario reads the deleted holder's runs under
   the title from where that holder last came to it, so a holder that
   left the title and returned before it was deleted hands on only the
   runs since its return, as the CHANGELOG already says. Or, if the owner
   rules that both stretches are read, change `readsTitleFrom` and hold it
   with a scenario.

Recommended, not required: a scenario for the sighted side of D37 that
names the run it rests on (finding 3). For the owner: the ratification of
D36 and D37; finding 1 (question 2 of `handover-6.md`); finding 2;
question 3 of `handover-6.md`.
