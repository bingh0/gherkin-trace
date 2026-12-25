# Changelog

0.1.0 is the first public line, released as a public beta: no compatibility
guarantee in either direction between beta releases. 0.0.x was the
private beta line.

## 0.4.1 (public beta)

- **A prompt from a worker's session is never read as the developer's word.**
  Such a prompt is as a rule what one agent wrote to another, and through
  0.4.0 gt read it as the developer's typing. One that named a scenario
  beside a ruling word marked it reviewed; one that quoted the out-of-scope
  list raised fence-under-pressure. On the first large project gt was run on,
  all 4 scenarios reported as reviewed were this. gt now reads the mark
  treecontext puts on the row (treecontext-mcp >= 0.1.0-beta.3).
  What changes at the next refresh, for a project where such prompts counted:
  - A scenario whose only ruling was one is no longer reviewed. It is then no
    longer watched, so an edit to it or its deletion leaves the attention list,
    and `gt dilution` refuses its title.
  - A rename whose only confirmation was one breaks again: the old title is a
    closed thread, and runs recorded under it no longer count for the new one.
  - A region of talk around such a scenario can change its heat, since heat
    asks what was reviewed.

  The refresh notes say how many such prompts name a scenario of the corpus in
  ruling terms; a deletion or a rename alone gets no such note. Not fixed: a
  worker started without treecontext's ticket leaves no mark to read.
- **The report says "dark", not 0, where the source of a count is dark.** The
  reviewed set and the reviewed-then-changed scenarios are dark whenever no
  word of the developer's was read from a journal: it is absent, unreadable or
  empty, or it holds only what others wrote. (gt finds entries by common
  English words and by the scenarios' titles, so a journal where the developer
  typed none of either reads as dark too, and the note says so.) Contested
  regions are dark without a journal and withheld when heat is; closed threads
  are dark without a change history. What the out-of-scope list alone makes
  reviewed is still listed, and counted apart. A deleted scenario whose review
  cannot be told says so with an empty journal too.
  **`gt invariant` now refuses, and the sidecar shows "dark", for a journal
  that holds only others' words**; both gave a number before. `gt dilution`
  says in that state that nobody can tell whether a title is watched, and
  `gt attention` that fence pressure cannot be told.
- **The report names the parser that read the feature files.** gt reads with
  the `gherkin-node-test` installed beside gt, which for a global gt is not
  the project's. A `Parser:` line under Inputs gives the version it read with
  and what is found from the project's root: the same copy, another one with
  its version and whether its code is the same, one that could not be read, or
  none. When the code differs, or cannot be read, the refresh notes say it
  too. The picture records it, so the first refresh after an upgrade, or after
  installing another copy, rewrites the picture with the sources unchanged.

## 0.4.0 (public beta)

Need tags are read. A scenario's tag can name what it needs of its host
(`@needs:` and a name); on a host that lacks a need the runners do not run
the scenario and record it as `unmet`. 0.3.0 read every `unmet` run as not
green and said a later release would narrow that. This is that release.
The rulings behind it are in `features/DOCKET.md`.

**No runner that writes `unmet` from a need tag is released yet** (the
latest `gherkin-node-test` is 0.12.1). Every `unmet` row and need tag gt
was tested on was written by hand in gt's tests, to the runners' contract.

- **A tag is a need tag exactly when it is `@needs:` followed by a name**
  of lowercase letters, digits and hyphens that begins with a letter. A
  near-miss is an ordinary tag. A feature's tags reach each of its
  scenarios and each row of its outlines.
- **A run its host could not make is read by what the scenario needed.**
  - The scenario names the same needs at the run as at its last passing
    run before it: the host is why it did not run, and the run is no
    evidence. It is left out of the verdicts every dilution judgment
    reads but one, the test for a failing scenario tagged out (below);
    the timeline still shows it, with `reading: "host"`.
  - The needs differ from those at that pass, there is no earlier pass,
    the scenario names no need, or a version of its feature file could not
    be read in the commit of that pass, in the commit of the run, or in a
    commit between them: the run is not green, as in 0.3.0
    (`reading: "not-green"`).
  - `unmet` is still never green. Runs and changes of needs are placed by
    the order of their commits, never by their dates, and a need changed
    in the commit that records a run is the need at that run.
  - **Against 0.3.2, for a project with `unmet` rows.** A run read as the
    host's doing no longer starts or extends a not-green span, so some
    verdict-coupled sightings go. The other judgments are made as if that
    run had not been recorded, so two things can newly appear after one:
    an assertion-decline sighting for assertions shed before it, and a
    confirmation that 0.3.2 retired at that run now stays until the next
    run that is evidence.
