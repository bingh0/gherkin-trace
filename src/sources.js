'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { compareCodePoints } = require('./util');

/**
 * @typedef {{
 *   root?: string,
 *   featuresDir?: string,
 *   manifest?: string | string[] | null,
 *   journal?: string | null,
 *   journalNamespace?: string,
 *   fence?: string | null,
 *   now?: Date,
 * }} GtOptions
 */

/**
 * @typedef {{
 *   root: string,
 *   featuresDir: string,
 *   featuresDirExists: boolean,
 *   featureFiles: string[],
 *   manifests: string[],
 *   missingManifests: string[],
 *   journal: string | null,
 *   journalNamespace: string,
 *   fence: string | null,
 *   shadowedFence: string | null,
 *   pictureDir: string,
 * }} ResolvedSources
 */

/**
 * Resolve options into concrete source paths. A source that is not there is
 * `null` — absence is a fact the refresh reports, never an error here.
 * Feature-file paths are root-relative with `/` separators (the manifest's
 * identity convention), sorted by code point.
 * @param {GtOptions} [opts] @returns {ResolvedSources}
 */
function resolveSources(opts = {}) {
  const root = path.resolve(opts.root ?? process.cwd());
  const featuresDir = path.resolve(root, opts.featuresDir ?? 'features');

  /** @type {string[]} */
  const featureFiles = [];
  const featuresDirExists = fs.existsSync(featuresDir);
  if (featuresDirExists) {
    walk(featuresDir, featuresDir, featureFiles);
  }
  featureFiles.sort(compareCodePoints);
  const rel = featureFiles.map((f) =>
    path.relative(root, path.join(featuresDir, f)).split(path.sep).join('/'));

  const { fence, shadowedFence } = resolveFence(root, featuresDir, opts.fence);

  return {
    root,
    featuresDir,
    featuresDirExists,
    featureFiles: rel,
    ...resolveManifests(root, featuresDir, featuresDirExists, opts.manifest),
    journal: opts.journal ? existingOrNull(path.resolve(root, opts.journal)) : null,
    journalNamespace: opts.journalNamespace ?? 'project',
    fence,
    shadowedFence,
    pictureDir: path.join(root, '.gherkin-trace'),
  };
}

/**
 * The fence is probed beside the feature files first — the scoping
 * contract's canonical location — then at the root (ruled 2026-08-21).
 * An explicit option always wins and probes nothing; when both
 * conventional files exist the features one is read and the root one is
 * reported shadowed — disclosed, never guessed.
 * @param {string} root @param {string} featuresDir
 * @param {string | null | undefined} given
 * @returns {{ fence: string | null, shadowedFence: string | null }}
 */
function resolveFence(root, featuresDir, given) {
  if (given === null) return { fence: null, shadowedFence: null };
  if (given !== undefined) {
    return { fence: existingOrNull(path.resolve(root, given)), shadowedFence: null };
  }
  const beside = existingOrNull(path.join(featuresDir, 'OUT-OF-SCOPE.md'));
  const atRoot = existingOrNull(path.join(root, 'OUT-OF-SCOPE.md'));
  if (beside !== null) return { fence: beside, shadowedFence: atRoot };
  return { fence: atRoot, shadowedFence: null };
}

/** The name gnt's README gives a run manifest, and the one looked for. */
const MANIFEST_NAME = 'run-manifest.ndjson';

/**
 * The run manifests a refresh reads. gnt writes one manifest per feature
 * directory, so a project with a design tier has at least two; reading
 * only one of them would report every scenario of the others as never
 * run. Unnamed, they are found: the one at the root, and every file named
 * `run-manifest.ndjson` under the features directory. Named, the paths
 * given are read and nothing is looked for; a named path that does not
 * exist is reported, never silently dropped. An explicit null means "no
 * such source". The list is sorted by root-relative path: the order
 * decides nothing but must not vary.
 * @param {string} root @param {string} featuresDir @param {boolean} featuresDirExists
 * @param {string | string[] | null | undefined} given
 * @returns {{ manifests: string[], missingManifests: string[] }}
 */
function resolveManifests(root, featuresDir, featuresDirExists, given) {
  if (given === null) return { manifests: [], missingManifests: [] };
  /** @type {string[]} */
  let candidates;
  /** @type {string[]} */
  const missing = [];
  if (given !== undefined) {
    candidates = [];
    for (const g of Array.isArray(given) ? given : [given]) {
      const abs = path.resolve(root, g);
      if (fs.existsSync(abs)) candidates.push(abs);
      else missing.push(abs);
    }
  } else {
    candidates = [];
    const atRoot = path.join(root, MANIFEST_NAME);
    if (fs.existsSync(atRoot)) candidates.push(atRoot);
    if (featuresDirExists) findNamed(featuresDir, MANIFEST_NAME, candidates);
  }
  const rel = (/** @type {string} */ p) => path.relative(root, p).split(path.sep).join('/');
  const manifests = [...new Set(candidates)].sort((a, b) => compareCodePoints(rel(a), rel(b)));
  return { manifests, missingManifests: missing.sort(compareCodePoints) };
}

/**
 * Look for manifests under the features directory. Installed packages and
 * hidden directories are never a project's own feature directories — with
 * the features directory set to the root itself, a manifest shipped inside
 * a dependency, or a file of the same name in `.git` or in gt's own
 * picture directory, must not be read as this project's account. A name
 * that leads nowhere (a dangling link) is not a manifest.
 * @param {string} dir @param {string} name @param {string[]} acc absolute paths
 */
function findNamed(dir, name, acc) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && !entry.name.startsWith('.')) findNamed(full, name, acc);
    } else if (entry.name === name && fs.existsSync(full)) {
      acc.push(full);
    }
  }
}

/** @param {string} p @returns {string | null} */
function existingOrNull(p) {
  return fs.existsSync(p) ? p : null;
}

/** @param {string} dir @param {string} base @param {string[]} acc */
function walk(dir, base, acc) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, base, acc);
    else if (entry.name.endsWith('.feature')) {
      acc.push(path.relative(base, full).split(path.sep).join('/'));
    }
  }
}

exports.resolveSources = resolveSources;
