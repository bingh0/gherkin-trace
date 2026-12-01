'use strict';
const { runFeatures } = require('gherkin-node-test');

// The design tier: implementation-vocabulary contracts (one file so far —
// the pane-blob v1 conformance surface). Separate runFeatures call because
// gnt discovers flat, one call per test file, and writes one manifest per
// call: this tier's account sits beside its feature files, and gt reads it
// together with the one at the root.
runFeatures('features/design', {
  'sidecar-blob': require('./steps/design-sidecar-blob.steps'),
}, {
  wip: [],
  manifest: 'features/design/run-manifest.ndjson',
});
