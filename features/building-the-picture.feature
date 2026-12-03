Feature: Building the picture
  As the owner of a growing scenario corpus
  I want a refresh to project my feature files, binding status, and journal into one picture
  So that every trace answer stands on evidence gathered at a known moment

  Scenario: A refresh links the three sources into one picture
    Given a project with 12 scenarios across 3 feature files
    And binding status for those scenarios
    And a journal holding discussion of those scenarios
    When a refresh runs
    Then the picture links each scenario to its bindings and its journal discussion
    And the report states the refresh time and the sources read

  Scenario: Sources are read and never modified
    Given a project with 3 feature files, binding status, and a journal
    When a refresh runs
    Then every feature file, binding registry, and journal store is byte-for-byte unchanged

  Scenario: Deleting the picture and refreshing rebuilds it identically
    Given a picture built by a refresh
    When the picture is deleted and a refresh runs over unchanged sources
    Then the rebuilt picture is identical to the deleted one

  Scenario: A missing journal degrades the picture loudly
    Given a project with feature files and binding status but no journal
    When a refresh runs
    Then the picture is built from the feature files and binding status
    And the report names the journal as absent
    And the report names heat, provenance, and review status as dark

  Scenario: A journal named without treecontext installed degrades the picture loudly
    Given a project with 3 feature files, binding status, and a journal
    And treecontext is not installed beside gherkin-trace
    When a refresh runs
    Then the picture is built from the feature files and binding status
    And the report names the journal as absent and says treecontext is not installed
    And the report names heat, provenance, and review status as dark

  @D31
  Scenario: A journal written by a newer treecontext than the one installed degrades the picture loudly
    Given a project with 3 feature files and binding status
    And a journal store written by a newer treecontext than the one installed beside gherkin-trace
    When a refresh runs
    Then the picture is built from the feature files and binding status
    And the report names the journal as absent and says which treecontext install to upgrade

  Scenario: A journal named with a treecontext too old to read it degrades the picture loudly
    Given a project with 3 feature files, binding status, and a journal
    And the treecontext installed beside gherkin-trace predates its node:sqlite door
    When a refresh runs
    Then the picture is built from the feature files and binding status
    And the report names the journal as absent and says treecontext is too old
    And the report names heat, provenance, and review status as dark
    And the invariant refusal points at the refresh notes for the reason

  # gt's own attention list flags this scenario as a breach of the fence entry
  # "Writing to sources". That is a lexical match on "writer" and "source" in
  # the steps. The scenario only reads, and its Thens prove the store is
  # byte-for-byte unchanged. Owner ruling 2026-11-07: the row stays, and the
  # wording does not change to quiet the detector.
  Scenario: Journal entries not yet checkpointed into the store are read
    Given a project with 3 feature files and binding status
    And a live writer holding its newest journal entries in the write-ahead log
    When a refresh runs
    Then the picture links each scenario to its bindings and its journal discussion
    And every feature file, binding registry, and journal store is byte-for-byte unchanged
    And a query reads the sources as unchanged
    And a further entry from the live writer reads as a changed source

  Scenario: A journal store an older treecontext wrote is read and left as it was
    Given a project with 1 feature file and binding status
    And a journal store an older treecontext wrote
    When a refresh runs
    Then the picture links each scenario to its bindings and its journal discussion
    And every feature file, binding registry, and journal store is byte-for-byte unchanged

  Scenario: A read-only journal store is read
    Given a project with 3 feature files, binding status, and a journal
    And the journal store is read-only
    When a refresh runs
    Then the picture links each scenario to its bindings and its journal discussion
    And every feature file, binding registry, and journal store is byte-for-byte unchanged

  Scenario: A picture write that fails partway leaves the prior picture untouched
    Given a picture built by a refresh
    When writing a new picture fails partway through
    Then the prior picture is byte-for-byte unchanged
    And no partial picture file remains

  Scenario: The picture is one file with no write-ahead log
    Given a picture built by a refresh
    Then the picture directory holds no write-ahead log
    And the picture file is in rollback-journal mode

  Scenario: A query can never write to the picture
    Given a picture built by a refresh
    When a write is attempted through a query's handle
    Then the write is refused
    And the prior picture is byte-for-byte unchanged

  Scenario: A picture from another generation is never answered from
    Given a picture built by a refresh
    And the refresh record names another picture generation
    When the picture is queried for orphan scenarios
    Then the query is refused because the picture is being replaced

  Scenario: Missing binding status degrades the picture loudly
    Given a project with feature files and a journal but no binding status
    When a refresh runs
    Then the picture is built from the feature files and the journal
    And the report names binding status as absent
    And the report names binding signals as dark

  Scenario: A scenario the runner never saw is flagged, never blank
    Given a corpus scenario absent from the binding status source
    When a refresh runs
    Then the scenario is flagged as never run
    And the flag is distinct from an empty binding column

  Scenario: A scenario its host could not run keeps that status in the picture
    Given a corpus scenario whose binding status row reads "unmet"
    When a refresh runs
    Then the picture shows that scenario with the binding status "unmet"
    And that scenario is not flagged as never run

  @D6 @D12
  Scenario: The picture names what a scenario needs of its host beside its status
    Given a corpus scenario naming the needs "sandbox" and "windows" whose binding status row reads "unmet"
    When a refresh runs
    Then the picture shows that scenario with the binding status "unmet"
    And the picture names "sandbox" and "windows" as what that scenario needs of its host
    And the picture says nothing else of that scenario's needs
    And no other scenario in the picture names a need

  @D7
  Scenario: A need named on a feature reaches each of its scenarios and each row of its outlines
    Given a feature tagged with the need "sandbox", holding a scenario and an outline of 2 rows
    When a refresh runs
    Then the picture names "sandbox" as what each of those 3 scenarios needs of its host

  @D7
  Scenario: A tag that is nearly a need tag names no need
    Given a corpus scenario tagged "@needs:Sandbox", "@needs-sandbox", "@need:sandbox", "@needs:9lives", "@needs:sand_box" and "@needs:gpu-2"
    When a refresh runs
    Then the picture names "gpu-2", and nothing else, as what that scenario needs of its host

  Scenario: A binding status row with an unknown status fails the refresh loudly
    Given a project whose binding status holds a row with the status "exploded"
    When a refresh runs
    Then the refresh fails naming the status "exploded" and the statuses this tool reads
    And the failure names the binding status file

  @D29
  Scenario: Binding status kept in one manifest per feature directory is read whole
    Given a project with 3 scenarios in its features directory and 2 in a design directory beneath it
    And each directory holds its own binding status, written beside its feature files
    When a refresh runs with no binding status named
    Then the picture links all 5 scenarios to their binding status
    And no scenario is flagged as never run
    And the refresh names both binding status files as read

  @D30
  Scenario: Two binding status sources that disagree about a scenario fail the refresh loudly
    Given a project with 3 scenarios whose binding status is at the root
    And a second binding status source beside the feature files records one of them as "failed"
    When a refresh runs with no binding status named
    Then the refresh fails naming the scenario, both sources, and both statuses

  @D30
  Scenario: A row repeated inside one binding status source is not a disagreement
    Given a project with 3 scenarios whose binding status is at the root
    And that source records one of them twice, as "passed" and then as "failed"
    When a refresh runs with no binding status named
    Then the picture shows that scenario with the status "failed" and the other 2 as "passed"

  Scenario: Binding status files inside installed packages and hidden directories are never read
    Given a project whose features directory is its root, with 3 scenarios and their binding status
    And files named like a binding status source inside its installed packages, its repository data, and its picture directory
    When a refresh runs with no binding status named
    Then the picture links all 3 scenarios to their binding status
    And the refresh names one binding status file as read

  Scenario: Several binding status sources are named from the command line
    Given a project with 3 scenarios in its features directory and 2 in a design directory beneath it
    And each directory holds its own binding status, written beside its feature files
    When a refresh runs from the command line naming both binding status files and one that does not exist
    Then the command line reports both files as read and the third as not there

  Scenario: Two binding status sources that agree about a scenario are both read
    Given a project with 3 scenarios whose binding status is at the root
    And a second binding status source beside the feature files records one of them as "passed"
    When a refresh runs with no binding status named
    Then the picture links all 3 scenarios to their binding status

  Scenario: Binding status sources outside the project read as unchanged when nothing changed
    Given a project with 3 scenarios whose two binding status sources are named, one of them outside the project
    When a refresh runs naming both
    Then a query naming both reads the sources as unchanged

  Scenario: A change to any binding status source makes the picture's answers stale
    Given a project with 3 scenarios in its features directory and 2 in a design directory beneath it
    And each directory holds its own binding status, written beside its feature files
    When a refresh runs with no binding status named
    Then a query reads the binding status sources as unchanged
    And after the features directory's own binding status is rewritten, a query reads the sources as changed

  Scenario: Binding status sources named explicitly replace the ones found
    Given a project with 3 scenarios in its features directory and 2 in a design directory beneath it
    And each directory holds its own binding status, written beside its feature files
    When a refresh runs naming only the design directory's binding status
    Then the 2 design scenarios are linked to their binding status
    And the other 3 scenarios are flagged as never run

  Scenario: A named binding status source that is not there is reported, never dropped in silence
    Given a project with 3 scenarios whose binding status is at the root
    When a refresh runs naming that source and one that does not exist
    Then the picture links all 3 scenarios to their binding status
    And the refresh notes the named source that is not there

  Scenario: A binding status source that declares its format is read
    Given a project with 6 scenarios whose binding status opens with its format declaration
    When a refresh runs
    Then the picture links all 6 scenarios to their binding status
    And the declaration adds no scenario and no unmatched row

  Scenario: A binding status source declaring an unknown format fails the refresh loudly
    Given a project whose binding status declares a format this tool does not read
    When a refresh runs
    Then the refresh fails naming the declared format and the format this tool reads
    And the failure names the binding status file

  Scenario: A declared binding status source is joined from its own location
    Given a project whose declared binding status lives in a subdirectory with rows relative to that subdirectory
    When a refresh runs
    Then the picture links all 4 scenarios to their binding status

  Scenario: Missing feature files refuse a refresh
    Given a project with a journal but no feature files
    When a refresh runs
    Then no picture is built
    And the refusal states that feature files are required

  Scenario: An empty corpus is a true stated state
    Given a features directory containing no scenarios
    When a refresh runs
    Then the picture holds zero scenarios
    And the report states zero scenarios with the refresh time

  Scenario: An unparseable feature file becomes a named exception
    Given 3 feature files of which one fails to parse
    When a refresh runs
    Then the picture is built from the 2 files that parse
    And the report names the failing file with its parse error
    And the report states that the failing file's scenarios are absent from the picture

  Scenario: A huge corpus refreshes without size policing
    Given a project with 5000 scenarios
    When a refresh runs
    Then the picture holds all 5000 scenarios
    And the report carries no size warning

  Scenario: A crashed refresh leaves the picture marked broken
    Given a refresh that failed partway through
    When the picture is queried for orphan scenarios
    Then the query is refused
    And the refusal states that the last refresh failed and that a successful refresh restores answers

  Scenario: A second refresh during a running refresh is refused
    Given a refresh that is still running
    When a second refresh is started
    Then the second refresh is refused
    And the refusal names the refresh already running

  Scenario: A query before the first refresh is refused with directions
    Given a project where no refresh has ever run
    When the picture is queried for orphan scenarios
    Then the query is refused
    And the refusal states that no picture exists yet and that a refresh builds one

  Scenario Outline: A request to <request> is refused naming its owner
    Given a picture built by a refresh
    When the tool is asked to <request>
    Then the request is refused
    And the refusal states that <owner>

    Examples:
      | request                              | owner                                                       |
      | edit a feature file to fix an orphan | feature edits belong to the normal BDD flow                 |
      | write a note into the journal        | journal writes belong to treecontext                        |
      | mark a scenario as reviewed          | review status is mined from ruling evidence and never set   |
