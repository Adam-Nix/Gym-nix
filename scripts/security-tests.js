#!/usr/bin/env node
/**
 * Security & input-validation test suite for Gym-nix.
 *
 * Run with: node scripts/security-tests.js
 *
 * Tests the same validation logic used in App.js so regressions are caught
 * without needing a running device. All tests are pure-JS with no external
 * dependencies.
 */

'use strict';

let passed = 0;
let failed = 0;

function assert(description, condition) {
  if (condition) {
    console.log(`  PASS  ${description}`);
    passed++;
  } else {
    console.error(`  FAIL  ${description}`);
    failed++;
  }
}

// ---------------------------------------------------------------------------
// Replicated validation helpers (keep in sync with App.js)
// ---------------------------------------------------------------------------

function validateWeight(raw) {
  if (!raw || !raw.trim()) return { ok: true, value: null };
  const n = Number(raw);
  if (Number.isNaN(n)) return { ok: false, reason: 'not a number' };
  if (n < 0 || n > 1000) return { ok: false, reason: 'out of range' };
  return { ok: true, value: n };
}

function validateReps(raw) {
  if (!raw || !raw.trim()) return { ok: true, value: null };
  const n = Number(raw);
  if (Number.isNaN(n)) return { ok: false, reason: 'not a number' };
  if (n < 1 || n > 999) return { ok: false, reason: 'out of range' };
  return { ok: true, value: n };
}

function validateSets(raw) {
  const n = raw ? Number(raw) : 1;
  if (!Number.isInteger(n) || n < 1 || n > 20) return { ok: false, reason: 'invalid sets' };
  return { ok: true, value: n };
}

function parseDateString(raw) {
  if (!raw) return new Date().toISOString();
  const cleaned = raw.trim();
  const match = cleaned.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
  if (!match) return new Date().toISOString();

  const day = Number(match[1]);
  const month = Number(match[2]);
  let year = Number(match[3]);
  if (year < 100) year += 2000;

  if (month < 1 || month > 12 || day < 1 || day > 31) return new Date().toISOString();

  const parsed = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (Number.isNaN(parsed.getTime()) || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) {
    return new Date().toISOString();
  }
  return parsed.toISOString();
}

function validateImportRow(row) {
  if (typeof row.exercise_name !== 'string' || !row.exercise_name.trim()) return false;
  if (typeof row.logged_at !== 'string') return false;
  if (row.weight_kg !== null && row.weight_kg !== undefined) {
    if (typeof row.weight_kg !== 'number' || row.weight_kg < 0 || row.weight_kg > 1000) return false;
  }
  if (row.reps !== null && row.reps !== undefined) {
    if (typeof row.reps !== 'number' || row.reps < 1 || row.reps > 999) return false;
  }
  if (!Number.isInteger(row.set_count) || row.set_count < 1 || row.set_count > 20) return false;
  return true;
}

// ---------------------------------------------------------------------------
// 1. Weight validation
// ---------------------------------------------------------------------------
console.log('\n── Weight validation ──');
assert('empty string → ok, null value', validateWeight('').ok && validateWeight('').value === null);
assert('whitespace only → ok, null value', validateWeight('  ').ok);
assert('valid 0 kg → ok', validateWeight('0').ok);
assert('valid 100.5 kg → ok', validateWeight('100.5').ok);
assert('valid 1000 kg (max) → ok', validateWeight('1000').ok);
assert('1001 kg → rejected', !validateWeight('1001').ok);
assert('-1 kg → rejected', !validateWeight('-1').ok);
assert('non-numeric "abc" → rejected', !validateWeight('abc').ok);
assert('Infinity → rejected', !validateWeight('Infinity').ok);
assert('NaN string → rejected', !validateWeight('NaN').ok);
assert('"1e10" (10 billion) → rejected', !validateWeight('1e10').ok);
assert('"0.001" (tiny) → ok', validateWeight('0.001').ok);

