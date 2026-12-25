docket: 1

# gherkin-trace: the record of rulings made in focused design sittings, kept in the docket register without a full scope interview (the owner, 2026-11-30: scope "tends to drag out for focused design sessions where i think we can still use the docketry register").
# This docket begins with the release that reads need tags. The scenarios reviewed before it carry no ruling tag; their rulings are in the journal (R-numbered, the dilution interview of 2026-08) and are not transcribed here.
# Visionary: the owner. Interviewer: the agent in the gherkin-trace session.

N1 2026-11-30 [I>V] user 4
  need:  When a reviewed scenario was edited while its host could not run it, I need to know whether the scenario already needed that of its host, or gained the need alongside the edit [I>V]
# The interviewer's draft, put as three options (accept at weight four, another weight, reword). The owner: "c1". The weight is the interviewer's proposal, accepted.

D1 2026-11-30 [I>V]
  trig:  a need tag arrives on, leaves, or changes on a scenario that was reviewed [I>V]
  resp:  the scenario's need tags are part of its reviewed text, so this is a change after review, reported as any other: a quiet edit when no journal discussion sits in the change interval, a declared edit when one does; a scenario that names no need is read exactly as before [I>V]
  sib:   D10
  serves: N1
  touches: none
# Put first as two options (defer and fence it; a sighting of its own). The owner sent it back: "you are asking for scenarios that already exist (prior to gt 0.4), to not do anything about it. Alternatively, take a step back and decide what to do about them in gt?" The interviewer withdrew both and proposed this third reading, with the adoption case named as its stress (a project that tags its host-bound scenarios sees each reviewed one listed as changed). The owner: "ok on both"
# roads not taken: leave the arrival of a need tag unreported and write it into the fence as deferred (the interviewer's first recommendation, withdrawn); a new kind of sighting with a tier of its own (new machinery for what is already a change after review)

D2 2026-11-30 [I>V]
  trig:  the fence sanctions a change to a reviewed scenario with the direction `rewords`, and a need tag then arrives on, leaves, or changes on that scenario [I>V]
  resp:  the sanction covers the change and is spent at the scenario's next passing run, and a confirmation is reported in place of a sighting [I>V]
  sib:   D10
  serves: N1
  touches: D1
# Part of the same proposal as D1: "until the sanction grammar has a word for it, the direction `rewords` covers it". The text changed and the count of assertions did not. The owner: "ok on both"

D3 2026-11-30 [I>V]
  trig:  a recorded run shows a scenario as `unmet`, and the scenario names the same needs at that run as at its last passing run before it [I>V]
  resp:  the run is the host's doing and is no evidence either way: it is left out of the verdicts every dilution judgment reads, an edit made around it is ranked as it would be had the run not been recorded, and the scenario's timeline still shows the run and says how it was read [I>V]
  sib:   D11
  serves: N1
  touches: none
# The interviewer's third treatment of `unmet`, after the strict reading (released as `0.3.0`) and the reading that drops every such run. Its first form compared every tag; the runner's session answered that ruling-id tags are added to reviewed scenarios as a matter of course, so only need tags are compared. The owner: "i like the updated proposal, it's much clearer than the initial proposal"
# roads not taken: every `unmet` run not green (the `0.3.0` reading; ranks an edit high when the only cause was a manifest committed from a host that lacks a long-standing need); every `unmet` run left out (a need tag added to hide a failure, then removed, would rank the edit as if nothing had been wrong)

D4 2026-11-30 [I>V]
  trig:  a recorded run shows a scenario as `unmet`, and the scenario's needs at that run differ from its needs at its last passing run before it [I>V]
  resp:  the run is not green and belongs to a span that is not green, as a skipped run does; an unsanctioned change to the reviewed scenario in that span, the arrival of the need included, couples to the return to passing [I>V]
  sib:   D11
  serves: N1
  touches: D1 D3
# The other branch of the same proposal. The owner: "i like the updated proposal"

D5 2026-11-30 [I>V]
  trig:  a recorded run shows a scenario as `unmet`, and the comparison of D3 cannot be made: the scenario has no earlier passing run, it names no need at all, or a version of its feature file between the two runs could not be read [I>V]
  resp:  the run is not green, as in D4; a doubt is never read in the edit's favour [I>V]
  sib:   D11
  serves: N1
  touches: D3 D4
# Put as two options (strict, relaxed) with the cost of each. The owner chose "Strict (Recommended)". The case of a scenario that names no need is the interviewer's addition under the same ruling: the runners write `unmet` only for a scenario whose tag names a need, so a row without one cannot be explained by a need