- **A scenario's needs are part of what a review approved, and a change of
  needs is its own kind of change.** A need that arrives on, leaves, or
  changes on a reviewed scenario is a change after review: a quiet edit,
  or a declared edit when the journal discusses it. An uncommitted change
  of needs counts. Through 0.3.2 gt watched step lines only and said
  nothing.
  - Only a Sanctioned-changes entry with the direction `rewords` covers a
    change of needs, never the direction of what the same commit did to
    the steps. A commit that drops a Then and adds a need must be covered
    for both, by one entry or by two, and then every covering entry is
    spent; under a sanction for the drop alone it is a sanction violation.
    The sanctioned drop did land, so no "never landed" notice is shown
    for that entry.
  - A confirmation or a violation that concerns a change of needs names
    them, as `needs: {from, to}`. A sighting of a change of needs alone
    carries no `direction`: no step moved.
  - A change of needs does not move the assertion count and does not
    break identity: a retitle with unchanged steps is the same scenario
    when its needs moved in the same commit.
  - A project that tags its host-bound scenarios will see each reviewed
    one listed once as changed.
- **A failing scenario tagged out is sighted without waiting for a pass.**
  A need arrives on a reviewed scenario whose last recorded run before
  that commit was not a pass, and every run recorded since that commit
  shows `unmet`: sighted at the verdict-coupled tier, as the new signal
  `need-muted failure`. It names the needs, the last run before the
  arrival, and the first run its host could not make. Each arrival is
  tested by the runs around its own commit.
  - The runs since the arrival are counted as they were recorded, and by
    this test alone: a run read as the host's doing counts among them. So
    a need that the scenario named at its last passing run, taken off and
    put back after a run that was not a pass, is sighted, though every
    `unmet` run since is read as the host's doing and shows
    `reading: "host"`.
  - The run before the arrival is the last one that is not read as the
    host's doing: such a run is no evidence either way and is passed
    over. So a scenario that names a need, passes, and is then `unmet` on
    a host that lacks the need was passing when a second need arrives, or
    when its need is taken off and put back with no run between, and is
    not sighted. A scenario whose need never left is not sighted when its
    host stops meeting it: nothing arrived.
  - A live sanction for `rewords` does not silence it. The sighting names
    the entry, the entry is not spent, and the change stays listed as a
    change after review. When the scenario later passes, the entry is
    spent at that run and the change is confirmed.
  - An arrival that violates a live sanction is reported as the violation
    and as a failure tagged out.
  - In a shallow clone whose boundary hides when the need arrived, the
    reading is not made and a note says so, when a run is recorded
    after the boundary commit. A clone that holds one commit (depth 1)
    holds no such run: it gives no note and no sighting.
- **What a scenario needs is named beside its status**, in a `needs` field
  of its own: on the scenario's node in the picture, on each row a
  downward lookup or a neighborhood view lists with a binding status, and
  on each run of a dilution timeline. The status is still the manifest's
  word. The field lists every need the scenario names and never says which
  one the host lacked. It is absent where a scenario names no need.
- **A retitled scenario keeps the runs recorded under its former title
  only up to the commit of the retitle**, and the dilution judgments now
  read them. A run recorded under that title in or after the retitle's
  commit belongs to whatever scenario holds the title then. A scenario
  moved to another file, with its title as it was, is read the same way:
  the runs recorded before the move are its runs. What a scenario created
  under a title reads of the runs recorded under it before is settled by
  how the title's last holder left it, and by nothing that happens to that
  holder afterwards. When that holder left the title by a retitle, the new
  scenario has no run from before the commit that created it: a run
  recorded in that commit is its first, and no manifest row is on the
  timelines of both. When that holder was deleted under the title, the new
  scenario continues it and reads the runs that holder read under the
  title, no further back than that holder did. See the list below for
  what this changes without any need tag.
- **A project in a subdirectory of its git repository reads its history.**
  gt asked git for old versions of the run manifests and of the fence by
  a path git read from the top of the repository, so such a project had no
  recorded runs, no dilution sighting that needs one, and no removed
  sanction entries, and said nothing. It also looked for a shallow clone
  in a `.git` directory at the project root, so a truncated history went
  unnoticed there, and in a linked worktree. All three are fixed.
