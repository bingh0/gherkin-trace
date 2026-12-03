# Review 5 of the 0.4.0 build: need tags are read

An independent review of fix round 4 (`handover-5.md`), by the last
addendum of the brief and D32 to D35 of `features/DOCKET.md`. The question
was whether this round did what it had to and broke nothing; the engine as
a whole was not reviewed again. Everything marked REPRODUCED was run: 28
git worlds of my own for D32 and 39 for D34 through the real `refresh`, on
a copy of this tree and on a copy of the tree as review 4 saw it, the D32
worlds also on an extract of `main`; review 4's own need worlds (about
65) on both trees and its 32 need-less worlds on all three; 16 mutants and a control at this
round's lines, one at a time, the whole suite each, in a copy whose `src`
was diffed clean against the tree afterwards. Nothing under the repository
was changed but this file.

## Verdict

Not ready, for one sentence in two documents (finding 1). No engine change
is required by anything I found.

The round did what the work-list orders. D32 and D34 hold in every world
the rulings describe, D33 and D35 do not happen, review 4's two
recommended items are held, and item 4 needed no change. Nothing else
moved: of review 4's worlds, the only ones that read differently from the
tree it reviewed are the worlds D32 and D34 rule. Suite 375 pass,
0 fail; lint and typecheck exit 0; both committed manifests are reproduced
byte for byte by a suite run; `types/` equals a fresh build.

The engine code this round changed is about 25 lines of `src/dilution.js`
(`titlesLeft`, the first lines of `runsOfThread`, and `recorded` in the
tagged-out test). No other source file changed.

## Findings, most serious first

### 1. A title held by a retitled scenario, then by a deleted one, then by a new one: a sighting of 0.3.2 is lost, and the documents say it is kept

- Address: `cino:decision` on D32 (its road not taken is taken in this
  world), `blind:surface` (no scenario), and one sentence in the CHANGELOG
  and one in the README.
- World, no need tag, REPRODUCED on this tree and on `main`: `T` passes,
  fails, and is retitled `T2`, which lives. A second scenario is created
  as `T`, fails at a run, and is deleted. A third is created as `T`,
  reviewed, reworded, and passes. `main` reports a verdict-coupled edit on
  the third, on the failure of the second. This tree reports a quiet edit,
  and the third scenario's timeline begins at its creation.
- That is the world of D32's second clause (failed, deleted, created
  again, reworded, passed), with an earlier retitle before it. D32's
  comment says the chosen option "loses no sighting that `0.3.2` makes".
  Here one is lost.
