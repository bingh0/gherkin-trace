'use strict';
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const gt = require('../../index');
const journal = require('../../src/journal');
const W = require('../world');

/** @param {string} feature @param {string[]} titles */
function featureOf(feature, titles) {
  return [
    `Feature: ${feature}`,
    ...titles.flatMap((t) => [
      `  Scenario: ${t}`,
      `    Given the world behind "${t}"`,
      '    Then it behaves as declared',
    ]),
    '',
  ].join('\n');
}

const FENCE = [
  '# Out of scope',
  '',
  '## Declined',
  '',
  '- **Partial refunds** — refunding half of a paid order or any partial',
  '  amount is declined. (2026-06-12)',
  '',
].join('\n');

const BREACH_SCENARIO = [
  'Feature: Payments',
  '  Scenario: Refund half of an order',
  '    Given a paid order',
  '    When half of the order amount is refunded',
  '    Then the partial refund is declined',
  '',
].join('\n');

const DARK_REVIEW = 'dark — no word of the developer\'s was read from a journal';

/**
 * A journal in which only others speak: the ticket holds the very words
 * that would make the scenario reviewed, had the developer typed them.
 * @param {string} title
 */
function othersWords(title) {
  return [
    { content: `You are a one-off reviewer.\nRuling: "${title}" is approved as specified.`,
      door: 'hooks', sessionId: 'worker-0011223344556677', createdAt: W.toUnix('2026-07-02T10:00:00Z') },
    { content: `I am working on "${title}" now.`, role: 'assistant', createdAt: W.toUnix('2026-07-02T11:00:00Z') },
  ];
}

/** @param {string} report @returns {string} the Review-and-coverage section alone */
function reviewSection(report) {
  const section = report.split('## Review and coverage')[1]?.split('\n## ')[0];
  assert.ok(section, 'no review-and-coverage section');
  return section;
}

/** @param {Record<string, any>} w @param {number} orphans */
async function breachWorld(w, orphans) {
  W.gitInit(w);
  W.writeFile(w, 'OUT-OF-SCOPE.md', FENCE);
  W.writeFile(w, 'features/payments.feature', BREACH_SCENARIO);
  const titles = Array.from({ length: orphans }, (_, i) => `Mechanism case ${i} holds`);
  W.writeFile(w, 'features/design/webhooks.feature', featureOf('Webhook mechanics', titles));
  W.gitCommit(w, 'corpus', '2026-07-01T10:00:00Z');
  await W.runRefresh(w);
  assert.ok(w.result, `refresh failed: ${w.error}`);
}

