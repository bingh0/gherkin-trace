# Hand-over 2: the fix round of 0.3.2 (a fresh fixer, 2026-12-01)

Read `brief.md`, `review-1.md` and `handover-1.md` first. This is the round
that applies rulings A1, B1 and C1 and review 1's list. Nothing is
committed. The stash and `refs/backup/` were not touched. Nothing about
need tags or `unmet` readings was started.

State at the end: `node --test` 271 pass, 0 fail; `npm run lint` and
`npm run typecheck` exit 0. The mutant copy's `src` is identical to the
tree's (`diff -r`).

## What was built, against the review's list

**1. `covered` keyed by commit, through both consumers.**
- `computeDilution` returns the COMMITS of covered edits.
- `review.js`: `change` carries `commit` (`null` when uncommitted). This is
  a new field in the picture.
- `refresh.js`: the stand-down loop asks `cov.includes(st.change.commit)`;
  the sanction-as-provenance loop asks `!cov.includes(e.commit)` and writes
  `commit` into the change it builds.
- Scenarios: the outline "A second edit made after the spending run, in the
  sanctioned edit's own second, is not covered: reviewed by <review>" (a
  journal ruling / the fence entry alone: one row per consumer), and "A
  sanctioned edit to a scenario a journal ruling reviewed is voiced by its
  confirmation, not as a quiet edit" (the positive side; see Surprises).

**2. Same-commit cases as ruled (A1).** One rule in the engine: a run is
after the edits in its own commit (`runIsAfterEdit`, `editIsAfterRun`).
- Edit with the flip run: "An edit in the very commit of the run that
  returns to green couples to the flip".
- Edit with the spending run: "A passing run recorded in the very commit of
  a sanctioned edit spends the sanction" (the first build's scenario,
  rewritten to the ruled outcome: new in this branch, so not a change to a
  reviewed scenario), and "A second sanctioned edit in the very commit of
  the spending run is covered".
- Deletion with a run: "A deletion confirmation retires at a run recorded
  in the very commit of the deletion".
- Edit in the last-green commit: "An edit in the very commit of the last
  passing run before a failure does not couple to the flip".

**3. B1.** "An edit against a live sanction's direction, made before the
run that spends it, is a violation": reword, drop, pass under a `rewords`
entry gives a confirmation, a violation naming the dropping commit, and no
assertion decline.

**4. C1.** The timeline is laid out by `layOut`: rows that sit in a commit
by the commit's place, then by rank inside one commit (what the commit
changed, the run it recorded, what that run spent). Verdict rows,
`sanction-spent` and `sanction-spent-by-deletion` rows carry `commit`.
`sanction-spent` sits straight after its run. Sanction entries (a day, no
commit) go before the first row dated after their day, as hand-over 1
intended. Scenarios: "The timeline follows the history when an edit is
backdated, and each run names its commit" and "The timeline shows a
sanction spent at the run that spent it" (which also places the entry).

**5. Scenarios for the live survivors.**

| Survivor | Scenario |
|---|---|
| K1 | Two sanctioned drops, the later one backdated, are not reported as shed assertions |
| K2 | A backdated edit committed after the spending run is not covered by the spent sanction |
| K3 | Runs of an outline that recorded different rows, committed in the same second, keep their order |
| K4 | A failing span inside a shallow clone is read though its commits share the boundary commit's second |
| N1 | A deletion confirmation retires at a later run in another manifest, though that run is backdated |
| N8 | An unsanctioned shed after a sanctioned drop was spent is still sighted |

**6. Count and fallback.**
- Count: against `main` the branch adds 24 scenario blocks (22 scenarios
  and 2 outlines), 26 manifest rows. The first build added 9 blocks (10
  rows); this round 15 (16 rows). `features/dilution.feature` has 57
  blocks, was 33. README: 198 authored, 216 after expansion, 7 outlines,
  suite 271/271. The root manifest has 216 rows.
- Fallback: gone. `placeOf(order)` is the only way a commit gets a place.
  The working tree (`''`) is after every commit. A commit that is not on
  the line throws `GtRefreshFailure` ("the history moved during the
  refresh; run the refresh again"). `order` is a required parameter of
  `computeDilution` and `collectVerdicts`; no caller passes none.
  `truncatedCommit` is removed: the boundary is place 0. Tested in
  `test/design/classifiers.test.js` (two tests), since a real refresh
  cannot be made to move its history mid-read.

**7. Evidence names the run's commit.** `flippedGreenCommit` beside
`flippedGreenAt`; `spentCommit` beside `spentAt`. Both "names … and the
verdict flip" steps now assert WHICH run (`flippedGreenCommit` equals the
last run the world recorded); "the confirmation cites the entry and the
commit" asserts `spentCommit`.

**Documents.** `CHANGELOG.md` 0.3.2 is rewritten: the order rule, A1, the
live-until-spent fix, the timeline; what changes on an ordinary history
(B1, the same-commit cases, the new fields and order, with the bytes
claim limited to signals); what is not fixed (finding 8). The README
paragraph and counts are rewritten. "One moment" is gone from both.