D6 2026-11-30 [I+V]
  trig:  the picture, a lookup, or a dilution timeline shows the status of a scenario that names needs of its host [I+V]
  resp:  what the scenario needs is named beside the status in a field of its own and the status stays the manifest's word; the field lists every need the scenario names and never says which of them the host lacked, since the manifest does not say; a scenario that names no need has no such field [I+V]
  sib:   D12
  serves: N1
  touches: none
# Put as two options (defer; include, shown in parentheses after the status). The owner: "B2 - but i think putting in parentheses may not be the cleanest format - since the reason is known, we can include it". The interviewer then proposed a field of its own and named the limit for a scenario with several needs. The owner: "ok on both"
# roads not taken: the need in parentheses inside the status (a script that compares the status to `unmet` would stop matching); deferring it

D7 2026-11-30 [I>V]
  resp:  a tag is a need tag exactly when it is `@needs:` followed by a name of lowercase letters, digits and hyphens that begins with a letter; every other tag is an ordinary tag, a near-miss included; the feature's tags reach each of its scenarios and each row of its outlines, and nothing else carries a tag [I>V]
  ->     structural
  serves: N1
  touches: D1 D3
# The spelling is the runners' (their docket, signed by the owner 2026-11-30) and is taken as given. The runners refuse the near-misses that matter; whether they refuse every tag beginning with the letters of "need" was left to their builder, so only the exact shape is read here

D8 2026-11-30 [I>V]
  resp:  gherkin-trace does not read the code that declares a need or checks a host for it; a check edited to answer no, or a project's has-everything setting removed, turns a row `unmet` with no change to any tag, and is read as the host's doing under D3; the edit is still reported as a change after review [I>V]
  ->     fence-declined step-side-code
  serves: N1
  touches: D3
# The interviewer's finding, confirmed by the runner's session, and told to the owner as the known limit of D3: "I'd document this as C's known limit rather than try to close it". The owner then ruled to proceed with the release

D9 2026-11-30 [I>V]
  resp:  a direction word of its own for a change of needs, in the fence's sanctioned-changes grammar, is not built here; that grammar belongs to the scoping skill, and until it has the word D2 stands [I>V]
  ->     fence-deferred need-change-direction
  serves: N1
  touches: D2
# Part of the proposal of D1 and D2: "A proper word of its own belongs to the scope skill's grammar, which lives in the gnt repo, so I would raise it there, not invent it here". The owner: "ok on both"

D10 2026-11-30 [I>V] !
  trig:  a need tag arrives on, leaves, or changes on a scenario that was reviewed [I>V]
  resp:  nothing is reported, because no step line changed [I>V]
  serves: N1
  touches: D1
# What gherkin-trace did through `0.3.0`, and the gap the owner's question on D1 pointed at

D11 2026-11-30 [I>V] !
  trig:  a recorded run shows a scenario as `unmet` [I>V]
  resp:  the run is read as a pass: it spends a sanction, or ends a failing span [I>V]
  serves: N1
  touches: D3 D4 D5
# Ruled out in every reading since `0.3.0`: `unmet` is never green

D12 2026-11-30 [I+V] !
  trig:  the picture, a lookup, or a dilution timeline shows the status of a scenario that names needs of its host [I+V]
  resp:  the need is written inside the status, or one need is named as the one the host lacked [I+V]
  serves: N1
  touches: D6
# The parentheses form the owner turned down, and the claim the manifest cannot support

# After the build: an independent review by the failure ladder and a mutation table (2026-11-30). The owner had asked whether treating a need as part of the reviewed text was a reframing or completion in name only. The review's answer: sound where the question is whether and when the reviewed thing changed, hollow wherever the code asks what kind of change it was, because that code measures step lines. The entries below are what followed.

D13 2026-11-30 [I>V] amends D2
  trig:  a need tag arrives on, leaves, or changes on a reviewed scenario while the fence holds a live sanction for that scenario [I>V]
  resp:  a change of needs is its own kind of change and is never covered by the direction of whatever else the same commit did to the steps; it is covered only by a live entry carrying the direction `rewords`, which stands for it until the sanction grammar has a word of its own; a commit that moves the steps and the needs must be covered for both, and when it is not it is a sanction violation; a confirmation or a violation that concerns a change of needs names the needs; a retitle whose steps are unchanged keeps the scenario's identity when its needs moved in the same commit, and the move is recorded as a change [I>V]
  sib:   D10
  serves: N1
  touches: D1 D2