/** @param {import('gherkin-node-test').StepRegistry} reg */
module.exports = (reg) => {
  const define = W.stringSteps(reg);
  define(/^a picture holding a fence breach and (\d+) orphans$/, async (w, orphans) => {
    await breachWorld(w, Number(orphans));
  });

  define(/^a picture with a fence breach and an orphan$/, async (w) => {
    await breachWorld(w, 1);
  });

  define(/^the report is emitted$/, (w) => {
    w.report = gt.emitReport({ root: w.dir });
  });

  define(/^the attention list is the first section of the report$/, (w) => {
    const sections = w.report.split('\n').filter((/** @type {string} */ l) => l.startsWith('## '));
    assert.strictEqual(sections[0], '## Attention');
  });

  define(/^the report is emitted and the attention list is asked for$/, (w) => {
    w.report = gt.emitReport({ root: w.dir });
    w.list = gt.queryAttention({ root: w.dir });
  });

  define(/^the report's attention section lists the same items in the same order as the answer$/,
    (w) => {
      const lines = w.report.split('\n').filter((/** @type {string} */ l) => /^\d+\. \[/.test(l));
      assert.strictEqual(lines.length, w.list.items.length, 'item counts differ');
      w.list.items.forEach((/** @type {{title?: string, sessionId?: string, topic?: string, tier: string}} */ item,
        /** @type {number} */ i) => {
        const label = item.title ?? item.sessionId ?? item.topic ?? '';
        assert.ok(lines[i].includes(label) && lines[i].includes(`[${item.tier}]`),
          `line ${i} "${lines[i]}" does not match item "${label}"`);
      });
    });

  define(/^a picture with (\d+) reviewed scenarios, (\d+) reviewed-then-changed scenario, (\d+) orphans, and a contested region$/,
    async (w, reviewed, changed, orphans) => {
      W.gitInit(w);
      const nRev = Number(reviewed);
      const titles = Array.from({ length: nRev }, (_, i) => `Case c${i + 1} in orders settles fully`);
      W.writeFile(w, 'features/orders.feature', featureOf('Orders', titles));
      const lapsed = 'Ledger entries reconcile nightly';
      assert.strictEqual(Number(changed), 1);
      W.writeFile(w, 'features/ledger.feature', featureOf('Ledger', [lapsed]));
      const orphanTitles = Array.from({ length: Number(orphans) },
        (_, i) => `Mechanism case ${i} holds`);
      W.writeFile(w, 'features/design/webhooks.feature',
        featureOf('Webhook mechanics', orphanTitles));
      W.gitCommit(w, 'corpus', '2026-07-01T10:00:00Z');
      const start = W.toUnix('2026-07-20T10:00:00Z');
      await W.createJournalStore(w, [
        ...titles.map((t, i) => ({
          content: `Ruling: "${t}" is approved as specified.`,
          role: 'user',
          sessionId: 'ruling-session',
          createdAt: start + i * 60,
        })),
        {
          content: `Ruling: "${lapsed}" is approved as specified.`,
          role: 'user',
          sessionId: 'ruling-session',
          createdAt: start + nRev * 60,
        },
        // a contested region: heavy discussion of the ledger scenario that
        // outlives its spec change
        ...Array.from({ length: 25 }, (_, i) => ({
          content: `Round ${i}: "${lapsed}" is still being argued over and over.`,
          role: 'user',
          sessionId: 'ledger-talk',
          createdAt: W.toUnix('2026-07-26T09:00:00Z') + i * 60,
        })),
        ...Array.from({ length: 2 }, (_, i) => ({
          content: `Ambient note ${i} about the deploy tooling and the runners.`,
          role: 'user',
          sessionId: 'bg-one',
          createdAt: W.toUnix('2026-07-03T09:00:00Z') + i * 60,
        })),
      ]);
      W.writeFile(w, 'features/ledger.feature',
        featureOf('Ledger', [lapsed]).replace('it behaves as declared', 'it reconciles after the batch run'));
      W.gitCommit(w, 'post-ruling change', '2026-07-25T10:00:00Z');
      await W.runRefresh(w);
      assert.ok(w.result, `refresh failed: ${w.error}`);
      w.lapsed = lapsed;
      w.orphanTitles = orphanTitles;
    });

  define(/^the report states the reviewed set holds (\d+) scenarios$/, (w, n) => {
    assert.ok(w.report.includes(`Reviewed set: ${n} scenario(s)`),
      'reviewed-set count missing from the report');
  });

  define(/^the report lists the reviewed-then-changed scenario, both orphans, and the contested region$/,
    (w) => {
      // Assert against the Review-and-coverage SECTION alone — the heat and
      // attention sections must not satisfy these by accident.
      const section = w.report.split('## Review and coverage')[1]?.split('\n## ')[0];
      assert.ok(section, 'no review-and-coverage section');
      assert.ok(section.includes(`"${w.lapsed}"`), 'reviewed-then-changed scenario not listed');
      for (const t of w.orphanTitles) {
        assert.ok(section.includes(`"${t}"`), `orphan "${t}" not listed`);
      }
      assert.ok(section.includes('region ledger-talk'), 'contested region not listed');
    });

  define(/^a picture built by a refresh$/, async (w) => {
    W.gitInit(w);
    W.writeFile(w, 'features/orders.feature', featureOf('Orders', ['Orders settle end to end']));
    W.gitCommit(w, 'corpus', '2026-07-01T10:00:00Z');
    await W.runRefresh(w);
    assert.ok(w.result, `refresh failed: ${w.error}`);
  });

  define(/^the report states the refresh time$/, (w) => {
    assert.ok(w.report.includes(`Refresh time: ${w.result.refreshedAt}`));
  });

  define(/^the report states the sources read$/, (w) => {
    assert.ok(w.report.includes('Sources read:'));
    assert.ok(w.report.includes('features/orders.feature'));
  });

  define(/^the report states the tool version that emitted it$/, (w) => {
    const version = require('../../package.json').version;
    assert.ok(w.report.includes(`Tool: gherkin-trace v${version}`));
  });

  define(/^the report states the reviewed set and the reviewed-then-changed scenarios as dark, with no count$/,
    (w) => {
      const section = reviewSection(w.report);
      assert.match(section, /^Reviewed set: dark — no word of the developer's was read from a journal$/m);
      assert.match(section, /^Reviewed-then-changed: dark — no word of the developer's was read from a journal$/m);
    });

  define(/^the report still counts (\d+) orphans$/, (w, n) => {
    assert.match(reviewSection(w.report), new RegExp(`^Orphans: ${n}$`, 'm'));
  });

  define(/^a picture built with (no journal|a journal that .+|a journal gherkin-trace could not read|a journal in which .+|no change history|discussion that has no natural break)$/,
    async (w, which) => {
      const title = 'Orders settle end to end';
      if (which === 'no change history') W.project(w); else W.gitInit(w);
      W.writeFile(w, 'features/orders.feature', featureOf('Orders', [title]));
      if (which === 'a journal that holds no entries') await W.createJournalStore(w, []);
      if (which === 'a journal that holds only others\' words') {
        await W.createJournalStore(w, othersWords(title));
        W.writeFile(w, 'OUT-OF-SCOPE.md', FENCE);
      }
      if (which === 'a journal that holds only client envelopes') {
        await W.createJournalStore(w, [{ content: `<task-notification>\nRuling: "${title}" is approved.\n</task-notification>` }]);
      }
      if (which === 'a journal in which the developer typed a question that names a scenario') {
        await W.createJournalStore(w, [...othersWords(title), { content: `How far along is "${title}"?` }]);
      }
      if (which === 'a journal in which the developer typed a ruling word that names no scenario') {
        // No common word in it: only the search for ruling words finds it.
        await W.createJournalStore(w, [...othersWords(title), { content: 'Approved.' }]);
      }
      if (which === 'a journal gherkin-trace could not read') {
        // It holds the very ruling that would make the scenario reviewed.
        await W.createJournalStore(w, [{ content: `Ruling: "${title}" is approved as specified.` }]);
        const previous = journal.setTreecontextNames(['treecontext-mcp-absent', 'treecontext-absent']);
        w.defer(() => journal.setTreecontextNames(previous));
      }
      if (which === 'discussion that has no natural break') {
        await W.createJournalStore(w, [3, 4, 3, 4, 3].flatMap((n, s) => Array.from({ length: n }, (_, i) => ({
          content: `Note ${i} of session ${s} about the build and the release of the tool.`,
          sessionId: `flat-${s}`, createdAt: W.toUnix('2026-07-03T09:00:00Z') + s * 86400 + i * 60,
        }))));
      }
      if (which !== 'no change history') W.gitCommit(w, 'corpus', '2026-07-01T10:00:00Z');
      await W.runRefresh(w);
      assert.ok(w.result, `refresh failed: ${w.error}`);
    });

  define(/^the report states (the contested regions|the closed threads) as (dark|withheld)$/, (w, count, says) => {
    const label = count === 'the contested regions' ? 'Contested regions' : 'Closed threads';
    const reason = says === 'withheld' ? 'no natural break in discussion density'
      : count === 'the contested regions' ? 'no journal evidence was mined' : 'no change history was read';
    assert.ok(reviewSection(w.report).split('\n').includes(`${label}: ${says} — ${reason}`), reviewSection(w.report));
  });

  define(/^the invariant check and the sidecar are asked for$/, (w) => {
    try {
      w.invariant = gt.queryInvariant({ root: w.dir });
    } catch (e) {
      w.refusal = e;
    }
    w.blob = JSON.parse(fs.readFileSync(path.join(w.dir, '.gherkin-trace', 'sidecar.json'), 'utf8'));
  });

  define(/^the invariant check refuses, since no word of the developer's was read$/, (w) => {
    assert.ok(w.refusal, `the audit answered: ${JSON.stringify(w.invariant)}`);
    assert.match(w.refusal.message, /review status is dark \(no word of the developer's was read/);
  });

  define(/^the sidecar states the reviewed set as dark$/, (w) => {
    const row = w.blob.rows.find((/** @type {{label: string}} */ r) => r.label === 'reviewed');
    assert.strictEqual(row.value, 'dark');
    assert.strictEqual(row.status, 'dark');
  });

  define(/^the refresh notes say that no word of the developer's was found$/, (w) => {
    assert.strictEqual(w.result.notes.filter((/** @type {string} */ n) =>
      n.startsWith('no word of the developer\'s was found in the journal')).length, 1, JSON.stringify(w.result.notes));
  });

  define(/^the dilution timeline of a scenario says that nobody can tell whether it is watched$/, (w) => {
    assert.throws(() => gt.queryDilution('Orders settle end to end', { root: w.dir }),
      /whether "Orders settle end to end" is watched cannot be told — review status is dark/);
  });

  define(/^the attention list says that fence pressure cannot be told$/, (w) => {
    assert.ok(gt.queryAttention({ root: w.dir }).limitations.some(
      (/** @type {string} */ l) => l.startsWith('fence pressure cannot be told')));
  });

  define(/^a scenario deleted from a project with (.+)$/, async (w, which) => {
    W.gitInit(w);
    const title = 'Refund a cancelled order';
    W.writeFile(w, 'features/orders.feature', featureOf('Orders', ['Orders settle end to end']));
    W.writeFile(w, 'features/refunds.feature', featureOf('Refunds', [title]));
    if (which !== 'no journal') await W.createJournalStore(w, which === 'a journal that holds no entries' ? [] : othersWords(title));
    W.gitCommit(w, 'corpus', '2026-07-01T10:00:00Z');
    fs.rmSync(path.join(w.dir, 'features/refunds.feature'));
    W.gitCommit(w, 'drop refunds', '2026-07-05T10:00:00Z');
    w.closedTitle = title;
  });

  define(/^the report lists the closed thread with its review status dark$/, (w) => {
    const line = reviewSection(w.report).split('\n')
      .find((/** @type {string} */ l) => l.startsWith(`- "${w.closedTitle}"`));
    assert.ok(line?.endsWith(' — review status dark at closure'), `${line}`);
  });

  define(/^a picture built with no journal, where "([^"]+)" was changed in a way its sanction does not cover$/,
    async (w, title) => {
      W.gitInit(w);
      W.writeFile(w, 'features/orders.feature', featureOf('Orders', [title]));
      W.writeFile(w, 'OUT-OF-SCOPE.md', [
        '# Out of scope', '',
        '## Sanctioned changes', '',
        `- **features/orders.feature** / "${title}" — direction: **adds**. (2026-07-02)`, '',
      ].join('\n'));
      W.gitCommit(w, 'corpus', '2026-07-01T10:00:00Z');
      W.writeFile(w, 'features/orders.feature',
        featureOf('Orders', [title]).replace('it behaves as declared', 'it behaves otherwise'));
      W.gitCommit(w, 'reword', '2026-07-05T10:00:00Z');
      await W.runRefresh(w);
      assert.ok(w.result, `refresh failed: ${w.error}`);
      assert.ok(w.result.dark.includes('review status'), 'the world is meant to have a dark review status');
    });

  define(/^the report states the reviewed-then-changed scenarios as dark with (\d+) known from the out-of-scope list$/,
    (w, n) => {
      assert.ok(reviewSection(w.report).split('\n').includes(
        `Reviewed-then-changed: ${DARK_REVIEW}; ${n} known from the out-of-scope list alone`), reviewSection(w.report));
    });

  define(/^the report lists "([^"]+)" under the reviewed-then-changed scenarios$/, (w, title) => {
    const listed = reviewSection(w.report).split('Reviewed-then-changed:')[1].split('Orphans:')[0];
    assert.ok(listed.includes(`- "${title}" (`), listed);
  });

  define(/^a picture that holds no record of its parser$/, async (w) => {
    await breachWorld(w, 1);
    const db = new DatabaseSync(path.join(w.dir, '.gherkin-trace', 'picture.db'));
    db.exec("DELETE FROM meta WHERE key = 'parser'");
    db.close();
  });

  define(/^the report says that the parser was not recorded$/, (w) => {
    assert.ok(w.report.split('\n').includes('Parser: not recorded by the refresh that built this picture'));
  });

  define(/^a picture built with no journal, whose fence sanctions a change to "([^"]+)"$/, async (w, title) => {
    W.gitInit(w);
    W.writeFile(w, 'features/orders.feature', featureOf('Orders', [title]));
    W.writeFile(w, 'OUT-OF-SCOPE.md', [
      '# Out of scope', '',
      '## Sanctioned changes', '',
      `- **features/orders.feature** / "${title}" — direction: **rewords**. (2026-07-02)`, '',
    ].join('\n'));
    W.gitCommit(w, 'corpus', '2026-07-01T10:00:00Z');
    await W.runRefresh(w);
    assert.ok(w.result, `refresh failed: ${w.error}`);
    assert.ok(w.result.dark.includes('review status'), 'the world is meant to have a dark review status');
  });

  define(/^the report states the reviewed set as dark with (\d+) scenario known from the out-of-scope list$/,
    (w, n) => {
      assert.ok(reviewSection(w.report).includes(`Reviewed set: ${DARK_REVIEW}; `
        + `${n} scenario(s) known from the out-of-scope list alone`), reviewSection(w.report));
    });

  define(/^the report lists "([^"]+)" under the reviewed set$/, (w, title) => {
    const listed = reviewSection(w.report).split('Reviewed-then-changed:')[0];
    assert.ok(listed.includes(`- "${title}" (`), listed);
  });

  define(/^a project that has (.+)$/, (w, which) => {
    W.gitInit(w);
    W.writeFile(w, 'features/orders.feature', featureOf('Orders', ['Orders settle end to end']));
    const own = path.dirname(require.resolve('gherkin-node-test/package.json'));
    const at = path.join(w.dir, 'node_modules', 'gherkin-node-test');
    if (which === 'the copy gherkin-trace reads with') {
      fs.mkdirSync(path.dirname(at), { recursive: true });
      fs.symlinkSync(own, at, 'junction');
    } else if (which === 'another copy, with the same code') {
      fs.cpSync(own, at, { recursive: true });
    } else if (which === 'another copy, of the same version, that ships one more file') {
      fs.cpSync(own, at, { recursive: true });
      const manifest = JSON.parse(fs.readFileSync(path.join(at, 'package.json'), 'utf8'));
      W.writeFile(w, 'node_modules/gherkin-node-test/package.json',
        JSON.stringify({ ...manifest, files: [...manifest.files, 'lib/**/*.js'] }));
      W.writeFile(w, 'node_modules/gherkin-node-test/lib/deep/lexer.js', 'module.exports = {};\n');
    } else if (which === 'a copy that cannot be read') {
      W.writeFile(w, 'node_modules/gherkin-node-test/package.json', '{ not json');
    } else if (which === 'another copy, of the same version, with another entry file') {
      fs.cpSync(own, at, { recursive: true });
      fs.appendFileSync(path.join(at, 'index.js'), '\n// a build that is not released yet\n');
    } else if (which === 'another copy, of version 0.13.0') {
      W.writeFile(w, 'node_modules/gherkin-node-test/package.json',
        JSON.stringify({ name: 'gherkin-node-test', version: '0.13.0', main: 'lib/index.js' }));
      W.writeFile(w, 'node_modules/gherkin-node-test/lib/index.js', 'module.exports = {};\n');
    } else {
      assert.strictEqual(which, 'no copy');
    }
  });

  define(/^the project gains another copy of the parser and the report is emitted again$/, (w) => {
    W.writeFile(w, 'node_modules/gherkin-node-test/package.json',
      JSON.stringify({ name: 'gherkin-node-test', version: '0.13.0', main: 'index.js' }));
    W.writeFile(w, 'node_modules/gherkin-node-test/index.js', 'module.exports = {};\n');
    w.second = gt.emitReport({ root: w.dir });
  });

  define(/^a refresh runs and the report is emitted$/, async (w) => {
    await W.runRefresh(w);
    assert.ok(w.result, `refresh failed: ${w.error}`);
    w.report = gt.emitReport({ root: w.dir });
    w.parserLine = w.report.split('\n').find((/** @type {string} */ l) => l.startsWith('Parser: '));
    assert.ok(w.report.split('\n## Inputs\n')[1]?.includes(`\n${w.parserLine}\n`), 'the inputs hold no Parser line');
  });

  define(/^the report states the version of the parser that read the feature files$/, (w) => {
    const { version } = require('gherkin-node-test/package.json');
    assert.ok(w.parserLine.startsWith(`Parser: gherkin-node-test v${version}, `), w.parserLine);
  });

  define(/^the report says (.+) of what is found from the project's root$/, (w, what) => {
    const { version } = require('gherkin-node-test/package.json');
    const another = 'installed with gherkin-trace; from the project\'s root another copy was found, ';
    const tail = /** @type {Record<string, string>} */ ({
      'that it is the one that read': "the copy found from the project's root",
      'that it is another copy with the same code': `${another}v${version}, with the same code`,
      'that it is of the same version and its code differs': `${another}v${version}, whose code differs`,
      'that it is version 0.13.0 and its code differs': `${another}v0.13.0, whose code differs`,
      'that a copy was found that could not be read': `${another}which could not be read`,
      'that none was found': "installed with gherkin-trace; no copy was found from the project's root",
    })[what];
    assert.ok(tail, `no expectation for "${what}"`);
    // The whole line, so that nothing else, such as an install path, rides in it.
    assert.strictEqual(w.parserLine, `Parser: gherkin-node-test v${version}, ${tail}`);
  });

  define(/^the refresh notes say (nothing of another parser|that the other copy .+)$/, (w, what) => {
    const said = w.result.notes.filter((/** @type {string} */ n) => n.startsWith('the feature files were read by'));
    assert.strictEqual(said.length, what === 'nothing of another parser' ? 0 : 1, JSON.stringify(w.result.notes));
    if (what === 'that the other copy differs') assert.ok(said[0].includes('has different code'), said[0]);
    if (what === 'that the other copy could not be read') assert.ok(said[0].includes('could not be read'), said[0]);
    for (const n of said) assert.ok(!n.includes(w.dir), `a path in the note: ${n}`);
  });

  define(/^a report emitted over a picture$/, async (w) => {
    await breachWorld(w, 1);
    w.first = gt.emitReport({ root: w.dir });
  });

  define(/^the report is emitted again with no source changes and no new refresh$/, (w) => {
    w.second = gt.emitReport({ root: w.dir });
  });

  define(/^the two reports are byte-identical$/, (w) => {
    assert.strictEqual(w.second, w.first);
  });

  define(/^a report emitted and committed after a refresh$/, async (w) => {
    await breachWorld(w, 1);
    w.first = gt.emitReport({ root: w.dir });
    W.gitCommit(w, 'commit the report artifacts', '2026-07-27T15:00:00Z');
  });

  define(/^a new refresh runs over byte-identical sources and the report is emitted$/,
    async (w) => {
      w.clock = new Date(w.clock.getTime() + 60 * 60 * 1000);
      await W.runRefresh(w);
      assert.ok(w.result, `second refresh failed: ${w.error}`);
      w.second = gt.emitReport({ root: w.dir });
    });

  define(/^the two reports differ only in the stated refresh time$/, (w) => {
    const a = w.first.split('\n');
    const b = w.second.split('\n');
    assert.strictEqual(a.length, b.length, 'reports differ in shape');
    const diffs = [];
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) diffs.push({ from: a[i], to: b[i] });
    }
    assert.strictEqual(diffs.length, 1,
      `expected exactly one differing line, got ${JSON.stringify(diffs)}`);
    assert.ok(diffs[0].from.startsWith('Refresh time:'), 'the differing line is not the refresh time');
  });

  define(/^a refresh that failed partway through$/, async (w) => {
    W.gitInit(w);
    W.writeFile(w, 'features/orders.feature', featureOf('Orders', ['Orders settle end to end']));
    W.gitCommit(w, 'corpus', '2026-07-01T10:00:00Z');
    // A prior GOOD picture: the dangerous world is a stale report served
    // after the later failure, not merely a missing one.
    await W.runRefresh(w);
    assert.ok(w.result, `first refresh failed: ${w.error}`);
    const dir = path.join(w.dir, 'journal');
    fs.mkdirSync(dir, { recursive: true });
    w.journalPath = path.join(dir, 'treecontext.db');
    fs.writeFileSync(w.journalPath, 'these bytes are not a sqlite database');
    await W.runRefresh(w);
    assert.ok(w.error, 'expected the refresh to fail');
  });

  define(/^a report is asked for$/, (w) => {
    w.report = null;
    w.error = null;
    try {
      w.report = gt.emitReport({ root: w.dir });
    } catch (e) {
      w.error = e;
    }
  });

  define(/^no report is emitted$/, (w) => {
    assert.strictEqual(w.report, null);
    assert.ok(w.error instanceof gt.GtRefusal, `expected refusal, got ${w.error}`);
  });

  define(/^the refusal states that (.+)$/, (w, expectation) => {
    assert.ok(w.error, 'no refusal was captured');
    for (const clause of expectation.split(' and that ')) {
      assert.ok(w.error.message.includes(clause),
        `refusal "${w.error.message}" does not state "${clause}"`);
    }
  });
};
