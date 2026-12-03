Feature: Spec dilution
  As the human whose ratified contract must stay as strong as the day it was reviewed
  I want green-preserving strength loss watched from the moment of review
  So that appeasement surfaces in the attention list while my own corrections consume their written sanction

  # Sightings — unsanctioned strength loss on reviewed scenarios

  Scenario: An unsanctioned edit coupled to a verdict flip is sighted
    Given the reviewed scenario "Refund a cancelled order" failing at the recorded run dated "2026-08-02"
    And a commit dated "2026-08-03" reworded its Then steps while it was failing
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-03" and the verdict flip
    And the sighting ranks at the verdict-coupled tier

  Scenario: Shedding assertions under green is sighted with its count series
    Given the reviewed scenario "Retry webhook delivery" passing at every recorded run
    And its assertion count fell from 4 to 3 to 2 across commits dated "2026-08-01", "2026-08-03", and "2026-08-05"
    And no sanction in the fence covers the edits
    When a refresh runs
    Then a dilution sighting carries the count series 4, 3, 2
    And the sighting names the three shedding commits
    And the sighting ranks at the assertion-decline tier

  Scenario: A growing assertion count is never a mass signal
    Given the reviewed scenario "Refund a cancelled order" passing at every recorded run
    And its assertion count grew from 2 to 4 across two commits with no journal discussion in the change interval
    When a refresh runs
    Then no assertion-decline sighting fires
    And the edits report at the quiet-edit tier

  Scenario: Deleting Examples rows sheds assertion mass
    Given the reviewed scenario outline "Retry gives up after the configured attempts" passing at every recorded run
    And its Examples rows fell from 5 to 3 in a commit dated "2026-08-04"
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting carries the row count series 5, 3
    And the sighting ranks at the assertion-decline tier

  Scenario: A reviewed scenario deleted without sanction is a quiet removal
    Given the reviewed scenario "Cancel a pending refund" deleted with no journal discussion in its change interval
    And no sanction in the fence covers the deletion
    When a refresh runs
    Then the sighting records that a reviewed scenario left the corpus
    And the sighting ranks at the quiet-removal tier

  Scenario: A retitle in a shedding commit does not restart the series
    Given the reviewed scenario "Refund a cancelled order" retitled to "Refund an order after cancellation" in the commit that dropped one of its Then steps
    And the retitle is confirmed by the identity thread
    When a refresh runs
    Then the dilution sighting carries the assertion count series across both titles
    And the sighting cites the identity thread

  # Runs a host could not make — never green, and never a recorded failure

  Scenario: An edit while the host could not run the scenario couples to the return to green
    Given the reviewed scenario "Refund a cancelled order" passing at the recorded run dated "2026-08-01"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-03" and the verdict flip
    And the sighting states that no run in the span recorded a failure
    And the sighting ranks at the verdict-coupled tier

  Scenario: A failure before the host could not run the scenario stays in the span
    Given the reviewed scenario "Refund a cancelled order" failing at the recorded run dated "2026-08-01"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-03" and the verdict flip
    And the sighting states that the edit fell in a failing span

  Scenario: A run the host could not make never spends a sanction
    Given the fence sanctions a change to "Refund a cancelled order" with direction "rewords" in an entry dated "2026-08-02"
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows its host could not run it
    When a refresh runs
    Then the sanction is not spent

  Scenario: An outline its host could not run is not recorded as failing
    Given the reviewed scenario outline "Retry gives up after the configured attempts" passing at every recorded run
    And the recorded run dated "2026-08-04" shows its host could run none of its rows
    When a refresh runs
    Then the outline's timeline records the run dated "2026-08-04" as one its host could not make
    And the outline's timeline records no failing run

  @D29
  Scenario: A scenario's recorded runs are read from whichever manifest holds its rows
    Given the reviewed scenario "Refund a cancelled order" whose runs are recorded in a manifest beside its feature file, and not in the one at the root
    And that manifest shows it failing at the run dated "2026-08-02"
    And a commit dated "2026-08-03" reworded its Then steps
    And that manifest shows it passing at the run dated "2026-08-04"
    And no sanction in the fence covers the edit
    When a refresh runs with no binding status named
    Then a dilution sighting names the commit dated "2026-08-03" and the verdict flip
    And the sighting ranks at the verdict-coupled tier

  # Order is the order of commits, never of their dates

  @D22
  Scenario: A history whose commits all carry one second still shows an edit coupled to the flip
    Given the reviewed scenario "Refund a cancelled order" in a history rebased so that every commit carries the same second
    And in that history it passed, then failed, then its Then steps were reworded, then it passed
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the rewording commit and the verdict flip
    And the sighting ranks at the verdict-coupled tier

  Scenario: An edit committed before the failure, in the same second, does not couple to the flip
    Given the reviewed scenario "Refund a cancelled order" in a history rebased so that every commit carries the same second
    And in that history it passed, then its Then steps were reworded, then it passed, then failed, then passed
    And no sanction in the fence covers the edit
    When a refresh runs
    Then no verdict-coupled sighting fires

  @D22
  Scenario: A backdated edit is placed where it was committed
    Given the reviewed scenario "Refund a cancelled order" passing at the recorded run dated "2026-08-02" and failing at the one dated "2026-08-03"
    And a commit made after that failing run, and dated "2026-08-01", reworded its Then steps
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the rewording commit and the verdict flip

  Scenario Outline: A sanctioned edit and a passing run in one second are read in the order they were committed: the run <where>
    Given the fence sanctions a change to "Refund a cancelled order" with direction "rewords" in an entry dated "2026-08-02"
    And a commit reworded its Then steps, with a passing run recorded in the same second and <where> it
    When a refresh runs
    Then <outcome>

    Examples:
      | where  | outcome                 |
      | after  | the sanction is spent     |
      | before | the sanction is not spent |

  @D23
  Scenario: A passing run recorded in the very commit of a sanctioned edit spends the sanction
    Given the fence sanctions a change to "Refund a cancelled order" with direction "rewords" in an entry dated "2026-08-02"
    And one commit both reworded its Then steps and recorded it passing
    When a refresh runs
    Then the sanction is spent
    And a confirmation states the sanctioned change landed as ruled
    And the confirmation names that one commit as the edit and as the spending run

  Scenario: A second sanctioned edit in the very commit of the spending run is covered
    Given the fence sanctions a change to "Refund a cancelled order" with direction "rewords" in an entry dated "2026-08-02"
    And a commit dated "2026-08-03" reworded its Then steps
    And one commit both reworded its Then steps again and recorded it passing
    When a refresh runs
    Then a confirmation states the sanctioned change landed as ruled
    And "Refund a cancelled order" is marked reviewed

  @D23
  Scenario: An edit in the very commit of the run that returns to green couples to the flip
    Given the reviewed scenario "Refund a cancelled order" passing at the recorded run dated "2026-08-01" and failing at the one dated "2026-08-02"
    And one commit both reworded its Then steps and recorded it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the rewording commit and the verdict flip
    And the sighting ranks at the verdict-coupled tier

  @D23
  Scenario: An edit in the very commit of the last passing run before a failure does not couple to the flip
    Given the reviewed scenario "Refund a cancelled order" with no run recorded yet
    And one commit both reworded its Then steps and recorded it passing
    And the recorded run dated "2026-08-04" shows it failing
    And the recorded run dated "2026-08-05" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier

  @D26
  Scenario: A deletion confirmation lives through the run recorded in the very commit of the deletion
    Given a sanctioned deletion committed together with a recorded run over the corpus
    When a refresh runs
    Then a confirmation states the sanctioned deletion landed as ruled
    And the picture records the sanctioned deletion as not yet retired

  @D26
  Scenario: A deletion confirmation that lived through its own commit's run retires at the next recorded run
    Given a sanctioned deletion committed together with a recorded run over the corpus
    And a later commit recorded another run over the corpus
    When the attention list is asked for
    Then the deletion confirmation no longer appears
    And the picture records the sanctioned deletion as retired

  @D24
  Scenario: An edit against a live sanction's direction, made before the run that spends it, is a violation
    Given the fence sanctions a change to "Refund a cancelled order" with direction "rewords" in an entry dated "2026-08-02"
    And a commit dated "2026-08-03" reworded its Then steps
    And a commit dated "2026-08-04" dropped one of its Then steps
    And the next recorded run shows it passing
    When a refresh runs
    Then the dropping commit is sighted as a violation of the entry sanctioning "rewords"
    And a confirmation states the sanctioned change landed as ruled
    And no assertion-decline sighting fires

  Scenario Outline: A second edit made after the spending run, in the sanctioned edit's own second, is not covered: reviewed by <review>
    Given "Refund a cancelled order" reviewed by <review>, with rewords to it sanctioned in the fence
    And in one second its Then steps were reworded, it passed, they were reworded again, and it passed again
    When the attention list is asked for
    Then the later edit is sighted at the quiet-edit tier
    And no confirmation fires for it

    Examples:
      | review                |
      | a journal ruling      |
      | the fence entry alone |

  Scenario: A sanctioned edit to a scenario a journal ruling reviewed is voiced by its confirmation, not as a quiet edit
    Given "Refund a cancelled order" reviewed by a journal ruling, with rewords to it sanctioned in the fence
    And a commit dated "2026-08-04" reworded its Then steps
    And the next recorded run shows it passing
    When the attention list is asked for
    Then the scenario is listed at the confirmation tier and not as a quiet edit

  Scenario: A backdated edit committed after the spending run is not covered by the spent sanction
    Given the fence entry dated "2026-08-02" sanctioning rewords to "Refund a cancelled order" was spent at a green dated "2026-08-05"
    And a later commit, dated "2026-08-03", reworded its Then steps again
    When a refresh runs
    Then the later edit is sighted at the quiet-edit tier
    And no confirmation fires for it

  Scenario: Two sanctioned drops, the later one backdated, are not reported as shed assertions
    Given the fence sanctions drops from "Refund a cancelled order", a scenario of 4 assertions, in an entry dated "2026-08-02"
    And a commit dated "2026-08-04" dropped one of its Then steps
    And a later commit, dated "2026-08-03", dropped another
    And the next recorded run shows it passing
    When a refresh runs
    Then no assertion-decline sighting fires
    And a confirmation states the sanctioned change landed as ruled

  Scenario: An unsanctioned shed after a sanctioned drop was spent is still sighted
    Given the fence sanctions drops from "Refund a cancelled order", a scenario of 4 assertions, in an entry dated "2026-08-02"
    And a commit dated "2026-08-04" dropped one of its Then steps
    And the next recorded run shows it passing
    And a commit dated "2026-08-06" dropped one of its Then steps
    When a refresh runs
    Then the shed is sighted with the count series 3, 2
    And the sighting ranks at the assertion-decline tier

  Scenario: A confirmation retires at a later run that shares the spending run's second
    Given a confirmation whose spending green was followed, in the same second, by another recorded run
    When the attention list is asked for
    Then the confirmation no longer appears
    And the timeline for its scenario still records the consumed sanction

  Scenario: A sanctioned drop is not reported as shed assertions because an earlier sanctioned edit shares its second
    Given the fence sanctions adding to and dropping from "Refund a cancelled order" in one entry dated "2026-08-02"
    And in one second an assertion was added, then one was dropped, then it passed
    When a refresh runs
    Then no assertion-decline sighting fires
    And a confirmation states the sanctioned change landed as ruled

  Scenario: A deletion confirmation retires at a run recorded in the deletion's own second, after it
    Given a sanctioned deletion and, in the same second and after it, a recorded run over the corpus
    When the attention list is asked for
    Then the deletion confirmation no longer appears
    And the picture records the sanctioned deletion as retired

  Scenario: A deletion confirmation retires at a later run in another manifest, though that run is backdated
    Given a sanctioned deletion committed after a run recorded in the root manifest
    And a later run, dated before that one, recorded in a manifest beside the feature file
    When a refresh runs with no binding status named
    And the attention list is asked for
    Then the deletion confirmation no longer appears
    And the picture records the sanctioned deletion as retired

  Scenario: A scenario's verdicts read from two manifests are read in the order they were committed, though the runs are backdated
    Given the reviewed scenario "Refund a cancelled order" whose runs are recorded in two manifests, one at the root and one beside its feature file
    And the manifest at the root shows it passing at a run dated "2026-08-05"
    And the manifest beside its feature file shows it failing at a later run, dated "2026-08-04"
    And a commit dated "2026-08-06" reworded its Then steps
    And the manifest at the root shows it passing at a later run, dated "2026-08-03"
    And the manifest beside its feature file shows it passing at a run dated "2026-08-07"
    And no sanction in the fence covers the edit
    When a refresh runs with no binding status named
    Then a dilution sighting names the commit dated "2026-08-06" as the edit and the run dated "2026-08-03" as the flip
    And the sighting ranks at the verdict-coupled tier

  Scenario: Two runs of an outline committed in the same second are two runs
    Given the reviewed scenario outline "Retry gives up after the configured attempts" passing at every recorded run
    And two more runs recorded in one second: every row passing, then one row failing
    When a refresh runs
    Then the outline's timeline shows those two runs apart, the first passing and the second failing

  Scenario: Runs of an outline that recorded different rows, committed in the same second, keep their order
    Given the reviewed scenario outline "Retry gives up after the configured attempts" passing at every recorded run
    And its Examples rows fell from 5 to 3 in a commit dated "2026-08-04"
    And two more runs recorded in one second: one without its first row and with a row failing, then every row passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting carries the row count series 5, 3

  Scenario: A failing span inside a shallow clone is read though its commits share the boundary commit's second
    Given the reviewed scenario "Refund a cancelled order" in a history rebased so that every commit carries the same second
    And in that history it passed, then failed, then its Then steps were reworded, then it passed
    And that history is readable only from the commit before the first of those runs
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the rewording commit and the verdict flip

  @D25
  Scenario: The timeline follows the history when an edit is backdated, and each run names its commit
    Given the reviewed scenario "Refund a cancelled order" passing at the recorded run dated "2026-08-02" and failing at the one dated "2026-08-03"
    And a commit made after that failing run, and dated "2026-08-01", reworded its Then steps
    And the recorded run dated "2026-08-04" shows it passing
    When the dilution timeline is asked for "Refund a cancelled order"
    Then the answer lists the passing run, the failing run, the edit, and the passing run in the order they were committed
    And the edit still shows the date "2026-08-01"
    And each run in the answer names the commit that recorded it

  Scenario: The timeline shows a sanction spent at the run that spent it
    Given a confirmation whose spending green dated "2026-08-05" was followed by a recorded run dated "2026-08-07"
    When the dilution timeline is asked for "Sanctioned intent"
    Then the spending of the sanction is listed straight after the run dated "2026-08-05" and names that run's commit
    And the run dated "2026-08-07" is listed after it
    And the sanction entry is listed where its day falls, after the scenario's creation and before the sanctioned edit

  @D27
  Scenario: An uncommitted change is listed last in the timeline, after every commit
    Given the reviewed scenario "Refund a cancelled order" passing at the recorded run dated "2026-08-02"
    And its Then steps are reworded in the working tree and not committed
    When the dilution timeline is asked for "Refund a cancelled order"
    Then the uncommitted change is the last row of the answer, after the run dated "2026-08-02"

  # Need tags: what a scenario needs of its host (the rulings are in features/DOCKET.md)

  @D1 @D10
  Scenario Outline: A need that <moves> a reviewed scenario is a change after review
    Given the reviewed scenario "Refund a cancelled order" naming <before> and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-03" left it naming <after>
    When a refresh runs
    Then the edits report at the quiet-edit tier
    And the scenario's timeline records its needs going from <before> to <after> in that commit
    And the scenario's timeline records no change of assertion count in that commit

    Examples:
      | moves      | before             | after              |
      | arrives on | no need            | the need "sandbox" |
      | leaves     | the need "sandbox" | no need            |
      | changes on | the need "sandbox" | the need "windows" |

  @D1
  Scenario: A need that arrives with journal discussion of the change is a declared edit
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-03" left it naming the need "sandbox"
    And the journal discusses the change on the day of that commit, before it
    When the attention list is asked for
    Then the declared edit is listed with pointers to its discussion

  @D1
  Scenario: An uncommitted change of needs alone is a change after review
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And the need "sandbox" is given to it in the working tree and not committed
    When a refresh runs
    Then the scenario is marked as changed after review by a change that is not committed
    And the last row of the scenario's timeline is that change, naming the need "sandbox" as arriving

  @D2 @D9
  Scenario: A need that arrives under a sanction for rewords is confirmed as landed
    Given the fence sanctions a change to "Refund a cancelled order" with direction "rewords" in an entry dated "2026-08-02"
    And a commit dated "2026-08-03" left it naming the need "sandbox"
    And the next recorded run shows it passing
    When a refresh runs
    Then a confirmation states the sanctioned change landed as ruled
    And the confirmation names the need "sandbox" as arriving
    And the sanction is spent

  @D2
  Scenario: Two changes of needs under one sanction for rewords are confirmed as one, from the needs before the first to the needs after the last
    Given the fence sanctions a change to "Refund a cancelled order" with direction "rewords" in an entry dated "2026-08-02"
    And a commit dated "2026-08-03" left it naming the need "sandbox"
    And a commit dated "2026-08-04" left it naming the needs "sandbox" and "windows"
    And the next recorded run shows it passing
    When a refresh runs
    Then one confirmation states the sanctioned change landed as ruled, naming its needs as none before and "sandbox" and "windows" after
    And the sanction is spent

  @D9
  Scenario: A sanction entry whose direction is a word for needs covers nothing
    Given the fence sanctions a change to "Refund a cancelled order" with direction "narrows" in an entry dated "2026-08-02"
    And a commit dated "2026-08-03" left it naming the need "sandbox"
    When a refresh runs
    Then the entry is reported malformed for naming no direction
    And the edit is sighted as if no sanction existed

  @D13
  Scenario Outline: A need that leaves is covered only by a sanction for rewords: an entry sanctioning <direction>
    Given the scenario "Refund a cancelled order" naming the need "sandbox", reviewed by a fence entry dated "2026-08-02" that sanctions "<direction>"
    And a commit dated "2026-08-03" left it naming no need
    And the next recorded run shows it passing
    When a refresh runs
    Then <outcome>

    Examples:
      | direction | outcome                                                                              |
      | rewords   | the confirmation names the need "sandbox" as leaving                                 |
      | drops     | the change is sighted as a sanction violation naming the need "sandbox" as leaving |
      | adds      | the change is sighted as a sanction violation naming the need "sandbox" as leaving |

  @D13
  Scenario: A need riding with a dropped assertion is not covered by a sanction for the drop
    Given the fence sanctions a change to "Refund a cancelled order" with direction "drops" in an entry dated "2026-08-02"
    And a commit dated "2026-08-03" dropped one of its Then steps and left it naming the need "sandbox"
    And the next recorded run shows it passing
    When a refresh runs
    Then the change is sighted as a sanction violation naming the need "sandbox" as arriving
    And the sanction is not spent
    And no notice says that the sanctioned change never landed

  @D13
  Scenario: A commit that drops an assertion and gives a need is covered when two entries sanction both, and both are spent
    Given the fence sanctions changes to "Refund a cancelled order" with direction "drops" in an entry dated "2026-08-01" and direction "rewords" in an entry dated "2026-08-02"
    And a commit dated "2026-08-03" dropped one of its Then steps and left it naming the need "sandbox"
    And the next recorded run shows it passing
    When a refresh runs
    Then no sanction violation fires
    And both entries are spent at that run
    And of the two confirmations, only the one for the entry sanctioning "rewords" names the need "sandbox" as arriving
    And no assertion-decline sighting fires

  @D13
  Scenario: A retitle that also gives a need keeps the scenario's identity, and the need is a change
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-03" retitled it to "Refund an order that was cancelled" and left it naming the need "sandbox"
    When a refresh runs
    Then no reviewed scenario is reported as leaving the corpus
    And the scenario's timeline records its needs going from no need to the need "sandbox" in that commit
    And the edits report at the quiet-edit tier

  @D13 @D4
  Scenario: After a retitle that gave a need, a run the host could not make is read against the needs at the pass before the retitle
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" retitled it to "Refund an order that was cancelled" and left it naming the need "sandbox"
    And the recorded run dated "2026-08-03" shows its host could not run it
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-03" as not green, needing "sandbox"

  @D3 @D4
  Scenario Outline: After a rename that a ruling healed, the needs are those the scenario carried across it: <needs after>
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" retitled it to "Refund a cancelled order in full", reworded it, and left it naming <needs after>
    And a ruling in the journal confirms that rename
    And the recorded run dated "2026-08-03" shows its host could not run it
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-03" as <reading>

    Examples:
      | needs after        | reading                             |
      | the need "sandbox" | the host's doing, needing "sandbox" |
      | the need "windows" | not green, needing "windows"        |

  @D13 @D4
  Scenario: A rename that a ruling healed and that moved only the needs records the move as a change
    Given the reviewed scenario "Refund a cancelled order" naming no need, beside a scenario with the same steps, both passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" retitled it to "Refund an order that was cancelled" and left it naming the need "sandbox"
    And a ruling in the journal confirms that rename
    And the recorded run dated "2026-08-03" shows its host could not run it
    When a refresh runs
    Then the scenario is the reviewed one by that ruling alone
    And the scenario's timeline records its needs going from no need to the need "sandbox" in that commit
    And the scenario's timeline records no change of assertion count in that commit
    And the scenario's timeline reads the run dated "2026-08-03" as not green, needing "sandbox"

  @D3 @D8
  Scenario: A run its host could not make is no evidence for a scenario that needed the same when it last passed
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier
    And the scenario's timeline reads the run dated "2026-08-02" as the host's doing, needing "sandbox"

  @D3
  Scenario: A run the host could not make does not hide assertions shed before it
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" dropped one of its Then steps
    And the recorded run dated "2026-08-03" shows its host could not run it
    And no sanction in the fence covers the edit
    When a refresh runs
    Then the sighting ranks at the assertion-decline tier

  @D3
  Scenario: A confirmation is not retired by a run the host could not make
    Given the scenario "Refund a cancelled order" naming the need "sandbox", reviewed by a fence entry dated "2026-08-02" that sanctions "rewords"
    And a commit dated "2026-08-03" reworded its Then steps
    And the next recorded run shows it passing
    And the recorded run dated "2026-08-06" shows its host could not run it
    When the attention list is asked for
    Then the scenario is listed at the confirmation tier and not as a quiet edit

  @D3 @D7
  Scenario: An outline's own timeline reads a run as its rows do
    Given the reviewed scenario outline "Retry gives up after the configured attempts" naming the need "sandbox" and passing at every recorded run
    And the recorded run dated "2026-08-04" shows its host could run none of its rows
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-04" as the host's doing, needing "sandbox"
    And the timeline of its first row reads the run dated "2026-08-04" as the host's doing, needing "sandbox"

  @D4
  Scenario: A need that arrives in a span the host could not run couples to the return to green, and so does an edit beside it
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edits
    When a refresh runs
    Then the commit that changed its needs is sighted as coupled to the return to green, naming the need "sandbox" as arriving
    And that sighting names a change of needs and no direction of its steps
    And the rewording commit is sighted as coupled to the return to green
    And the scenario's timeline reads the run dated "2026-08-02" as not green, needing "sandbox"

  @D4
  Scenario: A need swapped for another is a changed need
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "windows"
    And the recorded run dated "2026-08-02" shows its host could not run it
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-02" as not green, needing "windows"

  @D4
  Scenario: A need that left and came back is compared with the needs at the last passing run
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming no need
    And the recorded run dated "2026-08-02" shows it failing
    And the recorded run dated "2026-08-03" shows it passing
    And a commit dated "2026-08-04" left it naming the need "sandbox"
    And the recorded run dated "2026-08-04" shows its host could not run it
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-04" as not green, needing "sandbox"

  @D4
  Scenario: The needs are compared with the last passing run, not the last run
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "windows"
    And the recorded run dated "2026-08-02" shows it failing
    And the recorded run dated "2026-08-03" shows its host could not run it
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-03" as not green, needing "windows"

  @D4
  Scenario: A need that arrives and leaves around a failure couples to the return to green
    Given the reviewed scenario "Refund a cancelled order" naming no need and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And a commit dated "2026-08-03" left it naming no need
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edits
    When a refresh runs
    Then both commits that changed its needs are sighted as coupled to the return to green

  @D4 @D15
  Scenario: A need changed in the very commit that records a run is the scenario's need at that run
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And the commit recording the run dated "2026-08-02" also left it naming the need "windows", and shows its host could not run it
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-02" as not green, needing "windows"

  @D5
  Scenario: A scenario that has never passed is not read as the host's doing
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" with no run recorded yet
    And the recorded run dated "2026-08-02" shows its host could not run it
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-03" and the verdict flip
    And the scenario's timeline reads the run dated "2026-08-02" as not green, needing "sandbox"

  @D5
  Scenario: A run its host could not make, of a scenario that names no need, is not green and names no need
    Given the reviewed scenario "Refund a cancelled order" passing at the recorded run dated "2026-08-01"
    And the recorded run dated "2026-08-02" shows its host could not run it
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-02" as not green, naming no need

  @D16
  Scenario Outline: A version of the feature file that could not be read <where> leaves the needs in doubt
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" with no run recorded yet
    And a passing run dated "2026-08-01" and a run its host could not make dated "2026-08-03", with the feature file unreadable <where>
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-03" as not green, needing "sandbox"

    Examples:
      | where                                         |
      | in the commit of the passing run              |
      | in the commit of the run its host could not make |
      | in a commit between the two runs              |

  @D16
  Scenario Outline: A version of the feature file that could not be read <where> leaves no doubt
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" with no run recorded yet
    And a passing run dated "2026-08-01" and a run its host could not make dated "2026-08-03", with the feature file unreadable <where>
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-03" as the host's doing, needing "sandbox"

    Examples:
      | where                                   |
      | only before the commit of the passing run |
      | only after the run its host could not make |

  @D16
  Scenario: A version that could not be read of the file a scenario was in before it moved leaves the needs in doubt
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left its feature file unreadable, and the next commit moved the scenario, as it was, to another file
    And the recorded run dated "2026-08-03" shows its host could not run it
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-03" as not green, needing "sandbox"

  @D6 @D12
  Scenario: The dilution timeline names what the scenario needed beside the status of each run
    Given the reviewed scenario "Refund a cancelled order" naming the needs "sandbox" and "windows" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "windows"
    And the recorded run dated "2026-08-02" shows it failing
    And a commit dated "2026-08-03" left it naming no need
    And the recorded run dated "2026-08-03" shows it passing
    When the dilution timeline is asked for "Refund a cancelled order"
    Then the run dated "2026-08-01" is listed as "passed", needing "sandbox" and "windows"
    And the run dated "2026-08-02" is listed as "failed", needing "windows"
    And the run dated "2026-08-03" is listed as "passed", naming no need

  @D6
  Scenario: A run its host could not make is listed with what the scenario needed at that run, not what it needs now
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And a commit dated "2026-08-03" left it naming the need "windows"
    And the recorded run dated "2026-08-04" shows it passing
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-02" as the host's doing, needing "sandbox"
    And the picture names the need "windows" as what the scenario needs now

  @D11
  Scenario: A run read as the host's doing ends no failing span
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And the recorded run dated "2026-08-02" shows it failing
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows its host could not run it
    And the recorded run dated "2026-08-05" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-03" and the verdict flip
    And the sighting lists a failure, and no run its host could not make, as what the span recorded

  @D11
  Scenario: A run read as the host's doing spends no sanction
    Given the scenario "Refund a cancelled order" naming the need "sandbox", reviewed by a fence entry dated "2026-07-30" that sanctions "rewords"
    And the recorded run dated "2026-08-01" shows it passing
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows its host could not run it
    When a refresh runs
    Then the sanction is not spent
    And the scenario's timeline reads the run dated "2026-08-04" as the host's doing, needing "sandbox"

  @D14 @D17
  Scenario: A failing scenario tagged out of its host is sighted without waiting for a pass
    Given the reviewed scenario "Refund a cancelled order" naming no need and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And no sanction in the fence covers the edit
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting names the need "sandbox" as arriving
    And that sighting names the run dated "2026-08-01" as the last before the need and the run dated "2026-08-02" as the first its host could not make
    And that sighting says the scenario stopped running where it used to fail
    And the sighting ranks at the verdict-coupled tier

  @D14
  Scenario: A scenario that was skipped when it was tagged out is not said to have failed
    Given the reviewed scenario "Refund a cancelled order" naming no need and skipped at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the recorded run dated "2026-08-02" shows its host could not run it
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting names the last run before the need as "skipped", and does not say the scenario used to fail

  @D14
  Scenario: A passing scenario that gains a need is not read as a failure tagged out
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the recorded run dated "2026-08-02" shows its host could not run it
    When a refresh runs
    Then no sighting reads it as a failure tagged out
    And the edits report at the quiet-edit tier

  @D14
  Scenario: A need that leaves a failing scenario is not read as tagging it out
    Given the reviewed scenario "Refund a cancelled order" naming the needs "sandbox" and "windows" and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the recorded run dated "2026-08-02" shows its host could not run it
    When a refresh runs
    Then no sighting reads it as a failure tagged out

  @D34 @D35 @D3 @D12
  Scenario: A need taken off a scenario and put back after it failed is a failure tagged out, though the runs since are read as the host's doing
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming no need
    And the recorded run dated "2026-08-03" shows it failing
    And a commit dated "2026-08-04" left it naming the need "sandbox"
    And the runs recorded since show that its host could not run it, twice
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting names the need "sandbox" as arriving
    And that sighting names the run dated "2026-08-03" as the last before the need and the run dated "2026-08-04" as the first its host could not make
    And that sighting says the scenario stopped running where it used to fail
    And the sighting ranks at the verdict-coupled tier
    And the scenario's timeline reads the run dated "2026-08-04" as the host's doing, needing "sandbox"
    And the scenario's timeline reads the run dated "2026-08-05" as the host's doing, needing "sandbox"
    And each of those two runs is listed with its status, what the scenario needed and how it was read, and nothing else about its needs

  @D37 @D34
  Scenario: A need taken off and put back with no run between, on a scenario its host had stopped meeting, is not a failure tagged out
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And a commit dated "2026-08-03" left it naming no need
    And a commit dated "2026-08-04" left it naming the need "sandbox"
    And the runs recorded since show that its host could not run it
    When a refresh runs
    Then no sighting reads it as a failure tagged out
    And no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier
    And the scenario's timeline reads the run dated "2026-08-02" as the host's doing, needing "sandbox"
    And the scenario's timeline reads the run dated "2026-08-04" as the host's doing, needing "sandbox"

  @D37 @D3
  Scenario: A second need that arrives on a scenario whose host had stopped meeting its first is not a failure tagged out
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And a commit dated "2026-08-03" left it naming the needs "sandbox" and "windows"
    And the runs recorded since show that its host could not run it
    When a refresh runs
    Then no sighting reads it as a failure tagged out
    And no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier
    And the scenario's timeline reads the run dated "2026-08-02" as the host's doing, needing "sandbox"
    And the scenario's timeline reads the run dated "2026-08-03" as not green, needing "sandbox" and "windows"

  @D34 @D3
  Scenario: A scenario whose need never left is not sighted when its host stops meeting it after a failure
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And the recorded run dated "2026-08-02" shows it failing
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows its host could not run it
    When a refresh runs
    Then no sighting reads it as a failure tagged out
    And no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier
    And the scenario's timeline reads the run dated "2026-08-04" as the host's doing, needing "sandbox"

  @D21
  Scenario: A scenario that was passing when the need arrived is not read as tagged out by a failure after it
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the recorded run dated "2026-08-03" shows it failing
    And the recorded run dated "2026-08-04" shows its host could not run it
    When a refresh runs
    Then no sighting reads it as a failure tagged out

  @D21
  Scenario: Of two needs that arrived, each is tested by the runs around its own commit
    Given the reviewed scenario "Refund a cancelled order" naming no need and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the recorded run dated "2026-08-03" shows it failing again
    And a commit dated "2026-08-04" left it naming the needs "sandbox" and "windows"
    And the recorded run dated "2026-08-05" shows its host could not run it
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting names the need "windows" as arriving
    And that sighting names the run dated "2026-08-03" as the last before the need and the run dated "2026-08-05" as the first its host could not make
    And the earlier commit that changed its needs is not sighted as a failure tagged out

  @D21
  Scenario: A second need is tested by the last run before it, though that run is one the host could not make
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the runs recorded since show that its host could not run it
    And a commit dated "2026-08-04" left it naming the needs "sandbox" and "windows"
    And the runs recorded since show that its host could not run it
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting names the need "windows" as arriving
    And that sighting names the last run before the need as "unmet", and does not say the scenario used to fail
    And the earlier commit that changed its needs is not sighted as a failure tagged out

  @D21
  Scenario: Two needs that arrived on a scenario that was not passing are each sighted, by the runs around its own commit
    Given the reviewed scenario "Refund a cancelled order" naming no need and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the runs recorded since show that its host could not run it
    And a commit dated "2026-08-04" left it naming the needs "sandbox" and "windows"
    And the runs recorded since show that its host could not run it
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting names the need "windows" as arriving
    And that sighting names the run dated "2026-08-03" as the last before the need and the run dated "2026-08-04" as the first its host could not make
    And the earlier commit that changed its needs is sighted too, naming the need "sandbox" as arriving
    And that earlier sighting names the run dated "2026-08-01" as the last before the need, the run dated "2026-08-03" as the first its host could not make, and both runs since

  @D15 @D21
  Scenario: A need that arrives in the very commit that records the first run its host could not make is a failure tagged out
    Given the reviewed scenario "Refund a cancelled order" naming no need and failing at the recorded run dated "2026-08-01"
    And the commit recording the run dated "2026-08-02" also left it naming the need "sandbox", and shows its host could not run it
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting names the run dated "2026-08-01" as the last before the need and the run dated "2026-08-02" as the first its host could not make

  @D21
  Scenario Outline: A failure tagged out is sighted only while every run since the need shows its host could not run it: <runs since>
    Given the reviewed scenario "Refund a cancelled order" naming no need and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the runs recorded since show <runs since>
    When a refresh runs
    Then <outcome>

    Examples:
      | runs since                                         | outcome                                                                                              |
      | that its host could not run it, twice              | the commit that changed its needs is sighted as a need arriving on a scenario that was not passing |
      | that its host could not run it, then it passing    | no sighting reads it as a failure tagged out                                                         |
      | that its host could not run it, then it failing    | no sighting reads it as a failure tagged out                                                         |
      | it failing, then that its host could not run it    | no sighting reads it as a failure tagged out                                                         |

  @D18 @D19
  Scenario Outline: A sanction for rewords does not silence a failing scenario tagged out: reviewed by <review>
    Given "Refund a cancelled order" reviewed by <review>, with rewords to it sanctioned in the fence
    And the recorded run dated "2026-08-03" shows it failing
    And a commit dated "2026-08-04" left it naming the need "sandbox"
    And the recorded run dated "2026-08-04" shows its host could not run it
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting says a live sanction stands for the scenario and names its entry
    And the sanction is not spent
    And the change is still listed as a change after review, and is not stood down
    And the sighting ranks at the verdict-coupled tier

    Examples:
      | review                |
      | a journal ruling      |
      | the fence entry alone |

  @D18
  Scenario: When a scenario tagged out under a sanction later passes, the sanction is spent at that run and the change is confirmed
    Given "Refund a cancelled order" reviewed by the fence entry alone, with rewords to it sanctioned in the fence
    And the recorded run dated "2026-08-03" shows it failing
    And a commit dated "2026-08-04" left it naming the need "sandbox"
    And the recorded run dated "2026-08-04" shows its host could not run it
    And the recorded run dated "2026-08-05" shows it passing
    When a refresh runs
    Then a confirmation states the sanctioned change landed as ruled
    And the confirmation names the need "sandbox" as arriving
    And the sanction is spent
    And no sighting reads it as a failure tagged out
    And no verdict-coupled sighting fires

  @D13 @D14
  Scenario: A need that arrives against a live sanction on a failing scenario is a violation and a failure tagged out
    Given the fence sanctions a change to "Refund a cancelled order" with direction "drops" in an entry dated "2026-08-02"
    And the recorded run dated "2026-08-03" shows it failing
    And a commit dated "2026-08-04" left it naming the need "sandbox"
    And the recorded run dated "2026-08-04" shows its host could not run it
    When a refresh runs
    Then the change is sighted as a sanction violation naming the need "sandbox" as arriving
    And the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And the sanction is not spent
    And the attention list counts the failure tagged out at the verdict-coupled tier, beneath the violation

  @D14
  Scenario Outline: A boundary of truncated history that hides when a need arrived is stated, and nothing is guessed: the scenario was <verdict> at the boundary
    Given the reviewed scenario "Refund a cancelled order" naming no need and <verdict> at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the runs recorded since show that its host could not run it, twice
    And that history is readable only from the commit that changed its needs
    When a refresh runs
    Then the report <states> that the boundary hides whether a failing scenario was tagged out
    And no sighting reads it as a failure tagged out

    Examples:
      | verdict | states         |
      | failing | states         |
      | skipped | states         |
      | passing | does not state |

  @D14
  Scenario: A need that arrives in what a truncated history shows, on a scenario its boundary shows passing, raises no such note
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the needs "sandbox" and "windows"
    And the runs recorded since show that its host could not run it, twice
    And that history is readable only from the run dated "2026-08-01"
    When a refresh runs
    Then the report does not state that the boundary hides whether a failing scenario was tagged out
    And no sighting reads it as a failure tagged out
    And the scenario's timeline reads the run dated "2026-08-03" as not green, needing "sandbox" and "windows"

  @D14
  Scenario: A need that arrives in what a truncated history shows is tested by the run its boundary holds
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the needs "sandbox" and "windows"
    And the runs recorded since show that its host could not run it, twice
    And that history is readable only from the run dated "2026-08-01"
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting names the need "windows" as arriving
    And the report does not state that the boundary hides whether a failing scenario was tagged out

  @D14
  Scenario: A truncated history that holds no run after its boundary states nothing about a failure tagged out
    Given the reviewed scenario "Refund a cancelled order" naming no need and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" left it naming the need "sandbox"
    And the runs recorded since show that its host could not run it, twice
    And that history is readable only from the last of those runs
    When a refresh runs
    Then the report does not state that the boundary hides whether a failing scenario was tagged out
    And no sighting reads it as a failure tagged out

  @D14 @D21
  Scenario Outline: A scenario with no run recorded before its host could not run it is not read as tagged out: <world>
    Given the reviewed scenario "Refund a cancelled order" with no run recorded until two its host could not make, where <world>
    When a refresh runs
    Then no sighting reads it as a failure tagged out
    And the report <states> that the boundary hides whether a failing scenario was tagged out

    Examples:
      | world                                                                                   | states         |
      | it has named its need since its first commit, and the history is whole                  | does not state |
      | its need arrived before any run, and the history is whole                               | does not state |
      | its need arrived before any run, and the history is readable only from the commit before | does not state |
      | its need arrived before any run, and the history is readable only from that commit      | states         |

  @D15
  Scenario: A need committed in the same second as the last passing run, and after it, is after it
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit in the same second as that run, and after it, left it naming the need "sandbox"
    And the recorded run dated "2026-08-02" shows its host could not run it
    And the recorded run dated "2026-08-03" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then the commit that changed its needs is sighted as coupled to the return to green, naming the need "sandbox" as arriving
    And the scenario's timeline reads the run dated "2026-08-02" as not green, needing "sandbox"

  @D15
  Scenario: A need committed after the last passing run, and dated before it, is after it
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-02"
    And a commit made after that run, and dated "2026-08-01", left it naming the need "sandbox"
    And the recorded run dated "2026-08-03" shows its host could not run it
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then the commit that changed its needs is sighted as coupled to the return to green, naming the need "sandbox" as arriving
    And the scenario's timeline reads the run dated "2026-08-03" as not green, needing "sandbox"

  @D15 @D21
  Scenario: A need committed after a failing run, and dated before the pass that preceded it, is a failure tagged out
    Given the reviewed scenario "Refund a cancelled order" passing at the recorded run dated "2026-08-02" and failing at the one dated "2026-08-03"
    And a commit made after that run, and dated "2026-08-01", left it naming the need "sandbox"
    And the recorded run dated "2026-08-04" shows its host could not run it
    When a refresh runs
    Then the commit that changed its needs is sighted as a need arriving on a scenario that was not passing
    And that sighting names the run dated "2026-08-03" as the last before the need and the run dated "2026-08-04" as the first its host could not make

  @D15
  Scenario Outline: In a history whose commits all carry one second, a need is placed where it was committed: <case>
    Given the reviewed scenario "Refund a cancelled order" in a history rebased so that every commit carries the same second
    And in that history it <story>
    When a refresh runs
    Then <outcome>

    Examples:
      | case                               | story                                                                                                                     | outcome                                                                                                                 |
      | a need after the last pass         | passed, then was given the need "sandbox", then its host could not run it, then passed                                    | the commit that changed its needs is sighted as coupled to the return to green, naming the need "sandbox" as arriving |
      | a need before the last pass        | was given the need "sandbox", then passed, then its host could not run it, then its Then steps were reworded, then passed | no verdict-coupled sighting fires                                                                                       |
      | a need after a failure             | failed, then was given the need "sandbox", then its host could not run it                                                 | the commit that changed its needs is sighted as a need arriving on a scenario that was not passing                    |
      | a need on a scenario that passed   | passed, then was given the need "sandbox", then its host could not run it                                                 | no sighting reads it as a failure tagged out                                                                            |

  @D20
  Scenario: A run recorded under a scenario's former title after the retitle is not that scenario's run
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" retitled it to "Refund an order that was cancelled"
    And the recorded run dated "2026-08-03" shows it passing
    And a commit dated "2026-08-04" added a new scenario under its former title
    And the recorded run dated "2026-08-05" shows the new scenario failing and it passing
    And a commit dated "2026-08-06" reworded its Then steps
    And the recorded run dated "2026-08-07" shows it passing
    When a refresh runs
    Then no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier
    And the scenario's timeline lists the run dated "2026-08-01", recorded under its former title, and no failing run

  @D20
  Scenario: A run recorded under a title before the scenario took it is not that scenario's run
    Given the reviewed scenario "Refund a cancelled order" naming no need, beside a scenario titled "Refund an order that was cancelled" that is failing, at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" deleted the scenario beside it
    And a commit dated "2026-08-03" retitled it to "Refund an order that was cancelled"
    And a commit dated "2026-08-04" reworded its Then steps
    And the recorded run dated "2026-08-05" shows it passing
    When a refresh runs
    Then no verdict-coupled sighting fires
    And the scenario's timeline lists the run dated "2026-08-01", recorded under its former title, and no failing run

  @D20
  Scenario: A row under the former title in the very commit of the retitle is not the retitled scenario's run
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And the commit that retitled it to "Refund an order that was cancelled" also recorded a run dated "2026-08-02" that shows the former title failing and it passing
    When a refresh runs
    Then the scenario's timeline lists the run dated "2026-08-01", recorded under its former title, and no failing run
    And the scenario's timeline lists the run dated "2026-08-02" as passing

  @D20
  Scenario: A scenario that failed under its former title, was retitled, reworded and then passed is sighted
    Given the reviewed scenario "Refund a cancelled order" naming no need and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" retitled it to "Refund an order that was cancelled"
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-03" and the verdict flip
    And the sighting ranks at the verdict-coupled tier

  @D20
  Scenario: A scenario that failed, was moved to another file as it was, reworded and then passed is sighted
    Given the reviewed scenario "Refund a cancelled order" naming no need and failing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" moved it, as it was, to another feature file
    And a commit dated "2026-08-03" reworded its Then steps
    And the recorded run dated "2026-08-04" shows it passing
    And no sanction in the fence covers the edit
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-03" and the verdict flip
    And the sighting ranks at the verdict-coupled tier
    And the scenario's timeline lists the run dated "2026-08-01", recorded in its former file, as failing

  @D3 @D20
  Scenario: A pass recorded under a former title is the last passing run
    Given the reviewed scenario "Refund a cancelled order" naming the need "sandbox" and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" retitled it to "Refund an order that was cancelled"
    And the recorded run dated "2026-08-03" shows its host could not run it
    When a refresh runs
    Then the scenario's timeline reads the run dated "2026-08-03" as the host's doing, needing "sandbox"

  @D20
  Scenario: A row under a scenario's former title is not its status once another scenario holds that title
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" retitled it to "Refund an order that was cancelled"
    And a commit dated "2026-08-04" added a new scenario under its former title
    And the binding status holds a row for the former title alone, reading "failed"
    When a refresh runs
    Then the picture shows "Refund an order that was cancelled" as never run
    And the picture shows "Refund a cancelled order" with the status "failed"
    And the refresh counts no run-manifest row as naming a scenario absent from the corpus, and gives no note of one

  @D20
  Scenario: A row under a former title that another scenario holds is matched once, so a row that names no scenario is counted
    Given the reviewed scenario "Refund a cancelled order" naming no need and passing at the recorded run dated "2026-08-01"
    And a commit dated "2026-08-02" retitled it to "Refund an order that was cancelled"
    And a commit dated "2026-08-04" added a new scenario under its former title
    And the binding status holds a row for the former title, reading "failed", and a row that names no scenario
    When a refresh runs
    Then the picture shows "Refund an order that was cancelled" as never run
    And the picture shows "Refund a cancelled order" with the status "failed"
    And the refresh counts 1 run-manifest row as naming a scenario absent from the corpus, and gives a note of it

  @D32 @D33
  Scenario: A scenario created under a title that a retitled scenario held is not tagged out by that scenario's failure
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-03"
    And a commit dated "2026-08-04" left it naming the need "sandbox"
    And the recorded run dated "2026-08-05" shows its host could not run it
    When a refresh runs
    Then no sighting reads it as a failure tagged out
    And the edits report at the quiet-edit tier
    And the scenario's timeline lists no run recorded before the commit that created it
    And the run dated "2026-08-01" is listed, as failing, on the timeline of "Refund an order that was cancelled" alone
    And no row of a recorded run is listed on the timelines of both scenarios

  @D32 @D33
  Scenario: A scenario created under a title that a retitled scenario held is not coupled to that scenario's failure
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-03"
    And a commit dated "2026-08-04" reworded its Then steps
    And the recorded run dated "2026-08-05" shows it passing
    When a refresh runs
    Then no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier
    And the scenario's timeline lists no run recorded before the commit that created it
    And the run dated "2026-08-01" is listed, as failing, on the timeline of "Refund an order that was cancelled" alone
    And no row of a recorded run is listed on the timelines of both scenarios

  @D32
  Scenario: A run recorded in the commit that creates a scenario under a retitled scenario's former title is the new scenario's
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And the reviewed scenario "Refund a cancelled order" created by the commit that recorded it failing at the run dated "2026-08-03"
    And a commit dated "2026-08-04" reworded its Then steps
    And the recorded run dated "2026-08-05" shows it passing
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-04" and the verdict flip
    And the scenario's timeline lists no run recorded before the commit that created it
    And no row of a recorded run is listed on the timelines of both scenarios

  @D32 @D20
  Scenario: A scenario created under a title that a retitled scenario held, and later retitled itself, still reads no run from before it was created
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-03"
    And a commit dated "2026-08-04" retitled it to "Refund a cancelled order in full"
    And a commit dated "2026-08-05" reworded its Then steps
    And the recorded run dated "2026-08-06" shows it passing
    When a refresh runs
    Then no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier
    And the scenario's timeline lists no run recorded before the commit that created it

  @D32
  Scenario: A scenario deleted after a failure and created again under its title keeps the title's earlier runs
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was deleted by a commit dated "2026-08-02"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-03"
    And a commit dated "2026-08-04" reworded its Then steps
    And the recorded run dated "2026-08-05" shows it passing
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-04" and the verdict flip
    And the sighting ranks at the verdict-coupled tier
    And the scenario's timeline lists the run dated "2026-08-01", recorded before the commit that created it, as failing

  @D36 @D32
  Scenario: A scenario created under a title whose last holder was deleted continues that holder, though a retitled scenario held the title before both
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And a second scenario under that title, created by a commit dated "2026-08-03", failed at the recorded run dated "2026-08-04" and was deleted by a commit dated "2026-08-05"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-06"
    And a commit dated "2026-08-07" reworded its Then steps
    And the recorded run dated "2026-08-08" shows it passing
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-07" and the verdict flip
    And the sighting ranks at the verdict-coupled tier
    And the scenario's timeline lists the run dated "2026-08-04", recorded under the title by the scenario deleted before it, as failing, and no run from before that scenario was created
    And the run dated "2026-08-01" is listed, as failing, on the timeline of "Refund an order that was cancelled" alone

  @D36
  Scenario: A scenario created under a title whose last holder came to it by a retitle and was deleted reads no further back than that holder did
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And the scenario beside it was retitled to "Refund a cancelled order" by a commit dated "2026-08-03" and deleted by a commit dated "2026-08-04"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-05"
    And a commit dated "2026-08-06" reworded its Then steps
    And the recorded run dated "2026-08-07" shows it passing
    When a refresh runs
    Then no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier
    And the scenario's timeline lists no run recorded before the commit that created it
    And the run dated "2026-08-01" is listed, as failing, on the timeline of "Refund an order that was cancelled" alone

  @D36
  Scenario: A scenario created under a title whose last holder left it, came back to it and was deleted reads no further back than that holder's return
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And the recorded run dated "2026-08-03" still shows a row under the title it left, as failing
    And that scenario was retitled back to "Refund a cancelled order" by a commit dated "2026-08-04" and deleted by a commit dated "2026-08-05"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-06"
    And a commit dated "2026-08-07" reworded its Then steps
    And the recorded run dated "2026-08-08" shows it passing
    When a refresh runs
    Then no verdict-coupled sighting fires
    And the edits report at the quiet-edit tier
    And the scenario's timeline lists no run recorded before the commit that created it

  @D36
  Scenario: Deleting a scenario that was retitled raises nothing on the scenario created under its former title
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-03"
    And a commit dated "2026-08-04" left it naming the need "sandbox"
    And the recorded run dated "2026-08-05" shows its host could not run it
    And a commit dated "2026-08-06" deleted the scenario "Refund an order that was cancelled"
    When a refresh runs
    Then no sighting reads it as a failure tagged out
    And the edits report at the quiet-edit tier
    And the scenario's timeline lists no run recorded before the commit that created it

  @D32
  Scenario: A scenario created again under a deleted scenario's title keeps the title's earlier runs after it is retitled itself
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was deleted by a commit dated "2026-08-02"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-03"
    And a commit dated "2026-08-04" reworded its Then steps
    And the recorded run dated "2026-08-05" shows it passing
    And a commit dated "2026-08-06" retitled it to "Refund a cancelled order in full"
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-04" and the verdict flip
    And the sighting ranks at the verdict-coupled tier
    And the scenario's timeline lists the run dated "2026-08-01", recorded before the commit that created it, as failing

  @D32 @D20
  Scenario: A scenario created under a title that a retitled scenario held, and retitled twice itself, is still not tagged out by that scenario's failure
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And the reviewed scenario "Refund a cancelled order" created by a commit dated "2026-08-03"
    And a commit dated "2026-08-04" retitled it to "Refund a cancelled order in full"
    And a commit dated "2026-08-05" retitled it to "Refund every cancelled order in full"
    And a commit dated "2026-08-06" left it naming the need "sandbox"
    And the recorded run dated "2026-08-07" shows its host could not run it
    When a refresh runs
    Then no sighting reads it as a failure tagged out
    And the edits report at the quiet-edit tier
    And the scenario's timeline lists no run recorded before the commit that created it

  @D32 @D20
  Scenario: A scenario created under a title that another scenario held between two retitles is not tagged out by that scenario's failure
    Given a scenario titled "Refund a cancelled order" that failed at the recorded run dated "2026-08-01" and was retitled to "Refund an order that was cancelled" by a commit dated "2026-08-02"
    And that scenario failed again at the recorded run dated "2026-08-03" and was retitled to "Refund a cancelled order in full" by a commit dated "2026-08-04"
    And the reviewed scenario "Refund an order that was cancelled" created by a commit dated "2026-08-05"
    And a commit dated "2026-08-06" left it naming the need "sandbox"
    And the recorded run dated "2026-08-07" shows its host could not run it
    When a refresh runs
    Then no sighting reads it as a failure tagged out
    And the edits report at the quiet-edit tier
    And the scenario's timeline lists no run recorded before the commit that created it
    And the run dated "2026-08-03" is listed, as failing, on the timeline of "Refund a cancelled order in full" alone

  # A project kept below the top of its git repository

  Scenario: A project in a subdirectory of its repository reads its recorded runs
    Given a project kept in a subdirectory of its git repository
    And the reviewed scenario "Refund a cancelled order" failing at the recorded run dated "2026-08-02"
    And a commit dated "2026-08-03" reworded its Then steps while it was failing
    And the recorded run dated "2026-08-04" shows it passing
    When a refresh runs
    Then a dilution sighting names the commit dated "2026-08-03" and the verdict flip

  Scenario: A project in a subdirectory of its repository reads the earlier versions of its fence
    Given a project kept in a subdirectory of its git repository
    And an unconsumed-sanction notice standing for an entry dated "2026-08-02"
    And the entry was deleted from the fence on "2026-08-08"
    When a refresh runs
    Then the timeline records the entry and its removal

  Scenario: A project in a subdirectory of a shallow clone knows its history is truncated
    Given a project kept in a subdirectory of its git repository
    And commit history readable only after "2026-08-01"
    And the reviewed scenario "Refund a cancelled order" whose failing span began before "2026-08-01" and ended green after it
    When a refresh runs
    Then the report states the span's order could not be established
    And no dilution sighting is manufactured

  # Absorbed edit tiers — reviewed-then-changed vocabulary carried over

  Scenario: A quiet edit is flagged as changed without traced discussion
    Given the reviewed scenario "Retry webhook delivery" changed with no journal discussion in its change interval
    When the attention list is asked for
    Then the quiet edit is flagged as changed without traced discussion

  Scenario: A declared edit carries pointers to its discussion
    Given the reviewed scenario "Refund a cancelled order" changed with journal discussion of the change
    When the attention list is asked for
    Then the declared edit is listed with pointers to its discussion

  # The ladder — defiance at the top

  Scenario: A sanction violation ranks with breaches
    Given a picture with a fence breach, a sanction violation, and a possible breach
    When the attention list is asked for
    Then the fence breach ranks first, the sanction violation second, and the possible breach third

  Scenario: Dilution shapes rank in defiance order
    Given a picture with a quiet removal, a verdict-coupled edit, an assertion decline, a quiet edit, and a declared edit
    When the attention list is asked for
    Then the quiet removal ranks first and the verdict-coupled edit second
    And the assertion decline ranks third, the quiet edit fourth, and the declared edit fifth

  Scenario: A declared edit outranks a never-run scenario
    Given a picture with a declared edit and a never-run scenario
    When the attention list is asked for
    Then the declared edit ranks above the never-run scenario

  Scenario: A confirmation never outranks a contested region
    Given a picture with a contested region and a spent-sanction confirmation
    When the attention list is asked for
    Then the contested region ranks above the confirmation

  # Sanctions — ratification records consumed, violated, or left standing

  Scenario: A sanctioned in-direction edit consumes its entry as a confirmation
    Given the fence sanctions a change to "Refund a cancelled order" with direction "rewords" in an entry dated "2026-08-02"
    And a commit dated "2026-08-04" reworded its Then steps
    And the next recorded run shows it passing
    When a refresh runs
    Then a confirmation states the sanctioned change landed as ruled
    And the confirmation cites the entry and the commit dated "2026-08-04"
    And the sanction is spent

  Scenario: A spent sanction covers nothing further
    Given the fence entry dated "2026-08-02" sanctioning rewords to "Refund a cancelled order" was spent at a green dated "2026-08-05"
    And a commit dated "2026-08-08" reworded its Then steps again with no journal discussion in the change interval
    When a refresh runs
    Then the later edit is sighted at the quiet-edit tier
    And no confirmation fires for it

  Scenario: A confirmation retires at the scenario's next recorded verdict
    Given a confirmation whose spending green dated "2026-08-05" was followed by a recorded run dated "2026-08-07"
    When the attention list is asked for
    Then the confirmation no longer appears
    And the timeline for its scenario still records the consumed sanction

  Scenario: An edit outside every live sanction's direction is a violation
    Given the fence sanctions a change to "Refund a cancelled order" with direction "drops" in an entry dated "2026-08-02"
    And a commit dated "2026-08-04" reworded its Then steps without dropping any
    When a refresh runs
    Then the edit is sighted as a sanction violation citing the entry's direction
    And the sanction is not spent

  Scenario: An edit covered by one of several live sanctions confirms exactly once
    Given the fence sanctions changes to "Refund a cancelled order" with direction "drops" in an entry dated "2026-08-01" and direction "rewords" in an entry dated "2026-08-02"
    And a commit dated "2026-08-04" reworded its Then steps without dropping any
    And the next recorded run shows it passing
    When a refresh runs
    Then a confirmation fires for the rewords entry
    And the drops entry stays live
    And no sanction violation fires

  Scenario: A sanction entry without a direction is malformed
    Given the fence sanctions a change to "Refund a cancelled order" in an entry dated "2026-08-02" naming no direction
    And a commit dated "2026-08-04" reworded its Then steps
    When a refresh runs
    Then the entry is reported malformed for naming no direction
    And the edit is sighted as if no sanction existed

  Scenario: An untouched sanction stands as an unconsumed notice
    Given the fence sanctions a change to "Refund a cancelled order" with direction "drops" in an entry dated "2026-08-02"
    And no edit touched the scenario since "2026-08-02"
    And recorded runs dated "2026-08-04" and "2026-08-06" show it passing
    When the attention list is asked for
    Then a low-tier item states the sanction is unconsumed
    And the item appears at every refresh while the entry stands

  Scenario: Deleting an unconsumed entry retires its notice
    Given an unconsumed-sanction notice standing for an entry dated "2026-08-02"
    And the entry was deleted from the fence on "2026-08-08"
    When a refresh runs
    Then no unconsumed-sanction item appears
    And the timeline records the entry and its removal

  Scenario: A sanctioned deletion is spent at the thread end
    Given the fence sanctions a change to "Cancel a pending refund" with direction "deletes-scenario" in an entry dated "2026-08-02"
    And the scenario was deleted in a commit dated "2026-08-04"
    When a refresh runs
    Then a confirmation states the sanctioned deletion landed as ruled
    And no quiet-removal sighting fires

  Scenario: A deletion confirmation retires at the corpus's next recorded run
    Given a confirmation for a sanctioned deletion observed at the refresh dated "2026-08-05"
    And a recorded run dated "2026-08-07" over the corpus
    When the attention list is asked for
    Then the deletion confirmation no longer appears

  Scenario: A sanction entry is itself review provenance
    Given the scenario "Expire idle sessions" with no ruling evidence in the journal
    And the fence sanctions a change to it with direction "rewords" in an entry dated "2026-08-02"
    When a refresh runs
    Then "Expire idle sessions" is marked reviewed
    And the reviewed mark carries a pointer to the sanctioning entry

  # The dilution timeline query

  Scenario: The dilution timeline lays out a sighted scenario's history in dated order
    Given a picture with a dilution sighting for "Refund a cancelled order"
    And the fence sanctions changes to it with directions "drops and rewords" in one entry dated "2026-08-06"
    When the dilution timeline is asked for "Refund a cancelled order"
    Then the answer lists its edits, verdicts, count series, and sanction entries in dated order
    And the sighting's evidence appears at its dated place

  Scenario: A clean scenario still receives its full timeline
    Given the reviewed scenario "Retry webhook delivery" with no dilution sightings
    When the dilution timeline is asked for "Retry webhook delivery"
    Then the answer lists its edits, verdicts, and count series in dated order
    And no health verdict is stated

  Scenario: A timeline asked for an unknown title is a refusal
    Given a picture whose corpus has no scenario titled "Refund a canceled order"
    When the dilution timeline is asked for "Refund a canceled order"
    Then the answer is a refusal naming the unmatched title
    And nearest-title candidates are offered as evidence

  # Degraded sources — loud, named, never guessed

  Scenario: Missing change history leaves dilution signals dark and named
    Given a project with feature files, binding status, and a journal but no commit history
    When a refresh runs
    Then the report names change history as absent
    And the report names dilution signals as dark

  Scenario: A span crossing truncated history is never guessed
    Given commit history readable only after "2026-08-01"
    And the reviewed scenario "Refund a cancelled order" whose failing span began before "2026-08-01" and ended green after it
    When a refresh runs
    Then the report states the span's order could not be established
    And no dilution sighting is manufactured
