# Review 3 of the 0.4.0 build: need tags are read

An independent review of the working tree against `main`, after fix round 2
(`handover-3.md`), by the brief in this folder and `features/DOCKET.md`.
Everything marked REPRODUCED was run: about 110 git worlds of my own
through the real `refresh` on a copy of the tree, 33 of them also on an
extract of `main`; 37 behaviour mutants and one control, one at a time, in
a copy whose `src` was diffed clean against the tree after each. Nothing
under the repository was changed but this file.

## Verdict

Not ready, for one sentence.

Both items of review 2's closing list are fixed. The engine holds every
docket entry in the worlds the docket describes, the eight findings of the
parked attempt's second review stay fixed, no two commits are compared by
date, and the subdirectory fix holds. Suite 364 pass, 0 fail (run twice);
lint and typecheck exit 0; both committed manifests are reproduced byte for
byte by a suite run.

What is left is on paper: the CHANGELOG and the README both say "Nothing
else differs" for a project with no need tag, and one more thing does
(finding 1). Review 2 saw it and called it recommended; the brief's line
"the CHANGELOG states every change against 0.3.2 for a project that uses no
need tag" makes it required, and it has now been left by two rounds.

## Review 2's closing list

| Item | Now |
|---|---|
| 1. A need taken off and put back | Fixed by the narrow road. REPRODUCED: the world is a quiet edit, both `unmet` runs `reading: "host"`. The scenario "A need taken off a scenario and put back after it failed is a quiet edit…" holds it: a mutant that tests every recorded run since the arrival fails it (it passed the whole suite before). The README, the CHANGELOG, a comment in `readHistory` and the hand-over's first question say it is a marked choice where D3 meets D14 and D17. The failure-first variant (failed, need off, need back, `unmet`) reads the same and has no scenario of its own; the documents' sentence covers it |
| 2. "A note says so" at depth 1 | Fixed by the documents. REPRODUCED: depth 1 no note and no sighting; depth 2 and 3 the note. Both documents now say so, and "A truncated history that holds no run after its boundary states nothing…" fails when the note is given there |
| Recommended: a step that compares the keys of an `unmet` row | Done for the timeline: a field naming one need as the one lacked fails the scenario of item 1. Not done for the other two surfaces D12 names (finding 2) |
| Recommended: the count in CHANGELOG item 2 | Not done (finding 1) |

## Findings, most serious first

### 1. "Nothing else differs" is false: the unmatched-rows count moves

- Address: `blind:surface`, on the documents; the brief's "the CHANGELOG
  states every change against 0.3.2 for a project that uses no need tag".