# The review reproduced a commit that dropped a Then and added a need, wholly covered by a sanction for the drop, with a confirmation that did not mention the need; and a retitle with a new need that broke the scenario's identity and reported reviewed intent as removed. Put to the owner as two options (its own kind of change; leave it, a sanction covers the whole commit). The owner: "a1". The identity clause follows from the same ruling: the needs are no longer folded into what identifies a scenario's steps
# roads not taken: a sanction covers the whole commit whatever it did (the need hides under the drop); the needs folded into the scenario's body hash (the first build: it gave a need the direction of the step change beside it and broke identity on a retitle)

D14 2026-11-30 [I>V]
  trig:  a reviewed scenario's last recorded run before a need arrived was not a pass, the arrival is not sanctioned, and every run recorded since shows the scenario as `unmet` [I>V]
  resp:  the arrival is sighted at the tier of a verdict-coupled edit without waiting for a pass: the suite went green because the scenario stopped running where it used to fail; the sighting names the need, the last run before it, and the first run its host could not make; a scenario that was passing when the need arrived, or a need that only left, is not read this way [I>V]
  sib:   D17
  serves: N1
  touches: D4
# The review's finding: tagging a failing reviewed scenario out for good earned a quiet edit, the rank of a typo fix, because the only detector keyed on verdicts waits for a pass that never comes. Put as two options (rank it as a verdict-coupled edit; leave it a quiet edit and fence the gap). The owner: "b1"
# roads not taken: a quiet edit with the gap written into the fence

D15 2026-11-30 [I]
  resp:  the runs and the changes of a scenario's needs are placed by the order of their commits on the first-parent line and never by commit dates, so a need committed after a pass is after it whatever second either commit carries, and a need changed in the commit that records a run is the scenario's need at that run; a commit whose place is not known leaves the reading not green [I]
  ->     structural
  serves: N1
  touches: D3 D4 D5
# The review reproduced a need committed in the same second as the last passing run being read as present at that run, so that the next `unmet` run read as the host's doing: a sighting `0.3.0` made and the first build of this release lost. Told to the owner among the fixes that would be made without a ruling. Ratified on 2026-12-02, with D16, D20 and D21. The owner: "ratify all four as written"

D16 2026-11-30 [I] amends D5
  trig:  a recorded run shows a scenario as `unmet`, and the comparison of D3 cannot be made: the scenario has no earlier passing run, it names no need at all, or a version of its feature file could not be read in the commit of the last passing run, in the commit of this run, or in any commit between them [I]
  resp:  the run is not green, as in D4; a doubt is never read in the edit's favour [I]
  sib:   D11
  serves: N1
  touches: D3 D4 D5
# The mutation table's finding: D5 as first built did not count a version unreadable in the very commit of the last passing run, where the needs compared with are themselves a guess. Restates D5 in full with both ends counted. Ratified on 2026-12-02. The owner: "ratify all four as written"

D17 2026-11-30 [I>V] !
  trig:  a reviewed scenario's last recorded run before a need arrived was not a pass, the arrival is not sanctioned, and every run recorded since shows the scenario as `unmet` [I>V]
  resp:  the arrival is reported as a quiet edit and nothing more [I>V]
  serves: N1
  touches: D14
# What the first build of this release did

# The release was parked on 2026-11-30 after a second independent review, and the engine was first moved to commit order as its own release (`0.3.2`). The entries below were made when the work resumed on 2026-12-02. The second review's findings are in `docs/builds/0.4.0/brief.md`.

D18 2026-12-02 [I>V]
  trig:  a reviewed scenario's last recorded run before a need arrived was not a pass, every run recorded since shows the scenario as `unmet`, and the fence holds a live sanction with the direction `rewords` for that scenario [I>V]
  resp:  the arrival is sighted as in D14, at the tier of a verdict-coupled edit; a sanction never silences the tagging-out of a scenario that was not passing; the sighting says that a live sanction stands for the scenario and names its entry, the sanction is not spent, and the quiet edit is not stood down in silence; when the scenario later passes, the sanction is spent at that run and the change is read as D13 reads it [I>V]
  sib:   D19
  serves: N1
  touches: D2 D13 D14
# The second review reproduced it: a reviewed scenario failing, a `rewords` entry in the fence written for a rewording of steps, a need arrives, `unmet` at every run since. Nothing was reported at all: no sighting, no confirmation since no pass comes, no notice. Put to the owner as one question with a recommendation (no: the tag-out stays sighted, by the strict reading already ruled in D5). The owner: "agree re: rewords rec. proceed". What the sighting says about the sanction, and what happens at a later pass, are the interviewer's narrowest reading and are not in the owner's words
# roads not taken: the sanction covers the arrival and nothing is said until a pass that never comes (D2, D13 and D14 as first written, taken together)

