# Review 1: speaker-and-report, a cold review

HEAD is `1dbd1c3`; the build is the uncommitted difference. D49 to D51 work as
described: no worker's ticket passes, and the developer's words are newly
refused in one case only (10). Findings 1 to 3 are false sentences the build
adds; the rest are gaps.

## Must fix

1. **README.md:10, wrong counts.** It says 295 authored scenarios, 335 expanded.
   Parsing the 12 files gives 276 + 18 outlines = **294**, and **334**. The same
   count over 0.4.0 gives its 287 and 325.
2. **src/report.js:71, "dark — no journal evidence to mine" is false for a
   journal that could not be read** (treecontext missing, too old, or older than
   the store). See it: one approved scenario, then
   `setTreecontextNames(['no-such-thing'])`, refresh, report. It reads as if the
   journal held nothing. "no journal evidence was mined" is always true. Only
   the missing case was run; the others take the same branch.
3. **CHANGELOG.md:16 and src/util.js:99, "treecontext-mcp >= 0.1.0-beta.5" is
   wrong.** The drain stamps `_door: hooks` on a worker's rows from beta.3
   (`src/server/ingestion.ts` at the tags beta.3 and beta.4). The fix reaches
   those journals; the sentence says it does not.

## Should fix

4. **No scenario holds D49's main sentence, "told by the door, never by the
   row's kind".** All three fixtures carry `kind: 'turn-prompt'` beside the
   door. A Claude worker's prompt has the door and no kind. Break 1 lets every
   such ticket through and all scenarios pass.
5. **A journal with no word of the developer's still prints `Reviewed set: 0
   scenario(s)`.** With assistant rows only, a note beside that zero says review
   status "is effectively dark". With tickets only, the note is missing too:
   src/refresh.js:489 asks for role `user`, not `humanAuthored`. D49 makes that
   case matter.
6. **The same fault in the same section, older than this build.** `Contested
   regions: 0` (src/report.js:89) is printed while heat is dark. With an *empty*
   journal a deleted scenario loses "review status dark at closure":
   src/refresh.js:425 records an empty list, so `reviewedAtClosure` is `false`,
   not "cannot tell". With no journal the words are there.
7. **"Identical sources rebuild identical bytes" (README.md:216,
   src/picture.js:42) is no longer true.** Same sources, the runner installed
   between two refreshes: `picture.db` differs, `generation` does not, and the
   Parser line changes. D51 intends the line; these sentences and the comment at
   src/report.js:15 need the exception.
8. **Two claims of D49 have no scenario**: no retitle confirmation, and "still
   counts as discussion for heat" (breaks 2 and 3). The code does both.

## Minor

9. src/parser.js prints "the project has none" for a copy `require` cannot
   resolve (import-only exports, half installed) and for a runner checkout whose
   manifest has no `exports`. `NODE_PATH` and `~/.node_modules` count as the
   project's.
10. README.md:110 and D49 call *every* prompt inside a worker a ticket. If the
    developer resumes a worker's session and types, that is refused too, as
    treecontext does. Read in `workerLaneOf`; **not reproduced**.
11. D51's reason, "the report is made to be committed", does not hold for the
    whole report: a journal outside the root prints as an absolute path (older
    than this build).

## gt against `isDeveloperTurn`

I put 18 row shapes through a real store. The two agree on doors `hooks` and
`tools`, imported and merged rows, notes, and the three kinds. One difference,
older than this build: gt refuses any turn that *opens* with a client envelope.

| Row | treecontext | gt |
|---|---|---|
| message from another session | developer | refused (better) |
| envelope, then the developer's ruling | developer | refused (a lost ruling) |

Both take a `<teammate-message …>` turn, and a worker started without a ticket,
for the developer.

A 0.4.0 picture reported by this build says the parser was not recorded, and
still lists reviews that rest on tickets until a refresh, as the CHANGELOG says.

## Breaks

Related features only. "Survived": every scenario passed.

| # | Break | Result |
|---|---|---|
| 0 | door check removed (control) | caught, 3 |
| 1 | door refused only with kind `turn-prompt` | **survived** |
| 2 | retitle confirmation ignores the door | **survived** |
| 3 | tickets removed from heat | **survived** |
| 4 | dark: known reviewed-then-changed count dropped | **survived** |
| 5 | dark only when the journal is absent, not empty | **survived** |
| 6 | "own copy" decided by version, not place | **survived** |
| 7 | the install path printed in the Parser line | **survived** |
| 8 | the "not recorded" answer removed | **survived** |
| 9 | every door refused, `library` included | **survived** |
| 10 | parser looked up at emit, not at refresh | **survived** |
| 11 | parser looked up from the working directory | caught, 2 |
| 12 | reviewed list hidden when dark | caught, 1 |

Worth a scenario: 1, 2, 5, 7, 10. Break 7 is D51's own promise; its step checks
only how the line begins and ends. Break 10 stops the report being a function of
the picture.

## Not checked

The full suite, `383/383`, the run manifests and the sample report (the
hand-over says they are not refreshed); the figures from the runner's corpus;
Windows and macOS; a live Codex or Antigravity worker.
