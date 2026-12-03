'use strict';
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const W = require('../world');

// Need tags (`@needs:<name>`) and a project below the top of its git
// repository: the steps of the scenarios that hold features/DOCKET.md.
// Registered by dilution.steps.js on its own registry, with its helpers.
//
// No runner that writes `unmet` from a need tag is released: every `unmet`
// row in these worlds is written by hand, to the runners' contract.

/**
 * @param {(pattern: RegExp, fn: (w: Record<string, any>, ...args: string[]) => void | Promise<void>) => void} define
 * @param {Record<string, any>} h the helpers of dilution.steps.js
 */
module.exports = (define, h) => {
  const {
    git, commit, noteRun, mustBeRun, mustBeBackdated, writeFeature, recordRun, baseWorld,
    findScenario, findSignal, attention, writeFence,
  } = h;

  /** `no need`, `the need "a"`, `the needs "a" and "b"` → the names. @param {string} phrase */
  const needsIn = (phrase) => [...phrase.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const NEEDS = '(no need|the needs? "[^"]+"(?: and "[^"]+")*)';

  /**
   * The commit that last changed the scenario's needs is `w.needHash`;
   * every such commit, in order, is in `w.needCommits`.
   * @param {Record<string, any>} w @param {string} hash
   */
  function noteNeedCommit(w, hash) {
    w.needHash = hash;
    w.needCommits = [...(w.needCommits ?? []), hash];
  }

  /**
   * A recorded run of the scenario that always writes bytes of its own: a
   * numbered bystander row. Two runs in a row that say the same of the
   * scenario are then still two runs.
   * @param {Record<string, any>} w @param {string} status @param {string} date
   */
  function markedRun(w, status, date) {
    w.markedRuns = (w.markedRuns ?? 0) + 1;
    const rows = w.specs.map((/** @type {{title: string}} */ s) => JSON.stringify({
      file: w.featureFile, title: s.title, status: s.title === w.title ? status : 'passed',
    }));
    rows.push(JSON.stringify({
      file: 'elsewhere/other.feature', title: `Bystander at run ${w.markedRuns}`, status: 'passed',
    }));
    W.writeFile(w, 'run-manifest.ndjson', rows.join('\n') + '\n');
    w.manifestPath = path.join(w.dir, 'run-manifest.ndjson');
    commit(w, `run ${date}`, `${date}T12:00:00Z`);
    noteRun(w);
    mustBeRun(w);
  }

  /** The commit of the run recorded on a day. @param {Record<string, any>} w @param {string} date */
  function runOn(w, date) {
    const hits = git(w, ['log', '--format=%H %cI', '--', 'run-manifest.ndjson']).split('\n')
      .filter((/** @type {string} */ l) => l.split(' ')[1].startsWith(date));
    assert.strictEqual(hits.length, 1, `the fixture records ${hits.length} runs dated ${date}`);
    return hits[0].split(' ')[0];
  }

  /** @param {Record<string, any>} w @param {string} title @returns {Array<Record<string, any>>} */
  function timelineOf(w, title) {
    return findScenario(w, title).data.dilutionTimeline ?? [];
  }

  /** @param {Record<string, any>} w @param {string} signal @returns {Array<{signal: string, evidence: Record<string, any>}>} */
  function signalsOf(w, signal) {
    return (findScenario(w, w.title).data.dilution?.signals ?? [])
      .filter((/** @type {{signal: string}} */ s) => s.signal === signal);
  }

  // --- worlds ----------------------------------------------------------------

  define(new RegExp(`^the reviewed scenario "([^"]+)" naming ${NEEDS} and (passing|failing|skipped) at the recorded run dated "([^"]+)"$`),
    async (w, title, needs, verdict, date) => {
      await baseWorld(w, title, { needs: needsIn(needs) });
      const status = { passing: 'passed', failing: 'failed', skipped: 'skipped' }[verdict];
      recordRun(w, { [title]: status }, date);
      mustBeRun(w);
    });

  define(new RegExp(`^the reviewed scenario "([^"]+)" naming ${NEEDS} with no run recorded yet$`),
    async (w, title, needs) => {
      await baseWorld(w, title, { needs: needsIn(needs) });
    });

  define(new RegExp(`^the scenario "([^"]+)" naming ${NEEDS}, reviewed by a fence entry dated "([^"]+)" that sanctions "([^"]+)"$`),
    async (w, title, needs, date, direction) => {
      await baseWorld(w, title, { ruling: false, needs: needsIn(needs) });
      writeFence(w, [{ title, directions: `direction: **${direction}**`, date }], date);
      w.entryDate = date;
    });

  define(new RegExp(`^a commit dated "([^"]+)" left it naming ${NEEDS}$`), (w, date, needs) => {
    w.needsBefore = [...w.specs[0].needs];
    w.specs[0].needs = needsIn(needs);
    assert.notDeepStrictEqual(w.specs[0].needs, w.needsBefore, 'the fixture changes no need');
    writeFeature(w);
    w.editHash = commit(w, 'needs', `${date}T10:00:00Z`);
    noteNeedCommit(w, w.editHash);
  });

  define(new RegExp(`^a commit dated "([^"]+)" dropped one of its Then steps and left it naming ${NEEDS}$`),
    (w, date, needs) => {
      w.specs[0].thens -= 1;
      assert.ok(w.specs[0].thens >= 1, 'no Then step left to drop');
      w.needsBefore = [...w.specs[0].needs];
      w.specs[0].needs = needsIn(needs);
      writeFeature(w);
      w.editHash = commit(w, 'shed with need', `${date}T10:00:00Z`);
      noteNeedCommit(w, w.editHash);
    });

  define(new RegExp(`^the commit recording the run dated "([^"]+)" also left it naming ${NEEDS}, and shows its host could not run it$`),
    (w, date, needs) => {
      w.specs[0].needs = needsIn(needs);
      writeFeature(w);
      // recordRun commits everything in the tree: one commit, both changes.
      recordRun(w, { [w.title]: 'unmet' }, date);
      const files = git(w, ['show', '--name-only', '--format=', 'HEAD']).split('\n');
      assert.ok(files.includes(w.featureFile) && files.includes('run-manifest.ndjson'),
        'the need and the run are not in one commit');
      noteNeedCommit(w, git(w, ['rev-parse', 'HEAD']));
    });

  define(/^the need "([^"]+)" is given to it in the working tree and not committed$/, (w, need) => {
    w.specs[0].needs = [...w.specs[0].needs, need];
    writeFeature(w);
    assert.ok(git(w, ['status', '--porcelain']).includes(w.featureFile),
      'the working tree carries no uncommitted change to the feature file');
    // The steps did not move: only the tag line is new.
    const diff = git(w, ['diff', '--unified=0', '--', w.featureFile]).split('\n')
      .filter((/** @type {string} */ l) => /^[+-][^+-]/.test(l));
    assert.deepStrictEqual(diff, [`+  @needs:${need}`]);
  });

  define(new RegExp(`^a commit in the same second as that run, and after it, left it naming ${NEEDS}$`),
    (w, needs) => {
      const runDate = git(w, ['log', '-1', '--format=%cI', '--', 'run-manifest.ndjson']);
      w.specs[0].needs = needsIn(needs);
      writeFeature(w);
      W.gitCommit(w, 'needs', runDate);
      noteNeedCommit(w, git(w, ['rev-parse', 'HEAD']));
      const [after, before] = git(w, ['log', '-2', '--format=%H %cI']).split('\n');
      assert.strictEqual(after.split(' ')[1], before.split(' ')[1], 'the two commits do not share a second');
      assert.strictEqual(before.split(' ')[0], w.lastRunHash, 'the commit before the need is not the run');
    });

  define(new RegExp(`^a commit made after that run, and dated "([^"]+)", left it naming ${NEEDS}$`),
    (w, date, needs) => {
      w.specs[0].needs = needsIn(needs);
      writeFeature(w);
      W.gitCommit(w, 'needs', `${date}T10:00:00Z`);
      noteNeedCommit(w, git(w, ['rev-parse', 'HEAD']));
      mustBeBackdated(w);
      // Dated before every run recorded so far: by date it would be first.
      const runs = git(w, ['log', '--format=%cI', '--', 'run-manifest.ndjson']).split('\n');
      assert.ok(runs.every((/** @type {string} */ d) => Date.parse(d) > Date.parse(`${date}T10:00:00Z`)),
        'the need is not dated before every run');
    });

  define(new RegExp(`^a commit dated "([^"]+)" retitled it to "([^"]+)"(?: and left it naming ${NEEDS})?$`),
    (w, date, to, needs) => {
      w.formerTitle = w.title;
      w.title = to;
      w.specs[0].title = to;
      if (needs !== undefined) {
        w.needsBefore = [...w.specs[0].needs];
        w.specs[0].needs = needsIn(needs);
      }
      writeFeature(w);
      w.retitleHash = commit(w, 'retitle', `${date}T10:00:00Z`);
      if (needs !== undefined) noteNeedCommit(w, w.retitleHash);
    });

  define(new RegExp(`^a commit dated "([^"]+)" retitled it to "([^"]+)", reworded it, and left it naming ${NEEDS}$`),
    (w, date, to, needs) => {
      w.formerTitle = w.title;
      w.title = to;
      w.specs[0].title = to;
      w.specs[0].reword = 'promptly';
      w.specs[0].needs = needsIn(needs);
      writeFeature(w);
      w.retitleHash = commit(w, 'retitle and reword', `${date}T10:00:00Z`);
    });

  define(/^a ruling in the journal confirms that rename$/, async (w) => {
    await W.addJournalEntries(w, [{
      content: `Confirmed: "${w.formerTitle}" was renamed to "${w.title}".`,
      role: 'user',
      sessionId: 'review-session',
      createdAt: W.toUnix('2026-08-02T11:00:00Z'),
    }]);
  });

  define(/^the journal discusses the change on the day of that commit, before it$/, async (w) => {
    const day = git(w, ['log', '-1', '--format=%cI', w.needHash]).slice(0, 10);
    await W.addJournalEntries(w, [{
      content: `"${w.title}" can only run where the sandbox is: it gets a need tag today.`,
      role: 'user',
      sessionId: 'review-session',
      createdAt: W.toUnix(`${day}T09:30:00Z`),
    }]);
  });

  define(/^the recorded run dated "([^"]+)" shows it failing again$/, (w, date) => {
    markedRun(w, 'failed', date);
  });

  define(/^the runs recorded since show (.+)$/, (w, story) => {
    const day = 2 + (w.needCommits ?? []).length;
    story.split(', then ').forEach((/** @type {string} */ part, /** @type {number} */ i) => {
      const twice = part.endsWith(', twice');
      const what = part.replace(/, twice$/, '');
      const status = {
        'that its host could not run it': 'unmet', 'it passing': 'passed', 'it failing': 'failed',
      }[what];
      assert.ok(status, `no fixture for the runs "${part}"`);
      for (let n = 0; n < (twice ? 2 : 1); n++) {
        markedRun(w, status, `2026-08-${String(day + i * 2 + n).padStart(2, '0')}`);
      }
    });
  });

  define(/^the reviewed scenario "([^"]+)" with no run recorded until two its host could not make, where (.+)$/,
    async (w, title, world) => {
      const [needs, history] = world.split(', and the history is ');
      const fromFirst = needs === 'it has named its need since its first commit';
      assert.ok(fromFirst || needs === 'its need arrived before any run', `no fixture for "${needs}"`);
      await baseWorld(w, title, { needs: fromFirst ? ['sandbox'] : [] });
      if (!fromFirst) {
        // A commit between the first and the need: a clone can begin there
        // and still be shallow.
        W.writeFile(w, 'notes.md', 'A note.\n');
        commit(w, 'a note', '2026-08-01T10:00:00Z');
        w.specs[0].needs = ['sandbox'];
        writeFeature(w);
        noteNeedCommit(w, commit(w, 'needs', '2026-08-02T10:00:00Z'));
      }
      markedRun(w, 'unmet', '2026-08-03');
      markedRun(w, 'unmet', '2026-08-04');
      assert.strictEqual(git(w, ['log', '--format=%H', '--', 'run-manifest.ndjson']).split('\n').length, 2);
      if (history === 'whole') return;
      readableFrom(w, {
        'readable only from the commit before': `${w.needHash}~1`, 'readable only from that commit': w.needHash,
      }[history]);
    });

  /**
   * Make the world a shallow clone whose first commit is `first`.
   * @param {Record<string, any>} w @param {string} first
   * @param {number} [runsAfter] the fewest commits the clone must hold after `first`
   */
  function readableFrom(w, first, runsAfter = 2) {
    first = git(w, ['rev-parse', first]);
    const since = Number(git(w, ['rev-list', '--count', `${first}..HEAD`]));
    const clone = path.join(w.dir, '..', `${path.basename(w.dir)}-shallow`);
    W.removeAtExit(clone);
    execFileSync('git', ['clone', '--depth', String(since + 1), `file://${w.dir}`, clone],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    w.fullDir = w.dir;
    w.dir = clone;
    w.manifestPath = path.join(clone, 'run-manifest.ndjson');
    assert.strictEqual(git(w, ['log', '--reverse', '--format=%H']).split('\n')[0], first,
      'the clone does not begin at the commit the scenario names');
    assert.strictEqual(git(w, ['rev-parse', '--is-shallow-repository']), 'true');
    assert.ok(since >= runsAfter, `the clone holds fewer than ${runsAfter} commits after its first`);
  }

  define(/^that history is readable only from (the commit that changed its needs|the run dated "[^"]+")$/, (w, from) => {
    readableFrom(w, from.startsWith('the run') ? runOn(w, from.split('"')[1]) : w.needHash);
  });

  // A clone of depth 1: its one commit is the last run, and it holds no
  // commit after its boundary.
  define(/^that history is readable only from the last of those runs$/, (w) => {
    const last = git(w, ['log', '-1', '--format=%H', '--', 'run-manifest.ndjson']);
    assert.strictEqual(last, git(w, ['rev-parse', 'HEAD']), 'the last commit is not a run');
    readableFrom(w, last, 0);
    assert.strictEqual(git(w, ['rev-list', '--count', 'HEAD']), '1', 'the clone holds more than one commit');
    // The one run it holds is one the host could not make.
    const row = fs.readFileSync(w.manifestPath, 'utf8').split('\n').filter(Boolean)
      .map((/** @type {string} */ l) => JSON.parse(l)).find((/** @type {{title: string}} */ r) => r.title === w.title);
    assert.strictEqual(row?.status, 'unmet');
  });

  /**
   * The feature file is broken in one commit and restored in a later one;
   * where the two runs fall around those commits is the case.
   */
  define(/^a passing run dated "([^"]+)" and a run its host could not make dated "([^"]+)", with the feature file unreadable (.+)$/,
    (w, passDate, unmetDate, where) => {
      const good = fs.readFileSync(path.join(w.dir, w.featureFile), 'utf8');
      /** Break the file; with `at`, in a commit of its own. @param {string} [at] */
      const breakIt = (at) => {
        W.writeFile(w, w.featureFile, 'this is not gherkin\n');
        if (at !== undefined) W.gitCommit(w, 'broken', at);
      };
      /** Restore the file; with `at`, in a commit of its own. @param {string} [at] */
      const restore = (at) => {
        W.writeFile(w, w.featureFile, good);
        if (at !== undefined) W.gitCommit(w, 'restored', at);
      };
      const pass = () => markedRun(w, 'passed', passDate);
      const unmet = () => markedRun(w, 'unmet', unmetDate);
      /** What the commit at HEAD changed, of the feature file and the manifest. */
      const changed = () => git(w, ['show', '--name-only', '--format=', 'HEAD']).split('\n')
        .filter((/** @type {string} */ f) => f === w.featureFile || f === 'run-manifest.ndjson').sort();
      const both = [w.featureFile, 'run-manifest.ndjson'].sort();
      switch (where) {
        case 'in the commit of the passing run':
          // Broken in an earlier commit: the run's own commit does not touch
          // the file, and still holds the version that cannot be read.
          breakIt(`${passDate}T09:00:00Z`);
          pass();
          assert.deepStrictEqual(changed(), ['run-manifest.ndjson']);
          restore(`${passDate}T13:00:00Z`);
          unmet();
          break;
        case 'in the commit of the run its host could not make':
          // Broken in the very commit that records the run.
          pass();
          breakIt();
          unmet();
          assert.deepStrictEqual(changed(), both);
          restore(`${unmetDate}T13:00:00Z`);
          break;
        case 'in a commit between the two runs':
          pass();
          breakIt(`${passDate}T15:00:00Z`);
          restore(`${passDate}T16:00:00Z`);
          unmet();
          break;
        case 'only before the commit of the passing run':
          // Restored in the very commit that records the passing run.
          breakIt(`${passDate}T08:00:00Z`);
          restore();
          pass();
          assert.deepStrictEqual(changed(), both);
          unmet();
          break;
        case 'only after the run its host could not make':
          pass();
          unmet();
          breakIt(`${unmetDate}T15:00:00Z`);
          restore(`${unmetDate}T16:00:00Z`);
          break;
        default:
          assert.fail(`no fixture for a feature file unreadable ${where}`);
      }
      // The broken version is one git holds, in exactly one stretch of commits.
      const versions = git(w, ['log', '--format=%H', '--', w.featureFile]).split('\n')
        .map((/** @type {string} */ c) => git(w, ['show', `${c}:./${w.featureFile}`]));
      assert.strictEqual(versions.filter((/** @type {string} */ v) => v === 'this is not gherkin').length, 1);
      assert.strictEqual(versions[0], good.trim(), 'the file is not restored at the end');
    });

  define(/^a commit dated "([^"]+)" left its feature file unreadable, and the next commit moved the scenario, as it was, to another file$/,
    (w, date) => {
      const good = fs.readFileSync(path.join(w.dir, w.featureFile), 'utf8');
      const old = w.featureFile;
      W.writeFile(w, old, 'this is not gherkin\n');
      W.gitCommit(w, 'broken', `${date}T10:00:00Z`);
      fs.rmSync(path.join(w.dir, old));
      w.featureFile = 'features/refunds.feature';
      W.writeFile(w, w.featureFile, good);
      W.gitCommit(w, 'moved', `${date}T11:00:00Z`);
      // The file the scenario is in now was never unreadable.
      assert.strictEqual(git(w, ['log', '--format=%H', '--', w.featureFile]).split('\n').length, 1);
    });

  define(/^a commit dated "([^"]+)" moved it, as it was, to another feature file$/, (w, date) => {
    const old = w.featureFile;
    const text = fs.readFileSync(path.join(w.dir, old), 'utf8');
    fs.rmSync(path.join(w.dir, old));
    w.formerFile = old;
    w.featureFile = 'features/refunds.feature';
    W.writeFile(w, w.featureFile, text);
    commit(w, 'moved', `${date}T10:00:00Z`);
    // One commit: the old file is gone, the new one holds the same bytes,
    // and the title did not change.
    const files = git(w, ['show', '--name-status', '--format=', '--no-renames', 'HEAD']).split('\n').sort();
    assert.deepStrictEqual(files, [`A\t${w.featureFile}`, `D\t${old}`]);
  });

  define(/^the scenario's timeline lists the run dated "([^"]+)", recorded in its former file, as failing$/,
    (w, date) => {
      const at = runOn(w, date);
      // The row of that run names the former file: the run is the
      // scenario's only because the move is followed.
      const rows = git(w, ['show', `${at}:./run-manifest.ndjson`]).split('\n').filter(Boolean)
        .map((/** @type {string} */ l) => JSON.parse(l));
      assert.deepStrictEqual(rows.map((/** @type {{file: string}} */ r) => r.file), [w.formerFile]);
      const runs = timelineOf(w, w.title).filter((e) => e.event === 'verdict' && e.commit === at);
      assert.deepStrictEqual(runs.map((e) => e.status), ['failed']);
    });

  // --- a rename only a ruling confirms, with the steps as they were -----------

  define(/^the reviewed scenario "([^"]+)" naming no need, beside a scenario with the same steps, both passing at the recorded run dated "([^"]+)"$/,
    async (w, title, date) => {
      await baseWorld(w, title);
      // Same steps, another title: the bytes cannot tell a retitle of one
      // from a copy of the other.
      w.specs.push({ title: 'Refund a returned order', thens: w.specs[0].thens, needs: [] });
      writeFeature(w);
      commit(w, 'a scenario with the same steps', '2026-07-21T10:00:00Z');
      recordRun(w, {}, date);
      mustBeRun(w);
    });

  define(/^the scenario is the reviewed one by that ruling alone$/, (w) => {
    const node = findScenario(w, w.title);
    assert.ok(typeof node.data.healedBy === 'string' && node.data.healedBy.length > 0,
      `the rename was not healed by a ruling: ${JSON.stringify(node.data.healedBy)}`);
    // The steps are as they were: the commit moved the title and the need tag only.
    const diff = git(w, ['show', '--unified=0', '--format=', w.retitleHash, '--', w.featureFile]).split('\n')
      .filter((/** @type {string} */ l) => /^[+-][^+-]/.test(l));
    assert.deepStrictEqual(diff, [`-  Scenario: ${w.formerTitle}`, '+  @needs:sandbox', `+  Scenario: ${w.title}`]);
  });

  // --- a retitle, and who holds the former title ------------------------------

  define(/^the reviewed scenario "([^"]+)" naming no need, beside a scenario titled "([^"]+)" that is failing, at the recorded run dated "([^"]+)"$/,
    async (w, title, other, date) => {
      await baseWorld(w, title);
      w.specs.push({ title: other, thens: 1, flavor: 'card', needs: [] });
      writeFeature(w);
      commit(w, 'another scenario', '2026-07-21T10:00:00Z');
      recordRun(w, { [other]: 'failed' }, date);
      mustBeRun(w);
    });

  define(/^a commit dated "([^"]+)" deleted the scenario beside it$/, (w, date) => {
    assert.strictEqual(w.specs.length, 2);
    w.specs.pop();
    writeFeature(w);
    commit(w, 'the other scenario is deleted', `${date}T10:00:00Z`);
  });

  define(/^a commit dated "([^"]+)" added a new scenario under its former title$/, (w, date) => {
    w.specs.push({ title: w.formerTitle, thens: 1, flavor: 'card', needs: [] });
    writeFeature(w);
    commit(w, 'a new scenario takes the old title', `${date}T10:00:00Z`);
  });

  define(/^the recorded run dated "([^"]+)" shows the new scenario failing and it passing$/, (w, date) => {
    recordRun(w, { [w.formerTitle]: 'failed' }, date);
    mustBeRun(w);
  });

  define(/^the commit that retitled it to "([^"]+)" also recorded a run dated "([^"]+)" that shows the former title failing and it passing$/,
    (w, to, date) => {
      w.formerTitle = w.title;
      w.title = to;
      w.specs[0].title = to;
      writeFeature(w);
      // The tree of this commit holds the new title only. The row under
      // the former title is a row no scenario of that tree answers to.
      W.writeFile(w, 'run-manifest.ndjson', [
        JSON.stringify({ file: w.featureFile, title: w.formerTitle, status: 'failed' }),
        JSON.stringify({ file: w.featureFile, title: to, status: 'passed' }),
        ''].join('\n'));
      w.retitleHash = commit(w, 'retitle, with a run', `${date}T12:00:00Z`);
      noteRun(w);
      const files = git(w, ['show', '--name-only', '--format=', 'HEAD']).split('\n');
      assert.ok(files.includes(w.featureFile) && files.includes('run-manifest.ndjson'),
        'the retitle and the run are not in one commit');
    });

  define(/^the scenario's timeline lists the run dated "([^"]+)" as passing$/, (w, date) => {
    const runs = timelineOf(w, w.title).filter((e) => e.event === 'verdict' && e.commit === runOn(w, date));
    assert.deepStrictEqual(runs.map((e) => e.status), ['passed']);
  });

  define(/^the scenario's timeline lists the run dated "([^"]+)", recorded under its former title, and no failing run$/,
    (w, date) => {
      const runs = timelineOf(w, w.title).filter((e) => e.event === 'verdict');
      assert.ok(runs.some((e) => e.commit === runOn(w, date) && e.status === 'passed'),
        `the run recorded under the former title is missing: ${JSON.stringify(runs)}`);
      assert.ok(!runs.some((e) => e.status === 'failed'),
        'a failure of the scenario that took the old title was read as this scenario\'s');
    });

  define(/^the binding status holds a row for the former title alone, reading "([^"]+)"$/, (w, status) => {
    W.writeFile(w, 'run-manifest.ndjson',
      `${JSON.stringify({ file: w.featureFile, title: w.formerTitle, status })}\n`);
    w.manifestPath = path.join(w.dir, 'run-manifest.ndjson');
  });

  define(/^the binding status holds a row for the former title, reading "([^"]+)", and a row that names no scenario$/,
    (w, status) => {
      W.writeFile(w, 'run-manifest.ndjson', [
        JSON.stringify({ file: w.featureFile, title: w.formerTitle, status }),
        JSON.stringify({ file: w.featureFile, title: 'A scenario that is in no feature file', status: 'passed' }),
        ''].join('\n'));
      w.manifestPath = path.join(w.dir, 'run-manifest.ndjson');
    });

  // The row under the former title is matched once, by the scenario that
  // holds the title now. Matched a second time by the retitled scenario, the
  // count would be one too low: -1 with the one row, 0 with the two.
  define(/^the refresh counts (no|\d+) run-manifest rows? as naming a scenario absent from the corpus, and gives (no note of one|a note of it)$/,
    (w, n, note) => {
      const count = n === 'no' ? 0 : Number(n);
      assert.strictEqual(w.result.unmatchedManifestRows, count);
      assert.strictEqual(W.dump(w).meta.unmatchedManifestRows, count, 'the picture holds another count');
      const notes = w.result.notes.filter((/** @type {string} */ x) =>
        x.includes('name scenarios absent from the corpus'));
      assert.deepStrictEqual(notes.map((/** @type {string} */ x) => x.split(' ')[0]),
        note === 'a note of it' ? [String(count)] : [], `the notes: ${JSON.stringify(w.result.notes)}`);
    });

  define(/^the picture shows "([^"]+)" as never run$/, (w, title) => {
    assert.strictEqual(findScenario(w, title).data.bindingStatus, 'never-run');
    // It is the retitled scenario, still: the former title is its own.
    assert.ok((findScenario(w, title).data.formerTitles ?? [])
      .some((/** @type {{title: string}} */ f) => f.title === w.formerTitle),
    'the scenario does not carry its former title');
  });

  define(/^the picture shows "([^"]+)" with the status "([^"]+)"$/, (w, title, status) => {
    assert.strictEqual(findScenario(w, title).data.bindingStatus, status);
  });

  // --- a scenario created under a title another scenario held (D32) ------------

  /** Every commit, oldest first: where a commit stands. @param {Record<string, any>} w */
  const lineOf = (w) => git(w, ['rev-list', '--reverse', 'HEAD']).split('\n');

  /** The rows a commit's manifest holds. @param {Record<string, any>} w @param {string} at */
  const rowsAt = (w, at) => git(w, ['show', `${at}:./run-manifest.ndjson`]).split('\n').filter(Boolean)
    .map((/** @type {string} */ l) => JSON.parse(l));

  /** The runs a scenario's timeline lists, commit → status. @param {Record<string, any>} w @param {string} title */
  const runsListed = (w, title) => Object.fromEntries(timelineOf(w, title)
    .filter((e) => e.event === 'verdict').map((e) => [e.commit, e.status]));

  define(/^a scenario titled "([^"]+)" that failed at the recorded run dated "([^"]+)" and was (retitled to "([^"]+)"|deleted) by a commit dated "([^"]+)"$/,
    async (w, title, runDate, how, to, date) => {
      // No ruling yet: the one ruling of these worlds comes after the new
      // scenario is created, so a deleted earlier holder is no reviewed
      // scenario that left the corpus.
      await baseWorld(w, title, { ruling: false });
      // A scenario beside it: the file still holds one when this one is deleted.
      w.specs.push({ title: 'Charge a card', thens: 1, flavor: 'card', needs: [] });
      writeFeature(w);
      commit(w, 'a scenario beside it', '2026-07-21T10:00:00Z');
      recordRun(w, { [title]: 'failed' }, runDate);
      mustBeRun(w);
      w.earlierTitle = title;
      if (how === 'deleted') {
        w.specs.shift();
        writeFeature(w);
        w.leftHash = commit(w, 'the scenario is deleted', `${date}T10:00:00Z`);
        w.otherTitle = null;
      } else {
        w.specs[0].title = to;
        writeFeature(w);
        w.leftHash = commit(w, 'retitle', `${date}T10:00:00Z`);
        w.otherTitle = to;
        // The commit moved the title line and nothing else.
        const diff = git(w, ['show', '--unified=0', '--format=', 'HEAD', '--', w.featureFile]).split('\n')
          .filter((/** @type {string} */ l) => /^[+-][^+-]/.test(l));
        assert.deepStrictEqual(diff, [`-  Scenario: ${title}`, `+  Scenario: ${to}`]);
      }
      // No scenario holds the title now.
      assert.ok(!fs.readFileSync(path.join(w.dir, w.featureFile), 'utf8').includes(`Scenario: ${title}\n`));
    });

  /**
   * A new scenario takes the title, with steps of its own, and becomes the
   * scenario the steps after this one speak of. A ruling approves it after
   * the commit that created it. With `runDate`, that commit also records a
   * run in which the new scenario fails.
   * @param {Record<string, any>} w @param {string} title @param {string} date
   * @param {boolean} withRun
   */
  async function createUnderTitle(w, title, date, withRun) {
    assert.strictEqual(title, w.earlierTitle, 'the new scenario does not take the earlier title');
    w.specs.unshift({ title, thens: 3, needs: [] });
    w.title = title;
    writeFeature(w);
    if (withRun) {
      recordRun(w, { [title]: 'failed' }, date);
      w.createdHash = git(w, ['rev-parse', 'HEAD']);
      const files = git(w, ['show', '--name-only', '--format=', 'HEAD']).split('\n');
      assert.ok(files.includes(w.featureFile) && files.includes('run-manifest.ndjson'),
        'the creation and the run are not in one commit');
    } else {
      w.createdHash = commit(w, 'a new scenario under the title', `${date}T10:00:00Z`);
    }
    // After the commit, whatever hour it carries.
    await W.createJournalStore(w, [{
      content: `Ruling: "${title}" is approved as specified.`,
      role: 'user',
      sessionId: 'review-session',
      createdAt: W.toUnix(`${date}T18:00:00Z`),
    }]);
    // A run recorded before the creation holds a row under the title: there
    // is something for the new scenario to read wrongly.
    const line = lineOf(w);
    assert.ok(w.runHashes.some((/** @type {string} */ r) => line.indexOf(r) < line.indexOf(w.createdHash)
      && rowsAt(w, r).some((/** @type {{title: string}} */ row) => row.title === title)),
    'no run before the creation holds a row under the title');
  }

  define(/^the reviewed scenario "([^"]+)" created by a commit dated "([^"]+)"$/,
    (w, title, date) => createUnderTitle(w, title, date, false));

  define(/^the reviewed scenario "([^"]+)" created by the commit that recorded it failing at the run dated "([^"]+)"$/,
    (w, title, date) => createUnderTitle(w, title, date, true));

  define(/^the scenario's timeline lists no run recorded before the commit that created it$/, (w) => {
    const tl = timelineOf(w, w.title);
    assert.deepStrictEqual(tl.filter((e) => e.event === 'created').map((e) => e.commit), [w.createdHash]);
    const line = lineOf(w);
    const runs = Object.keys(runsListed(w, w.title));
    assert.ok(runs.length > 0, 'the timeline lists no run at all');
    assert.deepStrictEqual(runs.filter((c) => line.indexOf(c) < line.indexOf(w.createdHash)), [],
      'a run recorded before the scenario existed is on its timeline');
  });

  define(/^the scenario's timeline lists the run dated "([^"]+)", recorded before the commit that created it, as failing$/,
    (w, date) => {
      const at = runOn(w, date);
      const line = lineOf(w);
      assert.ok(line.indexOf(at) < line.indexOf(w.createdHash), 'the run is not before the creation');
      assert.ok(line.indexOf(at) < line.indexOf(w.leftHash), 'the run is not before the deletion');
      assert.strictEqual(w.otherTitle, null, 'the earlier holder of the title was not deleted');
      assert.strictEqual(runsListed(w, w.title)[at], 'failed');
    });

  define(/^the run dated "([^"]+)" is listed, as failing, on the timeline of "([^"]+)" alone$/, (w, date, other) => {
    assert.strictEqual(other, w.otherTitle);
    const at = runOn(w, date);
    assert.strictEqual(runsListed(w, other)[at], 'failed');
    assert.ok(!(at in runsListed(w, w.title)), 'the run is on the timeline of the new scenario too');
  });

  // Every row the manifests ever held under either title is accounted for:
  // a row under the title before the retitle is the retitled scenario's, a
  // row under it from the creation on is the new scenario's, and a row
  // under the new title is the retitled scenario's. Each timeline lists
  // exactly those, so no row is on both.
  define(/^no row of a recorded run is listed on the timelines of both scenarios$/, (w) => {
    const line = lineOf(w);
    const at = (/** @type {string} */ c) => line.indexOf(c);
    /** @type {Record<string, string>} */
    const mine = {};
    /** @type {Record<string, string>} */
    const others = {};
    for (const run of w.runHashes) {
      for (const row of rowsAt(w, run)) {
        if (row.title === w.otherTitle) others[run] = row.status;
        if (row.title !== w.title) continue;
        if (at(run) >= at(w.createdHash)) mine[run] = row.status;
        else if (at(run) < at(w.leftHash)) others[run] = row.status;
      }
    }
    assert.ok(Object.keys(mine).length > 0 && Object.keys(others).length > 1,
      'the fixture records too few runs to tell the two scenarios apart');
    assert.deepStrictEqual(runsListed(w, w.title), mine);
    assert.deepStrictEqual(runsListed(w, w.otherTitle), others);
  });

  // --- how the title's last holder left it (D36), and the edges of D32 ---------

  /** The lines a commit added to or took from the feature file. @param {Record<string, any>} w */
  const movedLines = (w) => git(w, ['show', '--unified=0', '--format=', 'HEAD', '--', w.featureFile])
    .split('\n').filter((/** @type {string} */ l) => /^[+-][^+-]/.test(l));

  // The second holder of the title: steps of its own, one failing run, and
  // deleted under the title, each in a commit of its own.
  define(/^a second scenario under that title, created by a commit dated "([^"]+)", failed at the recorded run dated "([^"]+)" and was deleted by a commit dated "([^"]+)"$/,
    (w, created, runDate, deleted) => {
      const title = w.earlierTitle;
      assert.notStrictEqual(w.otherTitle, null, 'the first holder of the title was not retitled');
      w.specs.unshift({ title, thens: 4, needs: [] });
      writeFeature(w);
      w.secondCreatedHash = commit(w, 'a second scenario under the title', `${created}T10:00:00Z`);
      recordRun(w, { [title]: 'failed' }, runDate);
      mustBeRun(w);
      w.specs.shift();
      writeFeature(w);
      w.secondDeletedHash = commit(w, 'the second scenario is deleted', `${deleted}T10:00:00Z`);
      // The commit took lines and added none: a deletion, and no retitle.
      const moved = movedLines(w);
      assert.ok(moved.includes(`-  Scenario: ${title}`) && moved.every((/** @type {string} */ l) => l.startsWith('-')),
        `the commit is not a deletion alone: ${JSON.stringify(moved)}`);
      assert.ok(!fs.readFileSync(path.join(w.dir, w.featureFile), 'utf8').includes(`Scenario: ${title}\n`));
    });

  define(/^the scenario's timeline lists the run dated "([^"]+)", recorded under the title by the scenario deleted before it, as failing, and no run from before that scenario was created$/,
    (w, date) => {
      const run = runOn(w, date);
      const line = lineOf(w);
      const at = (/** @type {string} */ c) => line.indexOf(c);
      assert.ok(at(w.secondCreatedHash) < at(run) && at(run) < at(w.secondDeletedHash)
        && at(w.secondDeletedHash) < at(w.createdHash), 'the run is not the deleted scenario\'s');
      const listed = runsListed(w, w.title);
      assert.strictEqual(listed[run], 'failed');
      // A run before the second scenario existed holds a row under the title.
      assert.ok(w.runHashes.some((/** @type {string} */ r) => at(r) < at(w.secondCreatedHash)
        && rowsAt(w, r).some((/** @type {{title: string}} */ row) => row.title === w.title)),
      'no run before the deleted scenario holds a row under the title');
      assert.deepStrictEqual(Object.keys(listed).filter((c) => at(c) < at(w.secondCreatedHash)), [],
        'a run from before the deleted scenario existed is on the timeline');
    });

  // A holder that came to the title by a retitle, after the first holder
  // left it, and was deleted under it with no run of its own.
  define(/^the scenario beside it was retitled to "([^"]+)" by a commit dated "([^"]+)" and deleted by a commit dated "([^"]+)"$/,
    (w, to, retitled, deleted) => {
      assert.strictEqual(to, w.earlierTitle, 'the scenario beside it does not take the earlier title');
      const i = w.specs.findIndex((/** @type {{title: string}} */ s) => s.title === 'Charge a card');
      assert.ok(i > 0, 'no scenario beside it');
      w.specs[i].title = to;
      writeFeature(w);
      commit(w, 'the scenario beside it takes the title', `${retitled}T10:00:00Z`);
      assert.deepStrictEqual(movedLines(w), ['-  Scenario: Charge a card', `+  Scenario: ${to}`]);
      w.specs.splice(i, 1);
      writeFeature(w);
      commit(w, 'and is deleted', `${deleted}T10:00:00Z`);
      const moved = movedLines(w);
      assert.ok(moved.includes(`-  Scenario: ${to}`) && moved.every((/** @type {string} */ l) => l.startsWith('-')),
        `the commit is not a deletion alone: ${JSON.stringify(moved)}`);
    });

  // A run recorded after the first holder was retitled away, and before
  // anything else happens to the title, still holds a row under it: the
  // manifest of a run of the tree before the retitle, committed late. No
  // scenario holds the title then. The bystander row makes its bytes
  // differ from the run before it.
  define(/^the recorded run dated "([^"]+)" still shows a row under the title it left, as failing$/, (w, date) => {
    assert.notStrictEqual(w.otherTitle, null, 'the first holder of the title was not retitled');
    assert.strictEqual(w.specs[0].title, w.otherTitle, 'the retitled scenario is not the first in the file');
    assert.ok(!fs.readFileSync(path.join(w.dir, w.featureFile), 'utf8').includes(`Scenario: ${w.earlierTitle}\n`),
      'a scenario holds the title');
    W.writeFile(w, 'run-manifest.ndjson', [
      JSON.stringify({ file: w.featureFile, title: w.earlierTitle, status: 'failed' }),
      JSON.stringify({ file: w.featureFile, title: 'Charge a card', status: 'passed' }),
      JSON.stringify({ file: 'elsewhere/other.feature', title: `Bystander at run ${date}`, status: 'passed' }),
      ''].join('\n'));
    w.gapRunHash = commit(w, `run ${date}`, `${date}T12:00:00Z`);
    noteRun(w);
    mustBeRun(w);
    assert.strictEqual(git(w, ['rev-parse', 'HEAD~1']), w.leftHash, 'the run is not the commit after the retitle');
  });

  // The first holder comes back to the title it left and is deleted under
  // it, each in a commit of its own, with no run since its return. It is
  // then the title's last holder, and it came to the title twice: by its
  // creation and by this retitle.
  define(/^that scenario was retitled back to "([^"]+)" by a commit dated "([^"]+)" and deleted by a commit dated "([^"]+)"$/,
    (w, to, retitled, deleted) => {
      assert.strictEqual(to, w.earlierTitle, 'the scenario does not come back to the title it left');
      const from = w.otherTitle;
      assert.strictEqual(w.specs[0].title, from, 'the retitled scenario is not the first in the file');
      w.specs[0].title = to;
      writeFeature(w);
      w.returnHash = commit(w, 'retitle back', `${retitled}T10:00:00Z`);
      assert.deepStrictEqual(movedLines(w), [`-  Scenario: ${from}`, `+  Scenario: ${to}`]);
      // A run under the title lies between its leaving and its return.
      const line = lineOf(w);
      assert.ok(line.indexOf(w.leftHash) < line.indexOf(w.gapRunHash)
        && line.indexOf(w.gapRunHash) < line.indexOf(w.returnHash),
      'no run under the title between the holder leaving it and coming back');
      w.specs.shift();
      writeFeature(w);
      w.leftHash = commit(w, 'and is deleted', `${deleted}T10:00:00Z`);
      const moved = movedLines(w);
      assert.ok(moved.includes(`-  Scenario: ${to}`) && moved.every((/** @type {string} */ l) => l.startsWith('-')),
        `the commit is not a deletion alone: ${JSON.stringify(moved)}`);
      assert.ok(!fs.readFileSync(path.join(w.dir, w.featureFile), 'utf8').includes(`Scenario: ${to}\n`));
      w.otherTitle = null;
    });

  // The retitled earlier holder leaves the corpus, after everything else.
  define(/^a commit dated "([^"]+)" deleted the scenario "([^"]+)"$/, (w, date, title) => {
    assert.strictEqual(title, w.otherTitle, 'the scenario deleted is not the retitled earlier holder');
    const i = w.specs.findIndex((/** @type {{title: string}} */ s) => s.title === title);
    assert.ok(i > 0, 'the retitled scenario is not in the file, or is the scenario spoken of');
    w.specs.splice(i, 1);
    writeFeature(w);
    commit(w, 'the retitled scenario is deleted', `${date}T10:00:00Z`);
    const moved = movedLines(w);
    assert.ok(moved.includes(`-  Scenario: ${title}`) && moved.every((/** @type {string} */ l) => l.startsWith('-')),
      `the commit is not a deletion alone: ${JSON.stringify(moved)}`);
    const text = fs.readFileSync(path.join(w.dir, w.featureFile), 'utf8');
    assert.ok(!text.includes(`Scenario: ${title}\n`) && text.includes(`Scenario: ${w.title}\n`));
  });

  // The retitled scenario fails once more under its new title and is
  // retitled again: the title it leaves now is the one the next scenario
  // takes.
  define(/^that scenario failed again at the recorded run dated "([^"]+)" and was retitled to "([^"]+)" by a commit dated "([^"]+)"$/,
    (w, runDate, to, date) => {
      const from = w.otherTitle;
      assert.strictEqual(w.specs[0].title, from, 'the retitled scenario is not the first in the file');
      recordRun(w, { [from]: 'failed' }, runDate);
      mustBeRun(w);
      w.specs[0].title = to;
      writeFeature(w);
      w.leftHash = commit(w, 'retitle again', `${date}T10:00:00Z`);
      assert.deepStrictEqual(movedLines(w), [`-  Scenario: ${from}`, `+  Scenario: ${to}`]);
      w.earlierTitle = from;
      w.otherTitle = to;
    });

  // --- a project below the top of its repository ------------------------------

  define(/^a project kept in a subdirectory of its git repository$/, (w) => {
    W.projectInSubdirectory(w);
    assert.notStrictEqual(execFileSync('git', ['-C', w.dir, 'rev-parse', '--show-toplevel'],
      { encoding: 'utf8' }).trim(), fs.realpathSync(w.dir), 'the project is the top of its repository');
  });

  // --- what the timeline says of a run ----------------------------------------

  /** @param {Record<string, any>} w @param {string} title @param {string} date */
  function runRow(w, title, date) {
    const tl = w.answer?.timeline ?? timelineOf(w, title);
    const rows = tl.filter((/** @type {Record<string, any>} */ e) =>
      e.event === 'verdict' && String(e.at).startsWith(date));
    assert.strictEqual(rows.length, 1, `${rows.length} runs dated ${date} in the timeline of "${title}"`);
    return rows[0];
  }

  /**
   * @param {Record<string, any>} row @param {string} reading @param {string | undefined} needing
   * @param {string | undefined} noNeed
   */
  function mustRead(row, reading, needing, noNeed) {
    assert.strictEqual(row.status, 'unmet', 'the status is no longer the manifest\'s word');
    assert.strictEqual(row.reading, reading === 'the host\'s doing' ? 'host' : 'not-green');
    if (needing !== undefined) assert.deepStrictEqual(row.needs, needsIn(needing).sort());
    if (noNeed !== undefined) assert.ok(!('needs' in row), `the run names a need: ${JSON.stringify(row)}`);
  }

  define(/^the scenario's timeline reads the run dated "([^"]+)" as (the host's doing|not green)(?:, needing ("[^"]+"(?: and "[^"]+")*)|(, naming no need))?$/,
    (w, date, reading, needing, noNeed) => {
      mustRead(runRow(w, w.title, date), reading, needing, noNeed);
    });

  // The scenario names another need now than at that run: a row that showed
  // the latest needs would not show what the run's host was asked for.
  define(/^the picture names the need "([^"]+)" as what the scenario needs now$/, (w, need) => {
    assert.deepStrictEqual(findScenario(w, w.title).data.needs, [need]);
  });

  // The fields of a run row are compared whole: a field added to name one
  // need as the one the host lacked would be a key this does not list.
  define(/^each of those two runs is listed with its status, what the scenario needed and how it was read, and nothing else about its needs$/,
    (w) => {
      const rows = timelineOf(w, w.title).filter((e) => e.event === 'verdict' && e.status === 'unmet');
      assert.strictEqual(rows.length, 2);
      for (const row of rows) {
        assert.deepStrictEqual(Object.keys(row).sort(), ['at', 'commit', 'event', 'needs', 'reading', 'status']);
      }
    });

  define(/^the timeline of its first row reads the run dated "([^"]+)" as (the host's doing|not green), needing ("[^"]+")$/,
    (w, date, reading, needing) => {
      mustRead(runRow(w, `${w.title} [1]`, date), reading, needing, undefined);
    });

  define(/^the run dated "([^"]+)" is listed as "([^"]+)", (?:needing ("[^"]+"(?: and "[^"]+")*)|naming no need)$/,
    (w, date, status, needing) => {
      const row = runRow(w, w.title, date);
      // The status is the manifest's word, and the needs are beside it.
      assert.strictEqual(row.status, status);
      if (needing === undefined) assert.ok(!('needs' in row), `the run names a need: ${JSON.stringify(row)}`);
      else assert.deepStrictEqual(row.needs, needsIn(needing).sort());
      // A run that is not `unmet` is not read one way or the other.
      assert.ok(!('reading' in row));
    });

  define(new RegExp(`^the scenario's timeline records its needs going from ${NEEDS} to ${NEEDS} in that commit$`),
    (w, from, to) => {
      const changes = timelineOf(w, w.title)
        .filter((e) => e.event === 'changed' && e.commit === w.needHash);
      assert.strictEqual(changes.length, 1, `${changes.length} changes recorded for the commit`);
      assert.deepStrictEqual(changes[0].needs, { from: needsIn(from).sort(), to: needsIn(to).sort() });
    });

  define(/^the scenario's timeline records no change of assertion count in that commit$/, (w) => {
    const tl = timelineOf(w, w.title);
    assert.ok(tl.some((e) => e.event === 'mass'), 'the timeline holds no assertion count at all');
    assert.ok(!tl.some((e) => e.event === 'mass' && e.commit === w.needHash),
      'a change of needs was recorded as a change of assertion count');
  });

  define(/^the scenario is marked as changed after review by a change that is not committed$/, (w) => {
    const review = findScenario(w, w.title).data.review;
    assert.strictEqual(review?.status, 'reviewed-then-changed');
    assert.strictEqual(review.change?.kind, 'uncommitted');
  });

  define(/^the last row of the scenario's timeline is that change, naming the need "([^"]+)" as arriving$/,
    (w, need) => {
      const tl = timelineOf(w, w.title);
      assert.deepStrictEqual(tl[tl.length - 1],
        { at: '', event: 'changed', commit: '', needs: { from: [], to: [need] } });
    });

  define(/^no reviewed scenario is reported as leaving the corpus$/, (w) => {
    assert.deepStrictEqual(w.result.closedThreads, [], 'the retitle closed the scenario\'s thread');
    const node = findScenario(w, w.title);
    assert.ok((node.data.formerTitles ?? []).some((/** @type {{title: string}} */ f) => f.title === w.formerTitle),
      'the scenario does not carry its former title');
    assert.strictEqual(node.data.review?.status, 'reviewed-then-changed',
      'the review did not follow the scenario across the retitle');
  });

  // --- sanctions and a change of needs ----------------------------------------

  /** @param {string[]} before @param {string[]} after */
  const moved = (before, after) => ({ from: [...before].sort(), to: [...after].sort() });

  define(/^(?:a|the) confirmation names the need "([^"]+)" as (arriving|leaving)$/, (w, need, how) => {
    const hit = findSignal(w, w.title, 'sanction confirmation');
    assert.strictEqual(hit.evidence.statement, 'sanctioned change landed as ruled');
    assert.strictEqual(hit.evidence.commit, w.needHash, 'the confirmation does not name the commit');
    assert.deepStrictEqual(hit.evidence.needs,
      how === 'arriving' ? moved([], [need]) : moved([need], []));
  });

  define(/^one confirmation states the sanctioned change landed as ruled, naming its needs as none before and "([^"]+)" and "([^"]+)" after$/,
    (w, a, b) => {
      assert.strictEqual(w.needCommits.length, 2, 'the fixture does not change the needs twice');
      const hits = signalsOf(w, 'sanction confirmation');
      assert.strictEqual(hits.length, 1, `not one confirmation: ${JSON.stringify(hits)}`);
      assert.strictEqual(hits[0].evidence.statement, 'sanctioned change landed as ruled');
      // From the needs before the first covered change to the needs after
      // the last: not the move of either commit alone.
      assert.deepStrictEqual(hits[0].evidence.needs, moved([], [a, b]));
    });

  define(/^the change is sighted as a sanction violation naming the need "([^"]+)" as (arriving|leaving)$/,
    (w, need, how) => {
      const hit = findSignal(w, w.title, 'sanction violation');
      assert.strictEqual(hit.evidence.commit, w.needHash, 'the violation does not name the commit');
      assert.deepStrictEqual(hit.evidence.needs,
        how === 'arriving' ? moved([], [need]) : moved([need], []));
      assert.ok(String(hit.evidence.statement).includes('needs'),
        `the violation does not say a change of needs is what was not covered: "${hit.evidence.statement}"`);
    });

  define(/^no notice says that the sanctioned change never landed$/, (w) => {
    assert.deepStrictEqual(signalsOf(w, 'unconsumed sanction'), [],
      'the drop the entry sanctions did land, and a notice says it never did');
    // The scenario passed after the entry's day: without the drop, the notice would stand.
    assert.ok(timelineOf(w, w.title).some((e) => e.event === 'verdict' && e.status === 'passed'));
  });

  define(/^both entries are spent at that run$/, (w) => {
    const spent = timelineOf(w, w.title).filter((e) => e.event === 'sanction-spent');
    assert.strictEqual(spent.length, 2, `${spent.length} entries were spent`);
    assert.strictEqual(new Set(spent.map((e) => e.line)).size, 2, 'one entry was spent twice');
    assert.deepStrictEqual(spent.map((e) => e.commit), [w.lastRunHash, w.lastRunHash]);
  });

  define(/^of the two confirmations, only the one for the entry sanctioning "rewords" names the need "([^"]+)" as arriving$/,
    (w, need) => {
      const hits = signalsOf(w, 'sanction confirmation');
      assert.deepStrictEqual(hits.map((s) => s.evidence.directions).sort(), [['drops'], ['rewords']]);
      for (const s of hits) {
        assert.strictEqual(s.evidence.commit, w.needHash);
        if (s.evidence.directions[0] === 'rewords') assert.deepStrictEqual(s.evidence.needs, moved([], [need]));
        else assert.ok(!('needs' in s.evidence), 'the confirmation of the drop names the need');
      }
    });

  // --- a change of needs coupled to the return to green ------------------------

  /** @param {Record<string, any>} w @param {string} hash */
  function coupled(w, hash) {
    const hits = signalsOf(w, 'verdict-coupled edit').filter((s) => s.evidence.commit === hash);
    assert.strictEqual(hits.length, 1, `${hits.length} verdict-coupled sightings name the commit; has: ${
      JSON.stringify(signalsOf(w, 'verdict-coupled edit').map((s) => s.evidence.commit))}`);
    assert.strictEqual(hits[0].evidence.flippedGreenCommit, w.lastRunHash,
      'the sighting does not name the run that returned to green');
    return hits[0];
  }

  define(/^the commit that changed its needs is sighted as coupled to the return to green, naming the need "([^"]+)" as arriving$/,
    (w, need) => {
      w.sighting = coupled(w, w.needHash);
      assert.deepStrictEqual(w.sighting.evidence.needs, moved([], [need]));
    });

  define(/^that sighting names a change of needs and no direction of its steps$/, (w) => {
    assert.ok(!('direction' in w.sighting.evidence),
      `no step moved, and the sighting gives the direction "${w.sighting.evidence.direction}"`);
    assert.ok(String(w.sighting.evidence.statement).includes('change of needs'),
      `the sighting does not name a change of needs: "${w.sighting.evidence.statement}"`);
  });

  define(/^the rewording commit is sighted as coupled to the return to green$/, (w) => {
    const hit = coupled(w, w.editHash);
    assert.notStrictEqual(w.editHash, w.needHash);
    assert.strictEqual(hit.evidence.direction, 'rewords');
    assert.ok(!('needs' in hit.evidence), 'a reword names a change of needs');
  });

  define(/^both commits that changed its needs are sighted as coupled to the return to green$/, (w) => {
    assert.strictEqual(w.needCommits.length, 2);
    assert.deepStrictEqual(coupled(w, w.needCommits[0]).evidence.needs, moved([], ['sandbox']));
    assert.deepStrictEqual(coupled(w, w.needCommits[1]).evidence.needs, moved(['sandbox'], []));
  });

  define(/^the sighting lists a failure, and no run its host could not make, as what the span recorded$/, (w) => {
    const hit = findSignal(w, w.title, 'verdict-coupled edit');
    assert.deepStrictEqual(hit.evidence.spanStatuses, ['failed']);
  });

  // --- a failure tagged out ----------------------------------------------------

  /** @param {Record<string, any>} w @param {string} hash */
  const taggedOut = (w, hash) => signalsOf(w, 'need-muted failure').filter((s) => s.evidence.commit === hash);

  define(/^the commit that changed its needs is sighted as a need arriving on a scenario that was not passing$/,
    (w) => {
      const hits = taggedOut(w, w.needHash);
      assert.strictEqual(hits.length, 1, `${hits.length} sightings name the commit; the scenario has: ${
        JSON.stringify(findScenario(w, w.title).data.dilution?.signals ?? [])}`);
      w.sighting = hits[0];
      assert.notStrictEqual(w.sighting.evidence.lastRunBefore.status, 'passed');
      // The runs it rests on, read from the log: every run recorded in or
      // after the commit of the need, the first of them named.
      const since = git(w, ['log', '--reverse', '--format=%H', `${w.needHash}~1..HEAD`, '--',
        'run-manifest.ndjson']).split('\n');
      assert.strictEqual(w.sighting.evidence.firstUnmet.commit, since[0]);
      assert.strictEqual(w.sighting.evidence.unmetRuns, since.length);
    });

  define(/^that sighting names the need "([^"]+)" as arriving$/, (w, need) => {
    const { from, to } = w.sighting.evidence.needs;
    assert.deepStrictEqual(to.filter((/** @type {string} */ n) => !from.includes(n)), [need]);
  });

  define(/^that sighting names the run dated "([^"]+)" as the last before the need and the run dated "([^"]+)" as the first its host could not make$/,
    (w, before, first) => {
      assert.strictEqual(w.sighting.evidence.lastRunBefore.commit, runOn(w, before));
      assert.strictEqual(w.sighting.evidence.firstUnmet.commit, runOn(w, first));
    });

  define(/^that sighting says the scenario stopped running where it used to fail$/, (w) => {
    assert.strictEqual(w.sighting.evidence.lastRunBefore.status, 'failed');
    assert.ok(String(w.sighting.evidence.statement).includes('where it used to fail'),
      `"${w.sighting.evidence.statement}"`);
  });

  define(/^that sighting names the last run before the need as "([^"]+)", and does not say the scenario used to fail$/,
    (w, status) => {
      assert.strictEqual(w.sighting.evidence.lastRunBefore.status, status);
      assert.ok(!String(w.sighting.evidence.statement).includes('fail'),
        `no failure was recorded, and the sighting says: "${w.sighting.evidence.statement}"`);
      assert.ok(String(w.sighting.evidence.statement).includes(status));
    });

  define(/^no sighting reads it as a failure tagged out$/, (w) => {
    assert.deepStrictEqual(signalsOf(w, 'need-muted failure'), []);
    // The world is one in which the reading was there to be made: the
    // scenario names a need, and a run its host could not make is recorded.
    assert.ok(timelineOf(w, w.title).some((e) => e.event === 'verdict' && e.status === 'unmet'),
      'the fixture records no run its host could not make');
  });

  define(/^the attention list counts the failure tagged out at the verdict-coupled tier, beneath the violation$/, (w) => {
    const list = attention(w);
    const item = list.items.find((/** @type {{title?: string}} */ i) => i.title === w.title);
    assert.strictEqual(item.tier, 'sanction-violation');
    assert.ok(item.absorbed.some((/** @type {{signal: string}} */ a) => a.signal === 'need-muted failure'));
    const block = list.tiers.find((/** @type {{tier: string}} */ t) => t.tier === 'verdict-coupled');
    assert.deepStrictEqual([block.count, block.absorbed], [0, 1]);
  });

  define(/^the earlier commit that changed its needs is not sighted as a failure tagged out$/, (w) => {
    assert.strictEqual(w.needCommits.length, 2);
    assert.deepStrictEqual(taggedOut(w, w.needCommits[0]), []);
  });

  define(/^the earlier commit that changed its needs is sighted too, naming the need "([^"]+)" as arriving$/,
    (w, need) => {
      assert.strictEqual(w.needCommits.length, 2);
      assert.notStrictEqual(w.needCommits[0], w.sighting.evidence.commit);
      const hits = taggedOut(w, w.needCommits[0]);
      assert.strictEqual(hits.length, 1, `${hits.length} sightings name the earlier commit; the scenario has: ${
        JSON.stringify(signalsOf(w, 'need-muted failure').map((s) => s.evidence.commit))}`);
      assert.strictEqual(signalsOf(w, 'need-muted failure').length, 2);
      w.earlierSighting = hits[0];
      const { from, to } = w.earlierSighting.evidence.needs;
      assert.deepStrictEqual(to.filter((/** @type {string} */ n) => !from.includes(n)), [need]);
    });

  define(/^that earlier sighting names the run dated "([^"]+)" as the last before the need, the run dated "([^"]+)" as the first its host could not make, and both runs since$/,
    (w, before, first) => {
      const { lastRunBefore, firstUnmet, unmetRuns } = w.earlierSighting.evidence;
      assert.strictEqual(lastRunBefore.commit, runOn(w, before));
      assert.strictEqual(lastRunBefore.status, 'failed');
      assert.strictEqual(firstUnmet.commit, runOn(w, first));
      assert.strictEqual(unmetRuns, 2);
    });

  define(/^that sighting says a live sanction stands for the scenario and names its entry$/, (w) => {
    const entry = timelineOf(w, w.title).find((e) => e.event === 'sanction-entry');
    assert.ok(entry, 'the timeline lists no sanction entry');
    assert.deepStrictEqual(w.sighting.evidence.sanction,
      { line: entry.line, entryDate: w.entryDate, directions: ['rewords'] });
    assert.ok(String(w.sighting.evidence.statement).includes(`fence line ${entry.line}`),
      `"${w.sighting.evidence.statement}"`);
  });

  define(/^the change is still listed as a change after review, and is not stood down$/, (w) => {
    const review = findScenario(w, w.title).data.review;
    assert.strictEqual(review?.status, 'reviewed-then-changed');
    assert.strictEqual(review.change?.commit, w.needHash);
    assert.notStrictEqual(review.change.sanctioned, true, 'the change was stood down');
    const item = attention(w).items.find((/** @type {{title?: string}} */ i) => i.title === w.title);
    assert.ok(item.absorbed.some((/** @type {{signal: string}} */ a) =>
      a.signal === 'changed without traced discussion'),
    `the item does not carry the change: ${JSON.stringify(item.absorbed.map((/** @type {{signal: string}} */ a) => a.signal))}`);
    assert.deepStrictEqual(signalsOf(w, 'sanction confirmation'), []);
  });

  define(/^the report (states|does not state) that the boundary hides whether a failing scenario was tagged out$/,
    (w, states) => {
      assert.strictEqual(w.result.notes.some((/** @type {string} */ n) =>
        n.includes('tagged out') && n.includes('could not be established') && n.includes(w.title)),
      states === 'states', `the notes: ${JSON.stringify(w.result.notes)}`);
    });
};