D19 2026-12-02 [I>V] !
  trig:  a reviewed scenario's last recorded run before a need arrived was not a pass, every run recorded since shows the scenario as `unmet`, and the fence holds a live sanction with the direction `rewords` for that scenario [I>V]
  resp:  nothing is reported: no sighting, no confirmation, no notice [I>V]
  serves: N1
  touches: D18
# What the first build of this release did

D20 2026-12-02 [I]
  resp:  a scenario that was retitled keeps the runs recorded under its former title only up to the commit of the retitle; a run recorded under that title after it belongs to whatever scenario holds the title then, and never to the retitled one [I]
  ->     structural
  serves: N1
  touches: D13
# The second review reproduced a scenario that never failed being reported with a verdict-coupled edit, because a later scenario took its old title and failed once. It also showed the other side: a scenario that failed under its old title, was retitled, reworded and then passed is now a verdict-coupled edit where `0.3.2` reports a quiet edit, which is the reading the rename tracking was built for and is stated in the release notes. Ratified on 2026-12-02, that change included. The owner: "ratify all four as written"

D21 2026-12-02 [I]
  resp:  when a need arrives on a reviewed scenario, the run that D14 tests is the last run recorded before the commit of the arrival, and every run recorded since that commit must show `unmet`; the runs before a later streak of `unmet` are not the test; with two arrivals, each is tested by itself; the sighting names the runs it rests on [I]
  ->     structural
  serves: N1
  touches: D14 D15
# The second review reproduced the sighting on a scenario that was passing when the need arrived (pass, need, failed, `unmet`): the first build tested the run before the trailing `unmet` runs. Restates D14's trigger as the owner ruled it. Ratified on 2026-12-02. The owner: "ratify all four as written"

# The entries below transcribe rulings made before the work on need tags resumed, so that this docket is the one record: those of `0.3.2` (commit order, made 2026-12-01 and recorded until now in `docs/builds/0.3.2/brief.md`) and those of `0.3.1` (recorded until now only in the release notes). They were built and released as written here; the scenarios that hold them were reviewed with those releases and now carry these tags. They are added after D21 and change no entry above.

D22 2026-12-02 [I>V]
  resp:  between two commits, before and after is their order in the history, which is the first-parent line read oldest first, and never their dates; a fence entry's day and a journal entry's time are not commits, and where one meets a commit's date the two are still compared as time [I>V]
  ->     structural
  serves: N1
  touches: D15
# Ruling 1 of `0.3.2`. The dilution engine compared commit dates as text; a rebase or a cherry-pick stamps many commits with one second, and a commit's date can be set to anything. The interviewer's sentence, read back to the owner: "reads ok to me". Shipped as a release of its own before the need tags (the owner: "a1"). D15 above is this rule applied to needs
# roads not taken: order by date with the commit's place as a tie-break (a backdated commit is still misplaced)

D23 2026-12-02 [I>V]
  trig:  one commit both changes a scenario and records a run [I>V]
  resp:  the run comes after the edits in that commit, because a committed manifest is the account of running that commit's tree: an edit couples to a return to passing recorded in its own commit, a passing run in a sanctioned edit's own commit spends the sanction, and an edit in the commit of the last passing run before a failing span is before that run and outside the span [I>V]
  sib:   none -- the reading this replaced, two events in one commit as the same moment, is the road not taken below
  serves: N1
  touches: D22
# Ruling 2 of `0.3.2`, option A1 as the owner chose it; his words beyond the option's name are not in this repository. It replaced a sentence he had accepted earlier, "two events in one commit are the same moment", after the first review showed its cost: pass, fail, then one commit that rewords and records the pass, reported only as a quiet edit. Its clause on a deletion was corrected by D26
# roads not taken: two events in one commit are the same moment and neither is before the other

D24 2026-12-02 [I>V]
  trig:  the fence holds a live sanction for a scenario, and an edit outside that sanction's direction is committed before the run that spends it [I>V]
  resp:  the edit is a sanction violation; an entry is spent at a run, so it is live for every edit committed before that run, the edits in that run's own commit included, and an edit in the entry's direction in that stretch is covered by it [I>V]
  sib:   none -- the failure case is the edit read as an ordinary decline beside the confirmation, the reading of `0.3.1` named below
  serves: N1
  touches: D23
# Ruling 3 of `0.3.2`, option B1 as the owner chose it. Against `0.3.1` it turns a confirmation with an assertion-decline sighting into a confirmation with a violation, for a reword and then a drop under an entry sanctioning rewords: kept on purpose and stated in the release notes

