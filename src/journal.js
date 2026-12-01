'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

/** The error code openJournal throws when no treecontext name resolves. */
const TREECONTEXT_MISSING = 'GT_TREECONTEXT_MISSING';

/**
 * The error code openJournal throws when treecontext resolves but predates
 * its node:sqlite door (treecontext-mcp 0.1.0-beta.3): the persistence
 * export exists and has no openNodeSqlite. A peer version floor alone cannot
 * catch this — a sibling checkout carries whatever version string its
 * manifest last said — so the door is checked for the function itself.
 */
const TREECONTEXT_TOO_OLD = 'GT_TREECONTEXT_TOO_OLD';

/**
 * The error code openJournal throws when the store was written by a newer
 * treecontext than the one loaded: treecontext refuses to open it (its own
 * code is SCHEMA_VERSION). The treecontext beside gherkin-trace is then
 * too old for THIS store, whatever floor it clears — an absent source like
 * the two above, with a teaching that names the install to upgrade.
 */
const JOURNAL_TOO_NEW = 'GT_JOURNAL_TOO_NEW';

/** The release whose library door gt reads through. */
const TREECONTEXT_FLOOR = '0.1.0-beta.3';

/** The names tried, in order: the npm name, then the name a devDependency alias or link uses. */
let treecontextNames = ['treecontext-mcp', 'treecontext'];

/**
 * The dynamic import itself, behind a seam: the suite installs one current
 * treecontext, so it stages an older one by answering the persistence import
 * with a beta.1 shape.
 * @type {(specifier: string) => Promise<any>}
 */
let importTreecontext = (specifier) => import(specifier);

/**
 * Test seam: point the loader at other names (the suite runs with
 * treecontext installed, so "not installed" has to be staged). Returns the
 * previous list so the caller can restore it.
 * @param {string[]} names @returns {string[]}
 */
function setTreecontextNames(names) {
  const previous = treecontextNames;
  treecontextNames = names;
  return previous;
}

/**
 * Test seam: replace the importer. Returns the previous one so the caller
 * can restore it.
 * @param {(specifier: string) => Promise<any>} importer
 * @returns {(specifier: string) => Promise<any>}
 */
function setTreecontextImporter(importer) {
  const previous = importTreecontext;
  importTreecontext = importer;
  return previous;
}

/**
 * Import treecontext under the first installed name. When none resolves,
 * throw an error carrying TREECONTEXT_MISSING and the install teaching —
 * the caller treats it as an absent source, not a broken picture (ruled
 * 2026-10-08). When one resolves but its persistence door predates
 * openNodeSqlite, throw TREECONTEXT_TOO_OLD with the upgrade teaching —
 * the same absent-source treatment. Any other error still throws as itself.
 * @returns {Promise<{ openNodeSqlite: (path: string) => import('treecontext').Database, FlatStore: typeof import('treecontext').FlatStore, loaded: string }>}
 */
async function loadTreecontext() {
  let lastError;
  for (const name of treecontextNames) {
    try {
      const [door, { FlatStore }] = await Promise.all([
        importTreecontext(`${name}/persistence/node`), importTreecontext(name)]);
      if (typeof door.openNodeSqlite !== 'function') {
        const tooOld = /** @type {Error & {code?: string}} */ (new Error(
          `treecontext is installed as ${name} but is too old to read the journal (no node:sqlite door; `
          + `gherkin-trace needs treecontext-mcp >= ${TREECONTEXT_FLOOR}) — journal mining is dark; `
          + 'upgrade it beside gherkin-trace: npm install --save-dev treecontext-mcp@latest'));
        tooOld.code = TREECONTEXT_TOO_OLD;
        throw tooOld;
      }
      return { openNodeSqlite: door.openNodeSqlite, FlatStore, loaded: whichInstall(name) };
    } catch (e) {
      const code = /** @type {NodeJS.ErrnoException} */ (e).code;
      if (code !== 'ERR_MODULE_NOT_FOUND' && code !== 'MODULE_NOT_FOUND' && code !== 'ERR_PACKAGE_PATH_NOT_EXPORTED') throw e;
      lastError = e;
    }
  }
  const missing = /** @type {Error & {code?: string}} */ (new Error(
    `treecontext is not installed in this project (looked for ${treecontextNames.join(', then ')}) — `
    + 'journal mining is dark; install it beside gherkin-trace: npm install --save-dev treecontext-mcp',
    { cause: lastError }));
  missing.code = TREECONTEXT_MISSING;
  throw missing;
}

/**
 * Name the treecontext that was loaded: the name it resolved under, its
 * version and where it is installed. gherkin-trace bundles no treecontext —
 * it reads through whichever copy sits beside it — so "upgrade
 * treecontext" is only an instruction when it says which one.
 * @param {string} name @returns {string}
 */
function whichInstall(name) {
  for (const dir of /** @type {NodeJS.Module} */ (/** @type {unknown} */ (module)).paths) {
    const manifest = path.join(dir, name, 'package.json');
    try {
      const pkg = /** @type {{name?: string, version?: string}} */ (
        JSON.parse(fs.readFileSync(manifest, 'utf8')));
      return `${pkg.name ?? name} ${pkg.version ?? 'of unknown version'}, installed at ${path.dirname(manifest)}`;
    } catch {
      // not in this directory
    }
  }
  return `${name}, at a location that could not be named`;
}

