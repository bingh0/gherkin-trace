# Review 2: the fix round of 0.3.2 (an independent reviewer, 2026-12-01)

Reviewed: the working tree against `main` (0.3.1), with `brief.md` as the
measure and `handover-2.md` as the claim. Everything below was run in a copy.
"Reproduced" means a real `refresh` on a git world I built, read through
`dumpPicture`, `queryAttention` and `queryDilution`, on this tree and on an
extract of `main`. On the copy: `node --test` 271 pass, 0 fail; `npm run lint`
and `npm run typecheck` exit 0. The copy's `src` was diffed against the tree
after every mutant.

## Verdict

The code holds all four rulings, and I found no comparison of two commits by
date left in `src/`. Finding 1 of review 1 is fixed. What is not done is on
the paper side: the CHANGELOG's account of an ordinary history is untrue by
omission (it loses a verdict-coupled sighting and does not say so), and one
live ordering site has no scenario. No change to `src/` logic is needed for
release; a comment, the CHANGELOG and one scenario are.

## The four rulings

| Ruling | Code holds it | A scenario fails when it is broken |
|---|---|---|
| 1 Order | Yes. 29 worlds, each re-dated four or five ways (one second; random dates with ties): signals, attention and timeline order identical every time. `main` differs on the same test. A real `git rebase --root --force-rebase` (5 worlds, one second each) reads as the dated original | Yes. Place := commit date in `commitOrder`: 13 scenarios fail |
| 2 A1 | Yes: edit with the flip run, with the spending run, second edit in the spending commit, deletion with a run, edit in the last-green commit, edit with a failing run, and a `--no-ff` merge of a branch holding the edit and the run | Yes. `runIsAfterEdit` strict: 4 fail. `editIsAfterRun` inclusive: 1 fails |
| 3 B1 | Yes: reword, drop, pass gives confirmation + violation, no decline; also with the drop in the spending commit; a drop after the spend is a decline, as on `main` | Yes. Spent-at-judgement (`main`): 4 fail. Violation only for unspent entries: 1 fails |
| 4 C1 | Yes, with one departure from its last sentence: working-tree rows moved from first to last on an ordinary history (disclosed; hand-over question 2) | Yes. Timeline by date: 1 fails |

## Findings, most serious first

**1. The CHANGELOG's "ordinary history" list ends "Otherwise such a history
reads as it did", and that is false. `cino:decision` (ruled behaviour not
recorded). Reproduced against `main`.**
- World a: entry `rewords`; pass; reword; fail; reword again; pass, on
  distinct days. `main`: confirmation + verdict-coupled edit, attention tier
  verdict-coupled. Tree: confirmation only; the second reword is covered.
- World b: entry `rewords`; reword; reword; pass. `main`: attention
  quiet-edit. Tree: confirmation only.
- Both are the covered half of ruling 3 and are right by it. The entry's
  earlier bullet describes the mechanism; the list of what changes does
  not, and world a removes the highest dilution tier.
- World c: a shallow clone (depth 5) of: corpus; a side branch of three
  commits dated before run 1; pass; fail; reword; `--no-ff` merge; pass.
  `main`: verdict-coupled edit. Tree: "may cross the truncated history
  boundary", quiet edit only. Where: the boundary test in `computeDilution`
  is now `place(spanStart.commit) === 0`; `main` compared with the oldest
  date in a log without `--first-parent` (`truncationBoundary`), here the
  side branch's. The tree applies the stated rule; `main` had a hole.
- Also unlisted: a `sanction-spent-by-deletion` row now carries `commit`
  and sits at its commit (visible when the title is created again; on
  `main` it was last, without one). "The three same-commit cases" are four
  changes: the flip, the spend, the second edit in the spending commit,
  the deletion.

**2. The order of one scenario's verdicts read from two manifests is held by
nothing. `cino:binding`. Reproduced.**
- Where: `collectVerdicts`, `for (const arr of series.values()) arr.sort(cmp)`.
  Sorted by date, or not sorted: 271 pass both times. Hand-over 2's N1
  mutants changed the shared comparator or removed both sorts; the N1
  scenario holds `runs` (deletion retirement) only.
- World (by date): root manifest pass dated 08-03; manifest under
  `features/` fail dated 08-02; reword dated 08-04; that manifest pass
  dated 08-01. Tree: verdict-coupled edit. Mutant: quiet edit only.
- World (unsorted): root pass; other manifest fail; reword; root pass;
  other manifest pass. Mutant names the last run as the flip, not the third.

**3. A sanctioned deletion committed with its run never reaches the
attention list. `cino:decision`. Reproduced; ruled by A1; hand-over
question 3.**
- World: entry `deletes-scenario`; pass; one commit deletes the scenario and
  records the run. Tree: `retired: true`, attention empty, a refresh note
  only. `main`: a confirmation item.