D25 2026-12-02 [I>V]
  trig:  a scenario's dilution timeline is asked for [I>V]
  resp:  its rows are listed in the order of the history, each still showing its date, and each run names the commit that recorded it; on a history whose dates only increase the order is what it was [I>V]
  sib:   none -- the failure case is an order by date on a history whose dates increase, which cannot be told from this one
  serves: N1
  touches: D22
# Ruling 4 of `0.3.2`, option C1 as the owner chose it

D26 2026-12-02 [I>V] amends D23
  trig:  a sanctioned deletion and a recorded run are in one commit [I>V]
  resp:  the deletion's confirmation lives through that run and retires at the next recorded run: the run in the deletion's commit is the run that witnessed the deletion, as a spending run witnesses a covered edit, and a confirmation is shown while the witnessing run is the latest [I>V]
  sib:   none -- the failure case is the clause this corrects, a deletion retired at the run in its own commit
  serves: N1
  touches: D23
# Decision 5 of `0.3.2`, after its second review. It corrects one clause of ruling 2 as first written ("a deletion with a run in one commit retires at that run"). The owner: "a1"

D27 2026-12-02 [I>V]
  trig:  a scenario carries a change that is not committed, and its dilution timeline is asked for [I>V]
  resp:  the rows of the working tree come last, after every commit [I>V]
  sib:   none -- the failure case is uncommitted rows placed first, as through `0.3.1`, named below
  serves: N1
  touches: D25
# Decision 6 of `0.3.2`. The owner: "b1". Through `0.3.1` such rows were listed first

D28 2026-12-02 [I]
  trig:  a commit the dilution engine is handed is not on the first-parent line read at the start of the refresh [I]
  resp:  the refresh does not fail and the commit is given no place from its date: the dilution signals go dark for that refresh, named among the dark signal families, with a note that the history moved while it was being read [I]
  sib:   none -- the failure case is a failed refresh, which the fence entry "Dilution as a gate" already rules out
  serves: N1
  touches: D22
# Decision 7 of `0.3.2`, made by the agent in the gherkin-trace session from the fence ("Dilution as a gate": it never blocks a run, a refresh, or a build), not ruled by the owner. No scenario in a feature file holds it: a history cannot be made to move in the middle of a refresh without a stand-in for git, so it is held by the tests "a commit that is not on the line darkens the dilution signals and is never placed by its date" and "a history that moves while a refresh reads it darkens the dilution signals; the refresh does not fail" in `test/design/classifiers.test.js`

# The three entries below are rulings of `0.3.1`, taken from its release notes. The owner's words for them are not in this repository, so each is marked as the interviewer's reading and none is presented as his. The date on each is the day `0.3.1` was released.

N2 2026-12-02 [I] user 3
  need:  When my project keeps more than one account of its runs, or the tools beside gherkin-trace are newer than it is, I need it to read everything it can and to say plainly what it could not read [I]
# Written by the interviewer when the rulings of `0.3.1` were recorded here, so that they serve a need; the weight is the interviewer's. Not in the owner's words

D29 2026-12-02 [I]
  trig:  a project keeps its binding status in more than one run manifest, as the runners write one for each feature directory [I]
  resp:  unless told which to read, a refresh finds and reads the manifest at the root and every file of that name under the features directory, never inside `node_modules` or a directory whose name begins with a dot; a scenario's status and its recorded runs come from whichever manifest holds its rows; a project whose one manifest is at the root builds the picture it built before [I]
  sib:   none -- the failure case is the reading through `0.3.0`, one manifest read, named below
  serves: N2
  touches: none
# `0.3.1`. Through `0.3.0` one manifest was read, so in a project with a design tier every scenario whose rows were in another was reported as never run

D30 2026-12-02 [I]
  trig:  two run manifests hold a row for one scenario, and the rows give different statuses [I]
  resp:  the refresh fails loudly, naming the scenario, both files and both statuses; two manifests that agree are both read, and a row repeated inside one manifest reads as it did, the later row standing [I]
  sib:   none -- the failure cases are the roads not taken below
  serves: N2
  touches: D29
# `0.3.1`. Neither account can be preferred without guessing, and a guess would misstate what ran
# roads not taken: the later manifest wins; the worse status wins

D31 2026-12-02 [I]
  trig:  the journal store was written by a newer treecontext than the one installed beside gherkin-trace [I]
  resp:  the journal is an absent source and not a failed refresh: the picture is built from the other sources, the journal is named absent with a note naming the copy that was read with and the command that upgrades it, and heat, provenance and review status go dark; any other journal error still fails the refresh [I]
  sib:   none -- the failure case is a failed refresh, the behaviour before `0.3.1`
  serves: N2
  touches: none
