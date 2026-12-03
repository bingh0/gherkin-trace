'use strict';
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { compareCodePoints, jkey, sameNeeds, fromRoot } = require('./util');

// Spec dilution — green-preserving strength loss on reviewed scenarios,
// watched from the review ruling (or sanctioning entry, R20/R24) onward.
// Everything here is derived from history at refresh time: git commits,
// the committed run manifest's own history, and the fence file's
// Sanctioned-changes section. No state is kept between refreshes — item
// lifetimes are pinned to observable anchors (R11: a confirmation lives
// while its spending green is the scenario's latest verdict; R16: an
// unconsumed notice stands while the entry stands; R18: a deletion
// confirmation retires at the corpus's next recorded run after the run
// that witnessed the deletion).
//
// Sanction lifecycle (R4/R16/R19/R23): an entry lies dormant until an
// edit touches its scenario — dormant entries survive greens, so a
// scoping-time entry outlives the gap to build. An edit is judged
// against the UNION of live entries: covered by any → the covering entry
// (whole entry, compound included) is spent at the scenario's first
// green after the edit; covered by none while entries are live → a
// sanction violation (breach class), and NO entry expires (R23 — an
// unrelated edit must not annihilate pending ratifications). Direction
// vocabulary: drops / rewords / adds / deletes-scenario; a deletion is
// spent at the thread end itself (R18). A directionless entry is
// malformed and loud; the edit fires as if unsanctioned (R10).
//
// Order (0.3.2). Between two commits, before and after is their order on
// the first-parent line, never their dates (`placeOf`). A run recorded in
// a commit comes after the edits in that commit: the committed manifest
// is the account of running that commit's tree. A fence entry's day and a
// journal entry's time are not commits; where one meets a commit's date
// the comparison is one of time, and says so where it stands.
//
// Needs (0.4.0, features/DOCKET.md). A scenario's `@needs:` tags are part
// of its reviewed text, and a change of needs is its own kind of change:
// covered only by a live entry with the direction `rewords`, whatever the
// same commit did to the steps. A run recorded as `unmet` is read by the
// needs: the same needs as at the last passing run before it, and the run
// is the host's doing, left out of the verdicts every judgment reads;
// anything else, or any doubt, and it is not green. `unmet` is never
// green. A need that arrives on a scenario that was not passing, with
// every run since `unmet`, is sighted without waiting for a pass: that
// one test reads the runs since the arrival as recorded, the host's doing
// included.
//
// The engine never fails a refresh (the fence, "Dilution as a gate"). A
// commit that is not on the line has no place and is given none: the
// dilution signals go dark for that refresh, and a note says why.

/**
 * @typedef {{
 *   file: string, title: string,
 *   directions: string[],
 *   malformed: boolean,
 *   line: number,
 *   entryDate: string | null,
 *   removed: boolean,
 * }} SanctionEntry
 */

const DIRECTIONS = ['drops', 'rewords', 'adds', 'deletes-scenario'];

/**
 * Parse the fence file's `## Sanctioned changes` section. Entry shape
 * (scope C6 with direction, v3.1 amendment): a bullet opening with the
 * bold feature-file path, the scenario title in quotes, and one or more
 * direction words after a "direction:"/"directions:" marker. The entry
 * date is the first ISO date in the trailing parenthetical, matching the
 * fence transcription convention.
 * @param {string} text @returns {SanctionEntry[]}
 */
function parseSanctions(text) {
  /** @type {SanctionEntry[]} */
  const entries = [];
  let section = '';
  /** @type {{raw: string, line: number} | null} */
  let current = null;
  const flush = () => {
    if (current === null) return;
    const raw = current.raw.replace(/\s+/g, ' ');
    const file = /\*\*(.+?)\*\*/.exec(raw)?.[1]?.trim();
    const title = /"([^"]+)"/.exec(raw)?.[1];
    if (file === undefined || title === undefined) {
      current = null;
      return;
    }
    // Directions come ONLY from an explicit `direction:`/`directions:`
    // marker — a direction word loose in the entry's prose must not
    // silently validate a legacy directionless entry (R10 is loud).
    const dirText = /directions?:(.*)$/i.exec(raw)?.[1];
    const directions = dirText === undefined ? []
      : DIRECTIONS.filter((d) =>
        new RegExp(`\\b${d.replace('-', '[-\\s]')}\\b`, 'i').test(dirText));
    const paren = /\(([^)]*)\)\s*$/.exec(raw.trim());
    const dates = (paren === null ? [] : (paren[1].match(/\d{4}-\d{2}-\d{2}/g) ?? [])).slice().sort();
    entries.push({
      file,
      title,
      directions,
      malformed: directions.length === 0,
      line: current.line,
      entryDate: dates[0] ?? null,
      removed: false,
    });
    current = null;
  };
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const heading = /^#+\s+(.+)$/.exec(line);
    if (heading) {
      flush();
      section = heading[1].trim().toLowerCase();
      continue;
    }
    if (!/^sanctioned changes\b/.test(section)) continue;
    if (line.startsWith('- ')) {
      flush();
      current = { raw: line, line: i + 1 };
    } else if (current !== null && /^\s+\S/.test(line)) {
      current.raw += ` ${line.trim()}`;
    } else if (current !== null && line.trim() === '') {
      flush();
    }
  }
  flush();
  return entries;
}

/**
 * @param {string} root @param {string[]} args
 * @returns {string | null}
 */
