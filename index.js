'use strict';
const { refresh } = require('./src/refresh');
const { queryOrphans, queryInvariant, queryHeat, queryDilution } = require('./src/query');
const { queryExceptions, queryDown, queryUp, queryNeighborhood } = require('./src/trace');
const { queryAttention } = require('./src/attention');
const { emitReport } = require('./src/report');
const { dumpPicture } = require('./src/picture');
const { resolveSources } = require('./src/sources');
const { editFeature, writeJournalNote, markReviewed } = require('./src/refusals');
const { GtRefusal, GtRefreshFailure } = require('./src/errors');

// Named `exports.x`, never `module.exports = {...}`: TypeScript 7 declares the
// object form as a const, so a consumer's `r: GtRefusal` stops compiling, and
// beside a typedef it emits `export =` that TypeScript 5 rejects. The src
// modules this file's declarations reach follow the same rule, and CI's tarball
// smoke compiles a consumer under both compilers.
exports.refresh = refresh;
exports.queryOrphans = queryOrphans;
exports.queryInvariant = queryInvariant;
exports.queryHeat = queryHeat;
exports.queryDilution = queryDilution;
exports.queryExceptions = queryExceptions;
exports.queryDown = queryDown;
exports.queryUp = queryUp;
exports.queryNeighborhood = queryNeighborhood;
exports.queryAttention = queryAttention;
exports.emitReport = emitReport;
exports.dumpPicture = dumpPicture;
exports.resolveSources = resolveSources;
exports.editFeature = editFeature;
exports.writeJournalNote = writeJournalNote;
exports.markReviewed = markReviewed;
exports.GtRefusal = GtRefusal;
exports.GtRefreshFailure = GtRefreshFailure;
