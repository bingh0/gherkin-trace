# Hand-over 3: fix round 2 of 0.3.2 (a fresh fixer, 2026-12-01)

Read `brief.md` (with its addendum), `review-2.md` and `handover-2.md`
first. This round did review 2's list, addendum decisions 5, 6 and 7, and
the dependency moves. Nothing is committed. The stash and `refs/backup/`
were not touched. Nothing under "NOT in this release" and nothing about
need tags was started.

State at the end, on the new runner: `node --test` 276 pass, 0 fail;
`npm run lint` and `npm run typecheck` exit 0. The mutant copy's `src` is
identical to the tree's (`diff -r`).

## What changed, item by item

**a. Review 2's list.**

- CHANGELOG, finding 1. The "ordinary history" list now states:
  - worlds a and b, as a bullet of their own ("A second edit in a live
    sanction's direction, made before the run that spends it, is
    covered"), with both sequences, what 0.3.1 reported and that world a
    loses the verdict-coupled tier. I measured both on the tree and on an
    extract of `main` before writing them (`tools/worlds.js` in the
    scratch folder): a is confirmation + verdict-coupled edit on `main`,
    confirmation only here; b is a quiet-edit item on `main`,
    confirmation only here.
  - world c (a shallow clone with a merged side branch), with the reason:
    the boundary is the first commit on the line. I did not rebuild this
    world; the text follows review 2's account.
  - the `sanction-spent-by-deletion` row: it carries `commit` and sits at
    its commit.
  - "Otherwise such a history reads as it did" is deleted, not reworded.
    I cannot vouch for a sentence that says nothing else changed.
  - "The three same-commit cases" is now a bullet that names them. See
    "Surprises": after decision 5 there are three again, and they are not
    the three the old sentence meant.
- CHANGELOG, "not fixed": the declared-edit window is added (finding 6).
- Finding 2, the scenario: "A scenario's verdicts read from two manifests
  are read in the order they were committed, though the runs are
  backdated". World, in commit order: root manifest pass (dated 08-05),
  manifest beside the feature file fail (08-04), reword (08-06), root
  pass (08-03), beside pass (08-07). It asserts the verdict-coupled edit
  and that the flip is the run dated 08-03, which is neither the last run
  nor the last by date. One world kills both of review 2's mutants
  (verdicts by date; verdicts not put in order).
- The `collectVerdicts` docblock is rewritten. It is true again in the
  plain sense: the function no longer places a commit (see d).
- Review 2's optional item 5 (which covered edit a confirmation names;
  `review.change.commit` under a sanction-only review) was not done.

**b. Decision 5.** In `computeDilution` (now in `readHistory`), a
sanctioned deletion retires when the latest recorded run is in a commit
strictly after the deletion's commit. The scenario "A deletion
confirmation retires at a run recorded in the very commit of the
deletion" held the opposite and is replaced by two:

- "A deletion confirmation lives through the run recorded in the very
  commit of the deletion": the confirmation is in the attention list and
  the picture records `retired: false`.
- "A deletion confirmation that lived through its own commit's run
  retires at the next recorded run".

The replaced scenario was new in this branch, so no scenario of `main`
changed: `git diff main --numstat -- features/dilution.feature` is
`220 0`. The CHANGELOG has a bullet for the rule and says, under the
ordinary history, that deletion with a run in one commit reads as it did
on 0.3.1.

**c. Decision 6.** Code unchanged. New scenario: "An uncommitted change
is listed last in the timeline, after every commit" (a reviewed scenario
with one recorded run and a reworded, uncommitted feature file; the last
row is the working-tree change, and no committed row follows a
working-tree row). The CHANGELOG states it twice: in the timeline bullet
and in the list of row-order changes.

**d. Decision 7.** No path through the engine throws for a commit that is
off the line.

