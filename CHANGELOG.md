# Changelog

0.1.0 is the first public line, released as a public beta: no compatibility
guarantee in either direction between beta releases. 0.0.x was the
private beta line.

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