- Deleting, running and committing together is the ordinary workflow, so
  the fence's "corpus-next-run" lifetime for these confirmations is now
  zero in the common case. The owner should see this stated, not inferred.

**4. The engine can now fail a refresh; the fence says dilution never blocks
one. `cino:decision`. Read; the throw itself runs only in the design test.**
- `placeOf` throws `GtRefreshFailure`. `OUT-OF-SCOPE.md`, "Dilution as a
  gate": "it never blocks a run, a refresh, or a build". The docblock of
  `collectVerdicts` still says history mining "never fails the refresh";
  its own sort can now throw. Hand-over question 1 does not cite the fence.
- I could not make a stable repository throw: merges where only the side
  branch touched features and manifests, shallow clones, shallow plus
  merge, real rebases, a project in a subdirectory, and two real
  repositories (89 first-parent commits, 14 merges, three shared seconds).
- Reachable when history is rewritten between `collectHistory` and
  `commitOrder` in `runRefresh` (the journal reads sit between them). A
  commit merely added in that window does not throw.

**5. Hand-over 2's third survivor is equivalent, not "live, left".
Reproduced.** In the provenance loop of `runRefresh`, `e.date > entry day`
already excludes a working-tree edit (`''`). An uncommitted reword under a
sanction-only review reads the same with and without `e.commit !== ''`.

**6. "Not fixed" omits one comparison. Reproduced; same on `main`.**
`classifyChange` in `review.js` reads journal times against the change's
commit dates. An edit discussed on 07-25, committed afterwards and dated
07-24, reads quiet instead of declared. A rebased history also reads quiet.
Both err to the louder tier.

**7. Not this release, same on `main`: a project in a subdirectory of its
repository has no verdict history. `blind:surface`. Reproduced.**
`collectOne` and `collectSanctions` call `git show <commit>:<path>` with a
project-relative path, which git resolves from the repository root. A
same-second failing span there gives a quiet edit, no timeline verdicts,
and no note.

## Review 1's list

| Item | Status |
|---|---|
| 1 `covered` by commit, same-second scenario | Fixed. Both consumers; "any covered edit" mutants die in each |
| 2 A1 scenarios | Fixed. All four cases, each killed when broken |
| 3 B1 scenario | Fixed |
| 4 Timeline as ruled | Fixed. History order, commits on verdict rows, spent row after its run |
| 5 K1 to K4, N1, N8 | Partly. K1 to K4 and N8 held. N1: `runs` held, `series` not (finding 2) |
| 6 Count; fallback | Fixed. 24 blocks added; no date fallback exists; the throw has a design test |
| 7 Evidence names the run's commit | Fixed. Both commits asserted; the dates beside them are not |

## Completeness

My own sweep of `src/` for comparisons, sorts, equality, map keys,
`includes` and last-element picks on two committed moments, against
hand-over 2's accounting. I found no commit pair ordered by date.

| Site | Mine | Hand-over 2 |
|---|---|---|
| `collectVerdicts` sort of `runs` and `series` | Place | Same; `series` unheld (finding 2) |
| `computeDilution`: liveness, spending green, confirmation equality, span start and end, decline window, last judged drop, deletion retirement, `covered` | Place or commit | Same |
| Boundary `place(...) === 0` | Place; changes a shallow-plus-merge reading (finding 1c) | Listed as converted; the change is not mentioned |
| `truncationBoundary` | Still a date from a log without `--first-parent`; only null-checked | Not listed; harmless |
| Last-element and neighbour picks: `lastRun`, `latest` (twice), `runSeries[i - 1]`, `mass[idx - 1]`, `declineMass[i - 1]`, `values.slice(0, -1)`, `uncovered` last | Sound: one manifest is in log order, several are sorted by place, mass and events are in walk order | Only the last judged drop, `lastCommittedChange` and `latestChange` are listed |
| `layOut` | Place, then rank; entry day against row date is display | Same |
| `runRefresh`: `byRun` key and sort, both `cov.includes`, closed-node key | Commit or place | Same |
| `collectSanctions`: first-seen entry by the fence file's own log | History order, not date | Not listed |
| Commit date against fence day or journal time: `computeDilution` (window, unconsumed, deletion), `runRefresh` (provenance, closure), `review.js` (`reviewState`, `classifyChange`), `heat.js`, `fence.js` | Time, as ruled | Same |
| `heat.js` maximum over commit dates | Equal to each date against the journal time | Same |
| Working tree told by `date === ''` in `history.js`, `review.js`, `heat.js`, `fence.js`, by `commit === ''` in the engine | Equivalent while every commit date parses | Same |

## Ordinary histories against `main`

