# Review 1: the first build of 0.3.2 (an independent reviewer, 2026-12-01)

Reviewed: `src/dilution.js`, `src/refresh.js`, `features/dilution.feature`,
`test/steps/dilution.steps.js` and the manifest, as the working tree stood
before the README, CHANGELOG and version edits. The suite on the reviewer's
copy was green (253 pass). "Reproduced" means a real refresh was run on a
built git world; `main` is 0.3.1.

The rulings A1, B1 and C1 in `brief.md` were made AFTER this review and
answer its findings 2, 3 and 4.

## Verdict

The engine's own comparisons are converted, but one date-keyed hand-off
between the engine and `refresh.js` was missed and gives a wrong picture on
a rebased history. Not yet sound enough to build on, but close: the engine
core is right and ordinary histories are unchanged apart from the spend
fix.

## Findings, most serious first

**1. MISSED: covered edits are identified by date string. Reproduced.**
- Where: `computeDilution` builds `covered` as a list of edit DATES;
  `refresh.js` consumes it twice with `cov.includes(date)` (the
  "covered edit's reviewed-then-changed flag stands down" loop, and the
  sanction-as-provenance loop that looks for an uncovered edit).
- World: the fence sanctions "rewords"; every later commit carries one
  second; the commits are reword, passing run (spends), second reword,
  passing run.
- gt says: review `reviewed`, attention list empty (no journal). With a
  journal ruling: `reviewed-then-changed` with `sanctioned: true`,
  attention empty.
- Should say: the second reword is after the spend, so it is uncovered and
  reports as a quiet edit. The same world with distinct dates does.
- The engine itself judges the second edit uncovered; the date key then
  launders it. This breaks "A spent sanction covers nothing further" on a
  rebased history.
- Fix shape: key `covered` by commit. `review.change` carries only a date
  today, so it needs the commit too.

**2. The spend fix changes more than was claimed, on ordinary histories.
Reproduced against `main`.** (Answered by ruling B1: kept.)
- World A: entry "rewords"; pass; reword; drop; pass, on distinct days.
  `main`: confirmation plus assertion decline. This tree: confirmation plus
  sanction violation, and the decline is gone.
- World B: the same with a failing run before the drop. `main`:
  verdict-coupled edit plus assertion decline. This tree: sanction
  violation only.
- Defensible, but it is a second behaviour change, it removes two
  sightings, and NO SCENARIO HOLDS IT.
- The rest of the fix is right: a second covered edit before the first
  green is covered; an edit after the spending run is not; compound
  entries, two entries, the unconsumed notice and confirmation retirement
  are unchanged.

**3. An edit committed together with the green manifest never couples.
Reproduced; identical on `main`.** (Answered by ruling A1: the run comes
after the edits in its commit.)
- Where: the end of the failing span (`cmp(j, runSeries[i]) < 0`).
- World: pass; fail; one commit that both rewords the Then steps and
  records the pass. gt says `quiet-edit` only.
- Also: a side branch holding the reword and the passing run, merged with
  `--no-ff`, collapses to one first-parent commit: same result.
- Same rule on the sanction side: an edit in the spending run's own commit
  is not covered and reports `quiet-edit`.
- No scenario decides either; making the span end inclusive passes the
  whole suite.

**4. The dilution timeline is still sorted by date and contradicts the
engine. Reproduced.** (Answered by ruling C1.)
- Where: `timeline.sort` by the `at` string in `computeDilution`.
- Backdated world: the timeline lists the edit (08-01) before the pass
  (08-02) and the fail (08-03), while the sighting on the same node says
  the edit sat inside the failing span.
- Same-second world: all `changed` events print before all verdicts.
- Verdict events carry no commit, so a reader cannot rebuild the order.
- An existing scenario ("lays out … in dated order") asserts date order in
  its step code.
- Unchanged from `main`: `sanction-spent` and `sanction-spent-by-deletion`
  are appended after the sort and appear out of place even on ordinary
  histories.

