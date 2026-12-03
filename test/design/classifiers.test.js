'use strict';
// Design-tier tests: implementation-vocabulary worlds for discriminators the
// UAT contract's worlds cannot falsify (adversarial gate-2 findings) — role
// discrimination, negated/interrogative ruling language, latest-negative
// rulings, natural-break distributions, and the identity attack repos.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { reviewState, healingRuling } = require('../../src/review');
const { naturalBreak } = require('../../src/heat');
const { computeFenceSignals, parseFence } = require('../../src/fence');
const { collectHistory } = require('../../src/history');
const { jkey, sha256 } = require('../../src/util');

const NOW = '2026-08-01T12:00:00Z';

/** @param {string} content @param {{role?: string, at?: number}} [o] */
function entry(content, o = {}) {
  return {
    tcNodeId: `id-${sha256(content).slice(0, 8)}`,
    createdAt: o.at ?? 1753000000,
    role: o.role ?? 'user',
    sessionId: 's1',
    content,
    excerpt: content.slice(0, 240),
  };
}

test('an agent-authored ruling never marks a scenario reviewed', () => {
  const state = reviewState(
    [entry('Ruling: "X" is approved as specified.', { role: 'assistant' })],
    undefined, NOW, ['X']);
  assert.strictEqual(state.status, null);
  assert.strictEqual(state.rulings.length, 0);
});

test('a negated ruling term is conversation, not a verdict', () => {
  const state = reviewState(
    [entry('"X" is not approved yet — needs another look.')],
    undefined, NOW, ['X']);
  assert.strictEqual(state.status, null);
});

test('a question containing ruling language is not a ruling', () => {
  const state = reviewState(
    [entry('Can you confirm "X" still passes the linter?')],
    undefined, NOW, ['X']);
  assert.strictEqual(state.status, null);
});

test('"another editing pass" does not mint a review', () => {
  const state = reviewState(
    [entry('Let us do another editing pass on "X" tomorrow.')],
    undefined, NOW, ['X']);
  assert.strictEqual(state.status, null);
});

test('a title carrying ruling vocabulary cannot rule on itself', () => {
  const title = 'The order is approved end to end';
  const state = reviewState(
    [entry(`We talked about "${title}" for an hour, nothing settled.`)],
    undefined, NOW, [title]);
  assert.strictEqual(state.status, null);
});

test('the latest of conflicting rulings decides — negative last means not reviewed', () => {
  const state = reviewState([
    entry('Ruling: "X" is approved.', { at: 1753000000 }),
    entry('Ruling: "X" is declined after the incident.', { at: 1753100000 }),
  ], undefined, NOW, ['X']);
  assert.strictEqual(state.status, null);
  assert.strictEqual(state.ruling?.polarity, 'negative');
  assert.strictEqual(state.rulings.length, 2);
});

test('conflicting rulings at the same instant fall conservative', () => {
  const state = reviewState([
    entry('Ruling: "X" is approved.', { at: 1753000000 }),
    entry('Ruling: "X" is declined.', { at: 1753000000 }),
  ], undefined, NOW, ['X']);
  assert.strictEqual(state.status, null);
});

test('a healing question does not heal', () => {
  const healed = healingRuling(
    [entry('Should we treat "Old title" as renamed to "New title"?')],
    { file: 'f', title: 'Old title' },
    [{ file: 'g', title: 'New title' }]);
  assert.strictEqual(healed, null);
});

test('natural break: distinct heavy cluster splits despite internal spread', () => {
  assert.strictEqual(naturalBreak([50, 30, 8, 5, 2]), 30);
  assert.strictEqual(naturalBreak([40, 38, 6, 5, 4]), 38);
});

test('natural break: near-flat and noise-level differences withhold', () => {
  assert.strictEqual(naturalBreak([3, 4, 3, 4, 3]), null);
  assert.strictEqual(naturalBreak([40, 38]), null);
  assert.strictEqual(naturalBreak([5, 4]), null);
  assert.strictEqual(naturalBreak([10]), null);
});

test('fence pressure fires on user voice only', () => {
  const fences = parseFence([
    '# Out of scope', '', '## Declined', '',
    '- **Partial refunds** — refunding half of an order is declined. (2026-06-12)', '',
  ].join('\n'));
  const agentOnly = computeFenceSignals({
    fences,
    corpus: [],
    allEntries: [entry('Maybe partial refunds deserve another look?', {
      role: 'assistant', at: Math.floor(Date.parse('2026-07-01T00:00:00Z') / 1000),
    })],
    timelines: new Map(),
  });
  assert.strictEqual(agentOnly.pressures.size, 0, 'agent chatter rang the reconsider bell');
});

