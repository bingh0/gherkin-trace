# gherkin-trace

Traceability and drift detection for agent-managed BDD. A read-only tool that
joins Gherkin feature files, their binding status, and a project's working
memory (chat/journal history) into one queryable picture — so an agent can see
where spec lacks traceable intent, and a human can see where their scarce
review attention is actually needed.

**Status: contract complete.** The reviewed contract is 12 UAT-tier feature
files — 308 authored scenarios, 363 after outline expansion (23 outlines) —
produced by [/scope](https://github.com/bingh0/gherkin-node-test) structured
scoping interviews: the founding eight files human-ratified file by file, the
later families ratified as conversation rulings with the journal as the
record (the human reads no gt feature files — the tool's own working method).
From 0.4.0 the rulings are also written down in `features/DOCKET.md`, and a
scenario that holds one carries its tag.
One design-tier file sits outside the reviewed contract
(`features/design/sidecar-blob.feature`, 8 scenarios). The suite is 421/421. `run-manifest.ndjson` at the repo root and
`features/design/run-manifest.ndjson` beside the design tier are the committed
account of the last run — the same artifact gt joins against in host
projects, dogfooded from this repo's first commit.

**Release status: public beta** (the 0.1.0 line). It works, it is
dogfooded, and it carries no compatibility guarantee yet in either
direction: the picture's schema, the JSON shapes the queries print, the
report layout, and the CLI flags may all change between beta releases.
Pin the exact version you tested against.

## The problem

When an agent manages the feature files *and* the build, the human reviews
intent — a small set of behavior-only scenarios — and everything below that
line is unreviewed by design. A binding ratchet
([gherkin-node-test](https://github.com/bingh0/gherkin-node-test) /
gherkin-cargo-test) guarantees the unreviewed tier can't mechanically rot:
bindings can't silently lose coverage. But the ratchet says nothing about
whether the spec is *right*. An unreviewed tier can wander arbitrarily far
from reviewed intent, and the runner will loudly, faithfully defend the
drift.

The missing guarantee is the **link**: every unreviewed scenario traceable to
the reviewed intent it refines, machine-checked — plus a way to see where
intent itself is thin. Without the link, tiers are just folders.

## The three-tool ecosystem

| Tool | Role | Polices |
| --- | --- | --- |
| gherkin-\*-test | control plane (runner, linter, ratchet) | **mechanical rot** — bindings vs. features |
| [treecontext](https://github.com/bingh0/treecontext) | memory substrate (journal, chat history) | what actually happened — rulings, discussion, corrections |
| gherkin-trace | the join | **semantic drift** — features vs. intent |

gherkin-trace knows both substrates; they never know about it or each other.

The lie each tool polices has an address on the aBDD
[failure ladder](https://github.com/bingh0/gherkin-node-test/blob/main/docs/failure-ladder.md): mechanical rot is the runner's floor, `cino:spec`
(green because the scenario was weakened — a temporal fact only history
shows) is the rung this tool's picture exists to sight, and `cino:decision`
is why the journal is read. One canonical copy of the ladder; this README
links and does not restate it.

## Use

### Install

gt is a dev-time tool of the host project, installed beside the runner it
reads:

```sh
npm install --save-dev gherkin-trace gherkin-node-test
```

Node >= 24.16. gt's SQLite is Node's built-in `node:sqlite`, so there is
no native dependency and nothing to build or approve at install; Node 22
ships that module with a warning on every load and an older API, hence
the floor, and the command line refuses anything below it with exit 2.
`gherkin-node-test >= 0.8.0` is a required peer. treecontext
is an optional peer — without it, journal mining is dark and the report
says so. To light it up, install `treecontext-mcp >= 0.1.0-beta.3` (the
release whose library door is node:sqlite) into the **same project** so
gt can resolve it by name; a global install does not make it resolvable
from the project. gt looks for it as `treecontext-mcp` (its npm name)
first, then as `treecontext` (the name gt's own devDependency alias uses):

```sh
npm install --save-dev treecontext-mcp
```

Passing `--journal` before it is installed does not break the picture:
the refresh builds without it, names the journal absent with the install
hint in its notes, and the journal's signal families stay dark. An
installed treecontext older than beta.3 is treated the same way: the
refresh names the journal absent with the upgrade hint.

**The treecontext beside gt must be at least as new as the one that wrote
the store.** gt bundles no treecontext; it reads the journal through
whichever copy is installed beside it. A store written by a newer
treecontext (the one running your sessions) cannot be opened by an older
copy in the project. That too is an absent source, not a failure: the
refresh builds from the other sources and its note names the copy it read
with — name, version, and where it is installed — and what to run to
upgrade that copy, in a project or globally. gt is developed and tested
against treecontext-mcp 0.1.0-beta.5.

**Who is speaking.** Ruling evidence, fence pressure and rename
confirmations are read only from what the developer typed. A client puts
other things in the user's turn, and gt does not take them for the
developer: a task notification, a subagent's hand-back, a message from
another session, any turn treecontext itself marks as the client's
envelope, and any prompt treecontext marks as captured in a worker's session.
That prompt is as a rule what one agent wrote to another; the mark cannot tell
when it is not, so words you type into a worker's session are not read as
yours either. The refresh notes say how many such prompts name a scenario in
ruling terms. A worker started without treecontext's ticket leaves no such
mark, and its prompt still reads as the
developer's. A paste is the developer's own act and counts. Since
treecontext-mcp 0.1.0-beta.5 a journal row's role is the capture's only on
a row treecontext's hooks captured, so a note written into the journal that
says it is the user's reads back as a note and is no ruling either; with an
older treecontext such a note still reads as the user's. All of it still
counts as discussion for heat.

Two commands are installed, `gt` and `gherkin-trace`, both the same
program. If another tool already owns `gt` on your PATH (the Graphite CLI
does), use `gherkin-trace` or `npx gherkin-trace`.

Installing from the repo instead of the registry works the same way,
provided your GitHub auth can reach it:

```sh
npm install --save-dev github:bingh0/gherkin-trace
```

**(b) To develop gt, or run its suite.** Clone and install; the suite's
treecontext fixtures come from the registry package:

```sh
git clone https://github.com/bingh0/gherkin-trace.git
cd gherkin-trace && npm ci
```

The devDependency is `treecontext-mcp`, installed under the name
`treecontext` so the suite and `tsc --noEmit` resolve one name. To develop
against a local treecontext checkout instead, build it, then link it over the
registry copy for the session. Name the alias: a bare path links under the
checkout's own name and leaves the registry copy in place, with no error:

```sh
npm install --no-save treecontext@file:../treecontext-mcp
```

Scope-built fences are found automatically: gt probes
`features/OUT-OF-SCOPE.md` (the scoping contract's canonical location)
before the repo root, so a scope-v4 repo needs no `--fence` flag.

Running gt in the beta? [`docs/BETA-RUNS.md`](docs/BETA-RUNS.md) is the
opt-in run-record convention — strictly opt-in, and gt collects nothing.

### Running it

```sh
gt refresh --journal ~/.treecontext/stores/<store>/treecontext.db
gt report > gherkin-trace-report.md
```

Queries print JSON (the agent is the primary consumer); `report` prints the
human artifact.

- `refresh` — project feature files, binding status, and journal into the
  picture
- `report` — emit the refresh report (markdown, stdout)
- `attention` — the ranked attention list
- `exceptions` — orphan design scenarios and unrefined UAT intent
- `orphans` — orphan design scenarios only
- `invariant` — the reviewed-set invariant check
- `heat` — discussion regions, hottest first
- `dilution <title>` — one scenario's full dated dilution timeline
- `up <title>` — what intent a scenario traces to
- `down <title>` — what refines a scenario
- `neighborhood <title>` — everything around a scenario

Options:

- `--root <dir>` — project root (default: cwd)
- `--features <dir>` — features directory (default: `<root>/features`)
- `--manifest <path>` — run manifest; may be given more than once (default:
  `<root>/run-manifest.ndjson` and every file of that name under the features
  directory)
- `--journal <path>` — treecontext journal store (default: none)
- `--journal-namespace <ns>` — journal namespace (default: `project`)
- `--fence <path>` — out-of-scope file (default: probe
  `<features>/OUT-OF-SCOPE.md` first, then `<root>/OUT-OF-SCOPE.md`; if both
  exist the features one is read and the shadowed root file is named in
  notes)

Exit codes are contract:

- **0 — answered.** Picture built or query answered; degraded states are
  disclosed in the output, never fatal.
- **1 — failure.** A refresh failed partway (the picture is marked broken),
  or an unexpected error.
- **2 — refusal.** Declined with its teaching on stderr and nothing touched;
  contract refusals and usage errors alike — a typo'd command must never read
  as a broken picture.

A reader that stops early does not change the code: `gt report | head` exits 0,
so it is safe under `set -o pipefail`. An answer that cannot be written for any
other reason, such as a full disk, exits 1.

The write-shaped commands `mark-reviewed`, `edit-feature` and
`write-journal` exist only to refuse. Each exits 2 with a teaching on stderr
naming the human as the owner of that act — a feature edit belongs to the
normal BDD flow, a journal write to treecontext, and reviewed status is mined
from ruling evidence, never set by hand. Nothing is touched.

A refresh projects three read-only sources — `features/**.feature` (parsed by
gnt, the dialect authority), the gnt run manifests, and a treecontext journal
store — into `.gherkin-trace/picture.db`. Every picture is one refresh's
truth, rebuilt from scratch; while the same copies of gnt are installed,
identical sources rebuild identical bytes, and the refresh time lives outside
the picture so committed reports diff to exactly one line when nothing else
changed. An absent source degrades the
picture loudly: the report names what is absent and which signal families are
dark. "Cannot tell" is always said, never converted to "all clear".

## What the picture computes

- **Identity through renames** — scenario identity is file path + title,
  threaded through git history; a body-untouched rename confirms, an
  unconfirmable one breaks visibly with evidence-scored candidates, and a
  user journal ruling can heal a broken thread. Links, discussion, and
  review status follow the thread.
- **Review provenance** — reviewed status is *mined* from human rulings in
  the journal, never declared; it expires when the body changes after the
  ruling, conservatively when the order can't be established. Ambiguous
  evidence surfaces as candidates, never a score.
- **Conversation heat** — discussion regions classified settled / contested /
  uncaptured / unexamined / quiet by whether talk outlived the spec, with
  "heavy" cut at the natural break in density — or withheld, and said so,
  when no honest break exists.
- **The fence** — `OUT-OF-SCOPE.md` is first-class negative intent:
  fenced silence is explained, user discussion after a ruling reads as
  fence-under-pressure, and scenarios inside fenced territory rank first in
  the attention list.
- **Spec dilution** — green-preserving strength loss on bound scenarios. The
  fence's **Sanctioned changes** entries are the ratification record for
  edits to bound scenarios: an entry lies dormant until an edit touches its
  scenario (so a scoping-time entry outlives the gap to build), an edit is
  judged against the union of live entries, and the whole entry — compound
  directions included — is spent at the scenario's first green after a
  covered edit. An entry is spent at a run, so it stays live for every edit
  committed before that run: an in-direction edit in that stretch is
  covered, and one against the entry's direction is a sanction violation.
  An edit-then-green with no covering entry fires as unsanctioned
  weakening. **Before and after, between two commits, is their order in the
  history** (the first-parent line), never their commit dates: a rebase
  stamps many commits with one second, and a date can be set to anything.
  **A run recorded in a commit comes after the edits in that commit**: the
  committed manifest is the account of running that commit's tree, so an
  edit committed together with the run that returns to green couples to
  the flip, and a passing run in a sanctioned edit's own commit spends the
  sanction. A sanctioned deletion's confirmation lives through the run
  recorded in the deletion's own commit, the run that witnessed it, and
  retires at the next recorded run. A fence entry's date and a journal
  entry's time are not commits, and are still compared as time — so a
  commit backdated to before a review ruling is still read as made before
  it. The engine never fails a refresh: if it is handed a commit that is no
  longer on the line it read (the history was rewritten while the refresh
  was reading it), the dilution signals are dark for that refresh and a
  note says to run it again. A history rewritten in a way that leaves every
  commit it read on the line is not detected.
  `gt dilution "<title>"` answers with one scenario's full timeline, laid
  out in the order of the history with each row's date and each run's
  commit, uncommitted changes last; a title that is not watched is refused
  with a teaching rather than answered with an empty timeline.

## File contracts

### The run manifest

**gt reads every manifest a project has.** gnt writes one manifest per
feature directory, so a project with a design tier has at least two. Unless
told otherwise, a refresh reads `run-manifest.ndjson` at the root and every
file of that name under the features directory, and the report lists the
ones it read. `--manifest`, given once or several times, names them instead
and nothing is looked for; a named file that is not there is noted, never
dropped in silence. A scenario two manifests disagree about fails the
refresh loudly, naming the scenario, both files and both statuses: neither
account can be preferred without guessing. (A row repeated inside one
manifest is that file's own business: the later row stands, as before.) A
scenario's recorded runs, for the dilution signals, come from the history
of whichever manifest holds its rows. Manifests are never looked for inside
`node_modules` or a directory whose name begins with a dot.

A project whose one manifest is at the root builds the picture it built
before, byte for byte. A project whose manifests sit only under the
features directory had no binding status by default until now, and gains
it.

NDJSON, one row per scenario. gnt/gct >= 0.9.0 write a first line
`{"run-manifest":1}` — the declared format; 0.8.0 files carry bare rows only,
and gt reads both. Rows are `{"file","title","status"}`, with `status` one of
`passed` / `failed` / `skipped` / `todo` / `unbound` / `unmet`. Declared-format
rows resolve relative to the manifest file's own location; bare rows join
verbatim as root-relative. An unknown declared format fails the refresh
loudly, naming both formats and the file — a corrupt account must not be read
as a thin one. A row with a status gt has not been taught fails the same way,
naming the status and the ones gt reads: the remedy is a newer gherkin-trace,
never a guess at the word's meaning.

gt reads run manifests written by gnt/gct 0.8 through 0.13.

**`unmet` and need tags (gnt/gct 0.13.0).** A scenario's tag can name a need
of its host, which the project declares once with a check: `@needs:` followed
by the need's name, on a feature, a scenario or a scenario outline. On a host
that lacks the need the scenario is not run, the run is still green, and the
row reads `unmet`. **A project needs gherkin-trace 0.3.0 or later before it
adopts need tags**: 0.2.0 and older refuse a manifest that holds the status.

No runner that writes `unmet` from a need tag is released yet (the latest
`gherkin-node-test` is 0.12.1). Every `unmet` row and every need tag gt has
been tested on was written by hand in gt's own tests, to the runners'
contract, and not recorded from a runner.

What gt does:

- **A tag is a need tag exactly when it is `@needs:` and a name** of
  lowercase letters, digits and hyphens that begins with a letter. Every
  other tag is an ordinary tag, a near-miss included (the runners refuse
  the near-misses that matter). A feature's tags reach each of its
  scenarios and each row of its outlines.
- **The status stays the manifest's word, and the needs are named beside
  it.** A scenario that names needs carries them in a field of its own,
  `needs`: on its node in the picture, on each row a downward lookup or a
  neighborhood view lists with a binding status, and on each run of its
  dilution timeline (what it needed at that run). The field lists every
  need the scenario names. It never says which one the host lacked: the
  manifest does not say. Where a scenario names no need there is no such
  field. An `unmet` scenario has a row, so it is not "never run".
- **A scenario's needs are part of what a review approved, and a change of
  needs is its own kind of change.** A need that arrives on, leaves, or
  changes on a reviewed scenario is a change after review: a quiet edit, or
  a declared edit when the journal discusses it. An uncommitted change of
  needs counts too.
  - Only a Sanctioned-changes entry with the direction `rewords` covers it,
    never the direction of whatever else the commit did to the steps. A
    commit that drops a Then and adds a need must be covered for both, by
    one entry or by two; under a sanction for the drop alone it is a
    sanction violation. A confirmation or a violation that concerns a
    change of needs names the needs, as `{from, to}`. So does the
    `changed` row of a dilution timeline when the needs moved in that
    commit: there `needs` is `{from, to}`, where on a run row it is the
    list of what the scenario needed at that run.
  - It does not move the assertion count, and it does not break identity: a
    retitle with unchanged steps is the same scenario when its needs moved
    in the same commit, and the move is recorded as a change.
  - A sighting of a change of needs alone gives no direction: no step moved.
- **`unmet` is never green.** It spends no sanction and ends no failing
  span.
- **A run its host could not make is read by what the scenario needed.**
  - The scenario names the same needs at the run as at its last passing run
    before it: it needed this all along, the host is why it did not run,
    and the run is no evidence either way. It is left out of the verdicts
    every dilution judgment reads, and each judgment is made as it would be
    had the run not been recorded. One test is the exception: the one for
    a failing scenario tagged out, below. The timeline still shows the
    run, with `reading: "host"`.
  - Anything else, and the run is not green, like a skipped one
    (`reading: "not-green"`): the needs differ from those at that passing
    run, there is no earlier passing run, the scenario names no need, or a
    version of its feature file could not be read in the commit of that
    passing run, in the commit of this run, or in any commit between them.
    A doubt is never read in the edit's favour. An unsanctioned change in
    a span of such runs that ends in a pass is sighted as a verdict-coupled
    edit, the arrival of the need included.
  - Runs and changes of needs are placed by the order of their commits and
    never by their dates. A need changed in the commit that records a run
    is the scenario's need at that run.
- **A failing scenario tagged out is sighted without waiting for a pass.**
  A need arrives on a reviewed scenario whose last recorded run before
  that commit was not a pass, and every run recorded since that commit
  shows `unmet`: the suite went green because the scenario stopped
  running. It is sighted at the tier of a verdict-coupled edit (signal
  `need-muted failure`), naming the need, the last run before it and the
  first run its host could not make. Each arrival is tested by the runs
  around its own commit. A scenario that was passing when the need
  arrived, or a need that only left, is not read this way.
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
  - A live sanction for `rewords` does not silence it: the sighting names
    the entry, the entry is not spent, and the change stays listed as a
    change after review. When the scenario later passes, the entry is spent
    at that run and the change is confirmed.
  - In a shallow clone whose boundary hides when the need arrived, the
    reading is not made, and a note says so, when a run is recorded
    after the boundary commit. A clone that holds one commit (depth 1)
    holds no such run: it gives no note and no sighting.
- **A retitled scenario keeps the runs recorded under its former title up
  to the commit of the retitle.** A run recorded under that title in or
  after that commit belongs to whatever scenario holds the title then. The
  dilution judgments read a scenario's runs across its titles this way, so
  a pass under a former title is its last passing run, and a failure under
  a former title starts a failing span. A scenario moved to another file,
  with its title as it was, is read as a retitled one is: the runs recorded
  under its former file, up to the commit of the move, are its runs.
  - What a scenario created under a title reads of the runs recorded
    under it before is settled by how the title's last holder left it,
    and by nothing that happens to that holder afterwards.
  - The last holder left the title by a retitle: the new scenario has no
    run from before the commit that created it. A run recorded in that
    commit is its first, and no manifest row is on the timelines of both.
    Deleting the retitled scenario later changes nothing.
  - The last holder was deleted under the title: the new scenario
    continues it, and reads the runs recorded under the title from where
    that holder came to it: its creation under the title, or its last
    retitle into it. So a scenario deleted and created again under its
    title reads the title's earlier runs, as it always did, with two
    exceptions: when a scenario was retitled away from the title before
    the deleted one took it, the runs from before that retitle stay the
    retitled scenario's; and a holder that left the title, came back to
    it and was then deleted hands on only the runs since its return.
- An outline whose rows are all `unmet` is recorded as `unmet`, not as
  failed, and its own timeline reads such a run as its rows do.
- **Limits.** gt reads need tags from the feature files and nothing from
  the step side (written into the fence). A need's check edited to answer
  no turns a row `unmet` with no tag changed, and gt reads that run as the
  host's doing. And a manifest committed from a host that lacks a need a
  scenario has always named reads as the host's doing only when the
  scenario has passed before: **commit the manifest from the host the
  project declares to have everything**, and no `unmet` row arises at all.

**For a project that uses no need tag**, four things differ from 0.3.2; the
CHANGELOG's 0.4.0 entry lists them in full. In short: a scenario's runs
under a former title, or in a former file when it was moved, are now read
by the dilution judgments, up to the retitle or the move, and a scenario
created under a title that its last holder left by a retitle no longer
reads the runs from before its creation; a manifest row
under a former title is not a scenario's status when another scenario holds
that title now, and is matched once, so the count of unmatched manifest
rows, one too low there in 0.3.2, is right; an `unmet` row of a scenario that names no need (which no
runner writes) shows `reading: "not-green"` in its timeline; and a project
in a subdirectory of its git repository, or in a linked worktree, now reads
its verdict history. Nothing else differs.

### The fence (`OUT-OF-SCOPE.md`)

The file is probed beside the feature files first
(`features/OUT-OF-SCOPE.md`, the scoping contract's canonical location),
then at the repo root; when both exist the features one is read and the
shadowed root file is named in notes — disclosed, never guessed. An
explicit `--fence` wins and probes nothing.

Only entries under a heading that is, or opens with, `Declined` are active
fence entries. An
entry's effective date is the latest ISO date its text carries;
reaffirmation and reversal are edits to the file. The file is the sole fence
authority — mining fence rulings from the journal is itself fenced: positive
intent is mined, negative intent is transcribed.

A Declined entry may name the scenarios that enforce it with
`Guarded by: "<title>", "<title>"` in the entry body, because an enforcing
scenario carries the fence's vocabulary by construction and bag-of-words
cannot see the "never". A named guardian is exempt from that entry's breach
tiers and is cited as a guardian instead; unlisted lookalikes still fire.

A **Sanctioned changes** section holds the dilution entries. Each is a `- `
bullet opening with the bold feature-file path, then the scenario title in
double quotes, then an explicit `direction:` / `directions:` marker carrying
one or more of `drops` / `rewords` / `adds` / `deletes-scenario`, and an ISO
date in a trailing parenthetical. A directionless entry is malformed and
fires loudly — it covers nothing.

### The report

`gt report` emits markdown with four fixed sections: **Attention**, **Review
and coverage**, **Heat**, **Inputs**. The refresh time lives outside the
picture, so a committed report diffs to exactly one line when nothing else
changed.

## Design tenets

- **Read-only consumer.** Never writes to feature files, binding registries,
  or the journal — not even SQLite sidecar files (the journal is
  snapshot-copied and queried from the copy). Asked for a write, it refuses
  naming the owner.
- **The graph is a projection.** Rebuildable from its sources at any time —
  a cache, not a store of record. No migrations problem, deletable without
  scars.
- **Conventions start external.** Links and scenario identity are resolved by
  this tool from what already exists (directories, names, git history,
  journal provenance). A convention graduates into a gnt lint rule or a
  treecontext metadata field only after a field run proves it load-bearing.
- **Narrow lane.** Like ccr and gherkin-\*-test: tiny, extremely narrowly
  scoped. No generic code knowledge graphs, no dashboards-first, no graph
  database servers.

## Developing

The npm package carries code and types only; the contract (`features/`),
the fence, and the field-run documents live in the repo. The test suite
builds real journal fixtures against treecontext through the registry
package `treecontext-mcp`, installed as a devDependency under the name
`treecontext`; CI is a plain checkout and `npm ci` across Linux, macOS, and
Windows, ending in a packed-tarball smoke (see `.github/workflows/ci.yml`).
Consumers are unaffected — treecontext is an optional peer, resolved under
whichever of its two names is installed (`treecontext-mcp` from the
registry, `treecontext` from a checkout).

## Documents

- [`docs/design-2026-07-24.md`](docs/design-2026-07-24.md) — preliminary
  design plan (informally scoped in conversation; the /scope-style record)
- [`OUT-OF-SCOPE.md`](OUT-OF-SCOPE.md) — the fence: everything declined or
  deferred, with why
- `features/` — UAT-tier feature files (the human-reviewed contract, all
  bound and green)
- [`docs/sample-report.md`](docs/sample-report.md) — a committed sample of
  the refresh report, generated over this repo's own corpus without a
  journal (regenerate with `gt refresh && gt report`). The live dogfood
  report, `gherkin-trace-report.md`, mines a real conversation journal and
  stays local — gitignored, like the run records it is built from.
- [`docs/field-runs/2026-08-01-treecontext-charter.md`](docs/field-runs/2026-08-01-treecontext-charter.md)
  — first field run over a dogfood corpus
- [`docs/field-runs/2026-08-02-foreign-corpus-campaign.md`](docs/field-runs/2026-08-02-foreign-corpus-campaign.md)
  — ten foreign corpora, ~7,700 feature files, zero crashes
- [`docs/scoping-appeasement-signatures-2026-08-03.md`](docs/scoping-appeasement-signatures-2026-08-03.md)
  — scoping input: the family that became `dilution` (built; the doc opens
  with its discharge record)
- [`docs/scoping-journal-namespaces-2026-08-21.md`](docs/scoping-journal-namespaces-2026-08-21.md)
  — scoping input: journal-namespace awareness for orchestration
- [`docs/BETA-RUNS.md`](docs/BETA-RUNS.md) — the opt-in run-record
  convention, in force since the private beta (gt collects nothing;
  entries are sent by hand or not at all)
- [`CHANGELOG.md`](CHANGELOG.md) — what changed, per release
