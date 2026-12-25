'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');

// Which copy of the runner's parser read the corpus. gherkin-trace resolves
// `gherkin-node-test` from where gherkin-trace itself is installed, which is
// not always the copy the project runs its scenarios with: a global
// gherkin-trace carries a copy of its own. A corpus written for one copy can
// then be read by another's rules, so the refresh records both. A version
// does not tell two copies apart (an unreleased build still carries the last
// release's number), so their code is compared.

const RUNNER = 'gherkin-node-test';
const CODE = /\.[cm]?js$/;

/**
 * @typedef {'same' | 'same-code' | 'other-code' | 'unreadable' | 'none'} Found
 * What is found under the parser's name from the project's root: the very
 * copy that read the corpus, another with the same code or with other code,
 * one that could not be read, or none. None found is not "the project has
 * none": a monorepo keeps its copies in its packages, and a fresh clone has
 * installed nothing yet.
 * @typedef {{ name: string, version: string, found: Found, foundVersion: string | null }} ParserRecord
 */

/**
 * The runner package a module path resolves to. A project that IS the
 * runner resolves itself by its own name.
 * @param {string} from an absolute path to resolve from
 * @returns {{ dir: string, version: string, code: string[] } | 'unreadable' | 'none'}
 */
function runnerFrom(from) {
  const resolver = createRequire(from);
  let entry;
  try {
    entry = resolver.resolve(RUNNER);
  } catch {
    // Nothing there, or something that does not load: a dangling link, a
    // broken manifest, a package only `import` may open.
    const there = (resolver.resolve.paths(RUNNER) ?? []).some((d) =>
      fs.lstatSync(path.join(d, RUNNER), { throwIfNoEntry: false }) !== undefined);
    return there ? 'unreadable' : 'none';
  }
  try {
    for (let dir = path.dirname(entry); ; dir = path.dirname(dir)) {
      const manifest = path.join(dir, 'package.json');
      if (fs.existsSync(manifest)) {
        const pkg = /** @type {{name?: string, version?: string, files?: string[]}} */ (
          JSON.parse(fs.readFileSync(manifest, 'utf8')));
        if (pkg.name === RUNNER) {
          return { dir, version: pkg.version ?? 'unknown', code: shippedCode(dir, entry, pkg.files) };
        }
      }
      if (path.dirname(dir) === dir) return 'unreadable';
    }
  } catch {
    return 'unreadable';
  }
}

/**
 * The code files a copy ships: its entry, and what its manifest lists, or
 * all it holds when it lists nothing. A checkout of the runner has tests and
 * tools beside those, which no installed copy has.
 * @param {string} dir @param {string} entry @param {string[] | undefined} listed
 * @returns {string[]} paths inside the package, with forward slashes
 */
function shippedCode(dir, entry, listed) {
  const patterns = (listed ?? ['.']).filter((f) => !f.startsWith('!'))
    .flatMap((f) => [f, path.posix.join(f, '**')]);
  const files = [path.relative(dir, entry), ...fs.globSync(patterns, {
    cwd: dir, exclude: (f) => path.basename(String(f)) === 'node_modules',
  })];
  return files.filter((f) => CODE.test(f)).map((f) => f.split(path.sep).join('/'));
}

/**
 * Compared over what either copy ships, so a file only one of them lists is
 * still looked at in both.
 * @param {{ dir: string, code: string[] }} a @param {{ dir: string, code: string[] }} b
 */
function sameCode(a, b) {
  const at = (/** @type {string} */ dir, /** @type {string} */ f) => path.join(dir, f);
  return [...new Set([...a.code, ...b.code])].every((f) =>
    fs.existsSync(at(a.dir, f)) && fs.existsSync(at(b.dir, f))
      && fs.readFileSync(at(a.dir, f)).equals(fs.readFileSync(at(b.dir, f))));
}

/**
 * No path is recorded: where a package is installed is the machine's
 * business, and a report is often committed. Nothing here fails a refresh.
 * @param {string} root the project's root
 * @returns {ParserRecord}
 */
function whichParser(root) {
  const own = runnerFrom(__filename);
  const other = runnerFrom(path.join(root, 'package.json'));
  const version = typeof own === 'string' ? 'unknown' : own.version;
  if (typeof other === 'string') return { name: RUNNER, version, found: other, foundVersion: null };
  /** @type {Found} */
  let found = 'unreadable';
  try {
    if (typeof own !== 'string') {
      found = own.dir === other.dir ? 'same' : sameCode(own, other) ? 'same-code' : 'other-code';
    }
  } catch {
    // a file of one copy that cannot be opened: nothing can be said of the two
  }
  return { name: RUNNER, version, found, foundVersion: other.version };
}

/** @param {ParserRecord | undefined} p @returns {string} the report's line */
function parserLine(p) {
  if (p === undefined) return 'Parser: not recorded by the refresh that built this picture';
  const read = `Parser: ${p.name} v${p.version}`;
  const another = `${read}, installed with gherkin-trace; from the project's root another copy was found, `;
  switch (p.found) {
    case 'same': return `${read}, the copy found from the project's root`;
    case 'same-code': return `${another}v${p.foundVersion}, with the same code`;
    case 'other-code': return `${another}v${p.foundVersion}, whose code differs`;
    case 'unreadable': return `${another}which could not be read`;
    default: return `${read}, installed with gherkin-trace; no copy was found from the project's root`;
  }
}

/**
 * The refresh says it too when the code differs, or when nobody can tell: a
 * line near the end of a long report is easily missed.
 * @param {ParserRecord} p @returns {string | null}
 */
function parserNote(p) {
  const read = `the feature files were read by the ${p.name} v${p.version} installed with gherkin-trace; the copy found `
    + 'from the project\'s root';
  if (p.found === 'other-code') {
    return `${read}, v${p.foundVersion}, has different code and may read or refuse them differently.`;
  }
  return p.found === 'unreadable' ? `${read} could not be read, so whether it has the same code is not known.` : null;
}

module.exports = { whichParser, parserLine, parserNote };