test('a blatant breach of a verbose fence entry reaches the breach tier', () => {
  const fences = parseFence([
    '# Out of scope', '', '## Declined', '',
    '- **Writing to sources** — feature files, binding registries, the journal',
    '  are never modified. Read-only consumer, permanent, not revisitable.',
    '  Refusals name where the change belongs (feature edits → the normal BDD',
    '  flow, journal writes → treecontext, review status → mined only). (2026-07-24)', '',
  ].join('\n'));
  const { breaches } = computeFenceSignals({
    fences,
    corpus: [{
      key: 'scenario:x',
      file: 'features/design/x.feature',
      title: 'The tool is writing corrections back to the sources',
      steps: ['Given a drifted scenario', 'Then the corrected text is written to the source file'],
    }],
    allEntries: [],
    timelines: new Map(),
  });
  assert.strictEqual(breaches.length, 1);
  assert.strictEqual(breaches[0].kind, 'breach');
});

test('a date quoted in fence prose is not a ruling date', () => {
  const fences = parseFence([
    '# Out of scope', '', '## Declined', '',
    '- **Legacy exports** — per the 2026-09-01 roadmap these stay out. (2026-06-12)', '',
  ].join('\n'));
  assert.strictEqual(fences[0].effectiveDate, '2026-06-12');
  assert.strictEqual(fences[0].firstDate, '2026-06-12');
});

// --- identity attack repos -------------------------------------------------

/** @param {Array<{files: Record<string, string>, date: string}>} commits */
function repoWithHistory(commits) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gt-design-'));
  process.on('exit', () => fs.rmSync(dir, { recursive: true, force: true }));
  const git = (/** @type {string[]} */ args, /** @type {Record<string, string>} */ env = {}) =>
    execFileSync('git', ['-C', dir, ...args], { env: { ...process.env, ...env } });
  git(['init', '-q']);
  git(['config', 'user.email', 't@t']);
  git(['config', 'user.name', 'T']);
  for (const c of commits) {
    fs.rmSync(path.join(dir, 'features'), { recursive: true, force: true });
    for (const [rel, content] of Object.entries(c.files)) {
      const abs = path.join(dir, rel);
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, content);
    }
    git(['add', '-A']);
    git(['commit', '-q', '--allow-empty', '-m', 'c'], {
      GIT_AUTHOR_DATE: c.date, GIT_COMMITTER_DATE: c.date,
    });
  }
  return dir;
}

/** @param {string} title @param {string} body */
function feat(title, body) {
  return `Feature: F\n  Scenario: ${title}\n    Given ${body}\n    Then it holds\n`;
}

/** @param {string} dir current corpus snapshot from the working tree files */
function snapOf(dir) {
  /** @type {Map<string, any>} */
  const snap = new Map();
  const walk = (/** @type {string} */ d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith('.feature')) {
        const text = fs.readFileSync(full, 'utf8');
        const title = /Scenario: (.+)/.exec(text)?.[1] ?? '';
        const body = text.split('\n').filter((l) => /^\s{4}\S/.test(l)).map((l) => l.trim());
        const rel = path.relative(dir, full).split(path.sep).join('/');
        snap.set(jkey(rel, title), {
          file: rel, title, steps: body, bodyHash: sha256(body.join('\n')), needs: [],
        });
      }
    }
  };
  if (fs.existsSync(path.join(dir, 'features'))) walk(path.join(dir, 'features'));
  return snap;
}

test('a transient unparseable commit does not manufacture false breaks', () => {
  const good = { 'features/f.feature': feat('Alpha settles', 'a stable world') };
  const dir = repoWithHistory([
    { files: good, date: '2026-07-01T10:00:00Z' },
    { files: { 'features/f.feature': 'Scenario: broken before any Feature line' }, date: '2026-07-02T10:00:00Z' },
    { files: good, date: '2026-07-03T10:00:00Z' },
  ]);
  const h = collectHistory(dir, 'features', snapOf(dir));
  assert.deepStrictEqual(h.closed, [], 'false closures manufactured');
  const tl = h.timelines.get(jkey('features/f.feature', 'Alpha settles'));
  assert.ok(tl, 'thread lost');
  assert.strictEqual(tl.events[0].date, '2026-07-01T10:00:00Z', 'creation re-dated');
  assert.ok(h.skipped.blobs > 0, 'the skipped parse was not counted');
});

