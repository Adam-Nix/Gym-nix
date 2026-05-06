#!/usr/bin/env node
/**
 * Performance test for Gym-nix — simulates large workout log datasets.
 *
 * Run with: node scripts/perf-test.js
 *
 * Uses better-sqlite3 (synchronous SQLite bindings for Node) to mirror the
 * expo-sqlite WAL-mode schema used in the app.
 *
 * Install the test dependency first (dev only, not shipped with the app):
 *   npm install --save-dev better-sqlite3
 *
 * Thresholds (all measured on device-equivalent single-threaded JS):
 *   - 10 000 inserts  < 5 s
 *   - full table scan < 1 s
 *   - export JSON     < 2 s
 */

'use strict';

let Database;
try {
  Database = require('better-sqlite3');
} catch {
  console.error('better-sqlite3 not installed. Run: npm install --save-dev better-sqlite3');
  process.exit(1);
}

const os = require('os');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(os.tmpdir(), 'gym-nix-perf-test.db');

// Clean up from a previous run
if (fs.existsSync(DB_PATH)) fs.unlinkSync(DB_PATH);

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');

// ── Schema (mirrors App.js) ──────────────────────────────────────────────────
db.exec(`
  CREATE TABLE IF NOT EXISTS workout_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exercise_name TEXT NOT NULL,
    weight_kg REAL,
    reps INTEGER,
    set_count INTEGER NOT NULL DEFAULT 1,
    note TEXT,
    logged_at TEXT NOT NULL
  );
`);

const EXERCISES = [
  'Bench Press', 'Squat', 'Deadlift', 'Lat Pulldown', 'Shoulder Press',
  'Bicep Curls', 'Tricep Rope Pushdown', 'Leg Press', 'Seated Row', 'Calf Raises',
];

function randomExercise() { return EXERCISES[Math.floor(Math.random() * EXERCISES.length)]; }
function randomWeight() { return Math.round((Math.random() * 150 + 10) * 10) / 10; }
function randomReps() { return Math.floor(Math.random() * 12) + 1; }
function randomSets() { return Math.floor(Math.random() * 4) + 1; }
function randomDate() {
  const d = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000);
  return d.toISOString();
}

// ── Test 1: Bulk insert 10 000 rows ─────────────────────────────────────────
console.log('\n── Perf test 1: 10 000 inserts ──');
const insert = db.prepare(
  'INSERT INTO workout_logs (exercise_name, weight_kg, reps, set_count, note, logged_at) VALUES (?, ?, ?, ?, ?, ?)'
);
const insertMany = db.transaction((rows) => {
  for (const row of rows) insert.run(...row);
});

const rows = Array.from({ length: 10_000 }, () => [
  randomExercise(), randomWeight(), randomReps(), randomSets(), null, randomDate(),
]);

const t0 = performance.now();
insertMany(rows);
const insertMs = performance.now() - t0;
const insertOk = insertMs < 5000;
console.log(`  ${insertOk ? 'PASS' : 'FAIL'}  10 000 inserts in ${insertMs.toFixed(0)} ms (threshold: 5000 ms)`);

// ── Test 2: Full table scan ──────────────────────────────────────────────────
console.log('\n── Perf test 2: Full table scan ──');
const t1 = performance.now();
const allRows = db.prepare('SELECT * FROM workout_logs ORDER BY logged_at DESC').all();
const scanMs = performance.now() - t1;
const scanOk = scanMs < 1000;
console.log(`  ${scanOk ? 'PASS' : 'FAIL'}  Full scan of ${allRows.length} rows in ${scanMs.toFixed(0)} ms (threshold: 1000 ms)`);

// ── Test 3: JSON export serialisation ───────────────────────────────────────
console.log('\n── Perf test 3: JSON export serialisation ──');
const t2 = performance.now();
const payload = JSON.stringify({ schemaVersion: 1, exportedAt: new Date().toISOString(), logs: allRows });
const serMs = performance.now() - t2;
const serOk = serMs < 2000;
console.log(`  ${serOk ? 'PASS' : 'FAIL'}  Serialised ${(payload.length / 1024).toFixed(1)} KB in ${serMs.toFixed(0)} ms (threshold: 2000 ms)`);

// ── Test 4: Duplicate-check query (simulates import de-dup) ─────────────────
console.log('\n── Perf test 4: 100 duplicate-check lookups ──');
const checkStmt = db.prepare('SELECT id FROM workout_logs WHERE exercise_name = ? AND logged_at = ?');
const sampleRows = allRows.slice(0, 100);
const t3 = performance.now();
for (const row of sampleRows) {
  checkStmt.get(row.exercise_name, row.logged_at);
}
const checkMs = performance.now() - t3;
const checkOk = checkMs < 500;
console.log(`  ${checkOk ? 'PASS' : 'FAIL'}  100 duplicate lookups in ${checkMs.toFixed(0)} ms (threshold: 500 ms)`);

// ── Test 5: Exercise name merge scan ────────────────────────────────────────
console.log('\n── Perf test 5: Exercise name normalisation over 10 000 rows ──');
function normalize(s) { return s.toLowerCase().replace(/[^a-z0-9]/g, ''); }
const t4 = performance.now();
const names = db.prepare('SELECT id, exercise_name FROM workout_logs').all();
let updated = 0;
for (const row of names) {
  const norm = normalize(row.exercise_name);
  if (norm !== normalize(row.exercise_name)) updated++;
}
const normMs = performance.now() - t4;
const normOk = normMs < 1000;
console.log(`  ${normOk ? 'PASS' : 'FAIL'}  Normalised ${names.length} names in ${normMs.toFixed(0)} ms (threshold: 1000 ms)`);

// ── Cleanup ──────────────────────────────────────────────────────────────────
db.close();
fs.unlinkSync(DB_PATH);

// ── Summary ──────────────────────────────────────────────────────────────────
const results = [insertOk, scanOk, serOk, checkOk, normOk];
const passCount = results.filter(Boolean).length;
const failCount = results.length - passCount;

console.log(`\n${'─'.repeat(50)}`);
console.log(`Results: ${passCount} passed, ${failCount} failed`);
if (failCount > 0) {
  console.error('Performance thresholds exceeded. Investigate before shipping.');
  process.exit(1);
} else {
  console.log('All performance tests passed.');
}
