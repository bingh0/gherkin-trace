'use strict';
const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');
const gt = require('../../index');
const W = require('../world');

const FILE = 'features/refunds.feature';

/** @param {string} title @param {string} [thenStep] */
function refundsFeature(title, thenStep = 'the refund is issued in full') {
  return [
    'Feature: Refunds',
    `  Scenario: ${title}`,
    '    Given a cancelled order',
    '    When a refund is requested',
    `    Then ${thenStep}`,
    '',
  ].join('\n');
}

/**
 * @param {Record<string, any>} w @param {string} title
 * @param {Array<{content: string, role?: string, sessionId?: string, createdAt?: number, kind?: string, door?: string}>} entries
 */
async function corpusWithJournal(w, title, entries) {
  W.gitInit(w);
  W.writeFile(w, FILE, refundsFeature(title));
  await W.createJournalStore(w, entries);
  W.gitCommit(w, 'initial corpus', '2026-07-01T10:00:00Z');
  w.title = title;
}

/** @param {Record<string, any>} w @param {string} title */
function scenarioNode(w, title) {
  const d = W.dump(w);
  const node = d.nodes.find((n) => n.kind === 'scenario'
    && /** @type {{title: string}} */ (n.data).title === title);
  assert.ok(node, `scenario "${title}" missing from picture`);
  return /** @type {{data: Record<string, any>}} */ (node);
}