test('a copy of a persisting same-body sibling is not a confirmed rename', () => {
  const dir = repoWithHistory([
    {
      files: {
        'features/g.feature': feat('Gamma settles', 'the shared body'),
        'features/h.feature': feat('Hcopy settles', 'the shared body'),
      },
      date: '2026-07-01T10:00:00Z',
    },
    {
      files: {
        'features/h.feature': feat('Hcopy settles', 'the shared body'),
        'features/d.feature': feat('Delta settles', 'the shared body'),
      },
      date: '2026-07-02T10:00:00Z',
    },
  ]);
  const h = collectHistory(dir, 'features', snapOf(dir));
  const delta = h.timelines.get(jkey('features/d.feature', 'Delta settles'));
  assert.ok(delta, 'delta thread missing');
  assert.deepStrictEqual(delta.formerTitles, [],
    'identity silently transferred from a same-body sibling copy');
  assert.ok(h.closed.some((c) => c.title === 'Gamma settles'),
    'the vanished scenario must close visibly instead');
});

test('a pure working-tree rename is not an uncommitted body change', () => {
  const dir = repoWithHistory([
    { files: { 'features/f.feature': feat('Old name', 'an untouched body') }, date: '2026-07-01T10:00:00Z' },
  ]);
  fs.writeFileSync(path.join(dir, 'features/f.feature'), feat('New name', 'an untouched body'));
  const h = collectHistory(dir, 'features', snapOf(dir));
  const tl = h.timelines.get(jkey('features/f.feature', 'New name'));
  assert.ok(tl, 'renamed thread missing');
  assert.strictEqual(tl.uncommittedChange, false,
    'a body-untouched rename read as a body change');
  assert.deepStrictEqual(tl.formerTitles, [{ file: 'features/f.feature', title: 'Old name' }]);
});

// --- commit order (0.3.2): a commit has a place on the line, or none --------

test('a commit that is not on the line darkens the dilution signals and is never placed by its date', () => {
  const { placeOf, inCommitOrder, computeDilution } = require('../../src/dilution');
  const order = new Map([['aaa', 0], ['bbb', 1]]);
  const place = placeOf(order);
  assert.ok(place('aaa') < place('bbb'));
  // The working tree is not a commit yet: it stands after every commit.
  assert.ok(place('') > place('bbb'));
  assert.strictEqual(inCommitOrder(order)({ commit: '' }, { commit: '' }), 0);
  // Through the engine: a run in a commit the line does not hold, dated
  // squarely between two that it does. It is not slotted in by that date,
  // and the engine does not throw: it derives nothing and says why.
  const key = jkey('features/a.feature', 'A scenario');
  const fenced = jkey('features/a.feature', 'Reviewed by the fence alone');
  const at = '2026-08-01T00:00:00Z';
  /** @param {Map<string, number>} line */
  const read = (line) => computeDilution({
    corpus: [
      { key, file: 'features/a.feature', title: 'A scenario' },
      { key: fenced, file: 'features/a.feature', title: 'Reviewed by the fence alone' },
    ],
    timelines: new Map([[key, {
      events: [{ event: 'created', commit: 'aaa', date: at }],
      formerTitles: [], uncommittedChange: false, lastCommittedChange: null,
      mass: [{ commit: 'aaa', date: at, thens: 1 }],
      needs: [{ commit: 'aaa', date: at, needs: [] }],
    }]]),
    massSeries: new Map([[key, [{ commit: 'aaa', date: at, thens: 1, rows: null }]]]),
    closed: [],
    verdicts: {
      available: true,
      runs: [{ commit: 'zzz', date: '2026-08-02T00:00:00Z' }],
      series: new Map([[key, [{ commit: 'zzz', date: '2026-08-02T00:00:00Z', status: 'passed' }]]]),
    },
    sanctions: [
      {
        file: 'features/a.feature', title: 'Reviewed by the fence alone', directions: ['rewords'],
        malformed: false, line: 7, entryDate: '2026-07-30', removed: false,
      },
      {
        file: 'features/a.feature', title: 'A scenario', directions: [],
        malformed: true, line: 9, entryDate: '2026-07-30', removed: false,
      },
    ],
    reviewedKeys: new Set([key]),
    truncatedBefore: null,
    order: line,
    outlineNeeds: new Map(),
    unreadable: new Map(),
  });
  const out = read(order);
  assert.strictEqual(out.dark, true);
  assert.strictEqual(out.signals.size, 0);
  assert.strictEqual(out.timelinesOut.size, 0, 'a timeline was laid out from a history that moved');
  assert.strictEqual(out.covered.size, 0);
  assert.strictEqual(out.sanctionedDeletions.size, 0);
  const moved = out.notes.filter((n) => /history moved while it was being read/.test(n));
  assert.strictEqual(moved.length, 1, `notes: ${JSON.stringify(out.notes)}`);
  assert.match(moved[0], /commit zzz /);
  assert.match(moved[0], /dilution signals are dark/);
  // What the fence file says by itself still stands.
  assert.deepStrictEqual(out.provenance.get(fenced), { entryDate: '2026-07-30', line: 7 });
  assert.ok(out.notes.some((n) => /names no direction/.test(n)), 'the malformed entry went unsaid');
  // The same history with that commit on the line is read.
  const lit = read(new Map([['aaa', 0], ['zzz', 1], ['bbb', 2]]));
  assert.strictEqual(lit.dark, false);
  assert.ok(!lit.notes.some((n) => /history moved/.test(n)));
  assert.deepStrictEqual((lit.timelinesOut.get(key) ?? []).map((r) => r.event),
    ['sanction-entry', 'mass', 'created', 'verdict']);
  assert.deepStrictEqual(lit.provenance.get(fenced), { entryDate: '2026-07-30', line: 7 });
});

