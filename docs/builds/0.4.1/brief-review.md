# Brief: a cold review of the speaker-and-report build

Work in the worktree this file sits in. Confirm first with `git log -1` that
its HEAD is `1dbd1c3`; the build is the uncommitted difference from it.
**Change nothing in the worktree.** Copy `src test features bin package.json
index.js OUT-OF-SCOPE.md` to your scratch folder, with a link to
`node_modules`, for anything that writes.

Read `git diff` and the untracked `src/parser.js` BEFORE `handover-1.md`, and
write down what you think is wrong before you read the builder's account.

Look for:

1. A case where the developer's own words are now refused, or an agent's words
   still pass, in review rulings, ruling candidates, retitle confirmations and
   fence pressure. treecontext's source is in `node_modules/treecontext/dist`;
   its own answer is `isDeveloperTurn` in `persistence/capture-marks.js`. Say
   where gt's rule differs from it and whether that matters.
2. A report whose numbers or words are false: dark with an empty journal, dark
   with sanctions, a project in a subdirectory, a project that is itself the
   runner, a picture written by 0.4.0 and reported by this build.
3. Broken promises: the report's bytes a function of the picture; a refresh
   over unchanged sources changes only the time; no path or name of this
   machine in the output.
4. Scenarios that cannot fail on their subject. Break the code yourself, at
   least six ways the hand-over does not list, and give a table.
5. Docket, README and CHANGELOG against the code: a sentence that says more
   than is true.

Run only related tests (`node --test --test-name-pattern=...
test/features.test.js`). The machine is loaded: one test run at a time, each
under a minute. No commit, no push, no store under `~/.treecontext` opened, no
credential file read.

Write `docs/builds/0.4.1/review-1.md` (the one file you may
write in the worktree): the findings, most serious first, each with file:line
and a way to see it; then the table of breaks; then what you did not check.
Under 900 words.
