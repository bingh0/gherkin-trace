# Brief: a cold review of the entries as accepted

Work in the worktree this file sits in. Confirm first with `git log -1` that
its HEAD is `1dbd1c3`; the build is the uncommitted difference from it.
**Change nothing in the worktree** but the one file named at the end; a full
test run is writing `run-manifest.ndjson` there while you read. Copy `src test
features bin package.json index.js OUT-OF-SCOPE.md` to a scratch folder, with
a link to `node_modules`, for anything that writes.

Order of reading: the entries N3 and D49 to D53 at the end of
`features/DOCKET.md`; then `git diff` and the untracked `src/parser.js`; write
down what you think is wrong; only then `handover-3.md` (and `review-1.md`,
`handover-1.md`, `handover-2.md` for what was found before).

The entries are ruled. Do not argue with the rules; test the code, the
scenarios and the texts against them.

Look for:

1. **A clause of an entry the code does not do**, or does only in part. Take
   the entries clause by clause and say for each: done and held by a scenario,
   done and not held, not done.
2. **What the new "dark" reaches that it should not.** Review status is now
   dark whenever no word of the developer's was read. Follow the dark set
   through the attention list, the invariant, the sidecar, the dilution
   timeline, the neighbourhood view and the types; find an item that goes
   quiet without being said, or a sentence that is false in that state.
3. **The parser record**: a runner checkout as the project, a project in a
   subdirectory, a copy with a `files` entry that is a glob or is missing, a
   copy that cannot be read, a linked copy. A refresh must never fail for it.
4. **Determinism**: the same sources twice give the same picture and report
   but for the time; no path or name of this machine in any output.
5. **Scenarios that cannot fail on their subject.** Break the code at least
   eight ways that `handover-3.md` does not list; give a table.
6. **README, CHANGELOG, docket notes**: a sentence that says more than is true.
   The CHANGELOG must name every change a user of 0.4.0 will see.

Run only related tests (`node --test --test-name-pattern=...
test/features.test.js`), each under a minute, at most three at a time. No
commit, no push, no store under `~/.treecontext` opened, no credential file
read.

Write `docs/builds/0.4.1/review-2.md`: the findings, most
serious first, each with file:line and a way to see it; the clause table; the
table of breaks; what you did not check. Under 1,000 words.
