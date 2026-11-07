Feature: Answering scripts
  As a CI step that cannot read prose
  I want success, failure, and refusal distinguished by exit code
  So that a pipeline gates on gt without parsing stderr

  Scenario: A refresh that builds the picture exits zero
    Given a project with feature files, binding status, and a journal
    When a refresh runs from the command line
    Then the exit code is 0

  Scenario: A degraded refresh is still an answer and exits zero
    Given a project with feature files but no journal and no binding status
    When a refresh runs from the command line
    Then the exit code is 0
    And the printed summary names the absent sources

  Scenario: A refusal exits two and touches nothing
    Given a project with a journal but no feature files
    When a refresh runs from the command line
    Then the exit code is 2
    And the refusal is printed on stderr
    And no picture directory exists

  Scenario: A refresh that fails partway exits one
    Given a project whose journal store is not a database
    When a refresh runs from the command line
    Then the exit code is 1
    And the failure is printed on stderr
    And the picture on disk is marked broken

  Scenario: A query on a broken picture is a refusal and exits two
    Given a project whose last refresh failed partway
    When the attention list is asked for from the command line
    Then the exit code is 2
    And the refusal is printed on stderr

  Scenario: Queries and the report answer zero over a healthy picture
    Given a project with feature files, binding status, and a journal
    And a refresh has run from the command line
    When the attention list and the report are asked for from the command line
    Then both exit codes are 0
    And both answers arrive on stdout with a clean stderr

  Scenario: A usage error is a refusal, never a failure
    Given a project with feature files, binding status, and a journal
    When an unknown command and a query missing its argument are tried
    Then both exit codes are 2
    And no picture directory exists

  Scenario: Asking for help never runs a refresh
    Given a project with feature files, binding status, and a journal
    When help is asked for alongside a refresh command
    Then the exit code is 0
    And the usage is printed
    And no picture directory exists

  Scenario Outline: Node <version> answers the version with exit code <code>
    Given a project with feature files but no journal and no binding status
    When the version is asked for under Node <version>
    Then the exit code is <code>

    Examples:
      | version | code |
      | 22.17.0 | 2    |
      | 24.9.0  | 2    |
      | 24.15.9 | 2    |
      | 24.16.0 | 0    |
      | 24.16.1 | 0    |
      | 25.0.0  | 0    |
      | 100.0.0 | 0    |

  Scenario: A Node below the floor is told the floor and nothing is touched
    Given a project with feature files but no journal and no binding status
    When a refresh is asked for under Node 22.17.0
    Then the exit code is 2
    And the refusal is printed on stderr
    And the refusal names the Node floor
    And no picture directory exists

  Scenario Outline: A picture file that is <damage> is a refusal a refresh recovers from
    Given a project with feature files, binding status, and a journal
    And a refresh has run from the command line
    And the picture file is <damage>
    When the attention list is asked for from the command line
    Then the exit code is 2
    And the refusal is printed on stderr
    And the refusal says what a refresh restores
    And a refresh then restores answers

    Examples:
      | damage         |
      | damaged        |
      | damaged inside |
      | empty          |
      | missing        |

  Scenario: An error that is not damage to the picture is never reported as damage
    Given a project with feature files but no journal and no binding status
    When a programming error reaches the picture's damage check
    Then it stays the error it was

  Scenario: The report on a picture damaged inside is a refusal
    Given a project with feature files, binding status, and a journal
    And a refresh has run from the command line
    And the picture file is damaged inside
    When the report is asked for from the command line
    Then the exit code is 2
    And the refusal is printed on stderr
    And the refusal says what a refresh restores

  Scenario: A reader that stops early is not a failure
    Given a project with feature files, binding status, and a journal
    And a refresh has run from the command line
    When the report is asked for by a reader that has already gone
    Then the exit code is 0

  Scenario: A reader that stops early does not turn a refusal into an answer
    Given a project whose last refresh failed partway
    When the attention list is asked for with every reader already gone
    Then the exit code is 2

  Scenario: A refresh with every reader gone still builds the picture
    Given a project with feature files, binding status, and a journal
    When a refresh runs from the command line with every reader already gone
    Then the exit code is 0
    And the picture on disk is whole

  Scenario: A reader that stops early does not turn a failure into a refusal
    Given a project whose journal store is not a database
    When a refresh runs from the command line with every reader already gone
    Then the exit code is 1

  Scenario: A refresh leaves no journal snapshot behind
    Given a project with feature files, binding status, and a journal
    When a refresh runs from the command line with its own temp directory
    Then the exit code is 0
    And the temp directory holds no journal snapshot

  Scenario: A failed refresh leaves no journal snapshot behind
    Given a project whose journal store is not a database
    When a refresh runs from the command line with its own temp directory
    Then the exit code is 1
    And the temp directory holds no journal snapshot

  Scenario: A refresh removes what an interrupted refresh left behind
    Given a project with feature files, binding status, and a journal
    And an interrupted refresh left a journal snapshot and a partial picture
    And a running refresh holds its own journal snapshot
    When a refresh runs from the command line with its own temp directory
    Then the exit code is 0
    And the interrupted refresh's leftovers are gone
    And the running refresh's snapshot is untouched

  Scenario: A closed pipe reported as end of file is a reader that stopped early
    Given a project with feature files, binding status, and a journal
    And a refresh has run from the command line
    When the report is asked for and the write fails with "EOF"
    Then the exit code is 0

  Scenario: An answer that cannot be written is a failure
    Given a project with feature files, binding status, and a journal
    And a refresh has run from the command line
    When the report is asked for and the write fails with "ENOSPC"
    Then the exit code is 1
