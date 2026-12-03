# Build brief: gherkin-trace 0.4.0 — need tags are read

Branch `0.4/need-tags`, off `main` (0.3.2). Nothing is committed; the work
is the working tree against `main`. This brief, the docket, and the reviews
and hand-overs in this folder are the whole record of the build: read them,
not a prompt.

## What the release is

Step two of the 0.4.0 work. Step one (commit order in the dilution engine)
shipped as 0.3.2. This step makes gherkin-trace read need tags
(`@needs:<name>`): a scenario may name what it needs of its host, the
runners record a scenario whose host lacks a need as `unmet`, and gt must
tell "the host could not run it" from "a need was added to stop a failing
scenario from running".

The rulings are in `features/DOCKET.md` (N1, D1 to D21). It is binding.
Entries marked `!` are roads ruled out. Read the amendments with what they
amend: D13 amends D2; D16 amends D5; D18 and D21 amend D14. D15 is now the
engine's own rule (0.3.2): use the engine's commit order everywhere and
compare no two commits by date. D15, D16, D20 and D21 are marked `[I]`:
build them as written and do not present them as the owner's words.

## Where things are

- **The runners' contract** (read only, another project):
  `scope/0.13/features/DOCKET.md` in the runners' build checkout and
  `host-needs.feature` beside it. No runner that writes `unmet` from a need
  is released: `gherkin-node-test` latest is 0.12.1 and stays the dev
  dependency. Every `unmet` fixture is written by hand in step code, and
  the README says so. Do not install a pre-release runner.
- **The parked first attempt**, as reference only:
  `git diff 303519f refs/backup/0.4.0-wip` (1,131 lines over 18 files; the
  same work is in the stash). It was built on 0.3.0, before commit order and
  before 0.3.1's several manifests, and two reviews found it wrong in the
  ways listed below. Take its scenarios' wording, its fence entries and its
  README passages where they are still true; write the engine code for the
  0.3.2 engine, do not replay the diff. Read only: do not pop, drop or
  change the stash or `refs/backup/`.
- **How the 0.3.2 engine orders things:** `docs/builds/0.3.2/handover-3.md`
  and `handover-2.md` (helpers, the timeline layout, how fixtures are
  built, what surprised the fixers).

## What the second review of the parked attempt found

Design these in from the start. Each must be held by a scenario that fails
when it is broken.

1. **Verdicts across a rename leaked (D20).** Reviewed `T` passes; retitled
   to `T2`, body identical; `T2` passes at every run; a new scenario takes
   the title `T`, fails once, then passes; `T2` is reworded between those
   two runs. The attempt reported a verdict-coupled edit on `T2`. It must
   stay a quiet edit. The other side is a deliberate change against 0.3.2
   and goes in the CHANGELOG: failed under the old title, retitled,
   reworded, passed under the new title is now a verdict-coupled edit.
2. **`need-muted failure` tested the wrong run (D14, D21).** World: pass,
   need arrives, failed, `unmet`. The attempt sighted it; it must not.
   Second world: failed, need A, failed, need B, `unmet`: A must not be
   sighted (a run since A was `failed`). When the prior run was `skipped`,
   the statement must not say "where it used to fail".