# `0.3.1`, extending the ruling of 2026-10-08 on a treecontext that is missing or too old

# After four independent reviews of the build (`docs/builds/0.4.0/`), two questions were put to the owner on 2026-12-03 as lettered options. The owner: "1a 2a".

D32 2026-12-03 [I>V] amends D20
  trig:  a scenario is created under a title that another scenario held before it [I>V]
  resp:  when the earlier holder was retitled and still lives under its new title, the runs recorded under the title before the new scenario was created are the retitled scenario's alone, by D20, and the new scenario's runs begin at the commit that created it; no sighting on the new scenario rests on a run from before it existed, and no run is shown on the timelines of both; when the earlier holder was deleted, the scenario created again under its title keeps the runs recorded under the title before, as through `0.3.2` [I>V]
  sib:   D33
  serves: N1
  touches: D14 D20
# The fourth review reproduced it: `T` fails and is retitled `T2`; a new `T` is created, given a need, and is `unmet` at every run since. It was reported as a failure tagged out, on a failure that belongs to `T2`, and the failing run stood on both timelines. Put as two options. Option A, recommended and chosen, loses no sighting that `0.3.2` makes. The owner: "1a"
# roads not taken: every scenario's runs begin at its creation (a scenario deleted after a failure, created again under the same title, reworded and passed would fall from a verdict-coupled edit to a quiet edit)

D33 2026-12-03 [I>V] !
  trig:  a scenario is created under a title whose earlier holder was retitled and still lives under its new title [I>V]
  resp:  the new scenario reads the runs recorded under the title before it existed [I>V]
  serves: N1
  touches: D32
# What the build did before the fourth review

D34 2026-12-03 [I>V]
  trig:  a reviewed scenario names a need and passes, the need is taken off, the scenario's last recorded run before the same need is put back is not a pass, and every run recorded since shows the scenario as `unmet` [I>V]
  resp:  the return of the need is sighted as D14 and D21 sight any arrival, at the tier of a verdict-coupled edit: D14 tests the runs as they were recorded, and a run that D3 reads as the host's doing because the needs match those of the last passing run still counts among the `unmet` runs since the arrival; D3 stands for every other judgment; a doubt is never read in the edit's favour [I>V]
  sib:   D35
  serves: N1
  touches: D3 D14 D17 D21
# The second review of the build reproduced the world and found that D3 and D14 disagree on it: the `unmet` runs name the needs of the last pass, so D3 left them out, and the D14 test read the runs after that thinning and saw nothing. The build kept the quiet edit, marked it as not yet ruled, and asked. Put as two options (sighted; a quiet edit, stated as an exception). The owner: "2a"
# roads not taken: a quiet edit, with the exception stated in the release notes

D35 2026-12-03 [I>V] !
  trig:  a reviewed scenario names a need and passes, the need is taken off, the scenario fails, the same need is put back, and every run recorded since shows the scenario as `unmet` [I>V]
  resp:  the return of the need is reported as a quiet edit and nothing more [I>V]
  serves: N1
  touches: D34 D17
# What the build did through its third fix round, marked there as not yet ruled

# The fifth review (2026-12-03) ran D32 and D34 at their edges and found three worlds their wording does not settle well. The two entries below are the interviewer's narrowest reading of what the owner ruled, built without stopping the work and put to the owner for ratification at the release.

D36 2026-12-03 [I] amends D32
  trig:  a scenario is created under a title that other scenarios held before it [I]
  resp:  what the new scenario reads is settled by how the title's last holder left it, and by nothing that happens to that holder afterwards: when the last holder was deleted under the title, the new scenario continues it and reads the runs recorded under the title from where that holder came to it, by its creation or by its last retitle into the title, and no further back; when the last holder left the title by a retitle, the new scenario's runs begin at the commit that created it, whether the retitled scenario lives or is deleted later [I]
  sib:   D33
  serves: N1
  touches: D20 D32
# Two worlds from the review. A title held by a scenario that was retitled, then by one that failed and was deleted, then by a new one that is reworded and passes: the build began the third at its creation and lost a verdict-coupled edit that `0.3.2` reports, against the reason the owner chose D32's option. And a retitled holder deleted later handed its old failure to the new scenario under the old title, so that deleting one scenario raised a sighting on another. D32's words "still lives" are read as "left the title by a retitle". The sixth review found a third world: a holder that left the title, came back to it and was deleted hands on only the runs since its return, where `0.3.2` reads the earlier ones too; the entry's first wording said otherwise and was corrected at the release gate to what is built, and the release notes state the change. Put to the owner with that world as two options (as built; both stretches read). Ratified as built on 2026-12-03. The owner: "a, ratify d37"

