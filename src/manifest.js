'use strict';
const fs = require('node:fs');
const path = require('node:path');

/** @typedef {{ file: string, title: string, status: string }} ManifestRow */

// `unmet` (gnt/gct 0.13.0): the scenario's tag names a need of the host,
// and the host that wrote this account lacked it — not run there, and
// not a failure. It is a status of its own, never folded into `skipped`.
const STATUSES = new Set(['passed', 'failed', 'skipped', 'todo', 'unbound', 'unmet']);
const FORMAT = 1;

/**
 * Read a gnt run manifest: NDJSON rows of `{file, title, status}`. An
 * account may open with a schema declaration `{"run-manifest":1}` on its
 * first line (gnt/gct 0.9.0+); a declared account's rows are recorded
 * relative to the manifest file itself and are re-relativized to the
 * corpus root here. A bare-row account keeps its rows verbatim as
 * root-relative (the pre-declaration reading). A zero-byte file is a true
 * account of a run that registered nothing. A malformed line or an
 * unknown declared format or an unknown status throws — a corrupt account must fail the
 * refresh loudly, never silently narrow the binding picture.
 * @param {string} absPath @param {string} root @returns {ManifestRow[]}
 */
function readManifest(absPath, root) {
  const text = fs.readFileSync(absPath, 'utf8');
  /** @type {ManifestRow[]} */
  const rows = [];
  const lines = text.split('\n');
  const manifestDir = path.dirname(absPath);
  let declared = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line === '') continue;
    /** @type {unknown} */
    let parsed;
    try {
      parsed = JSON.parse(line);
    } catch {
      throw new Error(`${absPath}:${i + 1}: run manifest line is not JSON`);
    }
    const row = /** @type {Record<string, unknown>} */ (parsed);
    if (i === 0 && parsed !== null && typeof parsed === 'object' && 'run-manifest' in row) {
      if (row['run-manifest'] !== FORMAT) {
        throw new Error(
          `${absPath}:1: binding status declares run-manifest format `
          + `${JSON.stringify(row['run-manifest'])}; this tool reads format ${FORMAT}`);
      }
      declared = true;
      continue;
    }
    if (typeof row.file !== 'string' || typeof row.title !== 'string'
      || typeof row.status !== 'string') {
      throw new Error(
        `${absPath}:${i + 1}: run manifest row must be {file, title, status} `
        + `with status one of ${[...STATUSES].join('|')}`);
    }
    if (!STATUSES.has(row.status)) {
      // Named apart from a malformed row: a status this tool has not been
      // taught is a newer runner's word, and guessing its meaning would
      // misstate the scenario — the remedy is a newer gherkin-trace.
      throw new Error(
        `${absPath}:${i + 1}: binding status row carries the status `
        + `${JSON.stringify(row.status)}; this tool reads ${[...STATUSES].join('|')}`);
    }
    const file = declared
      ? path.relative(root, path.resolve(manifestDir, row.file)).split(path.sep).join('/')
      : row.file;
    rows.push({ file, title: row.title, status: row.status });
  }
  return rows;
}

module.exports = { readManifest };