- `placeOf` throws `OffTheLine`, a class private to `src/dilution.js`.
  `computeDilution` catches it and returns a darkened result: no signals,
  timelines, covered edits or sanctioned deletions; `dark: true`; one note
  ("the history moved while it was being read: commit … is not on the
  first-parent line this refresh read — the dilution signals are dark for
  this refresh; run the refresh again").
- What the fence file says by itself is computed before any commit is
  placed, and survives: an entry as review provenance, and the
  malformed-entry note.
- All placing now happens inside the engine. `collectVerdicts` no longer
  sorts and lost its `order` parameter; `refresh.js` no longer sorts an
  outline's aggregated runs. `readHistory` puts the runs, and each
  scenario's verdicts, in the order of the commits' places before it
  reads them. This is why nothing outside the engine can throw.
- `refresh.js` adds `dilution signals` to `dark` when the engine says so.
- `queryDilution` refused dark signals with "no readable change history …
  a refresh inside a git repository restores them", which would be false
  here. It now names the reason that holds.
- Tests, all in `test/design/classifiers.test.js`:
  - the old test of the throw is now "a commit that is not on the line
    darkens the dilution signals and is never placed by its date": the
    same world, asserting the darkened result, the note, the surviving
    provenance and malformed note, and that the same history with the
    commit on the line is read.
  - "a history that moves while a refresh reads it darkens the dilution
    signals; the refresh does not fail": a real `refresh` on a real
    repository, with a stand-in `git` first on `PATH` that answers the
    first-parent line without its newest commit. Asserts the refresh
    completes, `dark`, the note naming the commit, `change history` not
    absent, no dilution data on the node, the query's refusal, the
    attention list's limitation, and that the next refresh reads
    everything. Skipped on Windows (the stand-in is a shell script).
  - "dark dilution signals are refused with the reason that holds: here,
    no change history": the other branch of the refusal.
- No date fallback exists. The mutants "placed last" and "placed first"
  die.

**e. Dependencies.** `npm install --save-dev gherkin-node-test@latest
oxlint@latest @types/node@latest` gave exactly `^0.12.1`, `^1.96.0` and
`^26.6.11`. I ran the full suite on the old runner first and saved both
manifests, then installed and ran it again: both manifests are
byte-identical (`cmp`) across the two runners. Against `main`,
`features/design/run-manifest.ndjson` has no diff and
`run-manifest.ndjson` is `29 0`: the 29 rows of the scenarios this branch
adds. The CHANGELOG names the three moves.

**f. README.** 201 authored scenarios, 219 after expansion, 7 outlines,
suite 276/276. The dilution passage gains the deletion rule, "the engine
never fails a refresh", and "uncommitted changes last". The root manifest
has 219 rows and a declaration line.

## Tried and rejected

- **A try/catch in `refresh.js` around the three places that could
  throw** (the sort in `collectVerdicts`, the outline sort, the engine).
  It would have left "never fails a refresh" resting on the caller, with
  the engine still throwing. Moving the two sorts into the engine gives
  one catch at the engine's edge and takes `collectVerdicts` back to its
  signature on `main`.
- **Sorting leniently outside the engine** (an unknown commit sorted
  last, then caught later). That gives an off-line commit a place, if
  only for a moment. Rejected.
- **Checking every commit up front** instead of catching. It needs a list
  of every place a commit can arrive from, and a missed one would be
  silent.
- **Dropping fence provenance when dark.** See the reviewer questions.
- **Rewording "Otherwise such a history reads as it did."** Deleted
  instead.
- **Using the existing step "a recorded run dated … over the corpus"**
  for the run after a deletion-with-run. It would write the bytes the
  deleting commit already wrote, and record no run. A new step writes
  other bytes and checks it with `mustBeRun`.

## What surprised me

- **Decision 5 undoes a "change against 0.3.1".** `main` retired a
  deletion by `lastRun.date > closedAt.date`; a run in the deleting commit
  has the same date, so `main` showed the confirmation. Round 1 changed
  that; decision 5 changes it back. Measured: deletion + run in one commit
  gives a confirmation item on both trees. So the same-commit cases that
  differ from 0.3.1 are three (the flip, the spend, the second edit in the
  spending commit), and the CHANGELOG says the deletion reads as it did.
  Review 2 counted four before this decision.
- **The addendum calls working-tree rows "the one place" an ordinary
  timeline's order differs.** Two more rows moved in earlier rounds:
  `sanction-spent` (from the end to after its run) and
  `sanction-spent-by-deletion` (to its commit). The CHANGELOG lists all
  three and says edits, counts and verdicts keep their order.
- **A run's commit can hold more than its manifest.** The first commit
  after `baseWorld` takes the journal store's files with it. My fixture
  check first demanded the manifest alone and failed for that.
- **A filtered `node --test --test-name-pattern` run rewrites the root
  manifest** with fewer rows. Only a full run leaves it right. The last
  thing run on the tree was the full suite.
- `npm run lint` prints nothing on success under oxlint 1.96; the exit
  code is the evidence.

## Mutants

Run in
`a scratch copy of the repository (fix2-0.3.2/repo)`
by `tools/mutate.py` beside it, one at a time, each against the dilution
feature and against the design tests, separately. Target-only: the lines
this round changed. 19 mutants, 19 killed, 0 survive.

| Mutant | Killed by |
|---|---|
| A run in the deleting commit retires the confirmation (decision 5 undone) | scenario: lives through the run in the very commit |
| A deletion confirmation never retires | 4 scenarios, the new "retires at the next recorded run" among them |
| Deletion retirement by date | scenarios: same second; another manifest, backdated |
| Runs not put in order; runs by date | scenario: another manifest, backdated (both) |
| A scenario's verdicts not put in order; by date | the new two-manifest scenario, and the outline scenario K3 (both mutants, each scenario alone) |
| An off-line commit is thrown out of the engine | both darkening tests |
| An off-line commit is placed last; placed first | both darkening tests |
| The darkened result does not say it is dark; carries no note | both darkening tests |
| The darkened result drops fence provenance; drops the fence notes | the engine-level darkening test |
| `refresh.js` does not name dilution signals dark | the real-refresh test |
| The query always blames a missing change history | the real-refresh test |
| The query always says the history moved | survived the first run; a third design test was added and kills it |
| Working-tree rows first; dropped | the new scenario and the design test, each alone |

Hand-over 2's mutants were not run again. Its N1 and K3 mutants named
lines that have moved into the engine; the four "order" mutants above are
their successors.

## What a reviewer is likely to question

- **The sorts moved into the engine.** The task called this round "mostly
  not engine logic". This is a move, not a new rule: the same comparator,
  applied to the same lists, one call later. It was the smallest way I
  found to make "never fails a refresh" true of the engine itself. Cost:
  the engine now sorts every corpus scenario's series on every refresh,
  where a project with one manifest sorted nothing. The lists arrive in
  order there, so it is a no-op in result.
- **When dark, fence provenance stays and covered edits are unknown.** A
  scenario reviewed only by a sanction entry keeps its mark, and its
  sanctioned edit reads as reviewed-then-changed for that one refresh. A
  journal-reviewed scenario does the same, so the two agree, and the
  error is to the louder side. The CHANGELOG says so. The other choice,
  dropping provenance, would have shown a fence-reviewed scenario as never
  reviewed.
- **The dark result carries no timelines at all**, not even the sanction
  entries, which need no commit. `gt dilution` refuses while dark, so
  nothing reads them.
- **`gt dilution`'s refusal text changed** for the new dark reason. The
  text for a missing change history is as it was.
- **The real-refresh test doctors `PATH`** for one call and restores it
  in `finally`. `node --test` runs each file in its own process, so no
  other test sees it. It models a line read one commit short, not a
  rebase; the engine cannot tell the two apart.
- **Decision 7 is held by design tests, not a UAT scenario.** A UAT step
  cannot make a history move mid-refresh without the same stand-in, and
  the stand-in is implementation vocabulary.
- **World c was not rebuilt**; its CHANGELOG text rests on review 2.
- **"Whether an edit was declared" in "not fixed"** says a rebased
  history "can" read quiet. Review 2 says it does; I did not reproduce it
  and wrote the weaker word.
- **The scenario for finding 2 uses a new Then step** naming the flip by
  its date, because the existing step asserts the flip is the last run
  recorded, and here it must not be.
- **Still open from hand-over 2**: `docs/sample-report.md` is not
  regenerated; `sanctionedDeletion` does not name the retiring run; the
  package version stays 0.3.2.

## Questions for the owner

1. When the dilution signals are dark because the history moved, a
   sanctioned edit reads as reviewed-then-changed for that refresh. Is the
   louder reading wanted, or should review marks be held as they were?
2. The addendum names working-tree rows as the one order change on an
   ordinary timeline; `sanction-spent` and `sanction-spent-by-deletion`
   rows also moved. The CHANGELOG lists all three. Is that acceptable as
   built?
3. Should "the engine never fails a refresh" become a scenario in
   `features/dilution.feature` (under "Degraded sources"), with the
   stand-in for git in step code?