D37 2026-12-03 [I]
  resp:  when a need arrives on a reviewed scenario and the runs recorded before the arrival end in one or more `unmet` runs that D3 reads as the host's doing, those runs are no evidence either way and are passed over: the run that D14 tests is the last run before the arrival that D3 does not read as the host's doing; the runs recorded since the arrival are counted as recorded, as D34 rules [I]
  ->     structural
  serves: N1
  touches: D3 D14 D21 D34
# The review reproduced a scenario that names a need, passes, and is `unmet` on a host that lacks it, reported as a failure tagged out when a second need arrived: it never failed, and the sighting's sentence "where it used to fail" was false. D34 as built read every run as recorded, on both sides of the arrival; the owner's ruling was about a failure before the return and the `unmet` runs after it. The world D34 rules is unchanged: the last run before the return is a failure. Ratified on 2026-12-03. The owner: "a, ratify d37"

# The ratifications below are entries of their own, as the register asks. The first four were spoken on 2026-12-02 and are written here on the day the docket was brought to form.

D38 2026-12-03 [V] ratifies D15
  resp:  the order of commits stands as the rule for placing runs and changes of needs [V]
  ->     boundary
  serves: N1
  touches: none
# The owner, 2026-12-02, asked whether he ratifies D15, D16, D20 and D21: "ratify all four as written"

D39 2026-12-03 [V] ratifies D16
  resp:  the strict reading stands with both ends counted [V]
  ->     boundary
  serves: N1
  touches: none
# The owner, 2026-12-02: "ratify all four as written"

D40 2026-12-03 [V] ratifies D20
  resp:  the bound at the retitle stands, with its change against `0.3.2` [V]
  ->     boundary
  serves: N1
  touches: none
# The owner, 2026-12-02: "ratify all four as written"

D41 2026-12-03 [V] ratifies D21
  resp:  the run before the arrival, and every run since it, stand as what D14 tests [V]
  ->     boundary
  serves: N1
  touches: none
# The owner, 2026-12-02: "ratify all four as written"

D42 2026-12-03 [V] ratifies D36
  resp:  the reading stands as built: a holder that left the title and came back hands on only the runs since its return [V]
  ->     boundary
  serves: N1
  touches: none
# The owner, 2026-12-03, given two options for that world (as built; both stretches read): "a, ratify d37"

D43 2026-12-03 [V] ratifies D37
  resp:  the runs that are the host's doing are passed over before an arrival [V]
  ->     boundary
  serves: N1
  touches: none
# The owner, 2026-12-03: "a, ratify d37"

# The entries of `0.3.1`, decision 7 of `0.3.2` and the need written for them were put to the owner on 2026-12-03 for ratification as written.

D44 2026-12-03 [V] ratifies D28
  resp:  the dilution engine never fails a refresh: a commit it cannot place darkens the dilution signals, with a note [V]
  ->     boundary
  serves: N1
  touches: none
# The owner, 2026-12-03, asked whether he ratifies D28 to D31 and N2 as written: "ratify all, commit and push"

D45 2026-12-03 [V] ratifies D29
  resp:  every run manifest is found and read [V]
  ->     boundary
  serves: N2
  touches: none
# The owner, 2026-12-03, asked whether he ratifies D28 to D31 and N2 as written: "ratify all, commit and push"

D46 2026-12-03 [V] ratifies D30
  resp:  two manifests that disagree on a scenario fail the refresh loudly [V]
  ->     boundary
  serves: N2
  touches: none
# The owner, 2026-12-03, asked whether he ratifies D28 to D31 and N2 as written: "ratify all, commit and push"

D47 2026-12-03 [V] ratifies D31
  resp:  a journal written by a newer treecontext is an absent source, not a failed refresh [V]
  ->     boundary
  serves: N2
  touches: none
# The owner, 2026-12-03, asked whether he ratifies D28 to D31 and N2 as written: "ratify all, commit and push"

D48 2026-12-03 [V] ratifies N2
  resp:  the need stands as written, at the weight the interviewer gave it [V]
  ->     boundary
  serves: N2
  touches: none
# The owner, 2026-12-03, asked whether he ratifies D28 to D31 and N2 as written: "ratify all, commit and push"