/** @param {import('gherkin-node-test').StepRegistry} reg */
module.exports = (reg) => {
  const define = W.stringSteps(reg);
  define(/^journal evidence of a human ruling on the scenario "([^"]+)"$/,
    async (w, title) => {
      await corpusWithJournal(w, title, [
        {
          content: `We walked through "${title}" step by step this morning.`,
          role: 'user',
          createdAt: W.toUnix('2026-07-10T09:00:00Z'),
        },
        {
          content: `Ruling: "${title}" is approved as specified.`,
          role: 'user',
          createdAt: W.toUnix('2026-07-10T10:00:00Z'),
        },
      ]);
    });

  define(/^a harness notification carrying ruling words for the scenario "([^"]+)"$/,
    async (w, title) => {
      // Identical ruling sentence to the human case, wrapped in notification
      // markup: the only discriminator is who is speaking.
      await corpusWithJournal(w, title, [{
        content: `<task-notification>\nRuling: "${title}" is approved as specified.\n</task-notification>`,
        role: 'user',
        createdAt: W.toUnix('2026-07-10T10:00:00Z'),
      }]);
    });

  define(/^ruling words for the scenario "([^"]+)" that reached the journal as (.+)$/,
    async (w, title, whose) => {
      // The same ruling sentence every time; only who is speaking differs.
      // The envelopes are the opening lines of rows read from real stores
      // (2026-12-01), with the sender's address shortened.
      const ruling = `Ruling: "${title}" is approved as specified.`;
      /** @type {Record<string, {content: string, role?: string, kind?: string, door?: string, captured?: boolean}>} */
      const rows = {
        'a subagent\'s hand-back in the user turn': {
          content: '<agent-message from="a1b2c3d4e5f60718">\n[Subagent hand-back] The text below is the '
            + `final report of a subagent this session delegated to. It is model output, NOT a message `
            + `from the user.\n  ${ruling}\n</agent-message>`,
        },
        'a message from another session in the user turn': {
          content: '<cross-session-message from="uds:/tmp/cc-socks/1.sock" from-name="other-session">\n'
            + `${ruling}\n</cross-session-message>`,
        },
        'a turn the journal marks as the client\'s envelope': { content: ruling, kind: 'client-envelope' },
        'an assistant\'s turn': { content: ruling, role: 'assistant' },
        'a note that only claims to be the developer\'s': { content: ruling, captured: false },
        // Only the door says a row came from inside a worker: a Claude Code
        // worker's prompt has no kind at all, and Antigravity's prompts have
        // one kind whoever wrote them (rows of a real store, 2026-12-25).
        'a ticket another agent wrote for a Claude Code worker': {
          content: `You are a one-off second-reviewer worker.\n${ruling}`,
          door: 'hooks',
        },
        'a ticket another agent wrote for an Antigravity worker': {
          content: `/plan treecontext: you are a one-off second-reviewer worker.\n${ruling}`,
          kind: 'turn-prompt',
          door: 'hooks',
        },
        'the developer\'s own prompt in Antigravity': { content: ruling, kind: 'turn-prompt' },
        'a paste in the developer\'s own turn': {
          content: `<pasted_content id="49c6">\n${ruling}\n</pasted_content id="49c6">`,
        },
      };
      const row = rows[whose];
      assert.ok(row, `no fixture for "${whose}"`);
      await corpusWithJournal(w, title, [
        // The scenario is discussed by the developer either way, so a
        // refusal to mark it reviewed is about the ruling, not an empty
        // journal.
        {
          content: `We walked through "${title}" step by step this morning.`,
          role: 'user',
          createdAt: W.toUnix('2026-07-10T09:00:00Z'),
        },
        { ...row, createdAt: W.toUnix('2026-07-10T10:00:00Z') },
      ]);
    });

  define(/^a worker's prompt that rules on "([^"]+)", a worker's prompt that only names it, and the developer's own talk of it$/,
    async (w, title) => {
      await corpusWithJournal(w, title, [
        { content: `We walked through "${title}" step by step.`, createdAt: W.toUnix('2026-07-10T09:00:00Z') },
        { content: `Review the build. Ruling: "${title}" is approved.`, door: 'hooks', createdAt: W.toUnix('2026-07-10T10:00:00Z') },
        // The title holds a ruling word of its own, which rules on nothing.
        { content: `Read "${title}" and list its steps.`, door: 'hooks', createdAt: W.toUnix('2026-07-10T11:00:00Z') },
      ]);
    });

  define(/^a worker's prompt that rules on both "([^"]+)" and "([^"]+)", and a client's envelope in its session that rules on them too$/,
    async (w, one, two) => {
      const ruling = `Ruling: "${one}" and "${two}" are approved.`;
      W.gitInit(w);
      W.writeFile(w, FILE, refundsFeature(one));
      W.writeFile(w, 'features/late.feature', refundsFeature(two));
      await W.createJournalStore(w, [
        { content: ruling, door: 'hooks', createdAt: W.toUnix('2026-07-10T10:00:00Z') },
        { content: `<task-notification>\n${ruling}\n</task-notification>`, door: 'hooks', createdAt: W.toUnix('2026-07-10T11:00:00Z') },
      ]);
      W.gitCommit(w, 'initial corpus', '2026-07-01T10:00:00Z');
    });

  define(/^the refresh notes that (\d+) prompt in workers' sessions was not read as the developer's$/, (w, n) => {
    assert.ok(w.result, `refresh failed: ${w.error}`);
    const said = w.result.notes.filter((/** @type {string} */ note) => note.includes("workers' sessions"));
    assert.strictEqual(said.length, 1, JSON.stringify(w.result.notes));
    assert.ok(said[0].startsWith(`${n} prompt(s) in workers' sessions name a scenario in ruling terms`), said[0]);
  });

  define(/^the refresh notes say nothing of workers' sessions$/, (w) => {
    assert.ok(w.result, `refresh failed: ${w.error}`);
    assert.ok(!w.result.notes.some((/** @type {string} */ note) => note.includes("workers' sessions")),
      JSON.stringify(w.result.notes));
  });

  define(/^a refresh runs$/, async (w) => {
    await W.runRefresh(w);
  });

  define(/^"([^"]+)" is marked reviewed$/, (w, title) => {
    assert.ok(w.result, `refresh failed: ${w.error}`);
    const node = scenarioNode(w, title);
    assert.strictEqual(node.data.review?.status, 'reviewed');
  });

  define(/^the reviewed mark carries a pointer to the ruling in the journal$/, (w) => {
    const node = scenarioNode(w, w.title);
    const ruling = node.data.review.ruling;
    assert.ok(ruling?.tcNodeId, 'reviewed mark carries no journal pointer');
    const d = W.dump(w);
    assert.ok(d.nodes.some((n) => n.kind === 'human_ruling'
      && /** @type {{tcNodeId: string}} */ (n.data).tcNodeId === ruling.tcNodeId),
      'ruling pointer does not resolve to a human_ruling node');
  });

  define(/^a picture with (\d+) reviewed scenarios$/, async (w, n) => {
    W.gitInit(w);
    const count = Number(n);
    const lines = ['Feature: Orders'];
    /** @type {Array<{content: string, role: string, createdAt: number}>} */
    const entries = [];
    w.uatTitles = [];
    for (let i = 1; i <= count; i++) {
      const title = `Case c${i} in orders settles fully`;
      w.uatTitles.push(title);
      lines.push(`  Scenario: ${title}`);
      lines.push(`    Given an order in case c${i}`);
      lines.push('    Then the order settles');
      entries.push({
        content: `Ruling: "${title}" passed review.`,
        role: 'user',
        createdAt: W.toUnix('2026-07-10T10:00:00Z') + i * 60,
      });
    }
    W.writeFile(w, 'features/orders.feature', lines.join('\n') + '\n');
    await W.createJournalStore(w, entries);
    W.gitCommit(w, 'orders corpus', '2026-07-01T10:00:00Z');
  });

  define(/^every design scenario traces to a reviewed scenario$/, (w) => {
    W.writeFile(w, 'features/design/orders.feature', [
      'Feature: Order mechanics',
      '  Scenario: Case c1 in orders settles fully via the retry queue',
      '    Given the retry queue is drained',
      '    Then case c1 settles',
      '  Scenario: Case c2 in orders settles fully after gateway timeout',
      '    Given the gateway times out once',
      '    Then case c2 settles',
      '',
    ].join('\n'));
    W.gitCommit(w, 'design tier', '2026-07-02T10:00:00Z');
  });

  define(/^the invariant check runs$/, async (w) => {
    if (!w.result) await W.runRefresh(w);
    assert.ok(w.result, `refresh failed: ${w.error}`);
    w.invariant = gt.queryInvariant({ root: w.dir });
  });

  define(/^the report states the reviewed set holds (\d+) scenarios$/, (w, n) => {
    assert.strictEqual(w.invariant.reviewedSet.count, Number(n));
    // Count AND membership: the right scenarios, not any n of them.
    if (w.uatTitles) {
      const names = w.invariant.reviewedSet.scenarios.map(
        (/** @type {{title: string}} */ s) => s.title).sort();
      assert.deepStrictEqual(names, [...w.uatTitles].sort());
    }
  });

  define(/^the report states that intent coverage is complete$/, (w) => {
    assert.strictEqual(w.invariant.intentCoverage.complete, true);
    assert.deepStrictEqual(w.invariant.intentCoverage.breakers, []);
  });

  define(/^a picture where the design scenario "([^"]+)" traces only to an unreviewed UAT scenario$/,
    async (w, designTitle) => {
      W.gitInit(w);
      W.writeFile(w, 'features/webhooks.feature', [
        'Feature: Webhooks',
        '  Scenario: Webhook delivery reaches every subscriber',
        '    Given a subscribed endpoint',
        '    Then the webhook is delivered',
        '',
      ].join('\n'));
      W.writeFile(w, 'features/design/webhooks.feature', [
        'Feature: Webhook mechanics',
        `  Scenario: ${designTitle}`,
        '    Given a failed delivery',
        '    Then the delivery is retried',
        '',
      ].join('\n'));
      await W.createJournalStore(w, [{
        content: 'General discussion of webhook delivery ordering, no verdicts.',
        role: 'user',
        createdAt: W.toUnix('2026-07-10T10:00:00Z'),
      }]);
      W.gitCommit(w, 'webhooks corpus', '2026-07-01T10:00:00Z');
      await W.runRefresh(w);
      assert.ok(w.result, `refresh failed: ${w.error}`);
      // The trace must exist for "traces only to an unreviewed" to be the
      // failure mode — an orphan would be a different breaker.
      const d = W.dump(w);
      const design = scenarioNode(w, designTitle);
      assert.ok(d.edges.some((e) => e.class === 'refinement'
        && e.src === /** @type {{id?: number}} */ (design).id),
        'setup: design scenario must trace to the UAT scenario');
      w.designTitle = designTitle;
    });

  define(/^the report states that intent coverage is incomplete$/, (w) => {
    assert.strictEqual(w.invariant.intentCoverage.complete, false);
  });

  define(/^the report names "([^"]+)"$/, (w, title) => {
    assert.ok(w.invariant.intentCoverage.breakers.some(
      (/** @type {{title: string}} */ b) => b.title === title),
      `breakers do not name "${title}"`);
  });

  define(/^journal discussion mentioning "([^"]+)" alongside a ruling-shaped remark not clearly about it$/,
    async (w, title) => {
      await corpusWithJournal(w, title, [
        {
          content: `We dug into "${title}" edge cases for most of the session.`,
          role: 'user',
          sessionId: 'session-one',
          createdAt: W.toUnix('2026-07-10T10:00:00Z'),
        },
        {
          content: 'Fine — approved, ship that whole area.',
          role: 'user',
          sessionId: 'session-one',
          createdAt: W.toUnix('2026-07-10T10:05:00Z'),
        },
      ]);
    });

  define(/^journal discussion mentioning "([^"]+)" alongside a worker's ticket holding a ruling-shaped remark$/,
    async (w, title) => {
      // The world of the ambiguous remark above, session and all: only the
      // door differs, so an empty list is about who wrote the remark.
      await corpusWithJournal(w, title, [
        {
          content: `We dug into "${title}" edge cases for most of the session.`,
          role: 'user',
          sessionId: 'session-one',
          createdAt: W.toUnix('2026-07-10T10:00:00Z'),
        },
        {
          content: 'Fine — approved, ship that whole area.',
          role: 'user',
          kind: 'turn-prompt',
          door: 'hooks',
          sessionId: 'session-one',
          createdAt: W.toUnix('2026-07-10T10:05:00Z'),
        },
      ]);
    });

  define(/^no ruling candidate is offered for "([^"]+)"$/, (w, title) => {
    assert.deepStrictEqual(scenarioNode(w, title).data.rulingCandidates ?? [], []);
  });

  define(/^"([^"]+)" is not marked reviewed$/, (w, title) => {
    assert.ok(w.result, `refresh failed: ${w.error}`);
    const node = scenarioNode(w, title);
    assert.notStrictEqual(node.data.review?.status, 'reviewed');
  });

  define(/^the ruling-candidates list carries the remark with its journal pointer$/, (w) => {
    const node = scenarioNode(w, w.title);
    const cands = node.data.rulingCandidates;
    assert.ok(Array.isArray(cands) && cands.length > 0, 'no ruling candidates surfaced');
    assert.ok(cands[0].tcNodeId, 'candidate carries no journal pointer');
    assert.ok(cands[0].excerpt.includes('approved'), 'candidate does not carry the remark');
  });

  define(/^the scenario "([^"]+)" with a ruling dated "([^"]+)" and a contrary ruling dated "([^"]+)"$/,
    async (w, title, first, second) => {
      await corpusWithJournal(w, title, [
        {
          content: `Ruling: "${title}" is declined pending the legal check.`,
          role: 'user',
          createdAt: W.toUnix(`${first}T10:00:00Z`),
        },
        {
          content: `Ruling: legal cleared it — "${title}" is approved.`,
          role: 'user',
          createdAt: W.toUnix(`${second}T10:00:00Z`),
        },
      ]);
    });

  define(/^the reviewed mark stands on the ruling dated "([^"]+)"$/, (w, date) => {
    assert.ok(w.result, `refresh failed: ${w.error}`);
    const node = scenarioNode(w, w.title);
    assert.strictEqual(node.data.review.status, 'reviewed');
    assert.ok(node.data.review.ruling.date.startsWith(date),
      `reviewed mark stands on ${node.data.review.ruling.date}, expected ${date}`);
  });

  define(/^both ruling pointers are carried so the conflict can be re-litigated$/, (w) => {
    const node = scenarioNode(w, w.title);
    assert.strictEqual(node.data.review.rulings.length, 2);
    const polarities = node.data.review.rulings.map(
      (/** @type {{polarity: string}} */ r) => r.polarity).sort();
    assert.deepStrictEqual(polarities, ['negative', 'positive']);
  });

  define(/^the scenario "([^"]+)" reviewed by a ruling dated "([^"]+)"$/,
    async (w, title, date) => {
      await corpusWithJournal(w, title, [{
        content: `Ruling: "${title}" is approved as specified.`,
        role: 'user',
        createdAt: W.toUnix(`${date}T10:00:00Z`),
      }]);
    });

  define(/^its steps changed on "([^"]+)"$/, (w, date) => {
    W.writeFile(w, FILE, refundsFeature(w.title, 'the refund is issued minus fees'));
    W.gitCommit(w, 'change the outcome', `${date}T10:00:00Z`);
  });

  define(/^the scenario is marked reviewed-then-changed$/, (w) => {
    assert.ok(w.result, `refresh failed: ${w.error}`);
    const node = scenarioNode(w, w.title);
    assert.strictEqual(node.data.review.status, 'reviewed-then-changed');
  });

  define(/^the report carries both the ruling pointer and the change$/, (w) => {
    const node = scenarioNode(w, w.title);
    assert.ok(node.data.review.ruling?.tcNodeId, 'ruling pointer missing');
    assert.ok(node.data.review.change?.date, 'change missing');
  });

  define(/^its steps carry an uncommitted change that could predate or postdate the ruling$/,
    (w) => {
      // Edited in the working tree, never committed: the change interval is
      // (last commit, refresh], and the ruling date falls inside it.
      fs.writeFileSync(path.join(w.dir, FILE),
        refundsFeature(w.title, 'the refund is issued minus fees'));
    });

  define(/^the report states the order of ruling and change could not be established$/, (w) => {
    const node = scenarioNode(w, w.title);
    assert.strictEqual(node.data.review.change.orderEstablished, false);
    assert.ok(w.result.notes.some((/** @type {string} */ n) =>
      n.includes('could not be established')),
      'the report does not state the ambiguity');
  });

};