- World, no need tag anywhere: `T` passes; `T` is retitled `T2`; a new
  scenario takes the title `T`; the manifest holds a row for `T` and none
  for `T2` (CHANGELOG item 2's world).
- REPRODUCED on both trees.
  - The manifest holds that one row: `unmatchedManifestRows` in the refresh
    summary and the picture is `-1` on `main` and `0` here.
  - The manifest holds one more row that names no scenario: `0` on `main`,
    `1` here, and the note "1 run-manifest row(s) name scenarios absent
    from the corpus…" is given here and not on `main`.
- Why: on `main` the one row was counted as matched twice, by the scenario
  that holds the title and by the retitled one through its former title.
  The count here is the right one; `main` hid one unmatched row.
- The CHANGELOG's item 2 says the retitled scenario "shows as never run"
  (true, and its never-run item appears) and nothing of the count or the
  note. The CHANGELOG ends the list with "Nothing else differs", and the
  README says the same.
- Where: `runRefresh`, `src/refresh.js` (the former-title lookup that now
  skips a title another scenario holds; `matchedManifestRows`). The code is
  right; the sentence is missing.

### 2. D12 is not held against an added field on two of its three surfaces

- Address: `cino:binding`. Recommended, not required: the natural forms
  are killed, and review 2 rated the same gap on the timeline as
  recommended.
- A mutant that puts a field naming one need as the one lacked on the
  picture node of an `unmet` scenario survives the whole suite (364). So
  does the same field on each row a downward lookup or a neighborhood view
  lists. On a timeline row it is killed, by one scenario.
- Where a step would go: the picture scenario "The picture names what a
  scenario needs of its host beside its status" and the two lookup
  scenarios in `features/tracing-intent.feature` compare `needs` and the
  status, not the row's keys.

### 3. A confirmation that covers two moves of the needs is not held

- Address: `cino:binding`. Recommended.
- World: a `rewords` entry; pass; a need `a` arrives; a need `b` arrives;
  pass. REPRODUCED: one confirmation, `needs: {from: [], to: [a, b]}`,
  which is right. A mutant of `needsCovered` (`src/dilution.js`) that takes
  `from` of the last move survives the whole suite.

### 4. Seen, older than this build, for the owner

- A scenario reviewed only by a fence entry: failing, a need arrives under
  the `rewords` entry, `unmet` since. Sighted, as D18 rules. Then the entry
  is deleted from the fence: the scenario is no longer reviewed, and it
  carries no signal and no item in the attention list. REPRODUCED. `main` does
  the same with a sanction violation in the need-less analogue (run on
  both trees), so this is not this build's doing; D18's "a sanction never
  silences the tagging-out" does not reach the removal of the entry.

### 5. Smaller, on paper, unchanged since review 2

- D9 is marked `fence-deferred`; its entry in `OUT-OF-SCOPE.md` sits under
  a heading that begins "Declined".
- The docket's need is named N1, and so is an unrelated need in
  `USER-NEEDS.md`.
- `docs/sample-report.md` is still the 0.3.2 report.
- "190 worlds, five differ" in the CHANGELOG: not repeated; I could not
  tell.

## The docket, entry by entry

"Holds" is my own world through `refresh`. "Fails when broken" names
mutants of this round unless it says review 2.

| Entry | Holds | A scenario fails when broken |
|---|---|---|
| D1 | yes: arrives, leaves, swaps, uncommitted (quiet edit); declared with a journal entry in the interval; tags reordered is no change | yes (uncommitted change of needs ignored; `needsOnly` never set) |
| D2 | yes: nothing before the pass; at the pass a confirmation naming the needs, the entry spent | natural forms yes (review 2); two covered moves: finding 3 |
| D3 | yes: `reading: "host"`; an edit around such runs stays quiet; inside a failing span the run is left out and the span reads `failed` | yes (any run counts as the last pass: 4 fail; the no-need clause: 2 fail) |
| D4 | yes: need, `unmet`, pass couples and names the need, with no `direction` | yes (statement and direction of a change of needs alone; needs read from before the run's commit) |
| D5 | yes: never passed; names no need; near-miss tags are no need | yes |
| D6 | yes: picture node, downward lookup, neighborhood, timeline rows; absent where no need is named | yes (a needs field on every node: 3 fail; on every run row: 2 fail) |
| D7 | yes: capitals, `@need:`, `@needs-`, a digit first, an underscore, an empty name, a second colon, a non-ASCII letter are no needs; `@needs:a-` is one, as the letter allows; repeats fold; feature and outline tags reach rows and add up. A tag on an Examples block makes the file unreadable to the parser, so nothing else carries a tag | yes (a digit first; needs kept in tag order) |
| D8 | fence entry present; nothing built | not applicable |
| D9 | fence entry present; the direction words are the four of `main` | not mutated |
| D10 `!` | does not happen | yes |
| D11 `!` | does not happen: a host-read run ends no span and spends no sanction (also twice in a row); nor does a not-green one | yes (review 2) |
| D12 `!` | does not happen | timeline yes; picture node and lookup rows: an added field survives (finding 2) |
| D13 | yes: leaves under `drops` (violation, and the "never landed" notice, true there); drop plus need under `drops` (violation naming the need, no notice); under two entries both spent, the needs named on the `rewords` one; a retitle with a need keeps identity and records the move | yes (the needs coverer; touched only when wholly covered; a violation without the needs: 4 fail; the needs series at a retitle and at a healed rename) |
| D14 | yes in 12 worlds: plain, skipped before, need and run in one commit, a feature-level tag, with a retitle, an outline row, a need added beside another, violating, in a subdirectory, backdated, one second for every commit, a second arrival. Not when it was passing, when no run precedes, when the need only left, or when a later run is not `unmet` | yes (7 mutants: only after `failed`, a need that left, the run before, the first `unmet` run, the count of runs, the tier switch, every recorded run) |
| D15 | yes: same second, backdated, backdated after a failure, one second for every commit (three worlds), a need in the run's commit | yes. `git diff main -- src` adds no comparison of two dates |
| D16 | yes: unreadable between the pass and the run, in the pass's commit, in the run's commit; before the pass only is no doubt | yes (the run's commit not counted; the lower edge moved) |
| D17 `!` | does not happen in D14's worlds. In the world of review 2's finding 1 the quiet edit stands: now stated, held and asked of the owner | yes; the marked world is held as it behaves |
| D18 | yes: sighted, the entry named in the statement and a `sanction` field, not spent, the change still listed; at a later pass spent and confirmed; also in a subdirectory | yes (review 2; not mutated again) |
| D19 `!` | does not happen | yes (review 2) |
| D20 | yes: the leak is gone; the other side is sighted; a title that returns; a retitle and a run in one commit; a file move; a host reading carried across a retitle | yes (former-title runs kept after the retitle: 2 fail; present-title runs from before it was taken; the status through a title another scenario holds) |
| D21 | yes: pass, need, failed, `unmet` not sighted; failed, A, failed, B, `unmet` sights only B; failed, A, `unmet`, B, `unmet` sights each by its own runs | yes |
| D22 to D27 | not re-tested (released as 0.3.2); their scenarios pass and carry the tags | not mutated |
| D28 | no feature scenario, as the entry says; the design tests it names pass | not mutated |
| D29 to D31 | D29 seen (two manifests read, also in a subdirectory); D30 and D31 not re-tested; their scenarios pass and carry the tags | not mutated |

The docket text. Lines 1 to 145 (the header, N1, D1 to D17) are byte for
byte the parked copy, and a parent of the stash holds the same 145 lines.
D18 to D21: **I could not tell** whether they stand as before the build:
the file is untracked and no copy from before the build holds them. D22 to
D28 say what `docs/builds/0.3.2/brief.md` says (rulings 1 to 4, decisions 5
to 7, the owner's words where the brief quotes them, D28 marked as not
his). D29 to D31 say what the CHANGELOG's 0.3.1 entry says, are marked
`[I]`, and a comment says his words are not in the repository.

## The eight earlier findings

| # | Now |
|---|---|
| 1 | Fixed, REPRODUCED. The retitled scenario that never failed is a quiet edit; failed, retitled, reworded, passed is verdict-coupled, and the CHANGELOG says so |
| 2 | Fixed, REPRODUCED. Pass, need, failed, `unmet`: no sighting. Failed, A, failed, B, `unmet`: only B. Skipped before: "was last recorded as skipped" |
| 3 | Fixed, REPRODUCED in the four worlds with need tags |
| 4 | Fixed, REPRODUCED. Sighted; the statement and a `sanction` field name the fence line; the entry is not spent |
| 5 | Each claim has a scenario that a mutant of this round or of an earlier review kills; the two survivors of this round are findings 2 and 3 |
| 6 | Fixed, REPRODUCED. The downward lookup and the neighborhood view show `needs` beside `bindingStatus`; the upward lookup and the report show no binding status |
| 7 | Fixed, REPRODUCED. A violation naming the need, and no "never landed" notice |
| 8 | Fixed. No `direction` on a change of needs alone; the shallow note at depth 2 and 3, silence at depth 1 now stated and held; no step of `main` loosened |

## A project with no need tag

Twenty-eight need-less worlds on this tree and on `main`; the dumped
pictures, refresh summaries, attention lists and timelines compared field
by field. Fourteen are identical. Every other difference is stated in the
CHANGELOG, but one:

- `reading: "not-green"` on an `unmet` run row (4 worlds). Item 3.
- Runs under a former title read, and what follows: a longer timeline, a
  verdict-coupled edit, an assertion decline (7 worlds). Item 1.
- The file move (1 world). Item 1.
- A row under a former title another scenario holds (1 world, and a second
  with one row): never-run and its item, item 2; **the unmatched-rows
  count and its note, not stated** (finding 1). Where no scenario holds
  the title the row is still the status, on both trees.
- A project in a subdirectory (1 world): `main` reads no run and reports a
  quiet edit; here verdict-coupled. Item 4.

The CHANGELOG's two claims for a project with `unmet` rows were run on both
trees with a need tag: an assertion decline newly appears after a host-read
run, and a confirmation stays through one. Both true.

## The subdirectory fix

REPRODUCED. A project two directories below the top of its repository,
with a root manifest, a design manifest and a fence: both manifests' runs
are read (none on `main`), a tag-out under a sanction is sighted with the
fence line named, and a shallow clone of it is seen as one. A mutant that
gives git a bare path for the fence fails "A project in a subdirectory of
its repository reads the earlier versions of its fence".

## The documents

- CHANGELOG 0.4.0 and the README's passages on needs: each sentence checked
  against a world or a mutant. True, with one exception: "Nothing else
  differs" (finding 1), in both.
- README counts are right: 268 authored, 17 outlines, 306 rows, suite 364.
- `types/` is identical to a fresh `build:types`. `package.json` and the
  lock are at 0.4.0. `npm outdated` lists only the alias.
- `OUT-OF-SCOPE.md` carries D8 and D9.
- Both committed manifests are reproduced byte for byte by a suite run and
  hold the two new scenarios.

## Per rung

| Rung | Catch run | Result |
|---|---|---|
| `cino:code` | the real `refresh`, the lookups, the report and the timeline query on my own worlds | holds |
| `cino:binding` | 37 behaviour mutants at the new code, one control | control green; 34 killed, each by a named scenario; 3 survive the whole suite (findings 2 and 3) |
| `cino:assertion`, output | the mutants above are the test: each "is not sighted" and "names" step I aimed at went red. The Then steps were not all read again | no step found that reads what the build wrote; not every step read |
| `cino:assertion`, input | compared the hand-written rows and tags with the runners' contract text | agrees: the tag's spelling, feature and outline reach, the word `unmet`. No recording exists, since no runner that writes it is released: unverified against a runner, and both documents say so |
| `cino:spec` | `git diff main` on features and step code | features: additions only (24, 687, 16 lines; 0 removed), no sentence of `main` changed. Step code: 12 lines removed, all fixture plumbing; the clone helper's new parameter defaults to the old assertion. The committed manifest shows every scenario passed |
| `cino:decision` | each "roads not taken" and the brief's "not in this release" against the worlds | none re-taken, none started. The marked world of D3 against D14 is a choice written down, not a road re-taken |
| `blind:surface` | looked for worlds the docket's words reach and no scenario does | findings 1 and 4. An outline reviewed by its own title gets no tag-out sighting; its rows are the watched things and a reviewed row is sighted |
| `blind:need` | not run | the docket has one need; `USER-NEEDS.md` is a ledger for another subject |
| `blind:fenced` | read the two new fence entries for verbs | both decline a promise; neither describes code that runs or writes |

## Shortest list of what must change

1. Finding 1. State in the CHANGELOG's item 2 that the unmatched-rows count
   and its note change in that world: 0.3.2 counted the one row as matched
   twice, so its count was one too low (it could read `-1`); the count is
   now right, and the note "run-manifest row(s) name scenarios absent from
   the corpus" can newly appear. Then "Nothing else differs" is true in
   both documents. No code changes.

Recommended, not required: a step that compares the keys of the picture
node and of a lookup row for an `unmet` scenario (finding 2); a scenario
with two covered moves of the needs under one entry (finding 3).