- **Limits.** gt does not read the code that declares or checks a need
  (written into the fence): a check edited to answer no turns a row
  `unmet` with no tag changed, and that run is read as the host's doing.
  A direction word of its own for a change of needs is deferred to the
  scoping skill's grammar (written into the fence).
- **`features/DOCKET.md`** is gt's record of rulings in the docket
  register, beginning with this release. It also holds the rulings of
  0.3.1 and 0.3.2. The scenarios that hold a ruling carry its tag.

**What changes against 0.3.2 for a project that uses no need tag.** Every
picture main's own 190 test worlds build was compared between 0.3.2 and
this release; five differ, by the first and third items below.

1. **Runs under a former title are read, up to the retitle.** 0.3.2 read
   only the runs recorded under a scenario's present title, all of them.
   Now every dilution judgment reads the runs recorded under each title
   while the scenario held it.
   - A timeline lists the runs recorded under a former title.
   - A scenario that failed under its former title, was retitled, was
     reworded, and then passed is a verdict-coupled edit. 0.3.2 reported a
     quiet edit.
   - Assertions shed from a scenario that passed under a former title and
     has no run since the retitle are sighted as an assertion decline.
     0.3.2 saw no run and said nothing.
   - A run recorded under a former title after the scenario gave it up,
     or under the present title before the scenario took it by a retitle,
     is no longer the scenario's: a scenario that never failed is not
     given another scenario's failure.
   - **A scenario created under a title that its last holder left by a
     retitle reads no run from before the commit that created it**: those
     runs are the retitled scenario's alone, whether that scenario lives
     or was deleted later. 0.3.2 gave them to the new scenario, so a
     scenario that failed and was retitled, followed by a new scenario
     under the old title that was reworded and passed at its first run,
     was reported as a verdict-coupled edit on the new one. It is now a
     quiet edit, and the new scenario's timeline begins at its creation.
   - **A scenario created under a title whose last holder was deleted
     under it continues that holder**, and reads the runs that holder read
     under the title. Failed, deleted, created again, reworded and passed
     is still a verdict-coupled edit, as in 0.3.2, also when an earlier
     scenario was retitled away from the title before the deleted one
     took it. It reads no further back than the deleted holder did: when
     that holder was itself created after a retitle away from the title,
     or came to the title by a retitle, the runs recorded under the title
     before that are not the new scenario's. 0.3.2 read every run ever
     recorded under the title, so a failure from before that point, a
     rewording of the new scenario and a pass were a verdict-coupled edit
     there, and are a quiet edit now.
   - **A scenario moved to another file is read as a retitled one is**,
     also when its title did not change: the runs recorded under its
     former file, up to the commit of the move, are its runs. A scenario
     that failed, was moved as it was, was reworded, and then passed is a
     verdict-coupled edit, and its timeline lists the runs from before the
     move. 0.3.2 read none of them and reported a quiet edit.
2. **A manifest row under a former title is not a scenario's status when
   another scenario holds that title now.** The retitled scenario shows as
   never run until it has a row of its own. Where no scenario holds the
   former title, the row is still its status, as before.
   - **The count of unmatched manifest rows changes in that world.** 0.3.2
     matched the one row twice, once for the scenario that holds the title
     and once for the retitled one, so its `unmatchedManifestRows` was one
     too low, and read `-1` when the manifest held no other unmatched row.
     The row is now matched once and the count is right. A manifest row
     that names no scenario, which 0.3.2 hid there, is counted, so the
     note "run-manifest row(s) name scenarios absent from the corpus" can
     newly appear.
3. **An `unmet` row of a scenario that names no need** (no runner writes
   one) is read as before, not green, and its timeline row now carries
   `reading: "not-green"`.
4. **A project in a subdirectory of its repository, or in a linked
   worktree**, gains what the fix above gives it, so sightings and notes
   can newly appear there.

Nothing else differs: no field is added to the picture of a scenario that
names no need.

What this release does not fix:

- **A commit compared with a time that is not a commit is still compared
  by date**: a commit backdated to before a ruling still slips past review
  expiry; whether an edit was declared is still read from dates; and the
  same holds for the day of a fence entry and for the journal times that
  conversation heat reads. As in 0.3.2.
- Old versions of a feature file that a later runner's parser refuses for
  a tag (a near-miss of a need tag) have no rule of their own: no such
  runner is released.

