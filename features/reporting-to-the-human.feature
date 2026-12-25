Feature: Reporting to the human
  As the human reading one artifact per refresh
  I want a report that opens with what matters and re-emits byte-identically
  So that a git diff of committed reports is always real drift and never rendering noise

  Scenario: The report opens with the attention list
    Given a picture holding a fence breach and 2 orphans
    When the report is emitted
    Then the attention list is the first section of the report

  Scenario: The report's attention section matches the attention list answer
    Given a picture with a fence breach and an orphan
    When the report is emitted and the attention list is asked for
    Then the report's attention section lists the same items in the same order as the answer

  Scenario: The report carries the review and coverage state
    Given a picture with 8 reviewed scenarios, 1 reviewed-then-changed scenario, 2 orphans, and a contested region
    When the report is emitted
    Then the report states the reviewed set holds 8 scenarios
    And the report lists the reviewed-then-changed scenario, both orphans, and the contested region

  Scenario: The report states its inputs
    Given a picture built by a refresh
    When the report is emitted
    Then the report states the refresh time
    And the report states the sources read
    And the report states the tool version that emitted it

  @D50
  Scenario Outline: With no word of the developer's read, the report calls the reviewed set dark and counts nothing: <the journal>
    Given a picture built with <the journal>
    When the report is emitted
    Then the report states the reviewed set and the reviewed-then-changed scenarios as dark, with no count
    And the report still counts 0 orphans

    Examples:
      | the journal                                |
      | no journal                                 |
      | a journal that holds no entries            |
      | a journal gherkin-trace could not read     |
      | a journal that holds only others' words    |
      | a journal that holds only client envelopes |

  @D50
  Scenario Outline: A developer who typed but reviewed nothing has a reviewed set of 0: <what they typed>
    Given a picture built with a journal in which the developer typed <what they typed>
    When the report is emitted
    Then the report states the reviewed set holds 0 scenarios

    Examples:
      | what they typed                       |
      | a question that names a scenario      |
      | a ruling word that names no scenario  |

  @D50
  Scenario: With only others' words in the journal, the audit of the reviewed set is refused and the sidecar is dark
    Given a picture built with a journal that holds only others' words
    When the invariant check and the sidecar are asked for
    Then the invariant check refuses, since no word of the developer's was read
    And the sidecar states the reviewed set as dark
    And the refresh notes say that no word of the developer's was found
    And the dilution timeline of a scenario says that nobody can tell whether it is watched
    And the attention list says that fence pressure cannot be told

  @D50
  Scenario: A scenario the fence alone makes reviewed is still listed under a dark reviewed set
    Given a picture built with no journal, whose fence sanctions a change to "Orders settle end to end"
    When the report is emitted
    Then the report states the reviewed set as dark with 1 scenario known from the out-of-scope list
    And the report lists "Orders settle end to end" under the reviewed set

  @D50
  Scenario: A scenario the fence alone made reviewed, changed since, is still listed under a dark reviewed-then-changed count
    Given a picture built with no journal, where "Orders settle end to end" was changed in a way its sanction does not cover
    When the report is emitted
    Then the report states the reviewed-then-changed scenarios as dark with 1 known from the out-of-scope list
    And the report lists "Orders settle end to end" under the reviewed-then-changed scenarios

  @D50
  Scenario Outline: A count whose source is dark or withheld says so and gives no number: <the count>, <the reason>
    Given a picture built with <the reason>
    When the report is emitted
    Then the report states <the count> as <what it says>

    Examples:
      | the count             | the reason                                   | what it says |
      | the contested regions | no journal                                   | dark         |
      | the contested regions | a journal that holds no entries              | dark         |
      | the contested regions | discussion that has no natural break         | withheld     |
      | the closed threads    | no change history                            | dark         |

  @D50
  Scenario Outline: A deleted scenario whose review cannot be told says so: <the journal>
    Given a scenario deleted from a project with <the journal>
    When a refresh runs and the report is emitted
    Then the report lists the closed thread with its review status dark

    Examples:
      | the journal                                |
      | no journal                                 |
      | a journal that holds no entries            |
      | a journal that holds only others' words    |

  @D51
  Scenario Outline: The report names the parser that read the feature files and what is found from the project's root: <the project>
    Given a project that has <the project>
    When a refresh runs and the report is emitted
    Then the report states the version of the parser that read the feature files
    And the report says <what it says> of what is found from the project's root
    And the refresh notes <the note>

    Examples:
      | the project                                                 | what it says                                        | the note                                  |
      | the copy gherkin-trace reads with                           | that it is the one that read                        | say nothing of another parser             |
      | another copy, with the same code                            | that it is another copy with the same code          | say nothing of another parser             |
      | another copy, of the same version, with another entry file  | that it is of the same version and its code differs | say that the other copy differs           |
      | another copy, of the same version, that ships one more file | that it is of the same version and its code differs | say that the other copy differs           |
      | another copy, of version 0.13.0                             | that it is version 0.13.0 and its code differs      | say that the other copy differs           |
      | a copy that cannot be read                                  | that a copy was found that could not be read        | say that the other copy could not be read |
      | no copy                                                     | that none was found                                 | say nothing of another parser             |

  @D51
  Scenario: A picture that an older gherkin-trace built does not guess at its parser
    Given a picture that holds no record of its parser
    When the report is emitted
    Then the report says that the parser was not recorded

  @D51
  Scenario: Installing another parser changes nothing in the report before the next refresh
    Given a report emitted over a picture
    When the project gains another copy of the parser and the report is emitted again
    Then the two reports are byte-identical

  Scenario: Re-emitting over an unchanged picture is byte-identical
    Given a report emitted over a picture
    When the report is emitted again with no source changes and no new refresh
    Then the two reports are byte-identical

  Scenario: A refresh over unchanged sources changes only the stated refresh time
    Given a report emitted and committed after a refresh
    When a new refresh runs over byte-identical sources and the report is emitted
    Then the two reports differ only in the stated refresh time

  Scenario: No report comes from a failed refresh
    Given a refresh that failed partway through
    When a report is asked for
    Then no report is emitted
    And the refusal states that the last refresh failed