**5. Evidence names runs by date only.**
- `flippedGreenAt`, `spentAt` and timeline `verdict` events cannot say
  which run in a same-second history.
- The new step "names the rewording commit and the verdict flip" asserts
  only that `flippedGreenAt` is non-empty.

**6. The date fallback is never executed, and is not an ordering.**
- Instrumented: zero fallback hits across the whole suite and eight worlds.
  In a real refresh it is reachable only if `commitOrder`'s `git log` fails
  or HEAD moves mid-refresh. Working-tree events are filtered out before
  any comparison; merges and shallow clones never produce an off-line
  commit.
- The mixed comparison is intransitive: A at position 5, C at position 3,
  B unknown, dates A<B<C give A<B, B<C and A>C.

**7. Count.** The change adds 9 scenario blocks (10 manifest rows with the
outline's two), not thirteen.

**8. Deliberately-left comparisons leave the stated threat open. Not a
regression; identical on `main`.**
- `review.js`, the change-versus-ruling comparison. World: a commit made
  after the ruling but dated the day before it rewords a reviewed scenario
  under green. gt says `reviewed`, attention empty.
- "A commit date can be set to anything" applies equally to
  commit-versus-journal and commit-versus-fence-day. The reason for
  leaving them is accurate; the hole is the motivating one. The CHANGELOG
  should not claim it closed.

## Completeness table

| Site | Status |
|---|---|
| `dilution.js` multi-manifest sort of runs and series | Converted; no scenario (mutant N1) |
| `dilution.js` edit order | Converted; no scenario (K2) |
| `dilution.js` mass lookup by commit | Already by commit |
| `dilution.js` spend liveness, green search, confirmation equality | Converted |
| `dilution.js` commit against fence-entry day (three places) | Left on purpose; see finding 8 |
| `dilution.js` `covered` as dates, with its two consumers in `refresh.js` | **MISSED** (finding 1) |
| `dilution.js` timeline sort by `at`; the two unsorted appends | **MISSED / ruled C1** (finding 4) |
| `dilution.js` `lastRun` and `latest` as last element | Sound: one manifest is in log order, several are sorted by position |
| `dilution.js` span start, boundary, span end | Converted; same-commit edges unheld (N3, N9) |
| `dilution.js` last judged drop and decline window | Converted; no scenario (K1) |
| `dilution.js` deletion retirement | Converted; same-commit edge unheld (N4) |
| `dilution.js` `truncationBoundary` date, from a log without `--first-parent` | Now only a null check and fallback date; harmless |
| `refresh.js` outline rows by commit and run sort | Converted; sort has no scenario (K3) |
| `refresh.js` boundary commit | Converted; no scenario (K4) |
| `refresh.js` last uncovered edit as last element | Sound (history order) |
| `refresh.js` closure against journal time | Left; time domain |
| `history.js` first-parent walk; `lastCommittedChange`; outline series | Already positional |
| `review.js` last change by position, then date against ruling | Left; time domain; finding 8 |
| `review.js` ruling sort | Journal times only |
| `heat.js` latest spec event picked by max commit date, then compared to journal times | Left; outside the dilution engine; doubtful on a backdated history; not reproduced |
| `fence.js` created date against fence day | Left; time domain |
| `attention.js`, `query.js`, `trace.js`, `report.js` | No commit-date ordering found |
| Evidence fields `flippedGreenAt`, `spentAt`, timeline `verdict` | Identify a run by date only (finding 5) |

## Ordinary histories against `main`

Full picture dump and refresh summary were byte-identical on: pass / fail /
reword / pass; sanction, confirm, retire, second edit; shed + outline row
drop + sanctioned deletion; a merge world; three shallow-clone worlds; and
five more (sanction-only confirmation, covered then uncovered edit on
distinct dates, the three same-commit edit-and-run worlds). They differed
only in the spend-fix worlds (finding 2 and the intended two-covered-edits
case). A history rewritten by a real `git rebase --force-rebase` did stamp
four commits with one second; this tree reports the verdict-coupled edit,
`main` does not.

## Mutants that survive the whole suite

Known before the review:

| Survivor | Verdict | World that shows it |
|---|---|---|
| K1 last judged drop picked by date | Live, no scenario | Two covered drops, the later one backdated: the mutant reports a false assertion decline |
| K2 edits ordered by date | Live, no scenario | Backdated edit after the spend: the mutant covers it and moves the spend |
| K3 outline runs ordered by date | Live, no scenario | Rows present in different runs within one second: the mutant flips the decline sighting |
| K4 boundary commit not passed | Live, no scenario | Shallow clone of a same-second history: the mutant suppresses the sighting |
| A later covered edit moves the spend | Equivalent | The first green after a still-live later edit is the same run; no difference on 17 worlds |
| Covering an edit in the spending run's commit | Live, no scenario | A decision; now ruled by A1 (the edit IS covered) |

The reviewer's own, all surviving with 253 pass:

- **N1** multi-manifest sort by date: flips deletion retirement in a
  two-manifest backdated world.
- **N3** span end inclusive: finding 3 (now ruled by A1: inclusive is
  right, and must be held).
- **N4** deletion retirement inclusive: a deletion and a run in one commit
  flips `retired` (now ruled by A1: retired).
- **N8** decline window exclusive: hides a later unsanctioned shed after a
  sanctioned drop. This boundary was unheld on `main` too.
- **N9** span start inclusive: an edit in the last-green commit becomes
  coupled (by A1 it must NOT be: it is before that green).

## Per-rung table

| Rung | Catch run | Against | Result |
|---|---|---|---|
| cino:code | Real `refresh` on about 30 real git worlds, tree against `main` | Same-second, real rebase, backdated, same-commit, merge, shallow, two manifests | Finding 1 wrong result; the rest behave as the engine intends |
| cino:binding | Mutation: 6 known survivors on worlds, 5 new on suite and worlds, fallback instrumented | Suite and worlds | 5 of 6 survivors live, 5 of 5 new survive, fallback unexecuted |
| cino:assertion, output | Read the new Then steps | Step code | Flip asserted non-empty only; "not spent" and "no longer appears" are negative-only but paired or mutation-caught |
| cino:assertion, input | Real `git rebase` instead of hand-stamped dates | git itself | Premise confirmed: one second across four commits |
| cino:spec | `git diff main --numstat` on features and steps | Feature and step files | Lines added only; nothing weakened |
| cino:decision | Grep of fence and README for ordering terms; read the sanctioned-changes entries | `OUT-OF-SCOPE.md`, `README.md` | No rejected option reopened; three unruled decisions (findings 2, 3, 4), since ruled |
| blind:surface | Enumerated consumers of engine output | `refresh.js`, timeline, evidence, multi-manifest | Findings 1, 4, 5 and N1 |
| blind:need | Not run as a ledger sweep; grep of `USER-NEEDS.md` only | — | No need names rebase or backdating robustness |
| blind:fenced | Grep of the fence for ordering, merge and shallow terms; not a full read | `OUT-OF-SCOPE.md` | No entry declines a path this change touches |

## Shortest list of what must change

1. Key `covered` by commit through to both consumers in `refresh.js`, with
   a same-second scenario.
2. Write scenarios for the same-commit cases as ruled (A1): an edit with
   the flip run, an edit with the spending run, a deletion with a run, an
   edit in the last-green commit.
3. Hold ruling B1 with a scenario: an out-of-direction edit before the
   spending run is a violation.
4. The timeline as ruled (C1): ordered by history, commits on verdict
   events, the spent events in place.
5. Scenarios for the live survivors: K1 to K4, N1, N8.
6. Correct the scenario count; make the date fallback either unreachable
   by construction or tested.
7. Evidence that names a run names its commit (finding 5), and the step
   that checks the flip checks which run.