## 0.3.2 (public beta)

- **Between two commits, order is their order in the history, never their
  dates.** The dilution signals compared commit dates as text. A rebase or
  a cherry-pick stamps many commits with one second, and a commit's date can
  be set to anything, so on such a history gt misread which came first: an
  edit inside a failing span was not coupled to the flip, a sanction was not
  spent at a passing run committed in the edit's own second, a second edit
  made after the spending run was passed off as the sanctioned one, a
  confirmation did not retire. Every before-and-after between two commits is
  now read from the commits' places on the first-parent line: which run
  spends a sanction, which edit a sanction covered, which edits fall in a
  failing span, when a confirmation or a deletion confirmation retires,
  where the assertion-decline window opens, the order of runs and of one
  scenario's verdicts read from several manifests, and which rows of an
  outline belong to one run.
- **A run recorded in a commit comes after the edits in that commit.** A
  committed manifest is the account of running that commit's tree. So an
  edit committed together with the run that returns to green couples to
  that flip (it reported as a quiet edit only); a passing run in a
  sanctioned edit's own commit spends the sanction, and an edit in the
  spending run's own commit is covered by it; and an edit in the commit of
  the last passing run before a failure is before that run, and is not in
  the failing span.
- **A sanctioned deletion's confirmation lives through the run recorded in
  the deletion's own commit, and retires at the next recorded run.** The
  run in the deleting commit is the run that witnessed the deletion, as a
  spending run witnesses a covered edit, and a confirmation is shown while
  its witnessing run is the latest. Deleting, running and committing
  together is the ordinary way to work; the confirmation still reaches the
  attention list then. A run in a later commit retires it, whatever the
  two commits' dates.
- **A sanction stays live until the run that spends it.** An entry was
  marked spent as soon as its first covered edit was judged. An entry is
  spent at a run, so it now covers every in-direction edit committed before
  that run, and nothing after it. With one entry covering two directions
  (adds and drops, say) and both edits landing before the first passing
  run, the second edit is now covered.
- **The dilution timeline is laid out in the order of the history.** It
  still shows each row's date. A sanction entry, which has a written day
  and no commit, is listed before the first row dated after its day.
  Uncommitted rows come last: the working tree is after every commit.
- **The dilution engine never fails a refresh.** A refresh reads the
  history more than once. If a commit it was handed is not on the
  first-parent line it read (the history moved while it was being read: a
  rebase or a reset during the refresh), the refresh completes, names
  `dilution signals` as dark, and adds a note that names the commit and
  says to run the refresh again. No sighting, timeline, confirmation or
  covered edit is derived for that refresh, so a sanctioned edit reads as
  reviewed-then-changed until the next one. No commit is placed by its date
  instead. `gt dilution` refuses while the signals are dark and says which
  of the two reasons holds: no change history, or a history that moved.

What changes against 0.3.1 on an ordinary history (dates distinct and
increasing):

- **An edit against a live sanction's direction, made before the run that
  spends it, is a sanction violation.** Under an entry sanctioning
  `rewords`: reword, then drop an assertion, then pass. 0.3.1 reported a
  confirmation and an assertion decline; 0.3.2 reports a confirmation and a
  sanction violation, and no assertion decline. With a failing run between
  the reword and the drop, 0.3.1 reported a confirmation, a verdict-coupled
  edit and an assertion decline; 0.3.2 reports a confirmation and a
  sanction violation.
- **A second edit in a live sanction's direction, made before the run that
  spends it, is covered.** This removes sightings 0.3.1 reported. Under an
  entry sanctioning `rewords`:
  - Pass, reword, fail, reword again, pass. 0.3.1 reported a confirmation
    and a verdict-coupled edit, and listed the scenario at the
    verdict-coupled tier, the highest dilution tier. 0.3.2 reports the
    confirmation only: the second reword was made while the scenario was
    failing, and it is covered.
  - Reword, reword again, pass. 0.3.1 listed the scenario as a quiet edit.
    0.3.2 lists the confirmation only.
  The entry sanctioned rewords and no run had spent it, so both rewords are
  the sanctioned change.
- **An edit and a run in one commit**, in three cases: the edit couples to
  a flip to green recorded in its own commit; a passing run in a sanctioned
  edit's own commit spends the sanction; a second sanctioned edit in the
  spending run's own commit is covered. A sanctioned deletion committed
  together with a run reads as it did: the confirmation is shown.