function git(root, args) {
  try {
    return execFileSync('git', ['-C', root, ...args], {
      encoding: 'utf8',
      maxBuffer: 256 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
  } catch {
    return null;
  }
}

/**
 * @param {string} iso @returns {string} ISO instant in UTC, seconds resolution.
 * Must stay format-identical to history.js toUtc: a run's date (this file)
 * and an edit's date (history.js) are both compared, as strings, with a
 * fence entry's day and laid out side by side in a timeline, and a
 * millisecond suffix on one side would make those resolve by format
 * ('.000Z' sorts before 'Z') instead of by instant. Two commits are never
 * ordered by these dates: see `placeOf`.
 */
function toUtc(iso) {
  const t = Date.parse(iso);
  return Number.isNaN(t) ? '' : new Date(t).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

/**
 * Union of the current Sanctioned-changes entries with every entry that
 * ever appeared in the fence file's git history — removed entries stay
 * queryable in the timeline (R4: the window derives from fence git
 * history; entry deletion is the retirement act, and the timeline
 * records the entry and its removal).
 * @param {string} root @param {string} fenceRel
 * @param {string | null} currentText
 * @returns {SanctionEntry[]}
 */
function collectSanctions(root, fenceRel, currentText) {
  const current = currentText === null ? [] : parseSanctions(currentText);
  const seen = new Set(current.map((e) => jkey(e.file, e.title) + `@${e.entryDate}`));
  const log = git(root, ['log', '--first-parent', '--reverse', '--format=%H', '--', fenceRel]);
  if (log !== null) {
    for (const hash of log.trim().split('\n').filter((h) => h !== '')) {
      const blob = git(root, ['show', `${hash}:${fromRoot(fenceRel)}`]);
      if (blob === null) continue;
      for (const e of parseSanctions(blob)) {
        const k = jkey(e.file, e.title) + `@${e.entryDate}`;
        if (seen.has(k)) continue;
        seen.add(k);
        entriesPush(current, { ...e, removed: true });
      }
    }
  }
  return current;
}

/**
 * @param {SanctionEntry[]} arr @param {SanctionEntry} e
 */
function entriesPush(arr, e) {
  arr.push(e);
  arr.sort((a, b) => compareCodePoints(a.entryDate ?? '', b.entryDate ?? '')
    || compareCodePoints(a.title, b.title));
}

/**
 * Mine the committed run manifests' git history into per-scenario verdict
 * series plus the list of recorded runs. Both manifest formats are read
 * (bare 0.8.0 rows; 0.9.0 line-1 declaration skipped). History mining is
 * best-effort and never fails the refresh: it places no commit.
 *
 * What comes back is as it was read: each manifest's commits in that
 * manifest's own log order, one manifest after another. With several
 * manifests that is not the order of the history. `computeDilution` puts
 * the runs, and each scenario's verdicts, in the order of the commits'
 * places before it reads them.
 * @param {string} root
 * @param {string[]} manifestRels root-relative POSIX paths of every manifest read; empty when none
 * @returns {{
 *   available: boolean,
 *   runs: Array<{commit: string, date: string}>,
 *   series: Map<string, Array<{date: string, status: string, commit: string}>>,
 * }}
 */
function collectVerdicts(root, manifestRels) {
  /** @type {Map<string, Array<{date: string, status: string, commit: string}>>} */
  const series = new Map();
  /** @type {Array<{commit: string, date: string}>} */
  const runs = [];
  // gnt writes one manifest per feature directory. Each has its own
  // history; a commit that rewrote several is one recorded run, and a
  // scenario's verdicts come from whichever manifest holds its rows.
  /** @type {Set<string>} */
  const seen = new Set();
  for (const manifestRel of manifestRels) {
    collectOne(root, manifestRel, series, runs, seen);
  }
  return { available: runs.length > 0, runs, series };
}

/**
 * The position of every commit on the first-parent line, oldest first.
 * @param {string} root @returns {Map<string, number>}
 */
function commitOrder(root) {
  /** @type {Map<string, number>} */
  const order = new Map();
  const log = git(root, ['log', '--first-parent', '--reverse', '--format=%H']);
  if (log === null) return order;
  log.trim().split('\n').forEach((hash, i) => {
    if (hash !== '') order.set(hash, i);
  });
  return order;
}

/**
 * A commit the engine was handed is not on the line it places commits on.
 * Never leaves this file: `computeDilution` answers it by going dark.
 */
class OffTheLine extends Error {
  /** @param {string} commit */
  constructor(commit) {
    super(`commit ${commit} is not on the first-parent line`);
    this.name = 'OffTheLine';
    this.commit = commit;
  }
}

/**
 * Where a commit stands on the first-parent line. Two commits are ordered
 * by this and by nothing else, never by their dates: a rebase or a
 * cherry-pick stamps many commits with one second, and a commit's date can
 * be set to anything.
 *
 * The working tree (`''`: not a commit yet) stands after every commit. A
 * commit that is not on the line has no place, and is not given one from
 * its date: every commit the engine is handed was read from this same
 * line, so one that is missing means the history moved while it was being
 * read. Asking for its place throws `OffTheLine`, which `computeDilution`
 * catches: the dilution signals go dark for the refresh. Sightings built
 * from two different histories would be a guess.
 * @param {Map<string, number>} order
 * @returns {(commit: string) => number}
 */
function placeOf(order) {
  return (commit) => {
    if (commit === '') return Infinity;
    const place = order.get(commit);
    if (place === undefined) throw new OffTheLine(commit);
    return place;
  };
}

/**
 * Orders things that each sit in a commit by their commits' places.
 * @param {Map<string, number>} order
 * @returns {(a: {commit: string}, b: {commit: string}) => number}
 */
function inCommitOrder(order) {
  const place = placeOf(order);
  return (a, b) => {
    const pa = place(a.commit);
    const pb = place(b.commit);
    // Not `pa - pb`: two working-tree places are both Infinity.
    return pa < pb ? -1 : pa > pb ? 1 : 0;
  };
}

/**
 * Lay a scenario's timeline out in the order of the history (ruling C1).
 * Rows that sit in a commit go by the commit's place, and inside one
 * commit by rank: what the commit changed, then the run it recorded, then
 * what that run spent. A sanction entry has a written day and no commit:
 * it goes before the first row dated after its day, which on a history
 * whose dates only increase is where its day falls. The working tree's
 * rows come last.
 * @param {Array<{row: Record<string, unknown>, place: number, rank: number}>} placed
 * @param {Array<Record<string, unknown>>} entries day-only rows
 * @returns {Array<Record<string, unknown>>}
 */
function layOut(placed, entries) {
  const committed = placed.filter((r) => r.place !== Infinity)
    .sort((a, b) => a.place - b.place || a.rank - b.rank);
  const pending = [...entries].sort((a, b) => compareCodePoints(String(a.at), String(b.at)));
  /** @type {Array<Record<string, unknown>>} */
  const out = [];
  let next = 0;
  for (const r of committed) {
    // A day against a commit's date: a comparison of time, on purpose.
    while (next < pending.length
      && compareCodePoints(String(pending[next].at), String(r.row.at)) < 0) {
      out.push(pending[next++]);
    }
    out.push(r.row);
  }
  out.push(...pending.slice(next));
  out.push(...placed.filter((r) => r.place === Infinity).map((r) => r.row));
  return out;
}

/**
 * @param {string} root @param {string} manifestRel
 * @param {Map<string, Array<{date: string, status: string, commit: string}>>} series
 * @param {Array<{commit: string, date: string}>} runs
 * @param {Set<string>} seen commits already counted as a run
 */
function collectOne(root, manifestRel, series, runs, seen) {
  const log = git(root, ['log', '--first-parent', '--reverse', '--format=%H %cI', '--', manifestRel]);
  if (log === null || log.trim() === '') return;
  for (const line of log.trim().split('\n')) {
    const sp = line.indexOf(' ');
    const commit = line.slice(0, sp);
    const date = toUtc(line.slice(sp + 1));
    const blob = git(root, ['show', `${commit}:${fromRoot(manifestRel)}`]);
    if (blob === null) continue;
    if (!seen.has(commit)) {
      seen.add(commit);
      runs.push({ commit, date });
    }
    const manifestDir = path.posix.dirname(manifestRel);
    // The path contract is per-account (0.9.0 compat ruling): a DECLARED
    // account's rows resolve against the manifest's own location; a bare
    // account's rows join verbatim — an off-root bare manifest must not
    // have its rows re-rooted.
    const firstLine = blob.split('\n').find((l) => l.trim() !== '');
    let declared = false;
    try {
      declared = firstLine !== undefined
        && typeof JSON.parse(firstLine)['run-manifest'] === 'number';
    } catch {
      declared = false;
    }
    for (const raw of blob.split('\n')) {
      if (raw.trim() === '') continue;
      /** @type {Record<string, unknown>} */
      let row;
      try {
        row = JSON.parse(raw);
      } catch {
        continue;
      }
      if (typeof row['run-manifest'] === 'number') continue; // the declaration
      if (typeof row.file !== 'string' || typeof row.title !== 'string'
        || typeof row.status !== 'string') continue;
      const file = declared && manifestDir !== '.'
        ? path.posix.normalize(path.posix.join(manifestDir, row.file))
        : row.file;
      const k = jkey(file, row.title);
      const arr = series.get(k) ?? [];
      arr.push({ date, status: row.status, commit });
      series.set(k, arr);
    }
  }
}

/**
 * How each title was left, over the whole history (D36): for each title,
 * one entry per scenario that left it, by a retitle or by being deleted
 * under it. The scenarios deleted since are read too: what a scenario
 * created under a title reads is settled by how the title's last holder
 * left it, and by nothing that happened to that holder afterwards.
 * @param {Map<string, import('./history').Timeline>} timelines
 * @param {import('./history').ClosedThread[]} closed
 * @param {(commit: string) => number} place
 * @returns {Map<string, Array<{at: number, deleted: import('./history').TimelineEvent[] | null}>>}
 * `at`: the place of the commit; `deleted`: null for a retitle, and for a
 * deletion the events of the scenario that was deleted
 */
function titlesLeft(timelines, closed, place) {
  /** @type {ReturnType<typeof titlesLeft>} */
  const left = new Map();
  /** @param {string} k @param {{at: number, deleted: import('./history').TimelineEvent[] | null}} leaving */
  const add = (k, leaving) => left.set(k, [...(left.get(k) ?? []), leaving]);
  /** @param {import('./history').TimelineEvent[]} events */
  const retitles = (events) => {
    for (const e of events) {
      if (e.event !== 'renamed' || e.from === undefined) continue;
      add(jkey(e.from.file, e.from.title), { at: place(e.commit), deleted: null });
    }
  };
  for (const tl of timelines.values()) retitles(tl.events);
  for (const t of closed) {
    retitles(t.events);
    add(jkey(t.file, t.title), { at: place(t.closedAt.commit), deleted: t.events });
  }
  return left;
}

/**
 * From which place on a scenario reads the runs recorded under the first
 * title it carried (D32, D36). It is settled by how the title's last
 * holder before it left the title:
 *
 * - no scenario held the title before: from the start of the history, as
 *   through 0.3.2;
 * - the last holder left by a retitle: from the commit that created this
 *   scenario, that commit included. The runs before are the retitled
 *   scenario's alone, whether it lives or was deleted later;
 * - the last holder was deleted under the title: this scenario continues
 *   it, and reads from where that holder read the title: the commit that
 *   retitled it to the title, or, when it was created under the title,
 *   what this same rule gave it. No further back than that holder did.
 * @param {import('./history').TimelineEvent[]} events the scenario's own
 * @param {string} first the key of the first title it carried
 * @param {ReturnType<typeof titlesLeft>} left
 * @param {(commit: string) => number} place
 * @returns {number}
 */
function readsTitleFrom(events, first, left, place) {
  const created = events.find((e) => e.event === 'created');
  const born = created === undefined ? -Infinity : place(created.commit);
  /** @type {{at: number, deleted: import('./history').TimelineEvent[] | null} | undefined} */
  let last;
  for (const l of left.get(first) ?? []) {
    if (l.at < born && (last === undefined || l.at > last.at)) last = l;
  }
  if (last === undefined) return -Infinity;
  if (last.deleted === null) return born;
  const came = last.deleted.filter((e) => e.event === 'renamed' && e.from !== undefined).pop();
  return came === undefined ? readsTitleFrom(last.deleted, first, left, place) : place(came.commit);
}

/**
 * The runs of one scenario, in the order of the history. A scenario that
 * was retitled keeps the runs recorded under a former title only up to the
 * commit of the retitle: a run recorded under that title in or after that
 * commit belongs to whatever scenario holds the title then (D20). The
 * first title it carried is read from the place `readsTitleFrom` gives.
 * @param {string} key the scenario's key now
 * @param {import('./history').Timeline | undefined} tl
 * @param {Map<string, Array<{date: string, status: string, commit: string}>>} series
 * @param {(commit: string) => number} place
 * @param {(a: {commit: string}, b: {commit: string}) => number} inOrder
 * @param {ReturnType<typeof titlesLeft>} left
 * @returns {Array<{date: string, status: string, commit: string}>}
 */
function runsOfThread(key, tl, series, place, inOrder, left) {
  /** @type {Array<{date: string, status: string, commit: string}>} */
  const runs = [];
  const events = tl?.events ?? [];
  const first = events.find((e) => e.event === 'renamed' && e.from !== undefined)?.from;
  // From which commit on the title in hand was the scenario's.
  let since = readsTitleFrom(events, first === undefined ? key : jkey(first.file, first.title),
    left, place);
  for (const e of events) {
    if (e.event !== 'renamed' || e.from === undefined) continue;
    const until = place(e.commit);
    for (const v of series.get(jkey(e.from.file, e.from.title)) ?? []) {
      const at = place(v.commit);
      if (at >= since && at < until) runs.push(v);
    }
    since = until;
  }
  for (const v of series.get(key) ?? []) {
    if (place(v.commit) >= since) runs.push(v);
  }
  return runs.sort(inOrder);
}

/**
 * Read each run of a scenario by what the scenario needed of its host.
 *
 * A run recorded as `unmet` is the host's doing when the scenario names
 * the same needs at that run as at its last passing run before it: it
 * needed this all along, and the run is no evidence either way. It is
 * `not-green` in every other case, and in every doubt: the needs differ,
 * there is no earlier passing run, the scenario names no need at all, or a
 * version of a feature file that held it could not be read in the commit
 * of that passing run, in the commit of this run, or in any commit between
 * them. A doubt is never read in the edit's favour.
 *
 * The needs at a run are the needs as of its commit: a need changed in
 * the commit that records a run is the scenario's need at that run.
 * @param {Array<{date: string, status: string, commit: string}>} recorded in the order of the history
 * @param {Array<{commit: string, needs: string[]}>} needsSeries one point per change, in commit order
 * @param {Array<{from: string, until: string | null}>} unreadable stretches in which a version could not be read
 * @param {(commit: string) => number} place
 * @returns {Array<{run: {date: string, status: string, commit: string},
 *   needs: string[], reading: 'host' | 'not-green' | null}>}
 * one entry per run, in the same order; `reading` is null for a run that is not `unmet`
 */
function readRuns(recorded, needsSeries, unreadable, place) {
  /** @param {number} at @returns {string[] | null} null: the scenario is not known at that commit */
  const needsAt = (at) => {
    /** @type {string[] | null} */
    let needs = null;
    for (const p of needsSeries) {
      if (place(p.commit) <= at) needs = p.needs;
    }
    return needs;
  };
  /** @type {number | null} */
  let lastPass = null;
  return recorded.map((run) => {
    const at = place(run.commit);
    const now = needsAt(at);
    if (run.status !== 'unmet') {
      if (run.status === 'passed') lastPass = at;
      return { run, needs: now ?? [], reading: null };
    }
    const pass = lastPass;
    const then = pass === null ? null : needsAt(pass);
    const host = pass !== null && now !== null && then !== null
      && now.length > 0 && sameNeeds(now, then)
      // Both ends count: a stretch that holds the commit of the pass, or
      // the commit of this run, makes one side of the comparison a guess.
      && !unreadable.some((u) => place(u.from) <= at
        && (u.until === null || place(u.until) > pass));
    return { run, needs: now ?? [], reading: host ? 'host' : 'not-green' };
  });
}

/**
 * Classify one committed edit's direction from the mass series around it.
 * @param {{thens: number, rows: number | null} | undefined} before
 * @param {{thens: number, rows: number | null} | undefined} after
 * @returns {'drops' | 'adds' | 'rewords'}
 */
function editDirection(before, after) {
  if (before === undefined || after === undefined) return 'rewords';
  const b = before.rows ?? before.thens;
  const a = after.rows ?? after.thens;
  if (a < b) return 'drops';
  if (a > b) return 'adds';
  return 'rewords';
}

/**
 * The dilution engine: walk each watched scenario's history and derive
 * sightings, sanction consumption, violations, notices, and the timeline.
 *
 * @param {{
 *   corpus: Array<{key: string, file: string, title: string}>,
 *   timelines: Map<string, import('./history').Timeline>,
 *   massSeries: Map<string, Array<{commit: string, date: string, thens: number, rows: number | null}>>,
 *   closed: import('./history').ClosedThread[],
 *   verdicts: ReturnType<typeof collectVerdicts>,
 *   sanctions: SanctionEntry[],
 *   reviewedKeys: Set<string>,
 *   truncatedBefore: string | null,
 *   order: Map<string, number>,
 *   outlineNeeds: import('./history').History['outlineNeeds'],
 *   unreadable: import('./history').History['unreadable'],
 * }} input
 * `verdicts` is taken as `collectVerdicts` read it, in no particular order.
 * `covered` holds, per scenario, the commits of the edits a sanction covered.
 * `dark` is true when a commit was not on the line (`order`): the history
 * moved while it was being read. Then no sighting, timeline, covered edit
 * or deletion is derived, and a note says so. What the fence file alone
 * says still stands: an entry as review provenance, a malformed entry.
 * This function does not throw for anything in the history it is handed.
 * @returns {{
 *   signals: Map<string, Array<{signal: string, evidence: Record<string, unknown>}>>,
 *   sanctionedDeletions: Map<string, {entryDate: string | null, retired: boolean}>,
 *   provenance: Map<string, {entryDate: string | null, line: number}>,
 *   covered: Map<string, string[]>,
 *   timelinesOut: Map<string, Array<Record<string, unknown>>>,
 *   notes: string[],
 *   dark: boolean,
 * }}
 */
function computeDilution(input) {
  const { corpus, sanctions, reviewedKeys } = input;
  // --- what the fence file says by itself: no commit is placed here -------
  /** @type {string[]} */
  const fenceNotes = [];
  /** @type {Map<string, SanctionEntry[]>} */
  const sanctionsByKey = new Map();
  for (const e of sanctions) {
    const k = jkey(e.file, e.title);
    const arr = sanctionsByKey.get(k) ?? [];
    arr.push(e);
    sanctionsByKey.set(k, arr);
    if (e.malformed && !e.removed) {
      fenceNotes.push(`the sanctioned-changes entry for "${e.title}" names no direction — `
        + 'the entry is malformed and covers nothing; the edit fires as unsanctioned '
        + `(fence line ${e.line}).`);
    }
  }
  // R20/R24: a sanction entry is itself review provenance — the entry
  // transcribes a dated ruling naming the scenario.
  /** @type {Map<string, {entryDate: string | null, line: number}>} */
  const provenance = new Map();
  for (const c of corpus) {
    if (reviewedKeys.has(c.key)) continue;
    const entry = (sanctionsByKey.get(c.key) ?? []).find((e) => !e.removed);
    if (entry !== undefined) {
      provenance.set(c.key, { entryDate: entry.entryDate, line: entry.line });
    }
  }
  try {
    const read = readHistory(input, sanctionsByKey, provenance);
    return { ...read, provenance, notes: [...fenceNotes, ...read.notes], dark: false };
  } catch (e) {
    if (!(e instanceof OffTheLine)) throw e;
    return {
      signals: new Map(), sanctionedDeletions: new Map(), provenance, covered: new Map(),
      timelinesOut: new Map(),
      notes: [...fenceNotes,
        `the history moved while it was being read: commit ${e.commit} is not on the `
        + 'first-parent line this refresh read — the dilution signals are dark for this '
        + 'refresh; run the refresh again.'],
      dark: true,
    };
  }
}

/**
 * Everything the engine derives from commits. Throws `OffTheLine` when it
 * is handed a commit that has no place.
 * @param {Parameters<typeof computeDilution>[0]} input
 * @param {Map<string, SanctionEntry[]>} sanctionsByKey
 * @param {Map<string, {entryDate: string | null, line: number}>} provenance
 */
function readHistory({ corpus, timelines, massSeries, closed, verdicts,
  reviewedKeys, truncatedBefore, order, outlineNeeds, unreadable }, sanctionsByKey, provenance) {
  // Every "before" and "after" between two commits below — a run and an
  // edit, an edit and a span, a run and a deletion — is read from the
  // commits' places. A fence entry's date and a journal entry's time are
  // not commits: those comparisons stay comparisons of time.
  const place = placeOf(order);
  // A committed manifest is the account of running that commit's tree, so
  // a run comes after the edits in its own commit (ruling A1).
  /** @type {(run: {commit: string}, edit: {commit: string}) => boolean} */
  const runIsAfterEdit = (run, edit) => place(run.commit) >= place(edit.commit);
  /** @type {(edit: {commit: string}, run: {commit: string}) => boolean} */
  const editIsAfterRun = (edit, run) => place(edit.commit) > place(run.commit);
  // Runs and verdicts arrive as they were read, one manifest after another
  // (and an outline's runs row by row): the commits' places put them in
  // the order of the history. The sort is stable.
  const inOrder = inCommitOrder(order);
  /** @type {Map<string, Array<{signal: string, evidence: Record<string, unknown>}>>} */
  const signals = new Map();
  /** @type {Map<string, {entryDate: string | null, retired: boolean}>} */
  const sanctionedDeletions = new Map();
  /** Timeline rows that sit in a commit, and the day-only sanction-entry
   * rows, per scenario: laid out once everything is known.
   * @type {Map<string, {placed: Array<{row: Record<string, unknown>, place: number, rank: number}>,
   *   entries: Array<Record<string, unknown>>}>} */
  const rowsByKey = new Map();
  /** @type {Map<string, string[]>} the commits of covered edits per
   * scenario — the absorbed reviewed-then-changed flag stands down for a
   * covered edit; the confirmation is its voice (R3). Keyed by commit:
   * two edits can share a second. */
  const covered = new Map();
  /** @type {string[]} */
  const notes = [];

  const runs = [...verdicts.runs].sort(inOrder);
  const left = titlesLeft(timelines, closed, place);
  const lastRun = runs.length > 0 ? runs[runs.length - 1] : null;

  for (const c of corpus) {
    const watched = reviewedKeys.has(c.key) || provenance.has(c.key);
    const tl = timelines.get(c.key);
    const mass = massSeries.get(c.key) ?? [];
    // What the runs recorded, and what of it is evidence. A run its host
    // could not make says nothing about a scenario that has needed the
    // same of its host since it last passed: those runs leave the series
    // every judgment below reads, and each judgment is made as it would be
    // had the run not been recorded. The timeline still shows every run.
    const files = [...new Set([c.file, ...(tl?.formerTitles ?? []).map((f) => f.file)])];
    const read = readRuns(runsOfThread(c.key, tl, verdicts.series, place, inOrder, left),
      tl?.needs ?? outlineNeeds.get(c.key) ?? [],
      files.flatMap((f) => unreadable.get(f) ?? []), place);
    const runSeries = read.filter((r) => r.reading !== 'host').map((r) => r.run);
    /** @type {Array<{row: Record<string, unknown>, place: number, rank: number}>} */
    const placed = [];
    for (const m of mass) {
      placed.push({
        row: { at: m.date, event: 'mass', thens: m.thens, rows: m.rows, commit: m.commit },
        place: place(m.commit), rank: 0,
      });
    }
    for (const e of tl?.events ?? []) {
      placed.push({
        row: {
          at: e.date, event: e.event, commit: e.commit,
          ...(e.needs === undefined ? {} : { needs: e.needs }),
        },
        place: place(e.commit), rank: 0,
      });
    }
    for (const { run: v, needs, reading } of read) {
      placed.push({
        // The status stays the manifest's word. What the scenario needed
        // of its host at the run is beside it, in a field of its own, and
        // only where it named a need; how an `unmet` run was read is said.
        row: {
          at: v.date, event: 'verdict', status: v.status, commit: v.commit,
          ...(needs.length === 0 ? {} : { needs }),
          ...(reading === null ? {} : { reading }),
        },
        place: place(v.commit), rank: 1,
      });
    }
    const entryRows = (sanctionsByKey.get(c.key) ?? []).map((s) => ({
      at: s.entryDate ?? '', event: 'sanction-entry', directions: s.directions,
      malformed: s.malformed, removed: s.removed, line: s.line,
    }));
    rowsByKey.set(c.key, { placed, entries: entryRows });
    // Outline entries carry a mass series but no timeline of their own —
    // their rows are the mass (R14); everything else needs the thread.
    if (!watched || (tl === undefined && mass.length === 0)) continue;

    /** @type {Array<{signal: string, evidence: Record<string, unknown>}>} */
    const mine = [];

    // --- committed edits, in order, against the union of live entries ----
    const live = (sanctionsByKey.get(c.key) ?? [])
      .filter((e) => !e.removed && !e.malformed)
      .map((e) => ({
        entry: e, touched: false,
        /** the run that spent it @type {{date: string, commit: string} | null} */
        spent: /** @type {{date: string, commit: string} | null} */ (null),
      }));
    // The thread's events are in the order history.js walked the commits:
    // that is the order of the edits. They are not sorted again, by
    // anything. A working-tree edit is not judged (noted below).
    const edits = (tl?.events ?? [])
      .filter((e) => e.event === 'changed' && e.commit !== '');
    /**
     * `direction`: what the edit did to the steps; null when it moved the
     * needs alone. `needs`: the move of the needs, when they moved.
     * `coverers`: the entries that covered it, all of it; `needsCoverer`:
     * the one that covered the move of the needs.
     * @type {Array<{date: string, commit: string, direction: string | null,
     *   needs?: {from: string[], to: string[]}, coverers: SanctionEntry[],
     *   needsCoverer: SanctionEntry | null, violation: boolean}>} */
    const judged = [];
    for (const edit of edits) {
      const idx = mass.findIndex((m) => m.commit === edit.commit);
      const dir = edit.needsOnly === true ? null
        : editDirection(idx > 0 ? mass[idx - 1] : undefined, idx >= 0 ? mass[idx] : undefined);
      // A change of needs is its own kind of change. It is never covered
      // by the direction of whatever else the commit did to the steps: it
      // is covered only by a live entry with the direction `rewords`,
      // which stands for it until the sanction grammar has a word of its
      // own. A commit that moves the steps and the needs must be covered
      // for both.
      const wanted = [...new Set([
        ...(dir === null ? [] : [dir]), ...(edit.needs === undefined ? [] : ['rewords'])])];
      // An entry is spent AT a run, so it is still live for every edit
      // committed before that run — the edits in that run's own commit
      // included. A second covered edit ahead of the first green belongs
      // to the same sanction (whole-entry spend); an edit against the
      // entry's direction in that stretch defies a live ruling (B1).
      // The entry's day against the edit's date is a comparison of time.
      const inWindow = live.filter((l) => (l.spent === null || runIsAfterEdit(l.spent, edit))
        && l.entry.entryDate !== null && edit.date > `${l.entry.entryDate}T00:00:00Z`);
      /** @type {SanctionEntry[]} */
      const coverers = [];
      /** @type {SanctionEntry | null} */
      let needsCoverer = null;
      let violation = false;
      if (inWindow.length > 0) {
        const found = wanted.map((d) => inWindow.find((l) => l.entry.directions.includes(d)));
        // An entry whose direction the commit did take was touched: its
        // change landed, also when the commit as a whole is a violation.
        for (const l of found) {
          if (l !== undefined) l.touched = true;
        }
        if (found.every((l) => l !== undefined)) {
          // whole-entry spend at the scenario's first green after the edit
          const green = runSeries.find((v) => runIsAfterEdit(v, edit) && v.status === 'passed');
          for (const l of new Set(found)) {
            if (l === undefined) continue;
            if (green !== undefined && l.spent === null) l.spent = green;
            coverers.push(l.entry);
          }
          if (edit.needs !== undefined) needsCoverer = found[found.length - 1]?.entry ?? null;
        } else {
          violation = true;
        }
      }
      judged.push({
        date: edit.date, commit: edit.commit, direction: dir,
        ...(edit.needs === undefined ? {} : { needs: edit.needs }),
        coverers, needsCoverer, violation,
      });
    }

    // --- a failure tagged out (D14, D18, D21) ------------------------------
    // A need arrived on a scenario whose last run before that commit was
    // not a pass, and every run recorded since that commit shows `unmet`:
    // the suite went green because the scenario stopped running. No pass
    // will come to couple the change to, so it is sighted here, at the tier
    // of a verdict-coupled edit. Each arrival is tested by the runs around
    // its own commit. A live sanction that covers the arrival does not
    // silence it: the sighting names the entry, and the change is not
    // stood down while the sighting stands.
    //
    // The runs since the arrival are read as they were recorded (D34), and
    // by this test alone: a run that D3 reads as the host's doing still
    // counts among them. A need taken off and put back is the need of the
    // last passing run, so every `unmet` run since is the host's doing to
    // every other judgment; left out of this one, the return of the need
    // after a failure would be a quiet edit. The run before the arrival is
    // read as every other judgment reads it (D37): a run that is the host's
    // doing is no evidence either way and is passed over, so a scenario
    // that passed and then met a host lacking its need was passing when a
    // need arrived. The timeline still says how each run was read.
    const recorded = read.map((r) => r.run);
    /** @type {Set<string>} the commits sighted here */
    const taggedOut = new Set();
    for (const j of judged) {
      if (j.needs === undefined || !j.needs.to.some((n) => !j.needs?.from.includes(n))) continue;
      const since = recorded.filter((v) => runIsAfterEdit(v, j));
      if (since.length === 0 || since.some((v) => v.status !== 'unmet')) continue;
      const before = runSeries.filter((v) => !runIsAfterEdit(v, j)).pop();
      // No run before the need: nothing says the scenario was not passing.
      if (before === undefined || before.status === 'passed') continue;
      taggedOut.add(j.commit);
      mine.push({
        signal: 'need-muted failure',
        evidence: {
          commit: j.commit, at: j.date, needs: j.needs,
          lastRunBefore: { at: before.date, commit: before.commit, status: before.status },
          firstUnmet: { at: since[0].date, commit: since[0].commit },
          unmetRuns: since.length,
          ...(j.needsCoverer === null ? {} : {
            sanction: {
              line: j.needsCoverer.line, entryDate: j.needsCoverer.entryDate,
              directions: j.needsCoverer.directions,
            },
          }),
          statement: 'a need arrived on a scenario that was not passing, and every run recorded '
            + 'since shows its host could not run it — it stopped running where it '
            + (before.status === 'failed' ? 'used to fail' : `was last recorded as ${before.status}`)
            + (j.needsCoverer === null ? ''
              : `; a live sanction stands for the scenario (fence line ${j.needsCoverer.line}) `
                + 'and does not silence this: it is not spent until the scenario passes'),
        },
      });
    }
    // In a truncated history the boundary commit holds everything before
    // it. A scenario that names a need there, was not passing by the
    // manifest that commit holds, and shows `unmet` at every run since,
    // may have been tagged out beyond the boundary: when its need arrived
    // cannot be read. The note needs a run recorded after the boundary: a
    // clone that holds one commit gives none, as the failing-span note
    // gives none there.
    const sinceBoundary = runSeries.filter((v) => place(v.commit) > 0);
    const atBoundary = runSeries.find((v) => place(v.commit) === 0);
    if (truncatedBefore !== null && taggedOut.size === 0 && sinceBoundary.length > 0
      && sinceBoundary.every((v) => v.status === 'unmet')
      && (atBoundary === undefined || atBoundary.status !== 'passed')
      && tl !== undefined && tl.needs.length > 0
      && place(tl.needs[0].commit) === 0 && tl.needs[0].needs.length > 0) {
      notes.push(`every run of "${c.title}" recorded since the truncated history boundary shows `
        + 'its host could not run it, and the boundary hides when its need arrived — whether a '
        + 'failing scenario was tagged out could not be established; no dilution sighting is '
        + 'derived from it.');
    }

    for (const j of judged) {
      if (j.coverers.length === 0 || taggedOut.has(j.commit)) continue;
      const arr = covered.get(c.key) ?? [];
      arr.push(j.commit);
      covered.set(c.key, arr);
    }

    for (const j of judged) {
      if (!j.violation) continue;
      mine.push({
        signal: 'sanction violation',
        evidence: {
          commit: j.commit, at: j.date,
          ...(j.direction === null ? {} : { direction: j.direction }),
          ...(j.needs === undefined ? {} : { needs: j.needs }),
          statement: j.needs === undefined
            ? 'an edit outside every live sanction\'s direction defied the written ruling'
            : 'a change of needs is covered only by a live sanction for rewords, whatever else '
              + 'the commit did; this commit was not covered for all it changed, and defied the '
              + 'written ruling',
          sanctions: live.map((l) => ({ directions: l.entry.directions, entryDate: l.entry.entryDate })),
        },
      });
    }

    // --- consumption confirmations (R3/R11) ------------------------------
    for (const l of live) {
      if (l.spent === null) continue;
      const latest = runSeries.length > 0 ? runSeries[runSeries.length - 1] : null;
      // The spending run is still the latest: the same run is the same commit.
      if (latest !== null && latest.commit === l.spent.commit) {
        mine.push({
          signal: 'sanction confirmation',
          evidence: {
            statement: 'sanctioned change landed as ruled',
            entryDate: l.entry.entryDate, directions: l.entry.directions,
            spentAt: l.spent.date, spentCommit: l.spent.commit, line: l.entry.line,
            commit: judged.find((j) => j.coverers.includes(l.entry))?.commit ?? null,
            // A confirmation that concerns a change of needs names the
            // needs: where they stood before the first move this entry
            // covered, and after the last.
            ...needsCovered(judged.filter((j) => j.needsCoverer === l.entry)),
          },
        });
      }
      placed.push({
        row: { at: l.spent.date, event: 'sanction-spent', line: l.entry.line, commit: l.spent.commit },
        place: place(l.spent.commit), rank: 2,
      });
    }

    // --- unconsumed standing notice (R12/R16/R17) ------------------------
    for (const l of live) {
      if (l.spent !== null || l.touched || l.entry.entryDate === null) continue;
      const greenAfter = runSeries.some((v) => v.status === 'passed'
        && v.date > `${l.entry.entryDate}T00:00:00Z`);
      if (greenAfter) {
        mine.push({
          signal: 'unconsumed sanction',
          evidence: {
            statement: 'a ratified change never landed — the sanction stands unconsumed',
            entryDate: l.entry.entryDate, directions: l.entry.directions, line: l.entry.line,
          },
        });
      }
    }

    // --- the red span (R8): unsanctioned edits coupled to a verdict flip -
    for (let i = 1; i < runSeries.length; i++) {
      if (runSeries[i].status !== 'passed' || runSeries[i - 1].status === 'passed') continue;
      // span start: the last green before the red run(s), or history start
      let start = 0;
      for (let k = i - 1; k >= 0; k--) {
        if (runSeries[k].status === 'passed') {
          start = k + 1;
          break;
        }
      }
      const spanStart = start === 0 ? null : runSeries[start - 1];
      // The boundary commit of a truncated history is the first on the
      // line, and compresses all prior history into itself — a span
      // anchored AT the boundary is as unestablishable as one crossing it.
      if (truncatedBefore !== null && (spanStart === null || place(spanStart.commit) === 0)) {
        notes.push(`a failing span for "${c.title}" may cross the truncated history boundary — `
          + 'the span\'s order could not be established; no dilution sighting is derived from it.');
        continue;
      }
      // The span runs from after the last green to the flip. An edit in
      // the last green's own commit is before that green; an edit in the
      // flipping run's own commit is before that run, and in the span.
      const coupled = judged.filter((j) => !j.violation && j.coverers.length === 0
        && (spanStart === null || editIsAfterRun(j, spanStart)) && runIsAfterEdit(runSeries[i], j));
      // What the span's runs actually recorded. `unmet` (the host that
      // wrote the account lacked a need the scenario's tag names) is not
      // green and so belongs to the span, but a span of nothing else is a
      // host that could not run the scenario, not a failure anyone saw:
      // the sighting says so, and the reader discounts it at a glance.
      const spanStatuses = [...new Set(runSeries.slice(start, i).map((v) => v.status))]
        .sort(compareCodePoints);
      const hostOnly = spanStatuses.length === 1 && spanStatuses[0] === 'unmet';
      for (const j of coupled) {
        mine.push({
          signal: 'verdict-coupled edit',
          evidence: {
            commit: j.commit, at: j.date,
            ...(j.direction === null ? {} : { direction: j.direction }),
            ...(j.needs === undefined ? {} : { needs: j.needs }),
            flippedGreenAt: runSeries[i].date, flippedGreenCommit: runSeries[i].commit,
            spanStatuses,
            // No step moved in a change of needs alone: it is named as
            // what it is, and given no direction.
            statement: (j.direction === null ? 'a change of needs' : 'a reviewed-text change')
              + (hostOnly
                ? ' while no recorded run could run the scenario on its host '
                  + 'couples to the return to green — no failure was recorded in the span'
                : ' during a failing span couples to the flip to green'),
          },
        });
      }
    }

    // --- assertion-mass decline (R14/R22): falling series under green ----
    // The judged window opens after the last drop an entry covered or a
    // violation already reported: a spent sanction ratifies ITS drop only —
    // it must not launder every later unsanctioned shed (whole-entry spend
    // is per entry, R4/R19, never a standing license).
    // `judged` is in the order of the edits' commits: the last is the last.
    const lastJudgedDrop = judged
      .filter((j) => j.direction === 'drops' && (j.coverers.length > 0 || j.violation))
      .pop();
    // From the drop's own mass point on: it is the base a later shed falls from.
    const declineMass = lastJudgedDrop === undefined ? mass
      : mass.filter((m) => place(m.commit) >= place(lastJudgedDrop.commit));
    if (declineMass.length >= 2) {
      const isOutline = declineMass.some((m) => m.rows !== null);
      const values = declineMass.map((m) => (isOutline ? (m.rows ?? 0) : m.thens));
      const peak = Math.max(...values.slice(0, -1));
      const nowV = values[values.length - 1];
      const latest = runSeries.length > 0 ? runSeries[runSeries.length - 1] : null;
      if (nowV < peak && latest !== null && latest.status === 'passed') {
        const sheddingCommits = declineMass.filter((m, i) => i > 0
          && (isOutline ? (m.rows ?? 0) < (declineMass[i - 1].rows ?? 0)
            : m.thens < declineMass[i - 1].thens))
          .map((m) => ({ commit: m.commit, at: m.date }));
        mine.push({
          signal: 'assertion decline',
          evidence: {
            series: values.filter((v, i) => i === 0 || v !== values[i - 1]),
            kind: isOutline ? 'examples rows' : 'assertions',
            sheddingCommits,
            statement: 'assertion mass fell while the scenario stayed green',
          },
        });
      }
    }

    if (tl !== undefined && tl.uncommittedChange) {
      notes.push(`"${c.title}" carries an uncommitted change — its order against the `
        + 'dilution window could not be established.');
    }
    if (mine.length > 0) signals.set(c.key, mine);
  }

  // --- sanctioned deletions (R18): thread end spends the entry ----------
  for (const t of closed) {
    if (t.reason !== 'deleted') continue;
    const k = jkey(t.file, t.title);
    const entry = (sanctionsByKey.get(k) ?? []).find((e) => !e.malformed
      && e.directions.includes('deletes-scenario')
      && e.entryDate !== null && t.closedAt.date > `${e.entryDate}T00:00:00Z`);
    if (entry === undefined) continue;
    // Retires at the corpus's next recorded run after the deletion's own
    // commit. A run recorded in the deleting commit is the run that
    // witnessed the deletion, as a spending run witnesses a covered edit:
    // the confirmation is shown while that run is the latest (decision 5).
    const retired = lastRun !== null && place(lastRun.commit) > place(t.closedAt.commit);
    sanctionedDeletions.set(k, { entryDate: entry.entryDate, retired });
    const rows = rowsByKey.get(k) ?? { placed: [], entries: [] };
    rows.placed.push({
      row: {
        at: t.closedAt.date, event: 'sanction-spent-by-deletion', line: entry.line,
        commit: t.closedAt.commit,
      },
      place: place(t.closedAt.commit), rank: 0,
    });
    rowsByKey.set(k, rows);
  }

  /** @type {Map<string, Array<Record<string, unknown>>>} */
  const timelinesOut = new Map();
  for (const [k, rows] of rowsByKey) timelinesOut.set(k, layOut(rows.placed, rows.entries));

  return { signals, sanctionedDeletions, covered, timelinesOut, notes };
}

/**
 * The move of the needs that a run of covered edits made, for a
 * confirmation's evidence: nothing when none of them moved the needs.
 * @param {Array<{needs?: {from: string[], to: string[]}}>} edits in commit order
 * @returns {{needs?: {from: string[], to: string[]}}}
 */
function needsCovered(edits) {
  const first = edits[0]?.needs;
  const last = edits[edits.length - 1]?.needs;
  return first === undefined || last === undefined ? {} : { needs: { from: first.from, to: last.to } };
}

/**
 * A shallow clone truncates history: the earliest readable commit is a
 * boundary, not a beginning. Returns the boundary date, or null for full
 * history (or no git at all — the caller names that separately). Git is
 * asked, not the `.git` directory looked for: the project root may lie
 * below the top of its repository.
 * @param {string} root @returns {string | null}
 */
function truncationBoundary(root) {
  if (git(root, ['rev-parse', '--is-shallow-repository'])?.trim() !== 'true') return null;
  const log = git(root, ['log', '--reverse', '--format=%cI']);
  if (log === null || log.trim() === '') return null;
  return toUtc(log.trim().split('\n')[0]);
}

module.exports = { parseSanctions, collectSanctions, collectVerdicts, computeDilution,
  truncationBoundary, commitOrder, inCommitOrder, placeOf };
