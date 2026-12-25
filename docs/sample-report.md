# gherkin-trace report

## Attention

1. [breach] "Journal entries not yet checkpointed into the store are read" (features/building-the-picture.feature)
   evidence: {"fence":"Writing to sources","predates":false,"scenario":"Journal entries not yet checkpointed into the store are read","score":1}
   - also possible fence breach: {"fence":"Auto-refresh on query","predates":false,"scenario":"Journal entries not yet checkpointed into the store are read","score":0.667}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
2. [possible-breach] "A query on a broken picture is a refusal and exits two" (features/answering-scripts.feature)
   evidence: {"fence":"Auto-refresh on query","predates":false,"scenario":"A query on a broken picture is a refusal and exits two","score":0.667}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
3. [possible-breach] "Queries and the report answer zero over a healthy picture" (features/answering-scripts.feature)
   evidence: {"fence":"Auto-refresh on query","predates":false,"scenario":"Queries and the report answer zero over a healthy picture","score":0.667}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
4. [possible-breach] "A binding status source declaring an unknown format fails the refresh loudly" (features/building-the-picture.feature)
   evidence: {"fence":"Hand-declared status of any kind","predates":false,"scenario":"A binding status source declaring an unknown format fails the refresh loudly","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
5. [possible-breach] "A binding status source that declares its format is read" (features/building-the-picture.feature)
   evidence: {"fence":"Hand-declared status of any kind","predates":false,"scenario":"A binding status source that declares its format is read","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
6. [possible-breach] "A change to any binding status source makes the picture's answers stale" (features/building-the-picture.feature)
   evidence: {"fence":"Auto-refresh on query","predates":false,"scenario":"A change to any binding status source makes the picture's answers stale","score":0.667}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
7. [possible-breach] "A crashed refresh leaves the picture marked broken" (features/building-the-picture.feature)
   evidence: {"fence":"Auto-refresh on query","predates":false,"scenario":"A crashed refresh leaves the picture marked broken","score":0.667}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
8. [possible-breach] "A declared binding status source is joined from its own location" (features/building-the-picture.feature)
   evidence: {"fence":"Hand-declared status of any kind","predates":false,"scenario":"A declared binding status source is joined from its own location","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
9. [possible-breach] "A picture from another generation is never answered from" (features/building-the-picture.feature)
   evidence: {"fence":"Auto-refresh on query","predates":false,"scenario":"A picture from another generation is never answered from","score":0.667}
   - also possible fence breach: {"fence":"Mixed-generation pictures","predates":false,"scenario":"A picture from another generation is never answered from","score":0.667}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
10. [possible-breach] "A query can never write to the picture" (features/building-the-picture.feature)
   evidence: {"fence":"Auto-refresh on query","predates":false,"scenario":"A query can never write to the picture","score":0.667}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
11. [possible-breach] "Binding status sources outside the project read as unchanged when nothing changed" (features/building-the-picture.feature)
   evidence: {"fence":"Auto-refresh on query","predates":false,"scenario":"Binding status sources outside the project read as unchanged when nothing changed","score":0.667}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
12. [possible-breach] "A quarantined design tier is a parse problem, never tier absence" (features/collapsing-corpus-conditions.feature)
   evidence: {"fence":"Truncating exception lists","predates":false,"scenario":"A quarantined design tier is a parse problem, never tier absence","score":0.667}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
13. [possible-breach] "Corpus-wide provenance saturation is one condition, not hundreds of notes" (features/collapsing-corpus-conditions.feature)
   evidence: {"fence":"Manufactured silence, in every form","predates":false,"scenario":"Corpus-wide provenance saturation is one condition, not hundreds of notes","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
14. [possible-breach] "A failing scenario tagged out of its host is sighted without waiting for a pass" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"A failing scenario tagged out of its host is sighted without waiting for a pass","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
15. [possible-breach] "A failing span inside a shallow clone is read though its commits share the boundary commit's second" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"A failing span inside a shallow clone is read though its commits share the boundary commit's second","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
16. [possible-breach] "A need committed after a failing run, and dated before the pass that preceded it, is a failure tagged out" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"A need committed after a failing run, and dated before the pass that preceded it, is a failure tagged out","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
17. [possible-breach] "A need taken off a scenario and put back after it failed is a failure tagged out, though the runs since are read as the host's doing" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"A need taken off a scenario and put back after it failed is a failure tagged out, though the runs since are read as the host's doing","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
18. [possible-breach] "A need that arrives in the very commit that records the first run its host could not make is a failure tagged out" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"A need that arrives in the very commit that records the first run its host could not make is a failure tagged out","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
19. [possible-breach] "A sanctioned edit to a scenario a journal ruling reviewed is voiced by its confirmation, not as a quiet edit" (features/dilution.feature)
   evidence: {"fence":"Agent-voice fence pressure","predates":false,"scenario":"A sanctioned edit to a scenario a journal ruling reviewed is voiced by its confirmation, not as a quiet edit","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
20. [possible-breach] "A scenario with no run recorded before its host could not run it is not read as tagged out: it has named its need since its first commit, and the history is whole [1]" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"A scenario with no run recorded before its host could not run it is not read as tagged out: it has named its need since its first commit, and the history is whole [1]","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
21. [possible-breach] "A second need that arrives on a scenario whose host had stopped meeting its first is not a failure tagged out" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"A second need that arrives on a scenario whose host had stopped meeting its first is not a failure tagged out","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
22. [possible-breach] "An outline's own timeline reads a run as its rows do" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"An outline's own timeline reads a run as its rows do","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
23. [possible-breach] "Of two needs that arrived, each is tested by the runs around its own commit" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"Of two needs that arrived, each is tested by the runs around its own commit","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
24. [possible-breach] "Runs of an outline that recorded different rows, committed in the same second, keep their order" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"Runs of an outline that recorded different rows, committed in the same second, keep their order","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
25. [possible-breach] "Two needs that arrived on a scenario that was not passing are each sighted, by the runs around its own commit" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"Two needs that arrived on a scenario that was not passing are each sighted, by the runs around its own commit","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
26. [possible-breach] "Two runs of an outline committed in the same second are two runs" (features/dilution.feature)
   evidence: {"fence":"Pre-first-review watching","predates":false,"scenario":"Two runs of an outline committed in the same second are two runs","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
27. [possible-breach] "A scenario the fence alone made reviewed, changed since, is still listed under a dark reviewed-then-changed count" (features/reporting-to-the-human.feature)
   evidence: {"fence":"Mining fence rulings from the journal","predates":false,"scenario":"A scenario the fence alone made reviewed, changed since, is still listed under a dark reviewed-then-changed count","score":0.6}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
28. [possible-breach] "A scenario the fence alone makes reviewed is still listed under a dark reviewed set" (features/reporting-to-the-human.feature)
   evidence: {"fence":"Mining fence rulings from the journal","predates":false,"scenario":"A scenario the fence alone makes reviewed is still listed under a dark reviewed set","score":0.6}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
29. [possible-breach] "With only others' words in the journal, the audit of the reviewed set is refused and the sidecar is dark" (features/reporting-to-the-human.feature)
   evidence: {"fence":"Agent-voice fence pressure","predates":false,"scenario":"With only others' words in the journal, the audit of the reviewed set is refused and the sidecar is dark","score":0.5}
   - also possible fence breach: {"fence":"Pre-first-review watching","predates":false,"scenario":"With only others' words in the journal, the audit of the reviewed set is refused and the sidecar is dark","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
30. [possible-breach] "A harness notification never rings the reconsider bell" (features/respecting-the-fence.feature)
   evidence: {"fence":"Agent-voice fence pressure","predates":false,"scenario":"A harness notification never rings the reconsider bell","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
31. [possible-breach] "A ticket written for a worker never rings the reconsider bell" (features/respecting-the-fence.feature)
   evidence: {"fence":"Agent-voice fence pressure","predates":false,"scenario":"A ticket written for a worker never rings the reconsider bell","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
32. [possible-breach] "An arguable match reads as a breach candidate" (features/respecting-the-fence.feature)
   evidence: {"fence":"Agent-voice fence pressure","predates":false,"scenario":"An arguable match reads as a breach candidate","score":0.5}
   - also unconsumed sanction: {"directions":["rewords"],"entryDate":"2026-08-11","line":129,"statement":"a ratified change never landed — the sanction stands unconsumed"}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
33. [possible-breach] "Words the developer pasted ring the reconsider bell" (features/respecting-the-fence.feature)
   evidence: {"fence":"Agent-voice fence pressure","predates":false,"scenario":"Words the developer pasted ring the reconsider bell","score":0.5}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
34. [possible-breach] "Reviewed status comes from mined ruling evidence" (features/review-provenance.feature)
   evidence: {"fence":"Mining fence rulings from the journal","predates":false,"scenario":"Reviewed status comes from mined ruling evidence","score":0.6}
   - also unrefined intent: {"statement":"declared intent no design scenario refines"}
35. [orphan] "No spark rides on any row" (features/design/sidecar-blob.feature)
   evidence: {"statement":"design scenario with no traced intent"}
36. [orphan] "The blob is a v1 pane blob with every required field" (features/design/sidecar-blob.feature)
   evidence: {"statement":"design scenario with no traced intent"}
37. [orphan] "The blob matches the golden fixture's shape" (features/design/sidecar-blob.feature)
   evidence: {"statement":"design scenario with no traced intent"}
38. [unrefined] "A Node below the floor is told the floor and nothing is touched" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
39. [unrefined] "A closed pipe reported as end of file is a reader that stopped early" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
40. [unrefined] "A degraded refresh is still an answer and exits zero" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
41. [unrefined] "A failed refresh leaves no journal snapshot behind" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
42. [unrefined] "A picture file that is damaged inside is a refusal a refresh recovers from [2]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
43. [unrefined] "A picture file that is damaged is a refusal a refresh recovers from [1]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
44. [unrefined] "A picture file that is empty is a refusal a refresh recovers from [3]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
45. [unrefined] "A picture file that is missing is a refusal a refresh recovers from [4]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
46. [unrefined] "A reader that stops early does not turn a failure into a refusal" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
47. [unrefined] "A reader that stops early does not turn a refusal into an answer" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
48. [unrefined] "A reader that stops early is not a failure" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
49. [unrefined] "A refresh leaves no journal snapshot behind" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
50. [unrefined] "A refresh removes what an interrupted refresh left behind" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
51. [unrefined] "A refresh that builds the picture exits zero" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
52. [unrefined] "A refresh that fails partway exits one" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
53. [unrefined] "A refresh with every reader gone still builds the picture" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
54. [unrefined] "A refusal exits two and touches nothing" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
55. [unrefined] "A usage error is a refusal, never a failure" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
56. [unrefined] "An answer that cannot be written is a failure" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
57. [unrefined] "An error that is not damage to the picture is never reported as damage" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
58. [unrefined] "Asking for help never runs a refresh" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
59. [unrefined] "Node 100.0.0 answers the version with exit code 0 [7]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
60. [unrefined] "Node 22.17.0 answers the version with exit code 2 [1]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
61. [unrefined] "Node 24.15.9 answers the version with exit code 2 [3]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
62. [unrefined] "Node 24.16.0 answers the version with exit code 0 [4]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
63. [unrefined] "Node 24.16.1 answers the version with exit code 0 [5]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
64. [unrefined] "Node 24.9.0 answers the version with exit code 2 [2]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
65. [unrefined] "Node 25.0.0 answers the version with exit code 0 [6]" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
66. [unrefined] "The report on a picture damaged inside is a refusal" (features/answering-scripts.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
67. [unrefined] "A binding status row with an unknown status fails the refresh loudly" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
68. [unrefined] "A huge corpus refreshes without size policing" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
69. [unrefined] "A journal named with a treecontext too old to read it degrades the picture loudly" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
70. [unrefined] "A journal named without treecontext installed degrades the picture loudly" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
71. [unrefined] "A journal store an older treecontext wrote is read and left as it was" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
72. [unrefined] "A journal written by a newer treecontext than the one installed degrades the picture loudly" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
73. [unrefined] "A missing journal degrades the picture loudly" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
74. [unrefined] "A named binding status source that is not there is reported, never dropped in silence" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
75. [unrefined] "A need named on a feature reaches each of its scenarios and each row of its outlines" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
76. [unrefined] "A picture write that fails partway leaves the prior picture untouched" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
77. [unrefined] "A query before the first refresh is refused with directions" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
78. [unrefined] "A read-only journal store is read" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
79. [unrefined] "A refresh links the three sources into one picture" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
80. [unrefined] "A request to edit a feature file to fix an orphan is refused naming its owner [1]" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
81. [unrefined] "A request to mark a scenario as reviewed is refused naming its owner [3]" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
82. [unrefined] "A request to write a note into the journal is refused naming its owner [2]" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
83. [unrefined] "A row repeated inside one binding status source is not a disagreement" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
84. [unrefined] "A scenario its host could not run keeps that status in the picture" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
85. [unrefined] "A scenario the runner never saw is flagged, never blank" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
86. [unrefined] "A second refresh during a running refresh is refused" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
87. [unrefined] "A tag that is nearly a need tag names no need" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
88. [unrefined] "An empty corpus is a true stated state" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
89. [unrefined] "An unparseable feature file becomes a named exception" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
90. [unrefined] "Binding status files inside installed packages and hidden directories are never read" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
91. [unrefined] "Binding status kept in one manifest per feature directory is read whole" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
92. [unrefined] "Binding status sources named explicitly replace the ones found" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
93. [unrefined] "Deleting the picture and refreshing rebuilds it identically" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
94. [unrefined] "Missing binding status degrades the picture loudly" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
95. [unrefined] "Missing feature files refuse a refresh" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
96. [unrefined] "Several binding status sources are named from the command line" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
97. [unrefined] "Sources are read and never modified" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
98. [unrefined] "The picture is one file with no write-ahead log" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
99. [unrefined] "The picture names what a scenario needs of its host beside its status" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
100. [unrefined] "Two binding status sources that agree about a scenario are both read" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
101. [unrefined] "Two binding status sources that disagree about a scenario fail the refresh loudly" (features/building-the-picture.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
102. [unrefined] "A corpus with a design tier keeps per-scenario refinement ranking" (features/collapsing-corpus-conditions.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
103. [unrefined] "A corpus with no design tier is one fact, not a flood" (features/collapsing-corpus-conditions.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
104. [unrefined] "A fourth saturated title crosses into collapse" (features/collapsing-corpus-conditions.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
105. [unrefined] "Mass quarantine is rolled up by cause" (features/collapsing-corpus-conditions.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
106. [unrefined] "The report states corpus conditions in their own census" (features/collapsing-corpus-conditions.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
107. [unrefined] "Three quarantined files stay itemized" (features/collapsing-corpus-conditions.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
108. [unrefined] "Three saturated titles stay itemized" (features/collapsing-corpus-conditions.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
109. [unrefined] "A flat distribution withholds heat classification" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
110. [unrefined] "A region is presented in terms a reader can recognize" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
111. [unrefined] "An uncaptured region is presented from its discussion alone" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
112. [unrefined] "Discussion outliving the last spec change reads as contested" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
113. [unrefined] "Heavy discussion ended by a spec change reads as settled" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
114. [unrefined] "Heavy discussion with no scenarios reads as uncaptured" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
115. [unrefined] "Heavy is cut at the natural break in discussion density" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
116. [unrefined] "Little discussion and little spec reads as unexamined" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
117. [unrefined] "Little discussion around a lapsed review never reads as quiet" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
118. [unrefined] "Little discussion around a stable reviewed spec reads as quiet" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
119. [unrefined] "Tickets written for workers still count as discussion" (features/conversation-heat.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
120. [unrefined] "A backdated edit committed after the spending run is not covered by the spent sanction" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
121. [unrefined] "A backdated edit is placed where it was committed" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
122. [unrefined] "A boundary of truncated history that hides when a need arrived is stated, and nothing is guessed: the scenario was failing at the boundary [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
123. [unrefined] "A boundary of truncated history that hides when a need arrived is stated, and nothing is guessed: the scenario was passing at the boundary [3]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
124. [unrefined] "A boundary of truncated history that hides when a need arrived is stated, and nothing is guessed: the scenario was skipped at the boundary [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
125. [unrefined] "A clean scenario still receives its full timeline" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
126. [unrefined] "A commit that drops an assertion and gives a need is covered when two entries sanction both, and both are spent" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
127. [unrefined] "A confirmation is not retired by a run the host could not make" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
128. [unrefined] "A confirmation never outranks a contested region" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
129. [unrefined] "A confirmation retires at a later run that shares the spending run's second" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
130. [unrefined] "A confirmation retires at the scenario's next recorded verdict" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
131. [unrefined] "A declared edit carries pointers to its discussion" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
132. [unrefined] "A declared edit outranks a never-run scenario" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
133. [unrefined] "A deletion confirmation lives through the run recorded in the very commit of the deletion" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
134. [unrefined] "A deletion confirmation retires at a later run in another manifest, though that run is backdated" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
135. [unrefined] "A deletion confirmation retires at a run recorded in the deletion's own second, after it" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
136. [unrefined] "A deletion confirmation retires at the corpus's next recorded run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
137. [unrefined] "A deletion confirmation that lived through its own commit's run retires at the next recorded run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
138. [unrefined] "A failure before the host could not run the scenario stays in the span" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
139. [unrefined] "A failure tagged out is sighted only while every run since the need shows its host could not run it: it failing, then that its host could not run it [4]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
140. [unrefined] "A failure tagged out is sighted only while every run since the need shows its host could not run it: that its host could not run it, then it failing [3]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
141. [unrefined] "A failure tagged out is sighted only while every run since the need shows its host could not run it: that its host could not run it, then it passing [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
142. [unrefined] "A failure tagged out is sighted only while every run since the need shows its host could not run it: that its host could not run it, twice [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
143. [unrefined] "A growing assertion count is never a mass signal" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
144. [unrefined] "A history whose commits all carry one second still shows an edit coupled to the flip" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
145. [unrefined] "A need changed in the very commit that records a run is the scenario's need at that run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
146. [unrefined] "A need committed after the last passing run, and dated before it, is after it" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
147. [unrefined] "A need committed in the same second as the last passing run, and after it, is after it" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
148. [unrefined] "A need riding with a dropped assertion is not covered by a sanction for the drop" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
149. [unrefined] "A need swapped for another is a changed need" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
150. [unrefined] "A need taken off and put back with no run between, on a scenario its host had stopped meeting, is not a failure tagged out" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
151. [unrefined] "A need that arrives against a live sanction on a failing scenario is a violation and a failure tagged out" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
152. [unrefined] "A need that arrives and leaves around a failure couples to the return to green" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
153. [unrefined] "A need that arrives in a span the host could not run couples to the return to green, and so does an edit beside it" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
154. [unrefined] "A need that arrives in what a truncated history shows is tested by the run its boundary holds" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
155. [unrefined] "A need that arrives in what a truncated history shows, on a scenario its boundary shows passing, raises no such note" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
156. [unrefined] "A need that arrives on a reviewed scenario is a change after review [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
157. [unrefined] "A need that arrives under a sanction for rewords is confirmed as landed" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
158. [unrefined] "A need that arrives with journal discussion of the change is a declared edit" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
159. [unrefined] "A need that changes on a reviewed scenario is a change after review [3]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
160. [unrefined] "A need that leaves a failing scenario is not read as tagging it out" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
161. [unrefined] "A need that leaves a reviewed scenario is a change after review [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
162. [unrefined] "A need that leaves is covered only by a sanction for rewords: an entry sanctioning adds [3]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
163. [unrefined] "A need that leaves is covered only by a sanction for rewords: an entry sanctioning drops [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
164. [unrefined] "A need that leaves is covered only by a sanction for rewords: an entry sanctioning rewords [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
165. [unrefined] "A need that left and came back is compared with the needs at the last passing run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
166. [unrefined] "A pass recorded under a former title is the last passing run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
167. [unrefined] "A passing run recorded in the very commit of a sanctioned edit spends the sanction" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
168. [unrefined] "A passing scenario that gains a need is not read as a failure tagged out" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
169. [unrefined] "A project in a subdirectory of a shallow clone knows its history is truncated" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
170. [unrefined] "A project in a subdirectory of its repository reads its recorded runs" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
171. [unrefined] "A project in a subdirectory of its repository reads the earlier versions of its fence" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
172. [unrefined] "A quiet edit is flagged as changed without traced discussion" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
173. [unrefined] "A rename that a ruling healed and that moved only the needs records the move as a change" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
174. [unrefined] "A retitle in a shedding commit does not restart the series" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
175. [unrefined] "A retitle that also gives a need keeps the scenario's identity, and the need is a change" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
176. [unrefined] "A reviewed scenario deleted without sanction is a quiet removal" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
177. [unrefined] "A row under a former title that another scenario holds is matched once, so a row that names no scenario is counted" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
178. [unrefined] "A row under a scenario's former title is not its status once another scenario holds that title" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
179. [unrefined] "A row under the former title in the very commit of the retitle is not the retitled scenario's run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
180. [unrefined] "A run its host could not make is listed with what the scenario needed at that run, not what it needs now" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
181. [unrefined] "A run its host could not make is no evidence for a scenario that needed the same when it last passed" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
182. [unrefined] "A run its host could not make, of a scenario that names no need, is not green and names no need" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
183. [unrefined] "A run read as the host's doing ends no failing span" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
184. [unrefined] "A run read as the host's doing spends no sanction" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
185. [unrefined] "A run recorded in the commit that creates a scenario under a retitled scenario's former title is the new scenario's" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
186. [unrefined] "A run recorded under a scenario's former title after the retitle is not that scenario's run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
187. [unrefined] "A run recorded under a title before the scenario took it is not that scenario's run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
188. [unrefined] "A run the host could not make does not hide assertions shed before it" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
189. [unrefined] "A run the host could not make never spends a sanction" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
190. [unrefined] "A sanction entry is itself review provenance" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
191. [unrefined] "A sanction entry whose direction is a word for needs covers nothing" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
192. [unrefined] "A sanction entry without a direction is malformed" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
193. [unrefined] "A sanction for rewords does not silence a failing scenario tagged out: reviewed by a journal ruling [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
194. [unrefined] "A sanction for rewords does not silence a failing scenario tagged out: reviewed by the fence entry alone [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
195. [unrefined] "A sanction violation ranks with breaches" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
196. [unrefined] "A sanctioned deletion is spent at the thread end" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
197. [unrefined] "A sanctioned drop is not reported as shed assertions because an earlier sanctioned edit shares its second" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
198. [unrefined] "A sanctioned edit and a passing run in one second are read in the order they were committed: the run after [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
199. [unrefined] "A sanctioned edit and a passing run in one second are read in the order they were committed: the run before [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
200. [unrefined] "A sanctioned in-direction edit consumes its entry as a confirmation" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
201. [unrefined] "A scenario created again under a deleted scenario's title keeps the title's earlier runs after it is retitled itself" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
202. [unrefined] "A scenario created under a title that a retitled scenario held is not coupled to that scenario's failure" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
203. [unrefined] "A scenario created under a title that a retitled scenario held is not tagged out by that scenario's failure" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
204. [unrefined] "A scenario created under a title that a retitled scenario held, and later retitled itself, still reads no run from before it was created" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
205. [unrefined] "A scenario created under a title that a retitled scenario held, and retitled twice itself, is still not tagged out by that scenario's failure" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
206. [unrefined] "A scenario created under a title that another scenario held between two retitles is not tagged out by that scenario's failure" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
207. [unrefined] "A scenario created under a title whose last holder came to it by a retitle and was deleted reads no further back than that holder did" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
208. [unrefined] "A scenario created under a title whose last holder left it, came back to it and was deleted reads no further back than that holder's return" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
209. [unrefined] "A scenario created under a title whose last holder was deleted continues that holder, though a retitled scenario held the title before both" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
210. [unrefined] "A scenario deleted after a failure and created again under its title keeps the title's earlier runs" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
211. [unrefined] "A scenario that failed under its former title, was retitled, reworded and then passed is sighted" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
212. [unrefined] "A scenario that failed, was moved to another file as it was, reworded and then passed is sighted" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
213. [unrefined] "A scenario that has never passed is not read as the host's doing" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
214. [unrefined] "A scenario that was passing when the need arrived is not read as tagged out by a failure after it" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
215. [unrefined] "A scenario that was skipped when it was tagged out is not said to have failed" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
216. [unrefined] "A scenario whose need never left is not sighted when its host stops meeting it after a failure" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
217. [unrefined] "A scenario with no run recorded before its host could not run it is not read as tagged out: its need arrived before any run, and the history is readable only from that commit [4]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
218. [unrefined] "A scenario with no run recorded before its host could not run it is not read as tagged out: its need arrived before any run, and the history is readable only from the commit before [3]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
219. [unrefined] "A scenario with no run recorded before its host could not run it is not read as tagged out: its need arrived before any run, and the history is whole [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
220. [unrefined] "A scenario's recorded runs are read from whichever manifest holds its rows" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
221. [unrefined] "A scenario's verdicts read from two manifests are read in the order they were committed, though the runs are backdated" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
222. [unrefined] "A second edit made after the spending run, in the sanctioned edit's own second, is not covered: reviewed by a journal ruling [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
223. [unrefined] "A second edit made after the spending run, in the sanctioned edit's own second, is not covered: reviewed by the fence entry alone [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
224. [unrefined] "A second need is tested by the last run before it, though that run is one the host could not make" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
225. [unrefined] "A second sanctioned edit in the very commit of the spending run is covered" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
226. [unrefined] "A span crossing truncated history is never guessed" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
227. [unrefined] "A spent sanction covers nothing further" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
228. [unrefined] "A timeline asked for an unknown title is a refusal" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
229. [unrefined] "A truncated history that holds no run after its boundary states nothing about a failure tagged out" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
230. [unrefined] "A version of the feature file that could not be read in a commit between the two runs leaves the needs in doubt [3]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
231. [unrefined] "A version of the feature file that could not be read in the commit of the passing run leaves the needs in doubt [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
232. [unrefined] "A version of the feature file that could not be read in the commit of the run its host could not make leaves the needs in doubt [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
233. [unrefined] "A version of the feature file that could not be read only after the run its host could not make leaves no doubt [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
234. [unrefined] "A version of the feature file that could not be read only before the commit of the passing run leaves no doubt [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
235. [unrefined] "A version that could not be read of the file a scenario was in before it moved leaves the needs in doubt" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
236. [unrefined] "After a rename that a ruling healed, the needs are those the scenario carried across it: the need "sandbox" [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
237. [unrefined] "After a rename that a ruling healed, the needs are those the scenario carried across it: the need "windows" [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
238. [unrefined] "After a retitle that gave a need, a run the host could not make is read against the needs at the pass before the retitle" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
239. [unrefined] "An edit against a live sanction's direction, made before the run that spends it, is a violation" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
240. [unrefined] "An edit committed before the failure, in the same second, does not couple to the flip" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
241. [unrefined] "An edit covered by one of several live sanctions confirms exactly once" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
242. [unrefined] "An edit in the very commit of the last passing run before a failure does not couple to the flip" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
243. [unrefined] "An edit in the very commit of the run that returns to green couples to the flip" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
244. [unrefined] "An edit outside every live sanction's direction is a violation" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
245. [unrefined] "An edit while the host could not run the scenario couples to the return to green" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
246. [unrefined] "An outline its host could not run is not recorded as failing" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
247. [unrefined] "An uncommitted change is listed last in the timeline, after every commit" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
248. [unrefined] "An uncommitted change of needs alone is a change after review" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
249. [unrefined] "An unsanctioned edit coupled to a verdict flip is sighted" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
250. [unrefined] "An unsanctioned shed after a sanctioned drop was spent is still sighted" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
251. [unrefined] "An untouched sanction stands as an unconsumed notice" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
252. [unrefined] "Deleting Examples rows sheds assertion mass" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
253. [unrefined] "Deleting a scenario that was retitled raises nothing on the scenario created under its former title" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
254. [unrefined] "Deleting an unconsumed entry retires its notice" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
255. [unrefined] "Dilution shapes rank in defiance order" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
256. [unrefined] "In a history whose commits all carry one second, a need is placed where it was committed: a need after a failure [3]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
257. [unrefined] "In a history whose commits all carry one second, a need is placed where it was committed: a need after the last pass [1]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
258. [unrefined] "In a history whose commits all carry one second, a need is placed where it was committed: a need before the last pass [2]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
259. [unrefined] "In a history whose commits all carry one second, a need is placed where it was committed: a need on a scenario that passed [4]" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
260. [unrefined] "Missing change history leaves dilution signals dark and named" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
261. [unrefined] "Shedding assertions under green is sighted with its count series" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
262. [unrefined] "The dilution timeline lays out a sighted scenario's history in dated order" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
   - also unconsumed sanction: {"directions":["rewords"],"entryDate":"2026-08-11","line":122,"statement":"a ratified change never landed — the sanction stands unconsumed"}
263. [unrefined] "The dilution timeline names what the scenario needed beside the status of each run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
264. [unrefined] "The needs are compared with the last passing run, not the last run" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
265. [unrefined] "The timeline follows the history when an edit is backdated, and each run names its commit" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
266. [unrefined] "The timeline shows a sanction spent at the run that spent it" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
267. [unrefined] "Two changes of needs under one sanction for rewords are confirmed as one, from the needs before the first to the needs after the last" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
268. [unrefined] "Two sanctioned drops, the later one backdated, are not reported as shed assertions" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
269. [unrefined] "When a scenario tagged out under a sanction later passes, the sanction is spent at that run and the change is confirmed" (features/dilution.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
270. [unrefined] "A count whose source is dark or withheld says so and gives no number: the closed threads, no change history [4]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
271. [unrefined] "A count whose source is dark or withheld says so and gives no number: the contested regions, a journal that holds no entries [2]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
272. [unrefined] "A count whose source is dark or withheld says so and gives no number: the contested regions, discussion that has no natural break [3]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
273. [unrefined] "A count whose source is dark or withheld says so and gives no number: the contested regions, no journal [1]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
274. [unrefined] "A deleted scenario whose review cannot be told says so: a journal that holds no entries [2]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
275. [unrefined] "A deleted scenario whose review cannot be told says so: a journal that holds only others' words [3]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
276. [unrefined] "A deleted scenario whose review cannot be told says so: no journal [1]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
277. [unrefined] "A developer who typed but reviewed nothing has a reviewed set of 0: a question that names a scenario [1]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
278. [unrefined] "A developer who typed but reviewed nothing has a reviewed set of 0: a ruling word that names no scenario [2]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
279. [unrefined] "A picture that an older gherkin-trace built does not guess at its parser" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
280. [unrefined] "A refresh over unchanged sources changes only the stated refresh time" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
281. [unrefined] "Installing another parser changes nothing in the report before the next refresh" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
282. [unrefined] "No report comes from a failed refresh" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
283. [unrefined] "Re-emitting over an unchanged picture is byte-identical" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
284. [unrefined] "The report carries the review and coverage state" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
285. [unrefined] "The report names the parser that read the feature files and what is found from the project's root: a copy that cannot be read [6]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
286. [unrefined] "The report names the parser that read the feature files and what is found from the project's root: another copy, of the same version, that ships one more file [4]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
287. [unrefined] "The report names the parser that read the feature files and what is found from the project's root: another copy, of the same version, with another entry file [3]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
288. [unrefined] "The report names the parser that read the feature files and what is found from the project's root: another copy, of version 0.13.0 [5]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
289. [unrefined] "The report names the parser that read the feature files and what is found from the project's root: another copy, with the same code [2]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
290. [unrefined] "The report names the parser that read the feature files and what is found from the project's root: no copy [7]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
291. [unrefined] "The report names the parser that read the feature files and what is found from the project's root: the copy gherkin-trace reads with [1]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
292. [unrefined] "The report opens with the attention list" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
293. [unrefined] "The report states its inputs" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
294. [unrefined] "The report's attention section matches the attention list answer" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
295. [unrefined] "With no word of the developer's read, the report calls the reviewed set dark and counts nothing: a journal gherkin-trace could not read [3]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
296. [unrefined] "With no word of the developer's read, the report calls the reviewed set dark and counts nothing: a journal that holds no entries [2]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
297. [unrefined] "With no word of the developer's read, the report calls the reviewed set dark and counts nothing: a journal that holds only client envelopes [5]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
298. [unrefined] "With no word of the developer's read, the report calls the reviewed set dark and counts nothing: a journal that holds only others' words [4]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
299. [unrefined] "With no word of the developer's read, the report calls the reviewed set dark and counts nothing: no journal [1]" (features/reporting-to-the-human.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
300. [unrefined] "A fence in both places reads from beside the features and names the shadowed root" (features/respecting-the-fence.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
301. [unrefined] "A missing fence file leaves fence signals dark and named" (features/respecting-the-fence.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
302. [unrefined] "A named guardian is cited, never a breach" (features/respecting-the-fence.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
303. [unrefined] "A reaffirmed ruling clears fence-under-pressure" (features/respecting-the-fence.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
304. [unrefined] "A scenario inside fenced territory reads as a breach" (features/respecting-the-fence.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
305. [unrefined] "A scenario predating the fence ruling still reads as a breach" (features/respecting-the-fence.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
306. [unrefined] "Fenced silence cites the ruling" (features/respecting-the-fence.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
307. [unrefined] "The fence is found beside the feature files first" (features/respecting-the-fence.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
308. [unrefined] "User discussion after the ruling reads as fence-under-pressure" (features/respecting-the-fence.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
309. [unrefined] "A harness notification is never ruling evidence" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
310. [unrefined] "A prompt the developer types in Antigravity is the developer's" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
311. [unrefined] "A ticket written for a worker is never ruling evidence: a Claude Code worker [1]" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
312. [unrefined] "A ticket written for a worker is never ruling evidence: an Antigravity worker [2]" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
313. [unrefined] "A worker's prompt that rules on two scenarios is one prompt, and a client's envelope in a worker's session is none" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
314. [unrefined] "A worker's ticket is never offered as a ruling candidate" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
315. [unrefined] "Ambiguous ruling evidence surfaces as a candidate, not a review" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
316. [unrefined] "Review expires when the body changes after the ruling" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
317. [unrefined] "The invariant check names the scenario that breaks intent coverage" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
318. [unrefined] "The invariant check reports a complete reviewed set" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
319. [unrefined] "The latest of conflicting rulings decides reviewed status" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
320. [unrefined] "The refresh says how many workers' prompts in ruling terms were not read as the developer's" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
321. [unrefined] "Unestablishable order falls to reviewed-then-changed" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
322. [unrefined] "With no such prompt, the refresh says nothing of workers' sessions" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
323. [unrefined] "Words the developer did not type are never ruling evidence: a message from another session in the user turn [2]" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
324. [unrefined] "Words the developer did not type are never ruling evidence: a note that only claims to be the developer's [5]" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
325. [unrefined] "Words the developer did not type are never ruling evidence: a subagent's hand-back in the user turn [1]" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
326. [unrefined] "Words the developer did not type are never ruling evidence: a turn the journal marks as the client's envelope [3]" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
327. [unrefined] "Words the developer did not type are never ruling evidence: an assistant's turn [4]" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
328. [unrefined] "Words the developer pasted are the developer's" (features/review-provenance.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
329. [unrefined] "A never-run scenario outranks an orphan" (features/routing-attention.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
330. [unrefined] "A signal pile-up appears once at its top tier with all evidence" (features/routing-attention.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
331. [unrefined] "An empty list means empty" (features/routing-attention.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
332. [unrefined] "An empty list names what it could not see" (features/routing-attention.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
333. [unrefined] "Equal-rank items order deterministically" (features/routing-attention.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
334. [unrefined] "Exception overflow is grouped, never truncated" (features/routing-attention.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
335. [unrefined] "One ranked list with evidence per item" (features/routing-attention.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
336. [unrefined] "A dark signal family is a dark row, never a clear one" (features/sidecar-blob.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
337. [unrefined] "A degraded picture cannot look healthy at a glance" (features/sidecar-blob.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
338. [unrefined] "A reader never observes a half-written blob" (features/sidecar-blob.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
339. [unrefined] "A refused refresh leaves the blob untouched" (features/sidecar-blob.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
340. [unrefined] "Rewriting over unchanged sources changes only the stated refresh time" (features/sidecar-blob.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
341. [unrefined] "Withheld heat is a dark row, not a missing one" (features/sidecar-blob.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
342. [unrefined] "A ruling the developer pasted confirms a rename" (features/surviving-renames.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
343. [unrefined] "A user ruling confirming a rename heals the broken thread" (features/surviving-renames.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
344. [unrefined] "A worker's ticket never confirms a rename" (features/surviving-renames.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
345. [unrefined] "An unconfirmable rename breaks visibly with candidates" (features/surviving-renames.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
346. [unrefined] "Deleting a reviewed scenario is reported, never silent" (features/surviving-renames.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
347. [unrefined] "Links survive a move and a retitle" (features/surviving-renames.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
348. [unrefined] "Review survives a pure rename" (features/surviving-renames.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
349. [unrefined] "The former title stays visible in history" (features/surviving-renames.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
350. [unrefined] "A downward lookup at the design tier reorients the asker [2]" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
351. [unrefined] "A downward lookup lists refinements with binding status" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
352. [unrefined] "A downward lookup names what a refinement needs of its host" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
353. [unrefined] "A lookup miss returns near matches and freshness" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
354. [unrefined] "A upward lookup at the UAT tier reorients the asker [1]" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
355. [unrefined] "An empty neighborhood names each absence" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
356. [unrefined] "An orphan neighborhood offers candidate parents with evidence" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
357. [unrefined] "An upward lookup names the intent behind a design scenario" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
358. [unrefined] "Every trace answer carries freshness" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
359. [unrefined] "The exception view lists orphans and unrefined intent" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
360. [unrefined] "The neighborhood view gathers everything around a scenario" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
361. [unrefined] "The neighborhood view names what a sibling needs of its host beside its status" (features/tracing-intent.feature)
   evidence: {"statement":"declared intent no design scenario refines"}
(possible-breach: 1 item(s) absorbed into higher tiers)
(unrefined: 34 item(s) absorbed into higher tiers)
(confirmation: 2 item(s) absorbed into higher tiers)
limitation: heat dark — this list cannot see it
limitation: provenance dark — this list cannot see it
limitation: review status dark — this list cannot see it
limitation: fence pressure cannot be told — it rests on the developer's own words, and none was read

## Review and coverage

Reviewed set: dark — no word of the developer's was read from a journal; 2 scenario(s) known from the out-of-scope list alone
- "The dilution timeline lays out a sighted scenario's history in dated order" (features/dilution.feature)
- "An arguable match reads as a breach candidate" (features/respecting-the-fence.feature)
Reviewed-then-changed: dark — no word of the developer's was read from a journal
Orphans: 3
- "No spark rides on any row" (features/design/sidecar-blob.feature)
- "The blob is a v1 pane blob with every required field" (features/design/sidecar-blob.feature)
- "The blob matches the golden fixture's shape" (features/design/sidecar-blob.feature)
Contested regions: dark — no journal evidence was mined
Closed threads: 0

## Heat

heat is dark — no journal evidence was mined.

## Inputs

Refresh time: 2026-12-25 05:52
Sources read:
- feature files (13):
  - features/answering-scripts.feature
  - features/building-the-picture.feature
  - features/collapsing-corpus-conditions.feature
  - features/conversation-heat.feature
  - features/design/sidecar-blob.feature
  - features/dilution.feature
  - features/reporting-to-the-human.feature
  - features/respecting-the-fence.feature
  - features/review-provenance.feature
  - features/routing-attention.feature
  - features/sidecar-blob.feature
  - features/surviving-renames.feature
  - features/tracing-intent.feature
- run manifests (2):
  - features/design/run-manifest.ndjson
  - run-manifest.ndjson
- journal: absent
- out-of-scope list: OUT-OF-SCOPE.md
Dark: heat, provenance, review status
Conditions: 0
Notes: 5
- a scenario guards the fence entry "Auto-refresh on query" — its lexical match is suppressed by the guarded-by transcription (fence line 47).
- a scenario guards the fence entry "Agent-voice fence pressure" — its lexical match is suppressed by the guarded-by transcription (fence line 84).
- a scenario guards the fence entry "Agent-voice fence pressure" — its lexical match is suppressed by the guarded-by transcription (fence line 84).
- a scenario guards the fence entry "Truncating exception lists" — its lexical match is suppressed by the guarded-by transcription (fence line 53).
- a scenario guards the fence entry "Truncating exception lists" — its lexical match is suppressed by the guarded-by transcription (fence line 53).
Exceptions: 0
Parser: gherkin-node-test v0.12.1, the copy found from the project's root
Tool: gherkin-trace v0.4.1
