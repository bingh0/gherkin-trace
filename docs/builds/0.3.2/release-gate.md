# Release gate: gherkin-trace 0.3.2 (the main session, 2026-12-01)

The main session reads results and gates the release; it built the first
version (`handover-1.md`) and none of the two fix rounds.

## Reviews

- `review-1.md`: the first build missed one date-keyed hand-off and left
  three decisions open. Not ready.
- `review-2.md`: after fix round 1 the code held all four rulings and no
  pair of commits was ordered by date anywhere in `src/`. Not ready: the
  CHANGELOG overclaimed, one ordering had no scenario, two decisions.
- `review-3.md`: after fix round 2, "nothing must change before release".

## The full mutation table

Run once on the final tree, after review 3, in a copy, one mutant at a
time against the whole suite (`node --test`), as a user service. The table
is every mutant the two fix rounds wrote: 59, of which 52 still apply to
the final tree. The other 7 aim at code fix round 2 moved (deletion
retirement, the sorts of runs and of an outline's runs, the placing of an
off-line commit); that round's own mutants of the replacements are in the
52.

- 52 run: **49 caught, 3 survive, none inconclusive.** A mutant counts as
  caught only when a named scenario or test fails; a timeout would have
  been recorded apart, and there was none.
- The three survivors are the three both reviewers judged equivalent:
  rank ignored inside one commit (differs only when a deleted title is
  created again), a later covered edit moving the spend (the first green
  after a still-live later edit is the same run), and a working-tree edit
  in the sanction-provenance loop (the entry-day comparison already
  excludes it).
- The copy's `src` and `bin` matched the tree afterwards.

## Final checks on the tree

Suite 276 pass, 0 fail; `npm run lint` and `npm run typecheck` exit 0;
`npm outdated` reports nothing behind (the `treecontext` alias prints as a
missing `treecontext-mcp`, which is how npm shows an alias).

## One change made at the gate

Review 3, finding 1: the README said the dilution signals go dark "if the
history moves while a refresh reads it". The code goes dark when it is
handed a commit that is no longer on the line it read; a rewrite that
leaves every commit it read on the line is not detected (2 of the
reviewer's 36 real rewrites). The README sentence now says exactly that.

## Questions left by the fix rounds, as decided for this release

Put to the owner with a recommendation; none blocks the release.

1. "The engine never fails a refresh" stays held by design tests, not by a
   scenario: it needs a stand-in for git that does not belong in step
   code.
2. When the dilution signals are dark, a sanctioned edit reads as
   reviewed-then-changed for that one refresh. Kept: it is the louder
   reading.
3. The CHANGELOG lists three kinds of timeline row that moved (uncommitted
   rows and the two "sanction spent" rows) where decision 6 named only the
   first. The other two follow from ruling 4, ordered by history.

## Not in this release

Named in the CHANGELOG's "not fixed" or left for the next step: a project
in a subdirectory of its repository reads no verdict history and says
nothing; a commit compared with a journal time (review expiry, the
declared-edit window, heat's spec boundary) is still compared by date; a
working-tree row after a sanction entry dated later than every commit is
held by nothing (review 3, finding 2).

## After the commit

`docs/sample-report.md` is regenerated from the committed tree, as for
0.3.1, and committed before the tag.