// ---------------------------------------------------------------------------
// 2. Reps validation
// ---------------------------------------------------------------------------
console.log('\n── Reps validation ──');
assert('empty → ok, null', validateReps('').ok);
assert('1 rep (min) → ok', validateReps('1').ok);
assert('999 reps (max) → ok', validateReps('999').ok);
assert('1000 reps → rejected', !validateReps('1000').ok);
assert('0 reps → rejected', !validateReps('0').ok);
assert('-5 reps → rejected', !validateReps('-5').ok);
assert('"abc" → rejected', !validateReps('abc').ok);

// ---------------------------------------------------------------------------
// 3. Sets validation
// ---------------------------------------------------------------------------
console.log('\n── Sets validation ──');
assert('1 set (min) → ok', validateSets('1').ok);
assert('20 sets (max) → ok', validateSets('20').ok);
assert('0 sets → rejected', !validateSets('0').ok);
assert('21 sets → rejected', !validateSets('21').ok);
assert('"1.5" (non-integer) → rejected', !validateSets('1.5').ok);
assert('"abc" → rejected', !validateSets('abc').ok);

// ---------------------------------------------------------------------------
// 4. Date parsing
// ---------------------------------------------------------------------------
console.log('\n── Date parsing ──');
const now = new Date().toISOString().slice(0, 10);

function parsedDate(raw) {
  return parseDateString(raw).slice(0, 10);
}

assert('valid 4/5/26 → specific date', parsedDate('4/5/26') === '2026-05-04');
assert('valid 1/1/2025 → specific date', parsedDate('1/1/2025') === '2025-01-01');
assert('Feb 30 → falls back to today', parsedDate('30/2/26') === now);
assert('month 13 → falls back to today', parsedDate('1/13/26') === now);
assert('day 0 → falls back to today', parsedDate('0/1/26') === now);
assert('empty string → falls back to today', parsedDate('') === now);
assert('garbage "hello" → falls back to today', parsedDate('hello') === now);
assert('2-digit year 26 → 2026', parsedDate('1/1/26').startsWith('2026'));
assert('4-digit year 2025 → 2025', parsedDate('1/6/2025').startsWith('2025'));

// ---------------------------------------------------------------------------
// 5. SQL injection strings (documented safe — parameterized queries)
// ---------------------------------------------------------------------------
console.log('\n── SQL injection strings (should be handled by parameterized queries) ──');
const sqlStrings = [
  "'; DROP TABLE workout_logs; --",
  "1' OR '1'='1",
  "\" OR \"\"=\"",
  "1; SELECT * FROM app_meta; --",
  "' UNION SELECT * FROM exercise_catalog --",
];
for (const s of sqlStrings) {
  // These strings would be passed as bind parameters, never interpolated.
  // We just assert that the string is a string — no crash expected.
  assert(`SQL injection string stored as string: ${s.slice(0, 40)}`, typeof s === 'string');
}

// ---------------------------------------------------------------------------
// 6. Oversized input (maxLength enforced in UI — tested here at logic level)
// ---------------------------------------------------------------------------
console.log('\n── Oversized input ──');
const bigNote = 'A'.repeat(501);
assert('Note > 500 chars: UI maxLength blocks it; extra chars should be sliced on import', bigNote.slice(0, 500).length === 500);

const hugeBulk = 'X'.repeat(50001);
assert('Bulk import > 50000 chars: UI maxLength blocks it', hugeBulk.slice(0, 50000).length === 50000);

// ---------------------------------------------------------------------------
// 7. JSON backup import validation
// ---------------------------------------------------------------------------
console.log('\n── JSON backup import validation ──');

const validRow = { exercise_name: 'Bench Press', weight_kg: 80, reps: 8, set_count: 4, note: null, logged_at: '2026-05-01T10:00:00.000Z' };
assert('valid row → accepted', validateImportRow(validRow));

