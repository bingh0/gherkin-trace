# Review 2: the entries as accepted, a cold review

HEAD is `1dbd1c3`. The code does every clause but one part of D51 (5, 6). The
faults are sentences, and clauses no scenario holds. All reproduced in a
scratch copy unless marked; "0.4.0" means the same world run through both.

## Must fix

1. **README.md:18, "398/398" should be 412.** Counted, not run: 367 tests in
   `features.test.js`, 10 and 20 in the design files, 15 helper files that
   `node --test` counts as one each. The same count gives 0.4.0's 383.
2. **CHANGELOG.md:9-20 omits changes a 0.4.0 user will see**, all from a
   worker's prompt no longer counting:
   - A retitle it confirmed breaks again, and a run recorded under the old title
     turns into `never-run`. D52's note is silent: "renamed" is no ruling term.
   - A deleted scenario it approved leaves the attention list (`quiet-removal`
     before) with no note. D52 covers only scenarios still in the corpus.
   - Heat moves: `settled` became `contested` [hot], a new attention item;
     `quiet` became `unexamined`.
   - `gt dilution <title>` refuses where it answered.
3. **CHANGELOG.md:30, "both answered 0 before" is false.** With one ticket that
   rules and one agent's turn, 0.4.0 answers 1, coverage complete.

## Should fix

4. **src/refresh.js:513, "no journal entry is the developer's own words" can be
   false.** Entries are found by a search of common English words, so a
   developer who typed only "yes" or "Weiter machen bitte." is not seen. The
   note denies the words exist (0.4.0's did too), and now `gt invariant` refuses
   as well. CHANGELOG.md:22-24 lists the causes as if complete. Hand-over 3
   knows the case; no text for users does.
5. **src/parser.js:64-74, "with the same code" can be false, and so can "whose
   code differs".** A `files` entry that is a glob is skipped; with no `files`,
   only the entry file is hashed. A copy that lists `src/**/*.js`, with other
   code there, reads as the same and no note goes out: the case D51 is for. An
   identical copy with no `files` reads as different. Today's runner lists plain
   names, so this waits for a later release.
6. **src/parser.js:48, a copy that cannot be read is "no copy was found"**: an
   unreadable file, a broken manifest, a dangling link in a listed folder,
   import-only exports. The refresh never failed.
7. **src/query.js:165 is unfounded while review status is dark**: "is not watched
   — no review ruling … anchors it". Nobody could tell.
8. **src/attention.js:346, fence pressure goes quiet unsaid.** With only others'
   words it cannot fire; `gt attention` names only review status.
9. **src/trace.js:267, :295 give `review: null`** for a parent both when
   unreviewed and when review status is dark. Older; D50 widens its reach.

## Minor

- src/refresh.js:1071: another parser copy changes the picture's bytes, not
  `generation`; a crash between the two writes then passes the cross-check (not
  reproduced).
- A turn that opens with a client envelope and then rules is refused whole, even
  if pasted unwrapped. Older; D53 makes no exception.
- A journal outside the root prints as an absolute path. Older.

## Clauses

N3 is a need, served by D49, D52 and D53.

| Clause | State |
|---|---|
| D49 ruling, candidate, retitle, pressure, heat, door not kind | done, held |
| D49 developer typing in a worker's session | done; no scenario of its own |
| D50 reviewed, changed, fence-only, orphans, closed threads | done, held |
| D50 contested: no journal, withheld | done, held |
| D50 contested: empty journal | done, **not held** (11) |
| D50 closed thread says so | done, held; no journal **not held** (12) |
| D50 when dark | done, held; envelopes alone **not held** (10) |
| D50 audit, sidecar | done, held |
| D51 version, same, other, none, no path, note, at refresh | done, held |
| D51 same code | **in part** (finding 5), **not held** (1) |
| D51 among the inputs | done, **not held** (7) |
| D52 said | done, held |
| D52 how many | done, **not held** (2) |
| D53 paste rules | done, held |
| D53 paste confirms, presses | done, **not held** (8, 9) |

## Breaks

Hand-over 3 does not list its 21; some may repeat. Related features only.

| # | Break | Result |
|---|---|---|
| 1 | only the parser's entry file compared | **survived** |
| 2 | one prompt on two scenarios counted twice | **survived** |
| 3 | D52 counts client envelopes too | **survived** |
| 4 | D52 ignores former titles | **survived** |
| 5 | the "own words" note removed | **survived** |
| 6 | an unreadable copy fails the refresh | **survived** |
| 7 | Parser line at the top, not under Inputs | **survived** |
| 8 | a paste cannot confirm a retitle | **survived** |
| 9 | a paste is no fence pressure | **survived** |
| 10 | an envelope counts as the developer | **survived** |
| 11 | contested is a number, empty journal | **survived** |
| 12 | closed thread, no journal: "not reviewed" | **survived** |
| 13 | ruling pool not asked if the developer spoke | **survived** |
| 14 | `turn-prompt` refused by kind | caught, 1 |
| 15 | closed threads a number with no history | caught, 1 |

Worth a scenario: 2, 6, 8 to 12.

## Held up

The same sources twice, and in another folder, gave the same picture; the
reports differed in the time alone. No path, host or user name appeared with
the journal inside the root. A runner checkout, its subdirectory, a linked copy
and a monorepo package are named correctly. Typecheck passes. README's 305, 354 and
22 are right.

## Not checked

The full suite; the runner's corpus and its 0.13 build; Windows and macOS; live
workers; whether the run manifests are final.
