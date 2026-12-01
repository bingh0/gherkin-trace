# Review 3: fix round 2 of 0.3.2 (an independent reviewer, 2026-12-01)

Reviewed: the working tree against `main` (0.3.1), with `brief.md` and its
addendum as the measure and `handover-3.md` as the claim. Everything was run
in a copy (`scratchpad/review3-0.3.2/gt`), mutants in a second copy whose
`src` was diffed clean afterwards; the tree's `src`, `test` and `features`
were diffed against the copy at the end and are unchanged. "Reproduced"
means a real `refresh` on a git world I built, read through `dumpPicture`,
`queryAttention` and `queryDilution`, on this tree and on an extract of
`main`. On the copy: `node --test` 276 pass, 0 fail (load average 33 at the
time); `npm run lint` and `npm run typecheck` exit 0.

## Verdict

This round did what it had to and broke nothing I could find. Review 2's
list is done or superseded by the addendum; decisions 5, 6 and 7 hold in
the code, and each has a scenario or test that fails when it is broken;
rulings 1 to 4 read as review 2 recorded them. Nothing must change before
release. Three small things are below, none a blocker.

## Findings, most serious first

**1. The README's sentence on a moving history is wider than the code.
`blind:surface` (document). Reproduced.**
- README: "if the history moves while a refresh reads it, the dilution
  signals are dark for that refresh". The code goes dark when it is handed
  a commit that is not on the line it read, which is what decision 7 and
  the CHANGELOG say. A history can move without that.
- World: I moved the history for real, with real git, from a wrapper on
  `PATH` that fires once at a chosen read: `commit --amend`,
  `reset --hard HEAD~1`, `rebase --root --force-rebase`, or a new commit;
  at the fence log, the first-parent line read, or the manifest log; on
  three worlds (a failing span with the edit and the flip at HEAD; a
  sanctioned reword; a sanctioned deletion with its run). 36 refreshes.
- Result: 0 failed. 23 dark, each with the one note. 13 not dark: 11 read
  one history throughout (the new one); 2 read a mix, silently —
  `reset --hard HEAD~1` landing after the line was read and before the
  manifest log. There the picture keeps the reset-away commit's edit (a
  quiet edit) or deletion (a confirmation, not retired), with no note.
- No order was guessed in any of the 36: every commit placed was on the
  line read. So decision 7 holds; only the README's "if the history moves"
  promises more than "if a commit is off the line".
- Where: `computeDilution` / `placeOf` in `src/dilution.js` (as ruled);
  the sentence in `README.md`, dilution passage.

**2. "Uncommitted rows come last" is unheld against a sanction entry dated
after every commit. `cino:binding`. Mutant survives; code reproduced
right.**
- Where: `layOut`, the last two pushes. Swapped (working-tree rows before
  the trailing day-only entries): dilution feature 62 pass, design tests
  pass.
- World: entry dated after the only run, plus an uncommitted reword. Tree:
  `…, verdict, sanction-entry, changed (working tree)`. The mutant would
  put the working-tree row before the entry. Display only.

