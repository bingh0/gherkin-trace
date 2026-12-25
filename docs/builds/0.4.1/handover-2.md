# Hand-over 2: the answer to review 1

By the main session (Opus 5.6), 2026-12-24, US Central. Uncommitted, on
`1dbd1c3`.

| Finding | Answer |
|---|---|
| 1 README counts | Fixed: 297 authored, 340 expanded, 20 outlines, counted with the parser after this round's scenarios |
| 2 "no evidence to mine" false for an unreadable journal | Fixed: "no journal evidence was mined". Held for no journal, an empty one and an unreadable one |
| 3 the version floor | Fixed: beta.3, seen in treecontext's source at that tag |
| 4 told by the door, never the kind | Held: a Claude Code worker's ticket has the door and no kind |
| 5 "effectively dark" missing with tickets only | Fixed: the note asks for the developer's words, not the role |
| 6 two older false zeros | **Not fixed**, below |
| 7 identical bytes | The three sentences now name the parser |
| 8 retitle and heat claims unheld | One scenario each |
| 9 "the project has none" for a copy `require` cannot resolve | Left. Rare, and the line still names what read the corpus |
| 10 the developer typing in a worker's session | Said in D49 and the README |
| 11 "made to be committed" | Taken out of D51 |

Breaks 1, 2, 3, 5, 7 and 10 of the review were run again and are caught.
Breaks 4, 6, 8 and 9 still survive: a count that needs a sanctioned scenario
edited with no journal, two copies of one version, a picture from 0.4.0, and a
door only a harness writes.

## Found, not fixed (older than this build)

- `Contested regions: 0` is printed while heat is dark (`src/report.js`).
- With an empty journal, a deleted scenario is reported without "review status
  dark at closure": the empty list reads as "not reviewed".
- A turn that opens with a client's envelope and ends with the developer's own
  ruling is refused whole.
- A worker started without treecontext's ticket, and a `<teammate-message>`
  turn, still read as the developer.
