# Build brief: gherkin-trace 0.3.2 — commit order in the dilution engine

Branch `0.4/commit-order`, off `main` (0.3.1). Nothing is committed; the work
is the working tree against `main`. This brief, the reviews and the
hand-overs in this folder are the whole record of the build: read them, not
a prompt.

## What the release is

Step one of the 0.4.0 work, shipped by itself (owner, 2026-12-01: "a1").
The dilution engine compared commit dates as text. A rebase or a cherry-pick
stamps many commits with one second and a commit's date can be set to
anything, so on such a history gt misread which came first. This release
makes every before-and-after between two commits a matter of their order in
the history. It adds NOTHING about need tags (`@needs:`); that is the next
step and must not be started here.

## The owner's rulings (2026-12-01), in force

1. **Order.** "Between two commits, order is their order in history, never
   their dates; a fence entry's date and a journal entry's time are still
   compared as time." (Owner: "reads ok to me".) History means the
   first-parent line, oldest first.
2. **A1 — a run recorded in a commit comes after the edits in that commit.**
   A committed manifest is the account of running that commit's tree. So:
   an edit couples to a flip recorded in its own commit; a passing run in
   the edit's own commit spends the edit's sanction; a deletion with a run
   in one commit retires at that run; an edit in the commit of the last
   green before a failing span is BEFORE that green and is not in the span.
   This REPLACES the earlier sentence "two events in one commit are the
   same moment", which the owner had accepted before the review showed its
   cost (pass, fail, then one commit that rewords and records the pass,
   reported only as a quiet edit).
3. **B1 — an edit against a live sanction's direction is a violation.** A
   sanction entry is spent AT a run, so it is live for every edit committed
   before that run (by ruling 2, an edit in the spending run's own commit
   included). An in-direction edit in that stretch is covered; an
   out-of-direction one is a sanction violation, as an out-of-direction
   edit against a live entry always was. Against `main` this turns
   "confirmation + assertion decline" into "confirmation + violation" for
   reword-then-drop under a `rewords` entry. Kept on purpose.
4. **C1 — a scenario's dilution timeline is ordered by history, still
   showing dates, and each run names its commit.** On a history with
   distinct, increasing dates the order is what it was.

## What "done" means

- Every item in the latest review in this folder is fixed, or answered in
  the hand-over with a reason.
- Each ruling above is held by at least one scenario in
  `features/dilution.feature` that fails when the ruling is broken. New
  scenarios go under the heading "Order is the order of commits, never of
  their dates". No scenario that exists on `main` has its text changed
  unless a ruling above makes its sentence false; say so in the hand-over
  if one does.
- The suite (`node --test` from the repo root), `npm run lint` and
  `npm run typecheck` are clean.
- Related tests and target-only mutants are run for what was changed. Not
  the full mutation table: the main session runs that before release.
- `README.md`, `CHANGELOG.md` (the 0.3.2 entry) and the scenario counts in
  the README say what the code does. The CHANGELOG states what changes
  against 0.3.1 for an ordinary history (ruling 3; the timeline's new
  fields and order) and what this release does NOT fix (a commit backdated
  before a ruling still slips past review expiry, which compares a commit
  with a journal time).

## Rules of the work

- Machine load: one test process at a time, in the foreground with a
  timeout. `node --test --test-name-pattern="<regex>" test/features.test.js`
  runs a few scenarios; the whole suite is `node --test` from the root
  (about 45 s). Do not run `node --test test/` (it fails for an unrelated
  reason).
- Mutants are run in a COPY of the repository, never in the working tree,
  and the copy is diffed against the tree afterwards: a killed run leaves
  its mutant applied.
- Test fixtures are built by step code in `test/steps/dilution.steps.js`
  with helpers in `test/world.js`. A recorded run is a commit that changes
  a manifest's bytes: two runs in a row must write different bytes or the
  second records nothing.
- Do not commit, push, publish, tag, or message anyone. Do not touch the
  stash or `refs/backup/`.
- A question for the owner does not stop the work: make the narrowest
  choice, mark it in the code or the scenario, and write the question in
  the hand-over.
- End by writing the next hand-over file in this folder: what was built,
  what was tried and rejected, what was surprising, and which choices a
  reviewer is likely to question and why.

## Addendum after review 2 (2026-12-01) — in force for fix round 2

Review 2 found the code sound on all four rulings and asked for changes on
the paper side, one scenario, and three decisions. The decisions:

5. **A sanctioned deletion's confirmation lives through the run recorded
   in the deletion's own commit and retires at the next recorded run.**
   (Owner: "a1".) This CORRECTS one clause of ruling 2 as first written
   ("a deletion with a run in one commit retires at that run"): the run in
   the deletion's commit is the run that witnessed the deletion, exactly as
   a spending run witnesses a covered edit, and a confirmation is shown
   while the witnessing run is the latest. The rest of ruling 2 stands.
6. **Uncommitted (working-tree) rows come last in a scenario's dilution
   timeline.** (Owner: "b1".) The working tree is after every commit. This
   is the one place an ordinary history's timeline order differs from
   0.3.1, and the CHANGELOG says so.
7. **The dilution engine never fails a refresh.** The fence already rules
   it (`OUT-OF-SCOPE.md`, "Dilution as a gate": it "never blocks a run, a
   refresh, or a build"). A commit that is not on the first-parent line
   read at the start of the refresh must NOT throw: the dilution signals
   go dark for that refresh, named in `dark`, with a note saying the
   history moved while it was being read. No date fallback comes back.
   Decided by the main session from the fence, not a new ruling.

Accepted as built, to be STATED in the CHANGELOG, not changed:

- Under a live sanction, a second in-direction edit made during a failing
  span is covered, where 0.3.1 reported a verdict-coupled edit (ruling 3's
  covered half; the fence's R19).
- A shallow clone with a merged side branch may now read "may cross the
  truncated history boundary" where 0.3.1 reported a verdict-coupled edit:
  the boundary is the first commit on the line.
- `review.change.commit` is a new field in the picture; a
  `sanction-spent-by-deletion` row carries its commit and sits at it.

Dependencies (owner, 2026-12-01: "always the latest stable ... as with all
dependencies"; "move everything up"): `gherkin-node-test` to `^0.12.1`,
`oxlint` to `^1.96.0`, `@types/node` to `^26.6.11`, by
`npm install --save-dev <name>@latest`. `typescript` (7.0.2) and the
`treecontext` alias (`npm:treecontext-mcp@^0.1.0-beta.5`) are current and
stay. The main session tried this in a copy: suite, lint and typecheck were
clean and both committed manifests came out byte-identical. The CHANGELOG
entry names the moves. The peer range `gherkin-node-test >= 0.8.0` is a
floor and does not move.

NOT in this release (write nothing for them; the next step takes them up):
a project in a subdirectory of its repository reads no verdict history and
says nothing (review 2, finding 7); the commit-against-journal-time
comparisons in `review.js` and `heat.js` (review 1 finding 8, review 2
finding 6) — the CHANGELOG's "not fixed" lists them, including the
declared-edit window.

The work-list for fix round 2 is review 2's "Shortest list of what must
change", plus decisions 5, 6 and 7 above and the dependency moves.