- The code says so: `runsOfThread` carries "a marked choice, not a
  ruling", and `handover-5.md` asks it as question 2. The release
  documents do not. The CHANGELOG, item 1: "A scenario deleted and created
  again under its title still reads the runs recorded under the title
  before, as in 0.3.2". The README: "…reads the runs recorded under the
  title before, as it always did." Both are false in this world. The
  sentence before each ("created under a title that a retitled scenario
  held … reads no run from before the commit that created it") is true in
  it, so the two sentences contradict each other there and neither says
  which wins.
- The brief's "done" asks that the documents say what the code does and
  that every change against 0.3.2 for a need-less project is stated. The
  round before this one stated its own unruled choice in both documents;
  this one states it only in a code comment.
- Where: `runsOfThread`, `src/dilution.js`, the line that sets `since`;
  CHANGELOG 0.4.0 item 1, last sentences of the new sub-item; README, the
  second new sub-item under the retitle bullet.

### 2. D34 also changed the run before the arrival, and a world that is not "off and back" is now sighted. For the owner

- Address: `cino:decision`, a question. Not required: it follows the
  letter of D34 ("D14 tests the runs as they were recorded") and of D21
  ("the last run recorded before").
- World, REPRODUCED: a scenario names need `a` and passes; its host stops
  meeting `a` (`unmet`, read as the host's doing); a second need `b`
  arrives; `unmet`. The tree before this round: a quiet edit. This tree: a
  failure tagged out at the verdict-coupled tier, "it stopped running
  where it was last recorded as unmet". The scenario never failed and its
  last run that ran was a pass.
- `handover-5.md` raises this as question 1 with a rarer world (a need off
  and back with no run between). The world above is the likelier one: a
  project that adds a second need to a scenario whose account is written
  on a host that lacks the first. A scenario holds the mechanism ("A need
  put back is tested by the last run recorded before it…"); the README's
  general sentence covers it; neither names this world.
- Also REPRODUCED and of the same family: pass, failed, need off, need
  back with no run between, `unmet`: sighted.

### 3. Three mutants at D32's lines survive, each a real change of behaviour

- Address: `cino:binding`. Recommended, not required.
- A retitle of the title made after the thread was created counts as one
  made before (`.length > 0` for the `.some(...)` test). Survives. World,
  REPRODUCED under the mutant: failed, deleted, created again, reworded,
  passed, and then retitled. The tree: a verdict-coupled edit. The mutant:
  a quiet edit.
- The bound is looked up by the thread's last former title, not its first
  (`findLast`). Survives. World: the new scenario is retitled twice, then
  given a need, `unmet` since. The tree: a quiet edit. The mutant: a
  failure tagged out on the retitled scenario's failure, and that run on
  two timelines.
- Only the first retitle of each living scenario is recorded in
  `titlesLeft`. Survives. World: `T` to `T2` to `T3`, a new scenario
  created as `T2`, a need, `unmet`. The tree: a quiet edit. The mutant: a
  failure tagged out.
- Two more survive and are not gaps I can show. `retitled <= born`: I
  found no world where the retitle and the creation share a commit
  (finding 5), so I believe it equivalent, as the hand-over does. The
  first `unmet` run named from the thinned series with a fall-back: it
  differs only when a host-read run is followed by a not-green one after
  the arrival; only read, not run in a world.

### 4. A retitled earlier holder that is deleted later hands its failure to the new scenario. As D32 is worded; for the owner

- Address: `blind:surface`. Not required.
- World, REPRODUCED: world A of review 4 (`T` fails, is retitled `T2`; a
  new `T` is created, given a need, `unmet` since), and then `T2` is
  deleted. Before the deletion the new `T` is a quiet edit. After it the
  new `T` is a failure tagged out, resting on a run recorded before it
  existed, a failure that was `T2`'s. The same when `T2` is deleted before
  the new `T` is created, or between its creation and its need.
- This is the letter of D32 ("still lives under its new title"), and the
  hand-over names it. No scenario holds it, and deleting an unrelated
  scenario raises a sighting on another. The need-less form (reworded,
  passed) reads the same on `main`.

### 5. A retitle and a creation in one commit are read as one scenario changed and one created. Older than this round

- World, REPRODUCED on this tree, the tree before the round, and (need-less
  form) `main`: `T` fails; one commit retitles it `T2` and creates a new
  `T`. The history reads `T` as changed and `T2` as created, unreviewed.
  The failure stays with `T`; given a need and `unmet` since, `T` is a
  failure tagged out. D32's bound cannot apply: no thread is created under
  the title. Not this round's doing; stated because the question was
  asked.

### 6. Could not tell

- "190 test worlds … five differ" in the CHANGELOG was not counted, as in
  earlier reviews. World B now differs from 0.3.2; whether one of the 190
  holds it I did not check.

## The two questions asked of D32

- **Is any run shown on two timelines?** No, in the 28 worlds, an
  uncommitted creation among them, and in a file-move world. Checked by
  counting, per run commit, the manifest rows under the titles against the
  timelines that list a run there (the file-move world by eye). The tree
  before this round fails the same check in 13 of the 26 run on it.
- **Does any sighting rest on a run from before the scenario existed?**
  Not where the earlier holder was retitled and lives: worlds A and B, a
  run in the creating commit (the new scenario's first; failed there,
  reworded, passed is a verdict-coupled edit), three holders by retitle, a
  new scenario retitled itself, a holder retitled twice, a scenario
  retitled into the title, a holder moved to another file. Yes in two
  kinds of world: deleted and created again, which D32 rules (with a need
  and `unmet` since it is a failure tagged out on the deleted scenario's
  failure); and finding 4.
- The deleted-and-created-again world reads as on `main`: a
  verdict-coupled edit, the same evidence, also with a run recorded
  between the deletion and the creation.

## D34 and D35

REPRODUCED, 39 worlds on this tree and on the tree before the round.

- Sighted: need off, failed, need back, `unmet` (one run and three); the
  run before skipped ("was last recorded as skipped") or `unmet` with no
  need named; the need back in the commit of the run; the need off in the
  commit of the failure; one of two needs leaving and returning; every
  commit in one second; across a retitle; under a live `rewords` sanction
  (the entry named, not spent, and spent with a confirmation at a later
  pass); under a `drops` sanction (a violation and the sighting).
- Not sighted: the run before the return a pass; no run since; a later
  failure; a later pass (the two moves couple to it as verdict-coupled
  edits); off and back twice sights only the second.
- A need that never left, eight worlds (failed or skipped before, one and
  two needs, tags reordered, a reword between, a sanction): `unmet` runs
  read `host`, no sighting. Never passed: `not-green`, no sighting.
- No other judgment changed what it reads. Of the 39 worlds, 18 read
  differently from the tree before the round: 17 gain a `need-muted
  failure` and its tier, and one keeps its sighting and counts one more
  run. No timeline row differs. Edits around host-read runs, a host-read run in
  a failing span, an assertion decline after one, a sanction not spent by
  one: identical on both trees. The mutant that leaves no run out of any
  judgment fails five scenarios of D3, D11 and D15.

## The four work-list items

| Item | Result |
|---|---|
| 1. D32, D33 | Done as ruled. Five scenarios; worlds A, B, the creating commit, and the deleted world each fail under a mutant. Finding 1 is the world neither clause rules; findings 3 and 4 are unheld edges |
| 2. D34, D35 | Done as ruled. The fix-round-2 scenario is rewritten to the sighting; the sighting and the need-never-left reading are both held. "Not yet ruled" is gone from the README, the CHANGELOG, the code and the feature files (the docket's history lines keep the words, rightly). Finding 2 is its reach |
| 3. Two arrivals; needs on an `unmet` row | Done. "Only the first arrival sighted" fails the new `@D21` scenario; "an `unmet` row shows the latest needs" fails the new `@D6` scenario |
| 4. D9's fence entry | Nothing to move, as the hand-over says. The entry is under `## Deferred` and was added there; the "Declined — host needs" section holds D8 alone. `OUT-OF-SCOPE.md` is byte for byte what review 4 read. Reviews 2 to 4 misread it |

## That nothing else moved

- Suite: 375 pass, 0 fail, about 110 s. Lint and typecheck exit 0.
  `package.json` and the lock at 0.4.0. `npm outdated` lists only the
  alias. Counts in the README are right: 279 authored (262 scenarios, 17
  outlines), 317 rows, 8 design scenarios, 375.
- Review 4's need worlds on the tree it reviewed and on this one:
  identical but two, the off-and-back world (now sighted) and the
  brief's first leak world (the new scenario's timeline loses the run from
  before its creation). The signals review 4 recorded for D14, D18, D21,
  D5 and D15 are the signals read now.
- Review 4's 32 need-less worlds on three trees: against the tree before
  the round, four differ, all by D32 (a run from before a creation leaves
  a timeline; world B falls to a quiet edit). Against `main`, 18 are
  identical and 14 differ, the same 14 as in review 4, each by an item the
  CHANGELOG states. Of my own need-less D32 worlds, three more differ from
  `main` in what is sighted: a stale row between the retitle and the creation (stated by the
  new sub-item), and the two three-holder worlds, of which one is
  finding 1.
- The docket: N1, D1 to D14 and D17 to D31 are byte for byte what review 4
  read, but for the four comment lines the brief names. D32 to D35 each
  have a scenario carrying the tag.
- The documents, every sentence this round touched: true against a world
  or a mutant, with the one exception of finding 1.

## Mutants

One at a time, the whole suite each, control 375 pass.

| Mutant | Outcome |
|---|---|
| The bound never applied | killed, 4 scenarios |
| The bound always applied (D32's road not taken) | killed, the deleted-and-created-again scenario |
| A run in the creating commit is not the new scenario's | killed, 1 |
| The bound looked up by the present title | killed, 1 |
| The runs since the arrival read thinned (D35) | killed, 2 |
| The run before the arrival read thinned | killed, 1 |
| No run left out of any judgment | killed, 5 |
| Only a failed run before counts | killed, 4 |
| `unmetRuns` counted from the thinned series | killed, 2 |
| Only the first arrival sighted | killed, 1 |
| An `unmet` row shows the latest needs | killed, 1 |
| A retitle after the creation counts | **survives**, finding 3 |
| The last former title, not the first | **survives**, finding 3 |
| Only the first retitle of a living scenario | **survives**, finding 3 |
| `<=` for `<` | survives, believed equivalent |
| `firstUnmet` from the thinned series | survives, see finding 3 |

## Per rung, for this round

| Rung | Catch run | Result |
|---|---|---|
| `cino:code` | the real `refresh` and `dumpPicture` on 68 worlds of my own and review 4's, three trees | holds as ruled; finding 1 is a world the ruling does not settle |
| `cino:binding` | 16 mutants and a control, whole suite each | 11 killed by named scenarios; 3 real survivors (finding 3); 2 not shown to differ |
| `cino:assertion`, output | read every step added this round | the timeline steps compare the picture with git's own order and with the manifest rows as git holds them, not with a value the engine wrote; the fixture steps assert that the retitle moved one line and that an earlier row exists under the title |
| `cino:assertion`, input | not run again | this round fed no new kind of foreign input: the `unmet` rows are hand-written as before, unverified against a runner, and both documents say so |
| `cino:spec` | `git diff main` on features and step code; the round's diff against the tree review 4 read | features: 861 lines added, none removed; no scenario or step of `main` changed or weakened. Step code of `main`: the same 12 lines of fixture plumbing removed as before, none this round. One scenario of fix round 2 was rewritten, as ordered, from "no sighting" to the sighting: stronger, not weaker |
| `cino:decision` | each road not taken of D32 to D35 against the worlds | D33 and D35 do not happen. D32's road not taken (runs begin at creation) is taken in the three-holder world (finding 1) |
| `blind:surface` | looked for worlds the rulings' words reach and no scenario does | findings 1, 2 and 4 |
| `blind:need` | not run | the docket has one need and this round added none |
| `blind:fenced` | read `OUT-OF-SCOPE.md` against the tree review 4 read | unchanged this round; D8 declined, D9 deferred, neither describes code that writes |

## Shortest list of what must change

1. Finding 1. Make the CHANGELOG's and the README's sentence on a scenario
   deleted and created again true: say that when a retitled, still living
   scenario held the title earlier, the new scenario's runs begin at its
   creation and the deleted scenario's runs are not read, so that world
   falls from a verdict-coupled edit to a quiet edit against 0.3.2, and
   that this is the build's choice. Or, if the owner rules that the
   deleted holder's runs are the new scenario's, change `runsOfThread` and
   hold it with a scenario.

Recommended, not required: scenarios for the three surviving mutants
(finding 3) and for the retitled holder deleted later (finding 4). For the
owner: finding 2, and questions 1 and 2 of `handover-5.md`; question 3 is
answered by item 4 above.