## No scenario on `main` had its text changed

`git diff main --numstat -- features/dilution.feature` is `195 0`. The two
`main` scenarios that say "in dated order" are still true: their worlds
have increasing dates, where history order is dated order. Step code of
`main` scenarios was only strengthened (flip commit, spending commit); one
failure message was reworded ("no assertion-decline sighting fires").

## Tried and rejected

- **Dates when no order is given** (hand-over 1's intent). No caller gives
  none, so it would have been one more unexecuted path. Made the parameter
  required instead.
- **Darkening dilution instead of failing the refresh** on an off-line
  commit. Rejected: the same moved history fed `history.js`, so the whole
  picture would mix two histories, not only the dilution part. See the
  questions.
- **Finding the covered change in `refresh.js` from the timeline**, to
  avoid a new picture field. Rejected for the review's fix shape
  (`change.commit`): the consumer then asks the review state what it
  already says, and the evidence names the commit.
- **Keeping the sort of a scenario's edits.** `history.js` only ever
  appends events while walking commits in order, so the sort was a no-op
  and its mutant ("not sorted") survived. Removed; the comment says why.
  The K2 mutant (sort by date put back) is killed.
- **Holding K3 by the timeline's order.** The timeline is now laid out by
  place, so it hides the order of the series the engine reads. The
  scenario asserts the decline sighting instead, which depends on which
  run is latest.

## What surprised me

- All 15 new scenarios passed on their first run. So none is trusted for
  passing: each is tied to a mutant below that it kills.
- Nothing in the whole suite held "a covered edit's reviewed-then-changed
  flag stands down" for a scenario reviewed by a journal ruling. Setting
  `change.commit` to `null` survived the whole suite as it then stood. The same hole is on
  `main`. One scenario added.
- A fixture date met a constant: the outline step "its Examples rows fell
  … in a commit dated" records a run at `2026-08-05T12:00:00Z`, which is
  `ONE_SECOND`. A step filtering verdicts by that second saw three runs.
- The review's World B does not reproduce as written. Pass, reword, fail,
  drop, pass under `rewords`: `main` gives confirmation + verdict-coupled
  edit + assertion decline; this tree gives confirmation + violation (the
  review says "violation only"). The CHANGELOG states what I measured
  (`tools/worlds.js` in the scratch folder, run on both trees).
- A1 makes one thing invisible: a sanctioned deletion committed together
  with a run retires at once, so its confirmation never appears in the
  attention list. The refresh note "a sanctioned deletion landed as ruled"
  is still written.

## Mutants

Run in
`a scratch copy of the repository (fix-0.3.2/repo)`
by `tools/mutate.py` beside it, one at a time, against the dilution
feature and the two design tests; survivors were re-run against the full
suite. 40 mutants, 37 killed, 3 survive.

| Mutant | Result |
|---|---|
| A1: a run is not after the edits in its own commit (all sites) | killed |
| N9: span start inclusive | killed |
| A1: an edit in the spending run's commit is not covered | killed |
| A1: a run in the edit's own commit does not spend | killed |
| N3: span end exclusive | killed |
| N4: a run in the deleting commit does not retire | killed |
| Deletion retirement by date | killed |
| N8: decline window exclusive | killed |
| Decline window by date | killed |
| K1: last judged drop picked by date | killed |
| K2: edits sorted by date | killed |
| N1: several manifests' runs sorted by date; not sorted | killed (both) |
| K3: outline runs sorted by date; not sorted | killed (both) |
| Outline rows gathered by date; stored by date | killed (both) |
| K4: truncation boundary by date; boundary never reached | killed (both) |
| Finding 1: journal consumer by date; provenance consumer by date | killed (both) |
| Review change carries no commit | killed |
| B1: entry spent once a covered edit has a green (`main`) | killed |
| Out-of-direction edit before the spend is not a violation | killed |
| Spending run is the latest, by date | killed |
| C1: timeline sorted by date | killed |
| C1: `sanction-spent` at the end; before its run; without commit | killed (all three) |
| C1: verdict rows without commit | killed |
| C1: sanction entries all last; all first | killed (both) |
| C1: working-tree rows first; working tree placed first | killed (both) |
| Flip names the wrong run; confirmation names the wrong spending commit | killed (both) |
| An off-line commit is placed last instead of failing | killed |
| **C1: rank ignored inside one commit** | **survives** |
| **A later covered edit moves the spend** | **survives** |
| **Provenance consumer counts a working-tree edit** | **survives** |

The three survivors:

- **Rank ignored.** Equivalent for every timeline the picture emits. Rows
  are appended mass, events, verdicts, spent, which is already rank order,
  and the sort is stable. It differs only for a deletion's row on a title
  that was deleted and created again. I kept the rank so the order does
  not depend on the order of four loops.
- **A later covered edit moves the spend.** Equivalent, as the review
  found. Proof: a later edit E2 is covered only if it is at or before the
  spending run S, and S is the first green at or after E1; every green at
  or after E2 is one at or after E1, so the first is S.
- **Working-tree edit in the provenance consumer.** Not an ordering site
  and identical on `main` (I only changed the test from `date !== ''` to
  `commit !== ''`). Nothing holds that an uncommitted edit under a
  sanction-only review does not expire the mark through this loop. Left:
  outside this release.

## Every remaining date comparison in `src/`

Grep after the changes: comparisons, sorts, equality tests, map keys and
`includes` on `.date`, `at` and the names they are copied into.

Converted (now the commit, or the commit's place):

- `dilution.js`: sanction liveness, the spending green, the confirmation's
  "latest is the spending run" (commit equality), span start and end, the
  truncation boundary (place 0), the last judged drop (last in history
  order), the decline window, deletion retirement, the sort of several
  manifests' runs and series, the timeline layout, `covered`.
- `refresh.js`: outline rows gathered by commit (map key), outline runs
  sorted by place, both `cov.includes` (commit).

Left as time on purpose (a commit's date against something that is not a
commit):

- `dilution.js`: an edit's date against a fence entry's day (the sanction
  window); a run's date against the entry's day (unconsumed notice); a
  deletion's date against the entry's day; in `layOut`, an entry's day
  against a row's date (display only).
- `refresh.js`: an edit's date against the sanctioning entry's day
  (provenance loop); a closing commit's date against journal times
  (closure review, three places).
- `review.js`: the last change's date against the ruling's time (`<`,
  `===`), and the interval ends against journal times. This is finding 8,
  stated in the CHANGELOG as not fixed.
- `heat.js`: the latest spec event's date is taken as a maximum over
  commit dates and ruling times, then compared with the last journal
  entry. In effect each commit date is compared with a journal time. Not
  a commit pair; doubtful on a backdated history, as the review says.
- `fence.js`: a scenario's creation date against the fence's first day;
  journal times against the fence's effective day.

Not a commit pair at all:

- `dilution.js` `parseSanctions` and `entriesPush`: sorts of fence days;
  the `seen` key holds a fence day. `fence.js`: sort of an entry's own
  dates; sort of journal entries.
- `review.js`, `heat.js`, `trace.js`: sorts and equality of journal times.
- `=== ''` / `!== ''` tests on a date in `history.js`, `review.js`,
  `heat.js`, `fence.js`, `refresh.js`: "is this the working tree", not
  an order.
- `history.js` `lastCommittedChange`, `review.js` `latestChange`: last
  element of a list in history order.

No comparison of two commits by date remains that I can find.

## What a reviewer is likely to question

- **An off-line commit fails the whole refresh.** A comment in
  `collectVerdicts` says history mining "never fails the refresh". The
  new throw is the one exception, and it is reachable only if HEAD moves
  between the reads of one refresh. Held by a design-tier test, not by a
  UAT scenario.
- **Working-tree rows are last in a timeline; on `main` they were first**
  (their `at` is the empty string). "After every commit" is the only
  place consistent with history order. It is a change on an ordinary
  history with an uncommitted edit, and is in the CHANGELOG. Held by a
  design-tier test only.
- **`review.change.commit` is a new picture field** on every
  reviewed-then-changed scenario.
- **The spending of a sanction is one rule with the span.** `runIsAfterEdit`
  is `>=` on places everywhere a run meets an edit. There is no site
  where a run in an edit's own commit is "before" it.
- **Scenarios under the order heading that are not about dates**: N8 and
  the journal-reviewed stand-down hold boundaries that were unheld on
  `main`. The brief puts new scenarios under that heading.
- **The story fixture changed**: the bystander's commit now carries the
  one second too (K4 needs the boundary commit to share it). It feeds two
  first-build scenarios; both still pass and their mutants still die.
- **`sanctionedDeletion` does not name the retiring run.** Finding 5
  lists three fields; this is a fourth of the same kind. Left.
- **`docs/sample-report.md` was not regenerated** and the package version
  was left at 0.3.2 as the first build set it. Both belong to the release
  pass.
- **Fixtures.** `mustBeRun` asserts a run changed a manifest's bytes and
  is called by every new fixture that means a run to exist;
  `mustBeBackdated` asserts a later commit carries an earlier date. Older
  `main` fixtures that write the same bytes twice were left alone.

## Questions for the owner

1. Should a commit that is not on the line fail the refresh, as built, or
   only darken the dilution signals with a note?
2. Are working-tree rows wanted last in the timeline (built), or first as
   on `main`?
3. A sanctioned deletion committed together with a run never shows its
   confirmation in the attention list (A1). Is the refresh note enough?
4. Is `review.change.commit` welcome in the picture, or should the picture
   stay as it was and `refresh.js` look the commit up itself?
5. `heat.js` reads the latest spec event by commit date. It is left as
   time. Should the next step take it up with finding 8?