test('a history that moves while a refresh reads it darkens the dilution signals; the refresh does not fail',
  { skip: process.platform === 'win32' ? 'the stand-in for git is a shell script' : false },
  async () => {
    const gt = require('../../index');
    const feature = (/** @type {string} */ then) =>
      `Feature: F\n  Scenario: Sanctioned intent\n    Given a paid order\n    Then ${then}\n`;
    const fence = ['# Out of scope', '', '## Sanctioned changes', '',
      '- **features/f.feature** / "Sanctioned intent" — direction: **rewords**.',
      '  Ruled during scoping. (2026-08-02)', ''].join('\n');
    const row = (/** @type {string} */ extra) =>
      `${JSON.stringify({ file: 'features/f.feature', title: 'Sanctioned intent', status: 'passed' })}\n${extra}`;
    const dir = repoWithHistory([
      {
        files: { 'features/f.feature': feature('the refund settles'), 'OUT-OF-SCOPE.md': fence },
        date: '2026-08-02T10:00:00Z',
      },
      { files: { 'features/f.feature': feature('the refund settles promptly') }, date: '2026-08-03T10:00:00Z' },
      {
        files: { 'features/f.feature': feature('the refund settles promptly'), 'run-manifest.ndjson': row('') },
        date: '2026-08-04T10:00:00Z',
      },
    ]);
    const opts = { root: dir, journal: null, now: new Date('2026-08-20T10:00:00Z') };

    // A stand-in for git: the first-parent line is answered without its
    // newest commit, as if it had been read before that commit was made.
    // Every other read sees the whole history.
    const realGit = execFileSync('sh', ['-c', 'command -v git'], { encoding: 'utf8' }).trim();
    const bin = fs.mkdtempSync(path.join(os.tmpdir(), 'gt-design-bin-'));
    process.on('exit', () => fs.rmSync(bin, { recursive: true, force: true }));
    fs.writeFileSync(path.join(bin, 'git'), [
      '#!/bin/sh',
      'for last; do :; done',
      `if [ "$last" = "--format=%H" ]; then "${realGit}" "$@" | sed '$d'; else exec "${realGit}" "$@"; fi`,
      ''].join('\n'), { mode: 0o755 });
    const head = execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    const pathBefore = process.env.PATH;
    /** @param {Record<string, unknown>} summary */
    const said = (summary) => /** @type {{dark: string[], absent: string[], notes: string[]}} */ (summary);
    /** @type {ReturnType<typeof said>} */
    let moved;
    try {
      process.env.PATH = `${bin}${path.delimiter}${pathBefore}`;
      moved = said(await gt.refresh(opts));
    } finally {
      process.env.PATH = pathBefore;
    }
    assert.ok(moved.dark.includes('dilution signals'), `dark: ${JSON.stringify(moved.dark)}`);
    assert.ok(!moved.absent.includes('change history'), 'the change history was read, and is not absent');
    const why = moved.notes.filter((n) => /history moved while it was being read/.test(n));
    assert.strictEqual(why.length, 1, `notes: ${JSON.stringify(moved.notes)}`);
    assert.ok(why[0].includes(head), 'the note does not name the commit that has no place');
    const scenario = (/** @type {ReturnType<typeof gt.dumpPicture>} */ d) =>
      /** @type {{data: Record<string, any>}} */ (d.nodes.find((n) => n.kind === 'scenario'));
    const darkNode = scenario(gt.dumpPicture(path.join(dir, '.gherkin-trace')));
    assert.strictEqual(darkNode.data.dilution, undefined);
    assert.strictEqual(darkNode.data.dilutionTimeline, undefined);
    assert.throws(() => gt.queryDilution('Sanctioned intent', opts),
      (e) => e instanceof gt.GtRefusal && /history moved/.test(e.message) && !/git repository/.test(e.message));
    assert.ok(gt.queryAttention(opts).limitations.some((/** @type {string} */ l) => /dilution signals dark/.test(l)));

    // The next refresh, on a history that holds still, reads it all.
    const lit = said(await gt.refresh(opts));
    assert.ok(!lit.dark.includes('dilution signals'));
    assert.ok(!lit.notes.some((n) => /history moved/.test(n)));
    const litNode = scenario(gt.dumpPicture(path.join(dir, '.gherkin-trace')));
    assert.deepStrictEqual(
      litNode.data.dilution.signals.map((/** @type {{signal: string}} */ s) => s.signal),
      ['sanction confirmation']);
    assert.strictEqual(gt.queryDilution('Sanctioned intent', opts).timeline.at(-1)?.commit, head);
  });