- **A shallow clone with a merged side branch may lose a sighting.** The
  boundary of a truncated history is now the first commit on the
  first-parent line. 0.3.1 took the oldest commit date in the whole log,
  side branches included. Where a failing span begins at the first commit
  on the line and a merged side branch holds commits dated before it, 0.3.1
  reported a verdict-coupled edit; 0.3.2 reports that the span "may cross
  the truncated history boundary", derives no sighting from it, and lists a
  quiet edit. 0.3.2 applies the stated rule; 0.3.1 had a hole.
- The picture's bytes change for every scenario with a recorded run. Apart
  from the cases above, no signal changes with them:
  - In a `dilutionTimeline`, each `verdict` row carries the `commit` that
    recorded the run.
  - The order of rows changes in three places. A working-tree row (an
    uncommitted change, an outline's uncommitted row count) is listed last;
    it was listed first. A `sanction-spent` row carries its run's `commit`
    and is listed straight after that run; it was appended at the end. A
    `sanction-spent-by-deletion` row carries the deleting `commit` and is
    listed at that commit; it had no commit and was last, which shows when
    the deleted title is created again. Edits, counts and verdicts keep
    the order they had.
  - A verdict-coupled sighting carries `flippedGreenCommit` beside
    `flippedGreenAt`; a confirmation carries `spentCommit` beside
    `spentAt`. A date cannot say which run in a history of one second.
  - A scenario's `review.change` carries the `commit` of the change
    (`null` for an uncommitted one). This is a new field in the picture.

What this release does not fix:

- **A commit backdated to before a ruling still slips past review
  expiry.** Whether a change came after a ruling compares a commit's date
  with a journal entry's time. That is not a comparison between two
  commits and it is still one of time, so a commit made after the ruling
  and dated before it leaves the scenario `reviewed`.
- **Whether an edit was declared is still read from dates.** The window
  in which a journal discussion declares an edit runs from the ruling to
  the edit's commit date. An edit discussed in the journal and committed
  afterwards with an earlier date reads as a quiet edit, not a declared
  one, and so can the edits of a rebased history. Both err to the louder
  tier.
- The same holds wherever a commit's date meets a time that is not a
  commit: the day of a fence entry (the window of a sanction, the
  unconsumed notice, a scenario that predates the fence) and the journal
  times that conversation heat and a closed thread's review are read
  against.

Also:

- Development dependencies move to the latest stable: `gherkin-node-test`
  `^0.11.0` to `^0.12.1`, `oxlint` `^1.92.0` to `^1.96.0`, `@types/node`
  `^26.6.6` to `^26.6.11`. Both committed run manifests come out
  byte-identical under the new runner. The peer range
  `gherkin-node-test >= 0.8.0` is a floor and does not move.

## 0.3.1 (public beta)

- **Every run manifest a project has is read.** gnt writes one manifest per
  feature directory; gt read only one, so in a project with a design tier
  every scenario whose rows were in another manifest was reported as never
  run, and had no recorded runs for the dilution signals. Unless told
  otherwise, a refresh now reads `run-manifest.ndjson` at the root and
  every file of that name under the features directory, never inside
  `node_modules` or a directory whose name begins with a dot.
  - `--manifest` may be given more than once, and the library's `manifest`
    option takes a list. Named manifests replace the ones found. A named
    file that is not there is noted in the refresh's notes (it used to be
    passed over in silence).
  - A scenario two manifests disagree about fails the refresh loudly,
    naming the scenario, both files and both statuses. Two that agree are
    both read. A row repeated inside one manifest reads as it did: the
    later row stands.
  - The report lists the manifests read. With several, the picture records
    `sources.manifest` as a list of paths and their hashes per path.
  - A change to any manifest marks a query's answer as built from changed
    sources.
  - **What changes for whom.** A project whose one manifest is at the root
    builds the picture it built before, byte for byte. A project whose
    manifests sit only under the features directory had no binding status
    by default and now has it. A project with a design-tier manifest gains
    those rows.
  - gt's own design tier now writes `features/design/run-manifest.ndjson`;
    its 8 design scenarios were unaccounted for until this release.