**3. Decision 7 is held by design tests alone, and one of them feeds the
engine a stand-in for git. `cino:assertion`, input side. Reproduced as
sound.** The stand-in drops the newest commit from the line. Real
rewrites (finding 1's 36) give the same darkened reading where a commit is
off the line, so the stand-in does not flatter the code. Whether a UAT
scenario is wanted is hand-over question 3; the brief's "held by a
scenario" names the rulings, and decision 7 is not one.

## Review 2's list

| Item | Status |
|---|---|
| 1 CHANGELOG: worlds a, b, c; deletion row; "Otherwise…"; declared-edit window | Fixed. a, b and c rebuilt on both trees and match the text word for word; the sentence is gone; the window is under "not fixed" |
| 2 Scenario: one scenario's verdicts from two manifests, backdated | Fixed. Series unsorted, or sorted by date: that scenario and the outline scenario fail |
| 3 `collectVerdicts` docblock; fence beside question 1 | Fixed; the question is closed by decision 7. The function places no commit now |
| 4 Finding 3 to the owner | Closed by decision 5 |
| 5 Optional assertions | Not done; said so in the hand-over |

## The three decisions

| Decision | Code holds it | Fails when broken |
|---|---|---|
| 5 Deletion lives through its own commit's run, retires at the next | Yes. Delete + run: confirmation item, `retired: false` (as on `main`). Next run: retired, also when backdated, also in another manifest in the same second. A run of another manifest in the deleting commit does not retire it | Yes. `>=`: 1 scenario. Never retires: 4. By date: 2 |
| 6 Working-tree rows last | Yes. Last after verdicts, after `sanction-spent`, after a trailing entry (`main`: first) | Yes: 1 scenario and 1 design test. Not against a trailing entry (finding 2) |
| 7 Never fails a refresh | Yes. 36 real movements, 0 failures; off-line commit gives `dilution signals` in `dark`, the note naming the commit, no dilution data on any node, `gt dilution` refused with the true reason, attention limited; the next refresh reads everything. The only throws left in `src/dilution.js` are `OffTheLine` and its re-throw of anything else | Yes, design tests only. Re-thrown: 2 tests. Placed last, placed first: 2 each. Not named dark: 1. No note: 2. Either refusal text forced: 1 each. Provenance dropped: 1 |

A date fallback written inside the engine for a scenario's verdicts
survives, and is equivalent: the sort of `runs` throws first.

## Rulings 1 to 4

Suite 276/276. Worlds re-run, tree against review 2's record:

| World | Tree | As recorded |
|---|---|---|
| Same second: pass, fail, reword, pass | verdict-coupled edit, flip is the last run (`main`: quiet edit) | Yes |
| Backdated, two manifests (review 2, finding 2, both worlds) | verdict-coupled edit; in the second world the flip is the third run, not the last | Yes |
| Backdated edit inside a span | verdict-coupled edit | Yes |
| Same commit: fail, then reword + pass | coupled to the flip in its own commit | Yes |
| Same commit: reword, then drop + pass under `rewords` | confirmation + violation, no decline | Yes |
| Same commit: deletion + run | confirmation, not retired | Changed on purpose (decision 5) |

## Dependency moves

`package.json` and the lock agree with the addendum: `gherkin-node-test`
0.12.1, `oxlint` 1.96.0 (all bindings), `@types/node` 26.6.11; `typescript`
7.0.2 and the `treecontext` alias unmoved; peer range unmoved. `npm
outdated` shows the alias quirk only. Against `main`, the root manifest is
`29 0` (25 scenarios and 2 outlines of 2 rows, all new) and the design
manifest has no diff; a full run in the copy rewrote both byte-identical.

## Documents

- README: 194 scenarios + 7 outlines = 201; 219 rows and a declaration in
  the root manifest; 12 files; 8 design; 276. True. The order passage is
  true but for finding 1.
- CHANGELOG 0.3.2: every sentence I could test is true of the code. Rebuilt
  on both trees: both B1 worlds, worlds a, b, c, the three same-commit
  cases, deletion + run ("reads as it did"), the three moved rows, the
  recreated title's deletion row, the darkened reading of a sanctioned edit.
  Everything the addendum says must be stated is stated; nothing under "NOT
  in this release" is written. One thin spot, not false: the list's
  examples of a covered second edit are rewords only; an `adds` + `drops`
  entry with both edits before the first pass loses an assertion decline
  against 0.3.1 (reproduced), which the entry's fourth bullet does say.
- Not read against the code: the first bullet's list of 0.3.1 misreadings
  (review 2's ground).

## Per rung

| Rung | Catch run | Against | Result |
|---|---|---|---|
| cino:code | Real `refresh` on built worlds, tree and `main` | 27 world shapes plus the shallow clone; 36 refreshes with the history really moved | Decisions hold; finding 1 |
| cino:binding | 18 mutants on this round's lines, dilution feature and design tests each | `src/dilution.js`, `src/refresh.js`, `src/query.js` | 16 killed; 1 equivalent; 1 live (finding 2) |
| cino:assertion, output | Read the Then steps of the four new scenarios and the three design tests | Step and test code | Commits checked against the fixture's own hashes; the deletion step reads the attention list and the picture. Sound |
| cino:assertion, input | Real git rewrites in place of the stand-in; real `git clone --depth 5` with a real `--no-ff` merge | git itself | The stand-in matches git (finding 3) |
| cino:spec | `git diff main --numstat` on features and steps; read each small hunk in existing steps | Feature and step files | Feature `220 0`; steps `576 1`, the one line a failure message. Two existing Then steps gained an assertion; none lost one. The scenario this round replaced was new in this branch |
| cino:decision | Decisions 5 to 7 against the code; the fence entry "Dilution as a gate" | `src/`, `OUT-OF-SCOPE.md` | Held. No date fallback; the engine cannot fail a refresh for a commit off the line |
| blind:surface | Listed what reads a darkened picture: summary, picture, attention, `gt dilution`, report | Consumers | All name the dark state truly. A sanctioned deletion read while dark: no item, a limitation line (reproduced). Finding 1 |
| blind:need | Not run | — | This round adds no need and `USER-NEEDS.md` is unchanged; review 2's note stands |
| blind:fenced | Read the dilution entries of the fence for a declined path this round writes | `OUT-OF-SCOPE.md` | None. The new write (a picture with no dilution data) has a test |

## Shortest list of what must change

Nothing.

Optional, small: narrow the README clause to "a commit that is no longer on
the line" (finding 1); one assertion or design case for a working-tree row
after a trailing sanction entry (finding 2).

Still open from the hand-over, for the owner: its three questions;
`docs/sample-report.md` is not regenerated for 0.3.2; the full mutation
table is the main session's to run.
