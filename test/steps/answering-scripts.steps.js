'use strict';
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn, spawnSync } = require('node:child_process');
const { DatabaseSync } = require('node:sqlite');
const W = require('../world');
const { unreadablePicture } = require('../../src/picture');

// The exit-code contract is CLI behavior, so these bindings spawn the real
// bin — the same process boundary a CI step sees.

const BIN = path.join(__dirname, '..', '..', 'bin', 'gt.js');

/** @param {Record<string, any>} w @param {string[]} args */
function runCli(w, args) {
  const extra = [];
  if (w.journalPath) extra.push('--journal', w.journalPath);
  const env = w.tmpDir
    ? { ...process.env, TMPDIR: w.tmpDir, TEMP: w.tmpDir, TMP: w.tmpDir }
    : process.env;
  const r = spawnSync(process.execPath, [BIN, ...args, ...extra], {
    cwd: w.dir,
    encoding: 'utf8',
    env,
  });
  w.cli = { status: r.status, stdout: r.stdout, stderr: r.stderr };
}

/** A temp directory only this scenario uses, so what is in it is what gt left. @param {Record<string, any>} w */
function ownTempDir(w) {
  if (!w.tmpDir) {
    w.tmpDir = path.join(w.dir, 'tmp');
    fs.mkdirSync(w.tmpDir);
  }
  return w.tmpDir;
}

/**
 * The read end of a pipe closed before gt writes, as `gt report | head` leaves
 * it once head has what it wanted. Closing it before gt has even started makes
 * the closed pipe certain, not a race against how fast the reader quits.
 * @param {Record<string, any>} w @param {string[]} args
 * @param {('stdout' | 'stderr')[]} closed
 */