/**
 * Read-only adapter over a treecontext journal store, consumed through
 * treecontext's library query surface — never its SQLite schema.
 *
 * The store is never opened in place: a WAL-mode SQLite database grows
 * `-wal`/`-shm` sidecars beside it even under a read-only connection, and
 * the contract is byte-for-byte unchanged sources. So the refresh
 * snapshot-copies the store (db plus any sidecars) into a temp directory
 * and queries the copy; the original is only ever read as bytes. The
 * source hash is computed from the SNAPSHOT bytes — the hash attests to
 * exactly what the picture was built from, even if a live writer commits
 * between copy and query.
 *
 * treecontext ships ESM; gt is CommonJS. The dynamic import is the seam,
 * kept in this one file. The snapshot is opened through treecontext's own
 * door (openNodeSqlite, node:sqlite underneath), so gt never opens a raw
 * SQLite handle on a journal; gt closes what the door returned.
 *
 * The snapshot directory's name carries its owner's pid. An interrupted
 * refresh cannot remove its own copy, which is the size of the store, so the
 * next refresh removes every snapshot whose owner has gone.
 *
 * @typedef {import('treecontext').QueryResult} JournalHit
 * @typedef {{
 *   query: (text: string, opts?: import('treecontext').QueryOptions) => Promise<JournalHit[]>,
 *   close: () => void,
 *   hash: string,
 *   totalNodes: number,
 * }} Journal
 */

/** @param {number} pid @returns {boolean} */
function processIsAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    // EPERM is a live process another user owns.
    return /** @type {NodeJS.ErrnoException} */ (e).code !== 'ESRCH';
  }
}

/** Remove the snapshots interrupted refreshes left. Never fails a refresh. */
function sweepInterruptedSnapshots() {
  const tmp = os.tmpdir();
  let names;
  try {
    names = fs.readdirSync(tmp);
  } catch {
    return;
  }
  for (const name of names) {
    const owner = /^gt-journal-(\d+)-/.exec(name);
    if (owner === null || processIsAlive(Number(owner[1]))) continue;
    try {
      fs.rmSync(path.join(tmp, name), { recursive: true, force: true });
    } catch {
      // another user's snapshot, or one still being removed
    }
  }
}

/**
 * The copy must be writable whatever the source's mode, because the door
 * applies treecontext's pragmas and migrations to it. A read-only store is a
 * fine thing to read.
 * @param {string} from @param {string} to
 */
function copyWritable(from, to) {
  fs.copyFileSync(from, to);
  fs.chmodSync(to, 0o600);
}

/**
 * @param {string} dbPath @param {string} namespace
 * @returns {Promise<Journal>}
 */
async function openJournal(dbPath, namespace) {
  sweepInterruptedSnapshots();
  const snapDir = fs.mkdtempSync(path.join(os.tmpdir(), `gt-journal-${process.pid}-`));
  const snap = path.join(snapDir, 'journal.db');
  try {
    copyWritable(dbPath, snap);
    for (const suffix of ['-wal', '-shm']) {
      try {
        copyWritable(dbPath + suffix, snap + suffix);
      } catch (e) {
        // a checkpoint may legitimately remove a sidecar mid-copy
        if (/** @type {NodeJS.ErrnoException} */ (e).code !== 'ENOENT') throw e;
      }
    }
    const { sha256 } = require('./util');
    const wal = fs.existsSync(snap + '-wal') ? fs.readFileSync(snap + '-wal') : Buffer.alloc(0);
    const hash = sha256(Buffer.concat([fs.readFileSync(snap), wal]));

    // treecontext is resolved by whichever name it is installed under: its
    // npm name is treecontext-mcp, and a devDependency alias or a linked
    // checkout can use treecontext. The first that resolves wins; neither resolving throws
    // TREECONTEXT_MISSING, and one too old to carry the door throws
    // TREECONTEXT_TOO_OLD — both of which the refresh names as an absent
    // journal. Resolved before anything is opened, so nothing leaks.
    const { openNodeSqlite, FlatStore, loaded } = await loadTreecontext();
    // The door opens the snapshot read-write and applies treecontext's own
    // pragmas and file mode to it — fine, the hash above already attests to
    // the bytes, and the copy is thrown away after the query.
    const database = openNodeSqlite(snap);
    try {
      // The snapshot is a throwaway copy, so treecontext may migrate IT
      // freely to its current schema — the source store is never touched
      // (first dogfood run: a live store pending a destructive migration
      // must still be readable without gt ever writing a byte to it).
      const store = await FlatStore.open({
        database,
        namespace,
        migrate: true,
      });
      return {
        query: (text, opts) => store.query(text, opts),
        close: () => {
          try {
            database.close();
          } finally {
            fs.rmSync(snapDir, { recursive: true, force: true });
          }
        },
        hash,
        // Zero nodes is how a namespace typo manifests (FlatStore silently
        // creates an empty tree on a miss) — the caller must name it, never
        // let it read as a quiet all-clear.
        totalNodes: store.status().totalNodes,
      };
    } catch (e) {
      database.close();
      if (/** @type {{code?: string}} */ (e).code === 'SCHEMA_VERSION') {
        const tooNew = /** @type {Error & {code?: string}} */ (new Error(
          'the journal store was written by a newer treecontext than the one gherkin-trace read it '
          + `with (${loaded}) — journal mining is dark; upgrade that install where it is: `
          + 'in a project, npm install --save-dev treecontext-mcp@latest; '
          + 'installed globally, npm install -g treecontext-mcp@latest '
          + `(treecontext said: ${e instanceof Error ? e.message : String(e)})`, { cause: e }));
        tooNew.code = JOURNAL_TOO_NEW;
        throw tooNew;
      }
      throw e;
    }
  } catch (e) {
    fs.rmSync(snapDir, { recursive: true, force: true });
    throw e;
  }
}

module.exports = {
  openJournal, setTreecontextNames, setTreecontextImporter,
  TREECONTEXT_MISSING, TREECONTEXT_TOO_OLD, JOURNAL_TOO_NEW, TREECONTEXT_FLOOR,
};