- **Words the developer did not type are not the developer's.** gt already
  refused a task notification as ruling evidence. A client puts other
  things in the user's turn too, and gt took them for the developer: a
  subagent's hand-back and a message from another session each read as a
  human ruling, so a scenario could be marked reviewed on a subagent's
  words (found on gt's own journal: two scenarios were). They are now
  refused the same way, for review rulings, fence pressure and rename
  confirmations, together with any turn treecontext marks as the client's
  envelope. A paste still counts as the developer's. Reviewed status in an
  existing project can therefore drop for scenarios whose only ruling was
  one of these.
- **A journal store written by a newer treecontext than the one installed
  is an absent source, with a teaching that names the install.** gt reads
  the journal through whichever treecontext sits beside it. When that copy
  is older than the one that wrote the store, treecontext refuses to open
  it, and gt used to fail the whole refresh with treecontext's own message
  ("Upgrade treecontext"), which did not say which copy. Now the refresh
  builds from the other sources, names the journal absent, and its note
  names the copy it read with — name, version, install path — and the
  command to upgrade it, in a project or globally. Heat, provenance and
  review status go dark, as for a treecontext that is missing or too old
  (the 2026-10-08 ruling, extended). Any other journal error still fails
  the refresh.
- **Developed and tested against treecontext-mcp 0.1.0-beta.5** (the
  devDependency and CI move from beta.3.1). The peer floor stays
  `>= 0.1.0-beta.3`.
  - beta.5 reads a row's role as the capture's only on a row its hooks
    captured; a note that claims to be the user's reads back as a note, so
    under beta.5 it is no ruling evidence. With an older treecontext it
    still reads as the user's. gt's test fixtures now write the rows a
    hook would, and one scenario holds the beta.5 reading, so the suite as
    a whole passes only from beta.5.
- Not covered by a scenario, stated: a deletion confirmation retiring at a
  run recorded in a second manifest; a manifest named twice under two
  spellings; a real global install's upgrade note (checked on a simulated
  layout only).

## 0.3.0 (public beta)

- **The run manifest's sixth status, `unmet`, is read.** gnt and gct 0.13.0
  let a scenario's tag name a need of the host; on a host that lacks it the
  scenario is not run, the run is green, and the row reads `unmet`. 0.2.0 and
  older refuse a manifest that holds the status, so **a project needs
  gherkin-trace 0.3.0 before it adopts need tags**. gt now reads manifests
  written by gnt/gct 0.8 through 0.13; the peer range is unchanged, and a
  project with no need tag sees no difference.
  - The picture carries the row's own word; an `unmet` scenario is not
    "never run".
  - **`unmet` is never green**: it spends no sanction, and it belongs to a
    not-green span as `skipped`, `todo` and `unbound` do. An unsanctioned
    edit to a reviewed scenario in a span of `unmet` runs that ends in a pass
    is a verdict-coupled edit. This is the strict reading, taken on purpose:
    a need tag must not be a quieter road than a skip tag. The cost is a
    sighting when the only cause was a manifest committed from a host that
    lacks the need; the README says how a project avoids it.
  - A verdict-coupled sighting's evidence gains `spanStatuses`, the statuses
    the span's runs recorded, and its statement says so when none of them
    was a failure. Pictures holding such a sighting change by that field.
  - An outline whose rows are all `unmet` is recorded as `unmet` in its
    verdict history. It used to fold to `failed`, as every outline that did
    not wholly pass does.
  - **Planned next: tell the host's doing from the edit's.** The strict
    reading ranks an edit the same whether the scenario has long needed
    something its host lacks, or gained its need tag alongside the edit —
    and only the second can hide a failure no run recorded. The need is
    named in the feature file, whose history gt already reads, so a later
    release will stop raising an edit's rank in the first case and keep
    raising it in the second. It will only remove sightings, and it asks
    nothing new of a project.
- **A row with an unknown status has its own failure**, naming the status
  and the ones gt reads, where it used to be reported as a malformed row.
  The refresh fails loudly as before.

## 0.2.0 (public beta)