async function runCliWithReadersGone(w, args, closed) {
  const extra = [];
  if (w.journalPath) extra.push('--journal', w.journalPath);
  const child = spawn(process.execPath, [BIN, ...args, ...extra], {
    cwd: w.dir,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  for (const name of closed) child[name].destroy();
  let stderr = '';
  if (!closed.includes('stderr')) child.stderr.on('data', (d) => { stderr += d; });
  const status = await new Promise((resolve, reject) => {
    child.on('error', reject);
    child.on('close', resolve);
  });
  w.cli = { status, stdout: '', stderr };
}

/**
 * A write that fails with a chosen code, for the failures a test cannot stage
 * the same way on every OS: a full disk, and Windows naming a closed pipe EOF.
 * The preload replaces stdout's write and the real bin handles what it reports.
 * @param {Record<string, any>} w @param {string[]} args @param {string} code
 */
function runCliWithFailingWrite(w, args, code) {
  runCliWithPreload(w, args, `process.stdout.write = function () {
    const e = Object.assign(new Error('write ${code}'), { code: '${code}' });
    process.nextTick(() => process.stdout.emit('error', e));
    return false;
  };\n`);
}

/**
 * The real bin with a preload's world around it.
 * @param {Record<string, any>} w @param {string[]} args @param {string} source
 */
function runCliWithPreload(w, args, source) {
  const preload = path.join(w.dir, 'preload.js');
  fs.writeFileSync(preload, source);
  const r = spawnSync(process.execPath, ['--require', preload, BIN, ...args], {
    cwd: w.dir,
    encoding: 'utf8',
  });
  w.cli = { status: r.status, stdout: r.stdout, stderr: r.stderr };
}

/**
 * The real bin, told it runs on another Node. Pinned by hand against real old
 * Node binaries; this stages the versions no CI lane can install beside the floor.
 * @param {Record<string, any>} w @param {string[]} args @param {string} version
 */
function runCliUnderNode(w, args, version) {
  runCliWithPreload(w, args, `Object.defineProperty(process, 'versions', {
    value: { ...process.versions, node: '${version}' },
  });\n`);
}

/** @param {import('gherkin-node-test').StepRegistry} reg */
module.exports = (reg) => {
  const define = W.stringSteps(reg);
  // --- givens ---------------------------------------------------------------

  define(/^a project with feature files, binding status, and a journal$/, async (w) => {
    W.writeFeatures(w, 2, 4);
    W.writeManifest(w);
    await W.writeJournal(w);
  });

  define(/^a project with feature files but no journal and no binding status$/, (w) => {
    W.writeFeatures(w, 2, 4);
  });

  define(/^a project with a journal but no feature files$/, async (w) => {
    W.project(w);
    await W.writeJournal(w);
    fs.rmSync(path.join(w.dir, 'features'), { recursive: true, force: true });
  });

  define(/^a project whose journal store is not a database$/, (w) => {
    W.writeFeatures(w, 1, 2);
    const dir = path.join(w.dir, 'journal');
    fs.mkdirSync(dir, { recursive: true });
    w.journalPath = path.join(dir, 'treecontext.db');
    fs.writeFileSync(w.journalPath, 'these bytes are not a sqlite database');
  });

  define(/^a project whose last refresh failed partway$/, (w) => {
    W.writeFeatures(w, 1, 2);
    const dir = path.join(w.dir, 'journal');
    fs.mkdirSync(dir, { recursive: true });
    w.journalPath = path.join(dir, 'treecontext.db');
    fs.writeFileSync(w.journalPath, 'these bytes are not a sqlite database');
    runCli(w, ['refresh']);
    assert.strictEqual(w.cli.status, 1, `expected the setup refresh to fail: ${w.cli.stderr}`);
  });

  define(/^the picture file is (damaged inside|damaged|empty|missing)$/, (w, damage) => {
    const file = path.join(w.dir, '.gherkin-trace', 'picture.db');
    if (damage === 'missing') {
      fs.rmSync(file);
    } else if (damage === 'damaged inside') {
      // A valid header and schema, so the first read succeeds, and junk where
      // the node table's root page was, so a later read meets it.
      const db = new DatabaseSync(file, { readOnly: true });
      const { rootpage } = /** @type {{rootpage: number}} */ (/** @type {unknown} */ (
        db.prepare("SELECT rootpage FROM sqlite_master WHERE name = 'node'").get()));
      const { page_size: size } = /** @type {{page_size: number}} */ (/** @type {unknown} */ (
        db.prepare('PRAGMA page_size').get()));
      db.close();
      const bytes = fs.readFileSync(file);
      bytes.fill(0xAB, (rootpage - 1) * size, rootpage * size);
      fs.writeFileSync(file, bytes);
    } else {
      fs.writeFileSync(file, damage === 'empty' ? '' : 'these bytes are not a sqlite database');
    }
  });

  define(/^an interrupted refresh left a journal snapshot and a partial picture$/, (w) => {
    // A real refresh, killed by a preload the moment it has copied the store,
    // so the snapshot is the one the code really leaves, under its real name.
    const preload = path.join(w.dir, 'die-after-copy.js');
    fs.writeFileSync(preload, `const fs = require('node:fs');
    const copy = fs.copyFileSync;
    fs.copyFileSync = function (...args) {
      copy.apply(fs, args);
      process.kill(process.pid, 'SIGKILL');
    };\n`);
    const tmp = ownTempDir(w);
    const killed = spawnSync(process.execPath,
      ['--require', preload, BIN, 'refresh', '--journal', w.journalPath],
      { cwd: w.dir, encoding: 'utf8', env: { ...process.env, TMPDIR: tmp, TEMP: tmp, TMP: tmp } });
    assert.notStrictEqual(killed.status, 0, 'the refresh was not interrupted');
    const left = fs.readdirSync(tmp).filter((f) => f.startsWith('gt-journal-'));
    assert.strictEqual(left.length, 1, `expected one snapshot, found ${left.join(', ')}`);
    w.interruptedSnapshot = path.join(tmp, left[0]);
    const gone = killed.pid;
    const pictureDir = path.join(w.dir, '.gherkin-trace');
    fs.mkdirSync(pictureDir, { recursive: true });
    w.partials = [`picture.db.building.${gone}`, `refresh.json.tmp.${gone}`, `sidecar.json.tmp.${gone}`]
      .map((name) => path.join(pictureDir, name));
    for (const partial of w.partials) fs.writeFileSync(partial, 'half written');
  });

  define(/^a running refresh holds its own journal snapshot$/, (w) => {
    // This test process is alive for the whole scenario.
    w.liveSnapshot = path.join(ownTempDir(w), `gt-journal-${process.pid}-def456`);
    fs.mkdirSync(w.liveSnapshot);
    fs.writeFileSync(path.join(w.liveSnapshot, 'journal.db'), 'a copy of the store');
  });

  define(/^a refresh has run from the command line$/, (w) => {
    runCli(w, ['refresh']);
    assert.strictEqual(w.cli.status, 0, `setup refresh failed: ${w.cli.stderr}`);
  });

  // --- whens ----------------------------------------------------------------

  define(/^a refresh runs from the command line$/, (w) => {
    runCli(w, ['refresh']);
  });

  define(/^the attention list is asked for from the command line$/, (w) => {
    runCli(w, ['attention']);
  });

  define(/^the attention list and the report are asked for from the command line$/, (w) => {
    runCli(w, ['attention']);
    const first = w.cli;
    runCli(w, ['report']);
    w.cliPair = [first, w.cli];
  });

  define(/^an unknown command and a query missing its argument are tried$/, (w) => {
    runCli(w, ['not-a-command']);
    const first = w.cli;
    runCli(w, ['up']);
    w.cliPair = [first, w.cli];
  });

  define(/^help is asked for alongside a refresh command$/, (w) => {
    runCli(w, ['refresh', '--help']);
  });

  define(/^the report is asked for by a reader that has already gone$/, async (w) => {
    await runCliWithReadersGone(w, ['report'], ['stdout']);
  });

  define(/^the attention list is asked for with every reader already gone$/, async (w) => {
    await runCliWithReadersGone(w, ['attention'], ['stdout', 'stderr']);
  });

  define(/^a refresh runs from the command line with every reader already gone$/, async (w) => {
    await runCliWithReadersGone(w, ['refresh'], ['stdout', 'stderr']);
  });

  define(/^a programming error reaches the picture's damage check$/, (w) => {
    w.bug = new TypeError('x is not a function');
    w.checked = unreadablePicture(w.bug);
  });

  define(/^it stays the error it was$/, (w) => {
    assert.strictEqual(w.checked, w.bug);
  });

  define(/^the report is asked for from the command line$/, (w) => {
    runCli(w, ['report']);
  });

  define(/^the version is asked for under Node ([\d.]+)$/, (w, version) => {
    runCliUnderNode(w, ['--version'], version);
  });

  define(/^a refresh is asked for under Node ([\d.]+)$/, (w, version) => {
    runCliUnderNode(w, ['refresh'], version);
  });

  define(/^a refresh runs from the command line with its own temp directory$/, (w) => {
    ownTempDir(w);
    runCli(w, ['refresh']);
  });

  define(/^the report is asked for and the write fails with "([A-Z]+)"$/, (w, code) => {
    runCliWithFailingWrite(w, ['report'], code);
  });

  // --- thens ----------------------------------------------------------------

  define(/^the exit code is (\d+)$/, (w, code) => {
    assert.strictEqual(w.cli.status, Number(code),
      `exit ${w.cli.status}; stderr: ${w.cli.stderr}`);
    // An answer is an answer: exit 0 must not ride with stderr noise a
    // pipeline would log as trouble.
    if (Number(code) === 0) assert.strictEqual(w.cli.stderr, '');
  });

  define(/^both exit codes are (\d+)$/, (w, code) => {
    for (const r of w.cliPair) {
      assert.strictEqual(r.status, Number(code), `exit ${r.status}; stderr: ${r.stderr}`);
    }
  });

  define(/^both answers arrive on stdout with a clean stderr$/, (w) => {
    for (const r of w.cliPair) {
      assert.ok(r.stdout.length > 0, 'an answer is missing from stdout');
      assert.strictEqual(r.stderr, '');
    }
  });

  define(/^the usage is printed$/, (w) => {
    assert.ok(w.cli.stdout.includes('usage: gt'), w.cli.stdout);
  });

  define(/^the printed summary names the absent sources$/, (w) => {
    const summary = JSON.parse(w.cli.stdout);
    assert.ok(summary.absent.includes('binding status'), 'binding status not named absent');
    assert.ok(summary.absent.includes('journal'), 'journal not named absent');
  });

  define(/^the refusal is printed on stderr$/, (w) => {
    assert.match(w.cli.stderr, /^refused: /);
    // A refusal answers nothing — a piping script must not receive a
    // half-answer on stdout beside the refusal.
    assert.strictEqual(w.cli.stdout, '');
  });

  define(/^the failure is printed on stderr$/, (w) => {
    assert.match(w.cli.stderr, /^failed: /);
  });

  define(/^no picture directory exists$/, (w) => {
    assert.ok(!fs.existsSync(path.join(w.dir, '.gherkin-trace')),
      'a refusal must touch nothing, but .gherkin-trace exists');
  });

  define(/^the refusal names the Node floor$/, (w) => {
    const { engines } = require('../../package.json');
    assert.ok(w.cli.stderr.includes(`Node ${engines.node}`), w.cli.stderr);
    assert.ok(w.cli.stderr.includes('22.17.0'), `the running version is not named: ${w.cli.stderr}`);
  });

  define(/^the refusal says what a refresh restores$/, (w) => {
    assert.match(w.cli.stderr, /a refresh (rebuilds it|builds one)/);
    assert.doesNotMatch(w.cli.stderr, /\n\s+at /, 'a stack trace reached the user');
  });

  define(/^a refresh then restores answers$/, (w) => {
    runCli(w, ['refresh']);
    assert.strictEqual(w.cli.status, 0, w.cli.stderr);
    runCli(w, ['attention']);
    assert.strictEqual(w.cli.status, 0, w.cli.stderr);
  });

  define(/^the temp directory holds no journal snapshot$/, (w) => {
    assert.deepStrictEqual(fs.readdirSync(w.tmpDir).filter((f) => f.startsWith('gt-journal-')), []);
  });

  define(/^the interrupted refresh's leftovers are gone$/, (w) => {
    for (const left of [w.interruptedSnapshot, ...w.partials]) {
      assert.ok(!fs.existsSync(left), `still there: ${left}`);
    }
  });

  define(/^the running refresh's snapshot is untouched$/, (w) => {
    assert.strictEqual(fs.readFileSync(path.join(w.liveSnapshot, 'journal.db'), 'utf8'),
      'a copy of the store');
  });

  define(/^the picture on disk is whole$/, (w) => {
    const dir = path.join(w.dir, '.gherkin-trace');
    assert.ok(fs.existsSync(path.join(dir, 'picture.db')), 'no picture was built');
    assert.ok(!fs.existsSync(path.join(dir, 'broken.json')), 'the picture is marked broken');
  });

  define(/^the picture on disk is marked broken$/, (w) => {
    const broken = JSON.parse(
      fs.readFileSync(path.join(w.dir, '.gherkin-trace', 'broken.json'), 'utf8'));
    assert.ok(broken.error, 'broken.json carries no error');
  });
};