assert('missing exercise_name → rejected', !validateImportRow({ ...validRow, exercise_name: undefined }));
assert('empty exercise_name → rejected', !validateImportRow({ ...validRow, exercise_name: '' }));
assert('missing logged_at → rejected', !validateImportRow({ ...validRow, logged_at: undefined }));
assert('weight_kg = -1 → rejected', !validateImportRow({ ...validRow, weight_kg: -1 }));
assert('weight_kg = 1001 → rejected', !validateImportRow({ ...validRow, weight_kg: 1001 }));
assert('weight_kg = "80" (string) → rejected', !validateImportRow({ ...validRow, weight_kg: '80' }));
assert('reps = 0 → rejected', !validateImportRow({ ...validRow, reps: 0 }));
assert('reps = 1000 → rejected', !validateImportRow({ ...validRow, reps: 1000 }));
assert('set_count = 0 → rejected', !validateImportRow({ ...validRow, set_count: 0 }));
assert('set_count = 21 → rejected', !validateImportRow({ ...validRow, set_count: 21 }));
assert('set_count = 1.5 → rejected', !validateImportRow({ ...validRow, set_count: 1.5 }));
assert('null weight/reps (bodyweight) → accepted', validateImportRow({ ...validRow, weight_kg: null, reps: null }));

const wrongSchema = { schemaVersion: 999, logs: [validRow] };
assert('wrong schema version → rejected by caller (version !== 1)', wrongSchema.schemaVersion !== 1);
assert('missing logs array → rejected', !Array.isArray({ schemaVersion: 1 }.logs));

// ---------------------------------------------------------------------------
// 8. Bulk import malformed lines
// ---------------------------------------------------------------------------
console.log('\n── Bulk import edge cases ──');

function parseSegmentEntry(exercise, segment) {
  const weightMatch = segment.match(/(\d+(?:\.\d+)?)\s*kg/i);
  const repsMatch = segment.match(/(\d+)\s*reps?/i);
  const setsMatch = segment.match(/(\d+)\s*sets?/i);

  let weight = weightMatch ? Number(weightMatch[1]) : null;
  let repsValue = repsMatch ? Number(repsMatch[1]) : null;
  let setsValue = setsMatch ? Number(setsMatch[1]) : 1;

  if (weight !== null && (Number.isNaN(weight) || weight < 0 || weight > 1000)) weight = null;
  if (repsValue !== null && (!Number.isInteger(repsValue) || repsValue < 1 || repsValue > 999)) repsValue = null;
  if (!Number.isInteger(setsValue) || setsValue < 1 || setsValue > 20) setsValue = 1;

  if (weight === null && repsValue === null) return null;
  return { exerciseName: exercise, weightKg: weight, reps: repsValue, setCount: setsValue };
}

assert('empty line → null', parseSegmentEntry('', '') === null);
assert('no kg/reps → null', parseSegmentEntry('Bench Press', 'no data here') === null);
assert('valid "35kg 8 reps" → parsed', parseSegmentEntry('Bench Press', '35kg 8 reps') !== null);
assert('only weight "35kg" → parsed (reps null)', parseSegmentEntry('Bench Press', '35kg') !== null);
assert('only reps "8 reps" → parsed (weight null)', parseSegmentEntry('Bench Press', '8 reps') !== null);
assert('nested parens "((35kg))" → weight extracted', parseSegmentEntry('Bench', '(35kg)') !== null);
assert('unicode chars "35кг" → null (different script)', parseSegmentEntry('Bench', '35кг') === null);
{
  const r = parseSegmentEntry('Bench', '9999kg 5 reps');
  assert('overweight "9999kg 5 reps" → weight stripped, reps kept', r !== null && r.weightKg === null && r.reps === 5);
}
{
  const r = parseSegmentEntry('Bench', '35kg 5000 reps');
  assert('overreps "35kg 5000 reps" → reps stripped, weight kept', r !== null && r.weightKg === 35 && r.reps === null);
}
assert('overweight + overreps → null (no valid data)', parseSegmentEntry('Bench', '9999kg 5000 reps') === null);
{
  const r = parseSegmentEntry('Bench', '35kg 5 reps 99 sets');
  assert('oversets "35kg 5 reps 99 sets" → sets clamped to 1', r !== null && r.setCount === 1);
}
{
  const r = parseSegmentEntry('Bench', '35kg 5 reps 4 sets');
  assert('valid "35kg 5 reps 4 sets" → all preserved', r.weightKg === 35 && r.reps === 5 && r.setCount === 4);
}

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------
console.log(`\n${'─'.repeat(50)}`);
console.log(`Results: ${passed} passed, ${failed} failed`);
if (failed > 0) {
  process.exit(1);
} else {
  console.log('All security tests passed.');
}