- Identical after removing the new fields and allowing the moved rows
  (`sanction-spent`, working-tree rows): 25 built worlds (span, confirm,
  retire, spent then second edit under both reviews, drop after the spend,
  violation before the first covered edit, no green, shed, two drops,
  uncommitted edit, outlines, shallow clones, mid-history fence entries)
  and two real repositories whole (203 and 176 timelines, order unchanged).
- Different, and allowed: B1's violation (two worlds, matching the
  CHANGELOG word for word); the A1 same-commit worlds and the `--no-ff`
  merge.
- Different, and not stated: finding 1, worlds a, b and c, and the
  deletion row.

## Mutants that survive the whole suite (271 pass)

Hand-over 2's three: rank ignored (equivalent but for a re-created title),
a later covered edit moves the spend (equivalent), working-tree edit in the
provenance loop (equivalent; finding 5).

Mine, aimed at what the steps do not observe:

| Mutant | Verdict |
|---|---|
| `series` sorted by date; `series` not sorted | Live, no scenario (finding 2) |
| `commitOrder` without `--first-parent` | Live only for the boundary in a shallow clone with a merge (world c of finding 1 flips) |
| A confirmation names the last covered edit, not the first | Live, no scenario (two covered edits) |
| `flippedGreenAt` from the run before; `spentAt` from the first run | Live; the dates are asserted non-empty or not at all |
| Deletion row without `commit`; deletion row placed last | Live when the title is created again |
| Provenance-built `review.change` without `commit` | Live; field unheld for a sanction-only review |
| A sanction entry listed after the rows of its own day | Live; display only |

Killed, mine: `runs` not sorted; stand-down for any covered edit (each
consumer); working-tree rows first; mass rows unplaced; spend at the last
green; violation names another commit. Spot-checked kills from hand-over 2:
A1 all sites, N9, N8, B1, timeline by date. All true.

## Per rung

| Rung | Catch run | Against | Result |
|---|---|---|---|
| cino:code | Real `refresh`, tree and `main` | About 50 world shapes, 220 built histories: one second, real rebase, backdated, same commit, `--no-ff` merge, shallow, shallow plus merge, two manifests, outlines, subdirectory; two real repositories | Rulings hold; findings 1, 3, 7 |
| cino:binding | Mutation: 19 of mine and 5 spot-checks on the dilution feature and design tests; survivors on the full suite and on worlds | Suite and worlds | 10 of mine survive, each live in some world (finding 2 is the one that orders commits); hand-over's 3 equivalent |
| cino:assertion, output | Read every new Then step | Step code | Commits are checked against the fixture's own `git rev-parse`; flip and spend dates are not checked |
| cino:assertion, input | Real `git rebase` and `git merge --no-ff` in place of stamped dates; real `git clone --depth`; two repositories with manifests gnt wrote | git and gnt themselves | Stamped fixtures match what git produces. No scenario uses a merge. A run that rewrites the same bytes records nothing, as the brief says |
| cino:spec | `git diff main --numstat` on features and steps; read every removed line | Feature and step files | 195 added, 0 removed in the feature; one failure message reworded in steps; nothing weakened |
| cino:decision | Read the fence's sanctioned-changes, declined and roads-not-taken entries | `OUT-OF-SCOPE.md` | B1's covered half agrees with R19 ("land all directions before green"). Findings 3 and 4 touch R18 and "Dilution as a gate" |
| blind:surface | Enumerated what the change touches and no scenario drives | Consumers, repository shapes | Finding 2; finding 7; merge; working-tree rows (design test only). External readers of `dilutionTimeline` order: could not tell |
| blind:need | Read the headings of `USER-NEEDS.md` | The ledger | It covers the visual report only; no need states this release's purpose. Not swept further |
| blind:fenced | Read the dilution entries of the fence for writers | `OUT-OF-SCOPE.md` | No entry declines a path this change writes; finding 4 is the one entry it meets |

## Documents

- README: counts right (191 scenarios + 7 outlines = 198; 216 rows; 12
  files; 8 design; 271). The order passage is true of the code.
- CHANGELOG 0.3.2: true except finding 1 (the closing sentence, the count
  of same-commit cases, the unlisted rows) and finding 6.

## Shortest list of what must change

1. CHANGELOG: state worlds a, b and c of finding 1 and the deletion row;
   drop or correct "Otherwise such a history reads as it did"; add the
   declared-edit window to "not fixed".
2. One scenario for a scenario whose verdicts come from two manifests,
   backdated (finding 2).
3. Correct the `collectVerdicts` docblock; put the fence's "never blocks a
   refresh" beside hand-over question 1 for the owner.
4. Put finding 3 to the owner in its plain form: deletion and run in one
   commit means no attention item.
5. Optional, small: assert which covered edit a confirmation names, and
   `review.change.commit` under a sanction-only review.
