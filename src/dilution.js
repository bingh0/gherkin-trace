'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { compareCodePoints, jkey } = require('./util');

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
      const blob = git(root, ['show', `${hash}:${fenceRel}`]);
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
    const blob = git(root, ['show', `${commit}:${manifestRel}`]);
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
  reviewedKeys, truncatedBefore, order }, sanctionsByKey, provenance) {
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
  const lastRun = runs.length > 0 ? runs[runs.length - 1] : null;

  for (const c of corpus) {
    const watched = reviewedKeys.has(c.key) || provenance.has(c.key);
    const tl = timelines.get(c.key);
    const mass = massSeries.get(c.key) ?? [];
    const runSeries = [...(verdicts.series.get(c.key) ?? [])].sort(inOrder);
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
        row: { at: e.date, event: e.event, commit: e.commit }, place: place(e.commit), rank: 0,
      });
    }
    for (const v of runSeries) {
      placed.push({
        row: { at: v.date, event: 'verdict', status: v.status, commit: v.commit },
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
    /** @type {Array<{date: string, commit: string, direction: string, coveredBy: SanctionEntry | null, violation: boolean}>} */
    const judged = [];
    for (const edit of edits) {
      const idx = mass.findIndex((m) => m.commit === edit.commit);
      const dir = editDirection(idx > 0 ? mass[idx - 1] : undefined,
        idx >= 0 ? mass[idx] : undefined);
      // An entry is spent AT a run, so it is still live for every edit
      // committed before that run — the edits in that run's own commit
      // included. A second covered edit ahead of the first green belongs
      // to the same sanction (whole-entry spend); an edit against the
      // entry's direction in that stretch defies a live ruling (B1).
      // The entry's day against the edit's date is a comparison of time.
      const inWindow = live.filter((l) => (l.spent === null || runIsAfterEdit(l.spent, edit))
        && l.entry.entryDate !== null && edit.date > `${l.entry.entryDate}T00:00:00Z`);
      /** @type {SanctionEntry | null} */
      let coveredBy = null;
      let violation = false;
      if (inWindow.length > 0) {
        const covering = inWindow.find((l) => l.entry.directions.includes(dir));
        if (covering !== undefined) {
          covering.touched = true;
          // whole-entry spend at the scenario's first green after the edit
          const green = runSeries.find((v) => runIsAfterEdit(v, edit) && v.status === 'passed');
          if (green !== undefined && covering.spent === null) covering.spent = green;
          coveredBy = covering.entry;
        } else {
          violation = true;
        }
      }
      judged.push({ date: edit.date, commit: edit.commit, direction: dir, coveredBy, violation });
      if (coveredBy !== null) {
        const arr = covered.get(c.key) ?? [];
        arr.push(edit.commit);
        covered.set(c.key, arr);
      }
    }

    for (const j of judged) {
      if (!j.violation) continue;
      mine.push({
        signal: 'sanction violation',
        evidence: {
          commit: j.commit, at: j.date, direction: j.direction,
          statement: 'an edit outside every live sanction\'s direction defied the written ruling',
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
            commit: judged.find((j) => j.coveredBy === l.entry)?.commit ?? null,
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
      const coupled = judged.filter((j) => !j.violation && j.coveredBy === null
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
            commit: j.commit, at: j.date, direction: j.direction,
            flippedGreenAt: runSeries[i].date, flippedGreenCommit: runSeries[i].commit,
            spanStatuses,
            statement: hostOnly
              ? 'a reviewed-text change while no recorded run could run the scenario on its host '
                + 'couples to the return to green — no failure was recorded in the span'
              : 'a reviewed-text change during a failing span couples to the flip to green',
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
      .filter((j) => j.direction === 'drops' && (j.coveredBy !== null || j.violation))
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
 * A shallow clone truncates history: the earliest readable commit is a
 * boundary, not a beginning. Returns the boundary date, or null for full
 * history (or no git at all — the caller names that separately).
 * @param {string} root @returns {string | null}
 */
function truncationBoundary(root) {
  if (!fs.existsSync(path.join(root, '.git', 'shallow'))) return null;
  const log = git(root, ['log', '--reverse', '--format=%cI']);
  if (log === null || log.trim() === '') return null;
  return toUtc(log.trim().split('\n')[0]);
}

module.exports = { parseSanctions, collectSanctions, collectVerdicts, computeDilution,
  truncationBoundary, commitOrder, inCommitOrder, placeOf };