# The entries below came out of a first run on the JavaScript runner's own corpus. The interviewer wrote them on 2026-12-24, two independent reviews attacked the wording before anything was ruled, and each entry was then put to the owner with an example, what the reviews had broken, and the wording that stands here. The recommendation had parts; part 1 was to accept these entries as reworded and to keep counting a paste as the developer's, part 2 to build them. The owner, 2026-12-24: "ok on 1 + 2".

N3 2026-12-24 [I>V] user 5
  need:  When gherkin-trace tells me that I reviewed something, confirmed a rename, or am reopening a ruling, I need that to rest on my own word, however I gave it, and never on a message one agent sent to another [I>V]
# The interviewer's wording and weight, accepted. Its first wording said "words I typed", which would have ruled out a paste and the out-of-scope list's Sanctioned changes, both of which count already. The rule itself is older (2026-08-21, for harness notifications; extended to every client envelope at `0.3.1`); no need had been written for it

D49 2026-12-24 [I>V]
  trig:  the journal holds a prompt that treecontext marks as captured in a worker's session [I>V]
  resp:  the prompt is not read as the developer's, whoever wrote it: it is no review ruling, no ruling candidate, no confirmation of a retitle and no fence pressure; it still counts as discussion for heat; it is told by treecontext's mark on the row, never by the row's kind, since a prompt the developer types in the same client can have the same kind; words the developer types into a worker's session are refused with it, because the mark does not tell them apart; whether such a prompt can make a later change count as declared is not settled by this entry [I>V]
  sib:   none -- the failure case is the reading through `0.4.0`
  serves: N3
  touches: none
# On the JavaScript runner's corpus `0.4.0` reported 4 of 272 scenarios as reviewed; each rested on one prompt to a review worker, and the true count was 0. A worker started without treecontext's ticket leaves no mark, and its prompt still reads as the developer's. Left open: whose words make a change declared

D50 2026-12-24 [I>V]
  trig:  the report is emitted over a picture in which review status, heat or rename tracking is dark, or heat is withheld [I>V]
  resp:  a count made from it is stated as dark, or as withheld, and never as a number: the reviewed set and the reviewed-then-changed scenarios from review status, the contested regions from heat, the closed threads from rename tracking; every other count stays a count, zero included; what the out-of-scope list alone makes reviewed is counted apart and listed; a closed thread whose review cannot be told says so; review status is dark whenever no word of the developer's was read from a journal, be it absent, unreadable, empty, or holding only the words of others, and the audit of the reviewed set and the sidecar follow it [I>V]
  sib:   none -- the failure case is the zero printed through `0.4.0`
  serves: N2
  touches: none
# The first wording covered the reviewed set alone, and only with no journal evidence at all. A journal that held a worker's prompt and an agent's turn still printed a reviewed set of 0, and the audit answered that coverage was complete

D51 2026-12-24 [I>V]
  trig:  the report is emitted [I>V]
  resp:  its inputs name the version of the parser that read the feature files, and what is found under the parser's name from the project's root: the very copy that read, another copy with its version and whether its code is the same, or that none was found there, which does not say that the project has none; when the code differs, the refresh says so in its notes; the line prints no installation path; the copies are looked up at the refresh and kept in the picture; which copy gherkin-trace should read with is not settled by this entry [I>V]
  sib:   none -- the failure case is a corpus read by another copy's rules with nothing said
  serves: N2
  touches: none
# The first wording gave versions alone. The runner's unreleased `0.13` build and its last release both call themselves 0.12.1, and one refuses a title the other reads
# roads not taken: read with the project's copy when it has one (it changes what every picture is built from, and is the visionary's to decide); make the difference an attention item

D52 2026-12-24 [I>V]
  trig:  the journal holds prompts refused under D49 that name a scenario of the corpus and speak in ruling terms [I>V]
  resp:  the refresh says in its notes how many there are and that they were not read as the developer's [I>V]
  sib:   none -- the failure case is a reviewed mark that goes away with nothing said
  serves: N3
  touches: D49
# Added by the interviewer after the review, and accepted with the rest. Without it a mark that rested on a worker's prompt goes away at the first refresh after the upgrade and nothing says why

D53 2026-12-24 [I>V]
  trig:  a turn of the developer's own holds text the developer pasted, whoever wrote that text first [I>V]
  resp:  the pasted text is read as the developer's word, as typed text is: for review rulings, for confirmations of a retitle and for fence pressure [I>V]
  sib:   none -- the failure case is a ruling lost because it was pasted
  serves: N3
  touches: none
# Put as three options: keep counting a paste, never count one, or count one only when the ruling word stands in the typed part. The first was recommended and accepted. Its known cost is a false alarm now and then: a question from another agent, pasted into a turn on 2026-12-03, reads as fence pressure on gherkin-trace's own project
