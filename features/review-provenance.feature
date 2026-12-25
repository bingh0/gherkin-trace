Feature: Review provenance
  As the human whose attention is the scarce resource
  I want reviewed status mined from ruling evidence in the journal
  So that the reviewed set is credible and never a box someone ticked

  Scenario: Reviewed status comes from mined ruling evidence
    Given journal evidence of a human ruling on the scenario "Refund a cancelled order"
    When a refresh runs
    Then "Refund a cancelled order" is marked reviewed
    And the reviewed mark carries a pointer to the ruling in the journal

  Scenario: A harness notification is never ruling evidence
    Given a harness notification carrying ruling words for the scenario "Refund a cancelled order"
    When a refresh runs
    Then "Refund a cancelled order" is not marked reviewed

  Scenario Outline: Words the developer did not type are never ruling evidence: <whose words>
    Given ruling words for the scenario "Refund a cancelled order" that reached the journal as <whose words>
    When a refresh runs
    Then "Refund a cancelled order" is not marked reviewed

    Examples:
      | whose words                                         |
      | a subagent's hand-back in the user turn             |
      | a message from another session in the user turn     |
      | a turn the journal marks as the client's envelope   |
      | an assistant's turn                                 |
      | a note that only claims to be the developer's       |

  @D49
  Scenario Outline: A ticket written for a worker is never ruling evidence: <the worker>
    Given ruling words for the scenario "Refund a cancelled order" that reached the journal as a ticket another agent wrote for <the worker>
    When a refresh runs
    Then "Refund a cancelled order" is not marked reviewed

    Examples:
      | the worker             |
      | a Claude Code worker   |
      | an Antigravity worker  |

  @D49
  Scenario: A prompt the developer types in Antigravity is the developer's
    Given ruling words for the scenario "Refund a cancelled order" that reached the journal as the developer's own prompt in Antigravity
    When a refresh runs
    Then "Refund a cancelled order" is marked reviewed

  @D52
  Scenario: The refresh says how many workers' prompts in ruling terms were not read as the developer's
    Given a worker's prompt that rules on "A refund is approved end to end", a worker's prompt that only names it, and the developer's own talk of it
    When a refresh runs
    Then the refresh notes that 1 prompt in workers' sessions was not read as the developer's

  @D52
  Scenario: A worker's prompt that rules on two scenarios is one prompt, and a client's envelope in a worker's session is none
    Given a worker's prompt that rules on both "Refund a cancelled order" and "Refund a late order", and a client's envelope in its session that rules on them too
    When a refresh runs
    Then the refresh notes that 1 prompt in workers' sessions was not read as the developer's

  @D52
  Scenario: With no such prompt, the refresh says nothing of workers' sessions
    Given ruling words for the scenario "Refund a cancelled order" that reached the journal as a paste in the developer's own turn
    When a refresh runs
    Then the refresh notes say nothing of workers' sessions

  @D53
  Scenario: Words the developer pasted are the developer's
    Given ruling words for the scenario "Refund a cancelled order" that reached the journal as a paste in the developer's own turn
    When a refresh runs
    Then "Refund a cancelled order" is marked reviewed

  Scenario: The invariant check reports a complete reviewed set
    Given a picture with 8 reviewed scenarios
    And every design scenario traces to a reviewed scenario
    When the invariant check runs
    Then the report states the reviewed set holds 8 scenarios
    And the report states that intent coverage is complete

  Scenario: The invariant check names the scenario that breaks intent coverage
    Given a picture where the design scenario "Retry webhook delivery" traces only to an unreviewed UAT scenario
    When the invariant check runs
    Then the report states that intent coverage is incomplete
    And the report names "Retry webhook delivery"

  Scenario: Ambiguous ruling evidence surfaces as a candidate, not a review
    Given journal discussion mentioning "Refund a cancelled order" alongside a ruling-shaped remark not clearly about it
    When a refresh runs
    Then "Refund a cancelled order" is not marked reviewed
    And the ruling-candidates list carries the remark with its journal pointer

  @D49
  Scenario: A worker's ticket is never offered as a ruling candidate
    Given journal discussion mentioning "Refund a cancelled order" alongside a worker's ticket holding a ruling-shaped remark
    When a refresh runs
    Then "Refund a cancelled order" is not marked reviewed
    And no ruling candidate is offered for "Refund a cancelled order"

  Scenario: The latest of conflicting rulings decides reviewed status
    Given the scenario "Refund a cancelled order" with a ruling dated "2026-07-18" and a contrary ruling dated "2026-07-26"
    When a refresh runs
    Then the reviewed mark stands on the ruling dated "2026-07-26"
    And both ruling pointers are carried so the conflict can be re-litigated

  Scenario: Review expires when the body changes after the ruling
    Given the scenario "Refund a cancelled order" reviewed by a ruling dated "2026-07-20"
    And its steps changed on "2026-07-25"
    When a refresh runs
    Then the scenario is marked reviewed-then-changed
    And the report carries both the ruling pointer and the change

  Scenario: Unestablishable order falls to reviewed-then-changed
    Given the scenario "Refund a cancelled order" reviewed by a ruling dated "2026-07-25"
    And its steps carry an uncommitted change that could predate or postdate the ruling
    When a refresh runs
    Then the scenario is marked reviewed-then-changed
    And the report states the order of ruling and change could not be established