- **The SQLite driver is Node's built-in `node:sqlite`; there is no native
  dependency.** `better-sqlite3` and `@types/better-sqlite3` are gone, and
  with them the install script npm 12 asks every consumer to approve (a
  global install used to fail on it), the README's approve-and-rebuild
  section, and gt's own `allowScripts`. The picture database and the
  journal snapshot both open through node:sqlite; the picture's contents
  and order are unchanged (the schema stores text only, rows sort and
  serialize as before), and its bytes now follow the SQLite the running
  Node carries rather than a bundled one. treecontext-mcp 0.1.0-beta.3 made the same move, and its library
  door changed with it: `openNodeSqlite(path)` replaces
  `wrapBetterSqlite(raw)`, so gt no longer opens a raw handle on a journal
  snapshot — treecontext opens it, and gt closes what the door returned.
  - **Node floor `>= 24.16`** (was 22.17). Node 22's `node:sqlite` warns on
    every load and has an older API; 24.16 is also treecontext's floor.
  - **treecontext floor `>= 0.1.0-beta.3`**, declared on both optional peer
    names. A version floor alone cannot catch a stale sibling checkout, so
    the journal seam also checks the door for `openNodeSqlite` itself: a
    treecontext that resolves but predates it is an absent source like a
    missing one (the 2026-10-08 ruling extended) — the refresh builds from
    the other sources, names the journal absent with the upgrade teaching
    in its notes, and heat, provenance, and review status go dark. Against
    0.1.0 that case threw `wrapBetterSqlite is not a function` and refused
    every query after. New scenario in `building-the-picture.feature`.
  - CI: the Node 22 lane is replaced by an exact 24.16.0 lane so the floor
    is witnessed; the tarball smoke no longer approves any install script.
- **A reader that stops early is not a failure.** `gt report | head` used to
  crash with an unhandled `EPIPE` and exit 1, which failed a pipeline under
  `pipefail`. A closed pipe is now ignored and the run finishes under its own
  code: an answer stays 0, a refusal stays 2, a failure stays 1, and a refresh
  still builds its picture. Any other write error, such as a full disk, exits 1.
- **An interrupted refresh no longer leaks a copy of the store.** A refresh
  killed partway left its snapshot in the temp directory, the size of the store,
  and nothing removed it. The snapshot's directory now names its owner's pid and
  the next refresh removes every snapshot whose owner has gone, along with any
  partial picture files. Snapshots an earlier version left carry no pid, so they
  stay until the OS clears them: `gt-journal-*` in the temp directory is safe to
  delete while no refresh runs. The suite also removes its own sandbox projects,
  which used to pile up at about 60 MB per run.
- **Three more answers that used to be crashes or wrong directions.** A Node
  below the floor is refused with exit 2, naming the floor, instead of crashing
  on a missing `node:sqlite`. Node 22, which used to run with a warning on every
  load, is now refused too. A picture file that is damaged, empty, or missing is
  a refusal saying a refresh rebuilds it, instead of a raw stack and exit 1. And
  `gt invariant` after a refresh that could not read a named journal points at
  the refresh notes, instead of telling the user to name a journal.
- **A read-only journal store is read.** The snapshot kept the source's mode, so
  a store at mode 0400 failed the refresh with "attempt to write a readonly
  database" and marked the picture broken. The copy is now always writable.
- **An adversarial pass over the failure ladder added witnesses where mutants
  survived:** the write transaction and a failed write leaving the prior picture
  intact, the read-only query handle, rollback-journal mode, the generation
  cross-check, entries still in a live writer's write-ahead log, a store written
  by a real older treecontext, snapshot cleanup after a real interruption, and
  the too-old and not-installed teachings as the report prints them.
  The tarball smoke now lights the journal under `treecontext-mcp`, the only name
  a registry consumer has, which no lane exercised before.
- **The development dependencies move to their latest releases:** TypeScript
  7, `@types/node` 26, oxlint 1.92, the suite on treecontext-mcp 0.1.0-beta.3.1,
  and the CI actions at v7. There is still no runtime dependency.
  - **`index.js` and the modules its declarations reach export by name.**
    TypeScript 7 declares `module.exports = {...}` as a const, which would have
    stopped a consumer's `r: GtRefusal` from compiling, and beside a typedef it
    emits an `export =` that a TypeScript 5 consumer with library checks on
    rejects (TS2309). The named form keeps both working. The runtime exports are
    unchanged. The tarball smoke now compiles a consumer against the shipped
    declarations under TypeScript 7 and 5.9, and pipes the report to a reader
    that has gone.
  - `build:types` passes `--ignoreConfig`, which TypeScript 7 requires when
    files are named beside a `tsconfig.json`.

## 0.1.0 (public beta)

- **treecontext from the registry for development too.** The suite's
  devDependency is `treecontext-mcp`, installed under the name `treecontext`
  so the fixtures and the type-check resolve the same name a sibling
  checkout links as; CI is a plain checkout and `npm ci`, with macOS and
  Windows lanes beside the three Linux Node lanes and a packed-tarball smoke
  on every lane.