3. **Order by date outside one function (D15).** Solved by building on the
   0.3.2 engine, provided no new date comparison between two commits is
   written. Worlds to hold: a need committed in the same second as the last
   pass and after it, then `unmet`, then pass (verdict-coupled, naming the
   need's commit); a need commit backdated before the last pass (the same);
   pass, failed, backdated need, `unmet` (need-muted failure); a history
   where every commit carries one second. Key any per-run map by commit,
   never by date.
4. **A `rewords` sanction silenced a tag-out (D18, D19).** Ruled by the
   owner on 2026-12-02: it stays sighted.
5. **Unbound claims.** These behaved correctly in the attempt and no
   scenario held them; each needs one: a sanctioned arrival on a failing
   scenario (D14, D18); a violating arrival; the bounds of the D14 window
   (since the arrival, up to now); the runs the sighting names; a need that
   leaves is covered only by `rewords` (D13); two covering entries are both
   spent; the needs of a scenario after a retitle that moved its needs, and
   after a healed rename; an uncommitted change of needs alone is a change;
   a version of the file that cannot be read in the commit of the last
   pass, of the run, or between them (D16).
6. **The neighborhood lookup showed `unmet` without the needs (D6).** Every
   lookup that shows a status shows the needs beside it.
7. **A false notice.** A need plus a dropped `Then` under a `drops` entry,
   then a pass: the violation is right and names the need, but the
   "unconsumed sanction: a ratified change never landed" notice beside it
   is false, since the drop did land. Do not report it there.
8. **Smaller.** A change of needs alone must not carry the direction
   `rewords` in its evidence: no step moved, so name it as a change of
   needs. In a shallow clone whose boundary hides the arrival, the
   need-muted reading cannot be made: say so in a note, as the failing-span
   path does. Do not loosen an existing step: the attempt changed "the
   first verdict-coupled sighting names it" to "any does".

## What must stay true for a project with no need tag

The attempt's README said such a project "reads exactly as before" and
that was false. Either make it true or say exactly what differs. Known
differences to state: the rename bound of D20, and what a row that is
`unmet` on a scenario naming no need shows (D5: not green). Check by
running `refresh` on worlds with no need tag on this tree and on a copy of
`main`, and comparing the dumped pictures.

## Also in this release

A project in a subdirectory of its git repository reads no verdict history
and says nothing (`docs/builds/0.3.2/review-2.md`, finding 7: git is asked
for a project-relative path). Fix it for every read of an old version
(manifests, feature files, the fence), hold it with a scenario, and name it
in the CHANGELOG. The needs of a scenario over time are read the same way,
so this cannot be left.

## Not in this release

Write nothing for these; the CHANGELOG's "not fixed" keeps naming the
first:

- A commit compared with a journal time (review expiry, the declared-edit
  window, heat's spec boundary) is still compared by date.
- A rule for old versions that a later runner's parser refuses (near-miss
  need tags, invisible characters). No such runner is released.
- A direction word of its own for a change of needs (D9).
- Reading the code that declares or checks a need (D8).

## What "done" means

- Every entry of the docket that is not `!` is held by at least one
  scenario that fails when it is broken, and each `!` entry by a scenario
  showing it does not happen. Scenarios carry their ruling's tag (`@D3`).
  New dilution scenarios go in `features/dilution.feature` under a heading
  of their own; lookups and the picture go where their kind already lives.
- No scenario that exists on `main` has its text changed unless a ruling
  makes its sentence false, and no existing step is weakened. Say so in
  the hand-over if either happens.
- `features/DOCKET.md` also records, after its last entry and in the same
  register, the rulings of 0.3.1 and 0.3.2, so that the docket is the one
  record: for 0.3.2 from `docs/builds/0.3.2/brief.md` (rulings 1 to 4,
  decisions 5 to 7, with the owner's words quoted there); for 0.3.1 from
  the CHANGELOG's 0.3.1 entry (every manifest is found and read, two
  manifests that disagree on a scenario fail the refresh, a journal too new
  to read is an absent source). The owner's words for 0.3.1 are not in
  this repository: mark those entries `[I]` and say so in a comment. Do not
  change N1 or D1 to D21.
- `OUT-OF-SCOPE.md` carries the fence entries of D8 and D9.
- `package.json` is at `0.4.0`. `npm outdated` reports nothing behind (the
  `treecontext` alias prints as a missing `treecontext-mcp`; that is how
  npm shows an alias). Do not downgrade anything.
- The suite (`node --test` from the repo root), `npm run lint` and
  `npm run typecheck` are clean. Both committed manifests are regenerated
  by the suite and hold the new scenarios.
- Related tests and target-only mutants are run for what was changed. Not
  the full mutation table: the main session runs that before release.
- `README.md`, the CHANGELOG's 0.4.0 entry, the types in `types/` and the
  README's scenario counts say what the code does. The CHANGELOG states
  every change against 0.3.2 for a project that uses no need tag.

## Rules of the work

- Machine load: one test process at a time, in the foreground with a
  timeout. `node --test --test-name-pattern="<regex>" test/features.test.js`
  runs a few scenarios; the whole suite is `node --test` from the root
  (about 45 s). Do not run `node --test test/` (it fails for an unrelated
  reason).
- Mutants are run in a COPY of the repository, never in the working tree,
  and the copy is diffed against the tree afterwards: a killed run leaves
  its mutant applied.
- Test fixtures are built by step code in `test/steps/` with helpers in
  `test/world.js`. A recorded run is a commit that changes a manifest's
  bytes: two runs in a row must write different bytes or the second
  records nothing.
- Do not commit, push, publish, tag, or message anyone.
- A question for the owner does not stop the work: make the narrowest
  choice, mark it in the code or the scenario, and write the question in
  the hand-over.
- End by writing the next hand-over file in this folder: what was built,
  what was tried and rejected, what was surprising, and which choices a
  reviewer is likely to question and why.

## Addendum (2026-12-02): D15, D16, D20 and D21 are ratified

The owner, asked whether he ratifies the four entries marked `[I]`:
"ratify all four as written". They are now the owner's rulings, D20's
change against 0.3.2 included (failed under the old title, retitled,
reworded, passed is a verdict-coupled edit). Nothing in them changes. The
main session records the ratification in `features/DOCKET.md` at the
release gate; builders, fixers and reviewers leave those entries as they
are on disk, and a reviewer does not report their "not ratified" comments
as a finding.

## Addendum after review 4 (2026-12-03) — in force for fix round 4

Review 4 found one thing that must change, and it needed a ruling. The
owner ruled on it and on the question carried since review 2: "1a 2a".
The main session wrote both into `features/DOCKET.md` as D32 to D35, and
replaced the "not ratified" comments on D15, D16, D20 and D21 with the
owner's ratification. So N1 and D1 to D14 and D17 are byte for byte the
parked docket; the comment lines of D15 and D16 are not, on purpose. Do
not change any entry of the docket.

The work-list for fix round 4:

1. **D32 (and D33, ruled out).** Review 4, finding 1. This is NOT the
   review's "narrowest road": a thread's runs begin at its `created`
   commit only when the title's earlier holder was retitled and is still
   alive under its new title. A scenario deleted and created again under
   its title keeps the title's earlier runs, as in 0.3.2: that world must
   read as it does on `main` (verdict-coupled edit), and a scenario holds
   it. Worlds A and B of the review get a scenario each (no need-muted
   failure and no verdict-coupled edit on the new scenario; no run from
   before its creation on its timeline; no run on two timelines). By the
   0.3.2 order rule a run recorded in the creating commit is the new
   scenario's. Make the CHANGELOG's item 1 true as ruled.
2. **D34 (and D35, ruled out).** A need taken off, a run that is not a
   pass, the same need put back, `unmet` since: sighted. The scenario
   added in fix round 2 that holds the quiet edit is rewritten to the
   ruled outcome; the "not yet ruled" words leave the README, the
   CHANGELOG, the code and the feature file. Only the D14 test changes
   what it reads; every other judgment still leaves out the runs D3 reads
   as the host's doing. Hold both: the sighting, and that a scenario whose
   need never left and whose host stops meeting it is still read by D3
   with no sighting.
3. Review 4's two recommended items: a scenario in which two arrivals are
   both sighted; a step that reads the needs on an `unmet` run row after
   the needs changed.
4. The fence entry of D9 moves from under the "Declined" heading in
   `OUT-OF-SCOPE.md` to the deferred section, to match the docket.

Decided by the main session and told to the owner; leave as built: a need
that arrives against a live sanction on a failing scenario is reported
both as a violation and as a failure tagged out; a clone of depth 1 gives
no boundary note and no sighting (stated and held). A scenario reviewed
only by a fence entry that is later deleted loses its sightings: a later
release's question; write nothing for it.

## Addendum after review 5 (2026-12-03) — in force for fix round 5

Review 5 found D32 and D34 held as worded and found three worlds at their
edges. The main session wrote its narrowest reading of the owner's
rulings into the docket as D36 (amends D32) and D37 (amends D34), marked
`[I]`, for the owner to ratify at the release. Build them as written.

The work-list for fix round 5:

1. **D36.** Review 5, findings 1 and 4. A creation under a title continues
   the title's last holder only when that holder was deleted under the
   title, and reads what that holder read; a holder that left by a retitle
   is never continued, whatever happens to it later. Scenarios: the
   three-holder world reads as on `main` (verdict-coupled edit); deleting
   a retitled earlier holder raises nothing on the new scenario. The
   CHANGELOG's and README's sentences on this are made true.
2. **D37.** Review 5, finding 2, and question 1 of `handover-5.md`. The
   run before the arrival passes over host-read `unmet` runs; the runs
   since the arrival are counted as recorded. Scenarios: named need,
   pass, `unmet`, a second need arrives, `unmet` since: no failure tagged
   out; pass, `unmet`, need off and back with no run between, `unmet`
   since: no failure tagged out; D34's own world still sighted.
3. Review 5, finding 3: a scenario for each of the three surviving
   mutants at D32's lines.
4. The CHANGELOG's "190 test worlds, five differ" is counted again or
   reworded so that it is true of the final tree.

Left as found: a retitle and a creation in one commit (review 5, finding
5; older than this build).

## Addendum at the release gate (2026-12-03) — one scenario

The owner ratified D36 as built and D37 as written ("a, ratify d37").
The full mutation table (`release-gate.md`) left one real survivor: in
`readsTitleFrom`, `src/dilution.js`, a deleted holder's FIRST retitle into
a title taken for its LAST. The world that tells them apart is held by
nothing: a reviewed scenario holds a title and fails there, is retitled
away, is retitled back to the same title, and is deleted; a new scenario
is created under the title, reviewed, reworded, and passes. As built and
as D36 now rules: the new scenario reads only the runs since the holder's
return, so it is a quiet edit and no run from before the return is on its
timeline.

The work: one scenario tagged `@D36` in `features/dilution.feature` that
holds exactly that, with whatever step it needs; no change under `src/`;
README counts and the committed manifest follow. It must fail under the
mutant above (`.pop()` replaced by `[0]` on the holder's retitles into
the title). Nothing else.
