# Release gate: gherkin-trace 0.4.0 (the main session, 2026-12-03)

The main session reads results and gates the release. It wrote the brief
and the docket entries D18 to D21 and D32 to D37; it built nothing in
`src/`, `features/*.feature` or `test/`.

## Reviews

One builder, then five fix rounds, each a fresh fixer followed by a fresh
reviewer. Every reviewer built its own git worlds and ran the real
refresh.

- `review-1.md`: the engine held every docket entry. Not ready: a
  scenario moved to another file read its earlier runs, stated only for
  a retitle and held by nothing.
- `review-2.md`: not ready for two worlds: a need taken off and put back
  around a failure, and a clone of depth 1.
- `review-3.md`: not ready for one sentence: "nothing else differs" for a
  project with no need tag, where the unmatched-rows count moves.
- `review-4.md`: not ready for one finding: a scenario created under a
  title another scenario had held read that scenario's runs. The owner
  ruled on it (D32) and on the world carried since review 2 (D34).
- `review-5.md`: D32 and D34 held as worded; three worlds at their edges.
  The main session wrote its narrowest reading as D36 and D37.
- `review-6.md`: D36 and D37 held in 67 worlds. Not ready for one README
  sentence (see "Changes made at the gate").

## The full mutation table

Run once on the final tree, in two copies, one mutant at a time in each
against the whole suite (`node --test`). The table is every mutant the
builder and the five fixers wrote: 122, of which 113 still apply to the
final tree. The other 9 aim at code a later round replaced (the first
form of the tagged-out test and of the title bound); the later rounds'
own mutants of the replacements are in the 113.

- 113 run: **111 caught, 2 survive, none timed out.** A mutant counts as
  caught only when a named scenario or test fails.
- Survivor 1, equivalent: `<=` for `<` between a holder leaving a title
  and the creation of the next scenario under it. The fixer and the
  reviewer of round 5 both looked for a world that tells them apart and
  found none.
- Survivor 2, real, and caught since: a deleted holder's first retitle
  into a title, taken for its last. It differs in one world: a scenario
  that held a title, was retitled away, was retitled back and was then
  deleted, with a new scenario created under the title. The owner ratified
  the built reading (below), one scenario was added for that world by a
  fresh fixer (`handover-7.md`), and the main session ran the mutant again
  against the whole suite in a fresh copy: caught, by that scenario alone.
  So of the 113: 112 caught, 1 equivalent survivor.
- Both copies' `src` and `bin` matched the tree afterwards.

## Final checks on the tree

Suite 383 pass, 0 fail (after the gate scenario); `npm run lint` and `npm run typecheck` exit 0;
`package.json` at 0.4.0; `npm outdated` lists only the `treecontext`
alias, which is how npm shows an alias.

## Changes made at the gate

- Review 6, finding 1. The README said a scenario deleted and created
  again under its title reads the title's earlier runs, with one
  exception. There are two: a holder that left the title, came back and
  was then deleted hands on only the runs since its return. The README
  now says so, as the CHANGELOG already did. D36's wording in the docket
  said "the runs that holder read under the title" and was corrected to
  what is built, with a comment recording the correction.
- The docket comments on D15, D16, D20 and D21 carry the owner's
  ratification ("ratify all four as written", 2026-12-02).

## The docket, brought to form at the gate

`docketry lint features/DOCKET.md` was not run during the build, and it
should have been: at the gate it gave 95 findings, 91 of them from
entries written during this build. Corrected by the main session, with no
ruling's sentence changed:

- D18, D21, D34 and D37 no longer say they amend an earlier entry. Each
  adds a case or says how D14 is tested, and an amending entry replaces
  the one it amends, which had left four ruled-out entries with no wanted
  entry naming them. D21 and D37 are structural, so their triggers were
  folded into their sentences. D36 does restate D32 and names its failure
  case.
- The entries for 0.3.1 and 0.3.2 (D22 to D31) carry the day they were
  written into the docket, a reasoned `sib: none` where they have a
  trigger, and for 0.3.1 a need of their own, N2, written by the main
  session and marked `[I]`.
- The owner's six ratifications are entries of their own (D38 to D43),
  as the register asks, in place of comments alone.
- The file is in the linter's canonical layout. N1 and D1 to D17 differ
  from the parked docket in spacing and in the ratification comments on
  D15 and D16 only.

Nine findings then remained, all of one kind: D28 to D31 and N2 were the
interviewer's and unratified. The owner ratified them as written ("ratify
all, commit and push"), recorded as D44 to D48, and the linter reports no
finding. With the feature files given as a corpus the
linter also lists the scenarios that carry no ruling tag: those written
before this docket began, as its opening lines say.

## Decided by the main session for this release

Told to the owner; none blocks the release.

1. A need that arrives against a live sanction on a failing scenario is
   reported both as a violation and as a failure tagged out.
2. A clone of depth 1 gives no boundary note and no sighting; stated and
   held by a scenario.
3. A second need that arrives under a live `rewords` sanction on a
   scenario its host had stopped meeting reports nothing until a pass
   (review 6, finding 2). By D37 the scenario was passing when the need
   arrived, so the sanction covers the arrival as it covers any other.
4. A manifest row written between a holder's deletion and the creation of
   the next scenario under the title is read by the new scenario, as in
   0.3.2; after a retitle it is not. Left as found.

## Ratified at the gate

The owner, asked whether the new scenario should read both stretches in
which such a holder held the title or only the last, and whether D37
stands: "a, ratify d37". D36 is ratified as built (the last stretch
only) and D37 as written. The docket carries his words on both.

## Not in this release

- A commit compared with a journal time (review expiry, the declared-edit
  window, heat's spec boundary) is still compared by date.
- A rule for old versions that a later runner's parser refuses, and a
  recorded manifest from a runner that writes `unmet`: no such runner is
  released, and every `unmet` fixture is written by hand.
- A scenario reviewed only by a fence entry loses its sightings when the
  entry is deleted (older than this build).
- A retitle and a creation in one commit are read as one scenario changed
  and one created (review 5, finding 5; older than this build).
- Reading permission or review from the docket (rulings as sanctions, a
  signature as an anchor for watching). Research and possible scope after
  this release; nothing is ruled. Today gt reads permission only from the
  fence's Sanctioned changes section.

## After the commit

`docs/sample-report.md` is regenerated from the committed tree, as for
0.3.2, and committed before the tag.
