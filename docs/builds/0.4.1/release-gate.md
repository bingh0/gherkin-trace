# Release gate: gherkin-trace 0.4.1 (the main session, 2026-12-24, US Central)

The main session (Opus 5.6) built this release and gates it. Two cold
reviewers and two adversaries, each a fresh Opus agent, looked at it in
between.

## Reviews

- `review-1.md`: no wrong behaviour; three false sentences and ten breaks
  nothing caught. Answered in `handover-2.md`.
- Two adversaries attacked the wording of N3, D49, D50 and D51 before the
  owner ruled on it. None stood as first written: N3 shut out a paste and the
  Sanctioned changes, D50 left the same false 0 one step away, D51 could not
  tell two copies of one version apart. The reworded entries, with D52 and
  D53, were accepted by the owner on 2026-12-24 and are in the docket.
- `review-2.md`: every clause done but part of one of D51; three must-fix
  items, all wording. Answered in `handover-4.md`, which names what is left.

## The mutation table

Forty-one breaks, over the last two rounds, one for each clause of the
entries or for a hole a reviewer found. Run on the final tree, each against
the scenarios that hold its clause and not against the whole suite: a break
is caught when a named scenario fails.

- 38 run, **38 caught**. The other 3 aimed at parser code that round 4
  replaced; breaks of the code that replaced it are among the 38.

## Final checks on the tree

Suite 421 pass, 0 fail (exit 0, both run manifests refreshed);
`npm run lint` and `npm run typecheck` exit 0; `docketry lint` 0 findings;
`package.json` and the lockfile at 0.4.1; `npm outdated` lists only the
`treecontext` alias; the package is 50 files with `src/parser.js` and its
types. The suite ran at version 0.4.0; the number was set after it.

On a clone of the JavaScript runner's 0.13 build with a copy of its journal:
0 scenarios reviewed where 0.4.0 said 4, 4 workers' prompts named in the
notes, and the two parser copies of version 0.12.1 told apart.

## Not done at the gate

- **CI.** Windows and macOS have not run this tree.
- **`docs/sample-report.md`** is regenerated after the release commit, as
  before.
- **Publishing**, which is the owner's.
- Known and left: `review: null` in the trace views when review status is
  dark; a journal outside the root printed as an absolute path; a worker
  started without treecontext's ticket; whose words make a change declared
  (for 0.5).