- **treecontext resolved under either name.** The journal seam imports
  treecontext as `treecontext-mcp` (its npm name) first and `treecontext`
  (its package name, what a sibling checkout links as) second; the first
  that resolves wins. Both are declared optional peers.
- **A journal named without treecontext installed is an absent source**
  (ruled 2026-10-08), not a broken picture: the refresh builds from the
  other sources, names the journal absent with the install teaching in its
  notes, and heat, provenance, and review status go dark. It used to fail
  the refresh with a raw module-not-found error and refuse every query
  after.
- **gherkin-node-test 0.11 rebase.** The suite runs under gnt 0.11's
  binding-fidelity guards: ten step definitions whose scenarios the fence's
  Sanctioned-changes section had already moved into the dilution family
  (the quiet-change and declared-change ladder of 2026-08-11) are deleted —
  the unused-definition guard found them; one definition that captured a
  date it never consumed now uses a non-capturing group. Step captures are
  typed `string | DataTable` since gnt 0.10; this suite has no data-table
  steps, so its definitions go through one strings-only definer in
  `test/world.js` rather than a cast at each of 450 sites. Runtime
  behavior is unchanged; the peer range `>= 0.8.0` stands.
- **`gt --version`** prints the installed version (it used to print the
  usage text). `--help` and `--version` are listed in the usage.
- **A second command name.** `gherkin-trace` is installed beside `gt`,
  for PATHs where another tool (the Graphite CLI) already owns `gt`.
- **Node floor `>= 22.17`**, matching the floor gherkin-node-test 0.10 set.
- **npm 12 install-script block documented.** `better-sqlite3`'s native
  build is an install script npm 12 skips by default; the README carries the
  one-time approval, and gt's own `package.json` approves it for a
  developer checkout.
- README rewritten for the public install: npm first, repo install second,
  the developer checkout on the registry package; the treecontext
  peer-install note (same project, not global); the beta compatibility
  stance.

## 0.0.3 (private beta)

- **Harness notifications never speak as the owner** (ruled 2026-08-21,
  both classifiers). Journal entries whose content is harness-notification
  markup (`<task-notification>` …) are excluded from user-authored
  evidence — fence pressure, review-ruling mining, ruling candidates, and
  healing rulings — while still counting as journal mass for heat and
  density. On gt's own picture this deflated the pressure band from 8
  fences to 1 (the survivor's evidence is genuinely owner-authored) and
  retired two phantom reviewed marks that rested on notification text.

## 0.0.2 (private beta)

- **Fence default probe** (ruled 2026-08-21). With no `--fence`, the fence
  is probed beside the feature files first (`features/OUT-OF-SCOPE.md`, the
  scoping contract's canonical location), then at the repo root. When both
  exist the features one is read and the shadowed root file is named in
  notes. An explicit `--fence` wins and probes nothing; a scope-v4 repo now
  needs no flag.

## 0.0.1 (private beta)

Initial release.

- **The picture.** A refresh joins three read-only sources — feature files,
  the gnt run manifest, and a treecontext journal — into
  `.gherkin-trace/picture.db`, rebuilt from scratch each time. An absent
  source degrades the picture loudly instead of quietly.
- **Five signal families.** Scenario identity threaded through renames;
  review provenance mined from human journal rulings, never declared;
  conversation heat over discussion regions; the fence, with topic-anchored
  breach tiers and `Guarded by:` guardians; and spec dilution, with the
  sanctioned-changes lifecycle (dormant until an edit, judged against the
  union of live entries, spent at the first green after a covered edit).
- **CLI surface.** `refresh`, `report`, `attention`, `exceptions`,
  `orphans`, `invariant`, `heat`, `dilution`, `up`, `down`, `neighborhood`,
  under the exit-code contract: 0 answered, 1 failure, 2 refusal.
- **Write-shaped commands refuse.** `mark-reviewed`, `edit-feature` and
  `write-journal` exit 2 with a teaching naming the owner of that act;
  nothing is touched.
- **Dual manifest format.** Bare-row manifests (gnt/gct 0.8) and
  declared-format manifests opening with `{"run-manifest":1}` (0.9) are both
  read; an unknown declared format fails the refresh loudly.
- **Read-only journal access.** The journal store is snapshot-copied and
  queried from the copy — no SQLite sidecar files are written beside the
  original.
- **Unified date format.** Run dates and history dates now share
  seconds-resolution UTC, so same-second comparisons resolve by instant
  rather than by string format.