test('dark dilution signals are refused with the reason that holds: here, no change history', async () => {
  const gt = require('../../index');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gt-design-'));
  process.on('exit', () => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dir, 'features'));
  fs.writeFileSync(path.join(dir, 'features/f.feature'), feat('A scenario', 'a body'));
  const opts = { root: dir, journal: null, now: new Date('2026-08-20T10:00:00Z') };
  const summary = /** @type {{dark: string[], absent: string[]}} */ (await gt.refresh(opts));
  assert.ok(summary.absent.includes('change history') && summary.dark.includes('dilution signals'));
  assert.throws(() => gt.queryDilution('A scenario', opts),
    (e) => e instanceof gt.GtRefusal && /no readable change history/.test(e.message)
      && !/history moved/.test(e.message));
});

test('the working tree\'s rows come last in a dilution timeline', () => {
  const { computeDilution } = require('../../src/dilution');
  const key = jkey('features/a.feature', 'A scenario');
  const at = '2026-08-01T00:00:00Z';
  const out = computeDilution({
    corpus: [{ key, file: 'features/a.feature', title: 'A scenario' }],
    timelines: new Map([[key, {
      events: [
        { event: 'created', commit: 'aaa', date: at },
        { event: 'changed', commit: '', date: '' },
      ],
      formerTitles: [], uncommittedChange: true, lastCommittedChange: at,
      mass: [{ commit: 'aaa', date: at, thens: 1 }],
      needs: [{ commit: 'aaa', date: at, needs: [] }],
    }]]),
    massSeries: new Map([[key, [{ commit: 'aaa', date: at, thens: 1, rows: null }]]]),
    closed: [],
    verdicts: {
      available: true,
      runs: [{ commit: 'bbb', date: '2026-08-02T00:00:00Z' }],
      series: new Map([[key, [{ commit: 'bbb', date: '2026-08-02T00:00:00Z', status: 'passed' }]]]),
    },
    sanctions: [],
    reviewedKeys: new Set([key]),
    truncatedBefore: null,
    order: new Map([['aaa', 0], ['bbb', 1]]),
    outlineNeeds: new Map(),
    unreadable: new Map(),
  });
  assert.deepStrictEqual((out.timelinesOut.get(key) ?? []).map((r) => [r.event, r.commit]), [
    ['mass', 'aaa'], ['created', 'aaa'], ['verdict', 'bbb'], ['changed', ''],
  ]);
});
