#!/usr/bin/env node
/**
 * Just Lift — production validation test suite
 * Run: node scripts/tests.js
 *
 * Tests all pure functions and validation logic from web-app.js.
 * Functions are kept in sync with the source — update both when logic changes.
 */

'use strict';

// ─── Mini test framework ───────────────────────────────────────────────────
let passed = 0, failed = 0;

function test(label, fn) {
  try {
    fn();
    process.stdout.write(`  ✓  ${label}\n`);
    passed++;
  } catch (err) {
    process.stderr.write(`  ✗  ${label}\n     ${err.message}\n`);
    failed++;
  }
}

function group(name, fn) {
  console.log(`\n▸ ${name}`);
  fn();
}

function eq(a, b, msg) {
  const ja = JSON.stringify(a), jb = JSON.stringify(b);
  if (ja !== jb) throw new Error(msg || `Expected:\n       ${jb}\n     Got:\n       ${ja}`);
}

function ok(cond, msg) {
  if (!cond) throw new Error(msg || 'Expected truthy but got falsy');
}

function notOk(cond, msg) {
  if (cond) throw new Error(msg || 'Expected falsy but got truthy');
}

function throws(fn, msg) {
  let threw = false;
  try { fn(); } catch { threw = true; }
  if (!threw) throw new Error(msg || 'Expected function to throw but it did not');
}

// ─── Functions under test (sync with web-app.js) ──────────────────────────

// --- escapeHtml ---
function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// --- normalizeExerciseName ---
function normalizeExerciseName(value) {
  const name = String(value || '').normalize('NFC').toLowerCase();
  return name.replace(/[^\p{L}\p{M}\p{N}]/gu, '') || name.trim();
}

// --- buildCatalog + MASTER_EXERCISES (abbreviated for tests) ---
const MASTER_EXERCISES = [
  ['Bench Press', 'Big', 'Barbell'],
  ['Incline Bench Press', 'Big', 'Barbell'],
  ['Lateral Raises', 'Small', 'Dumbbell'],
  ['Squats', 'Big', 'Barbell'],
  ['Deadlift', 'Big', 'Barbell'],
  ['Bicep Curls', 'Small', 'Dumbbell'],
  ['Tricep Rope Pushdown', 'Small', 'Cable'],
  ['Leg Press', 'Big', 'Machine'],
  ['Pull Up', 'Big', 'Bodyweight'],
  ['Plank', 'Small', 'Bodyweight'],
  ['Treadmill Run', 'Small', 'Other'],
  ['Romanian Deadlift', 'Big', 'Barbell'],
  ['Hip Thrust', 'Big', 'Barbell'],
  ['Face Pull', 'Small', 'Cable'],
];

function buildCatalog() {
  const map = new Map();
  for (const [name, category, equipment] of MASTER_EXERCISES) {
    map.set(name, { name, category, equipment });
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

const catalog = buildCatalog();

function findCatalogMatch(name) {
  const normalized = normalizeExerciseName(name);
  if (!normalized) return null;
  const singular = (value) => normalizeExerciseName(value).replace(/s$/, '');
  return catalog.find((item) => normalizeExerciseName(item.name) === normalized)
    // "Squat" must find "Squats", not the first name containing it ("Box Squat").
    || catalog.find((item) => singular(item.name) === singular(name))
    // Shorthand such as "Bench". Never the reverse: a more specific name such as
    // "Paused Bench Press" is a different lift from "Bench Press".
    || catalog.find((item) => normalizeExerciseName(item.name).includes(normalized))
    || null;
}

function getCatalogCategory(name) {
  return catalog.find(c => c.name === name)?.category ?? 'Big';
}

// --- formatSessionDate ---
function formatSessionDate(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
}

// --- formatShortDate ---
function formatShortDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

// --- Streak calculation ---
function getWorkoutStreak(logs) {
  if (logs.length === 0) return 0;
  const workoutDays = new Set(
    logs.map((l) => {
      const d = new Date(l.logged_at);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    })
  );
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  const yest = new Date(today);
  yest.setDate(yest.getDate() - 1);
  const yestKey = `${yest.getFullYear()}-${yest.getMonth()}-${yest.getDate()}`;
  if (!workoutDays.has(todayKey) && !workoutDays.has(yestKey)) return 0;
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    if (workoutDays.has(key)) {
      streak++;
    } else if (streak > 0) {
      break;
    }
  }
  return streak;
}

// --- Estimated 1RM (Epley) + personal best detection ---
function estimateOneRepMax(weightKg, reps) {
  if (weightKg == null || weightKg <= 0) return null;
  const r = reps == null ? 1 : reps;
  if (!Number.isFinite(r) || r < 1) return null;
  if (r === 1) return weightKg;
  return weightKg * (1 + r / 30);
}

function isNewPersonalBest(logs, exerciseName, weightKg, reps) {
  const e1rm = estimateOneRepMax(weightKg, reps);
  if (e1rm == null) return false;
  const history = logs.filter((l) => l.exercise_name === exerciseName && l.weight_kg != null);
  if (history.length === 0) return false;
  const bestPrior = Math.max(...history.map((l) => estimateOneRepMax(l.weight_kg, l.reps) ?? 0));
  return e1rm > bestPrior + 1e-9;
}

// --- Input validation (mirrors addWorkoutLog logic) ---
function validateLogInput(exerciseName, weightKgStr, repsStr, setCountStr) {
  const name = (exerciseName || '').trim();
  if (!name) return { ok: false, error: 'Enter or select an exercise name.' };

  const parsedWeight = weightKgStr.trim() ? Number(weightKgStr) : null;
  const parsedReps = repsStr.trim() ? Number(repsStr) : null;
  const parsedSets = setCountStr.trim() ? Number(setCountStr) : 1;

  if ((parsedWeight !== null && Number.isNaN(parsedWeight)) || (parsedReps !== null && Number.isNaN(parsedReps))) {
    return { ok: false, error: 'Weight and reps must be valid numbers.' };
  }
  if (parsedWeight !== null && (parsedWeight < 0 || parsedWeight > 1000)) {
    return { ok: false, error: 'Weight must be between 0 and 1000 kg.' };
  }
  if (parsedReps !== null && (!Number.isInteger(parsedReps) || parsedReps < 1 || parsedReps > 999)) {
    return { ok: false, error: 'Reps must be a whole number between 1 and 999.' };
  }
  if (!Number.isInteger(parsedSets) || parsedSets < 1 || parsedSets > 20) {
    return { ok: false, error: 'Sets must be a whole number between 1 and 20.' };
  }
  return { ok: true, weight: parsedWeight, reps: parsedReps, sets: parsedSets };
}

// --- Body weight validation ---
function validateBodyWeight(value) {
  const kg = value.trim() ? Number(value.trim().replace(',', '.')) : Number.NaN;
  return !Number.isNaN(kg) && kg > 0 && kg <= 500;
}

// --- Import row validation (mirrors importLogsFromJson filter) ---
function validateImportRow(row) {
  if (typeof row.id !== 'string' || !row.id.trim()) return false;
  if (typeof row.exercise_name !== 'string' || !row.exercise_name.trim()) return false;
  if (row.exercise_name.length > 200) return false;
  if (typeof row.logged_at !== 'string') return false;
  if (Number.isNaN(new Date(row.logged_at).getTime())) return false;
  if (row.weight_kg != null && (typeof row.weight_kg !== 'number' || !Number.isFinite(row.weight_kg) || row.weight_kg < 0 || row.weight_kg > 1000)) return false;
  if (row.reps != null && (!Number.isInteger(row.reps) || row.reps < 1 || row.reps > 999)) return false;
  if (!Number.isInteger(row.set_count) || row.set_count < 1 || row.set_count > 20) return false;
  return true;
}

// --- getGroupedSessions ---
function getGroupedSessions(logs) {
  if (logs.length === 0) return [];
  const groups = new Map();
  for (const log of logs) {
    const d = new Date(log.logged_at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (!groups.has(key)) {
      groups.set(key, { dateKey: key, date: log.logged_at, entries: [], totalVolume: 0 });
    }
    const g = groups.get(key);
    g.entries.push(log);
    if (log.weight_kg && log.reps) {
      g.totalVolume += log.weight_kg * log.reps * (log.set_count || 1);
    }
  }
  return [...groups.values()];
}

// ─── Helpers ───────────────────────────────────────────────────────────────

function makeLog(overrides = {}) {
  return {
    id: `test-${Math.random().toString(36).slice(2)}`,
    exercise_name: 'Bench Press',
    weight_kg: 100,
    reps: 8,
    set_count: 3,
    note: null,
    logged_at: new Date().toISOString(),
    pr: false,
    ...overrides,
  };
}

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

// ─── Outer-scope test helpers ─────────────────────────────────────────────

function makeRow(overrides = {}) {
  return {
    id: 'test-uuid-1234',
    exercise_name: 'Bench Press',
    weight_kg: 100,
    reps: 8,
    set_count: 3,
    note: null,
    logged_at: '2024-06-15T10:00:00.000Z',
    pr: false,
    ...overrides,
  };
}

function runImportDedup(existingLogs, importedRows) {
  const existingIds = new Set(existingLogs.map(l => l.id));
  const seenIds = new Set();
  return importedRows.filter((row) => {
    if (existingIds.has(row.id) || seenIds.has(row.id)) return false;
    seenIds.add(row.id);
    return true;
  });
}

function sanitizeRow(row) {
  return {
    id: row.id,
    exercise_name: row.exercise_name.trim().slice(0, 200),
    weight_kg: row.weight_kg ?? null,
    reps: row.reps ?? null,
    set_count: row.set_count,
    note: typeof row.note === 'string' ? row.note.slice(0, 500) : null,
    logged_at: row.logged_at,
    pr: row.pr === true,
  };
}

// ─── Tests ────────────────────────────────────────────────────────────────

group('escapeHtml — XSS prevention', () => {
  test('escapes ampersand', () => eq(escapeHtml('a & b'), 'a &amp; b'));
  test('escapes less-than', () => eq(escapeHtml('<script>'), '&lt;script&gt;'));
  test('escapes greater-than', () => eq(escapeHtml('1 > 0'), '1 &gt; 0'));
  test('escapes double quote', () => eq(escapeHtml('"hello"'), '&quot;hello&quot;'));
  test('escapes single quote', () => eq(escapeHtml("it's"), 'it&#39;s'));
  test('handles empty string', () => eq(escapeHtml(''), ''));
  test('handles null', () => eq(escapeHtml(null), ''));
  test('handles undefined', () => eq(escapeHtml(undefined), ''));
  test('leaves safe text unchanged', () => eq(escapeHtml('Bench Press'), 'Bench Press'));
  test('full XSS payload', () => {
    const payload = '<img src=x onerror="alert(\'xss\')">';
    const escaped = escapeHtml(payload);
    ok(!escaped.includes('<img'), 'should not contain <img');
    ok(!escaped.includes('>'), 'should not contain >');
  });
  test('numeric values coerced to string', () => eq(escapeHtml(42), '42'));
  test('object coerced to string', () => ok(escapeHtml({}).length > 0));
  test('nested XSS attempt', () => {
    const payload = '<<script>>';
    const escaped = escapeHtml(payload);
    ok(!escaped.includes('<script>'));
  });
});

group('normalizeExerciseName — matching', () => {
  test('lowercases input', () => eq(normalizeExerciseName('BENCH PRESS'), 'benchpress'));
  test('strips spaces', () => eq(normalizeExerciseName('Bench Press'), 'benchpress'));
  test('strips punctuation', () => eq(normalizeExerciseName("Arnold's Press"), 'arnoldspress'));
  test('strips hyphens', () => eq(normalizeExerciseName('T-Bar Row'), 'tbarrow'));
  test('strips slashes', () => eq(normalizeExerciseName('Push/Pull'), 'pushpull'));
  test('preserves digits', () => eq(normalizeExerciseName('21s Curl'), '21scurl'));
  test('empty string', () => eq(normalizeExerciseName(''), ''));
  test('null → empty string', () => eq(normalizeExerciseName(null), ''));
  test('whitespace only → empty string', () => eq(normalizeExerciseName('   '), ''));
});

group('findCatalogMatch — exercise lookup', () => {
  test('exact match by name', () => eq(findCatalogMatch('Bench Press')?.name, 'Bench Press'));
  test('case-insensitive match', () => eq(findCatalogMatch('bench press')?.name, 'Bench Press'));
  test('match ignoring spaces', () => eq(findCatalogMatch('BenchPress')?.name, 'Bench Press'));
  test('partial match (substring)', () => {
    const m = findCatalogMatch('Deadlift');
    ok(m !== null, 'should find a match for Deadlift');
  });
  test('singular finds plural, not a longer name', () => eq(findCatalogMatch('Squat')?.name, 'Squats'));
  test('more specific name is not swallowed', () => eq(findCatalogMatch('Paused Bench Press'), null));
  test('empty string returns null', () => eq(findCatalogMatch(''), null));
  test('whitespace only returns null', () => eq(findCatalogMatch('   '), null));
  test('completely unknown exercise returns null', () => eq(findCatalogMatch('Underwater Unicycle'), null));
  test('returns correct category for big lift', () => eq(findCatalogMatch('Bench Press')?.category, 'Big'));
  test('returns correct category for small lift', () => eq(findCatalogMatch('Lateral Raises')?.category, 'Small'));
  test('returns equipment type', () => eq(findCatalogMatch('Bench Press')?.equipment, 'Barbell'));
});

group('formatSessionDate — date display', () => {
  test('today shows "Today"', () => eq(formatSessionDate(new Date().toISOString()), 'Today'));
  test('yesterday shows "Yesterday"', () => eq(formatSessionDate(daysAgo(1)), 'Yesterday'));
  test('2 days ago shows day name', () => {
    const result = formatSessionDate(daysAgo(2));
    notOk(result === 'Today' || result === 'Yesterday');
    ok(result.length > 0);
  });
  test('invalid date returns the original string', () => eq(formatSessionDate('not-a-date'), 'not-a-date'));
  test('empty string returns empty string', () => eq(formatSessionDate(''), ''));
});

group('formatShortDate — short date display', () => {
  test('formats valid date', () => {
    const result = formatShortDate('2024-06-15');
    ok(result.length > 0);
    ok(!result.includes('T'), 'should not contain T');
  });
  test('invalid date returns original string', () => eq(formatShortDate('bad-date'), 'bad-date'));
  test('handles year boundary', () => {
    const result = formatShortDate('2024-01-01');
    ok(result.length > 0);
  });
});

group('getWorkoutStreak — streak counting', () => {
  test('empty logs → 0', () => eq(getWorkoutStreak([]), 0));
  test('one log today → 1', () => {
    eq(getWorkoutStreak([makeLog({ logged_at: new Date().toISOString() })]), 1);
  });
  test('log today + yesterday → 2', () => {
    eq(getWorkoutStreak([
      makeLog({ logged_at: new Date().toISOString() }),
      makeLog({ logged_at: daysAgo(1) }),
    ]), 2);
  });
  test('log only yesterday → 1 (streak still counts)', () => {
    eq(getWorkoutStreak([makeLog({ logged_at: daysAgo(1) })]), 1);
  });
  test('gap breaks streak: today + 2 days ago → 1', () => {
    eq(getWorkoutStreak([
      makeLog({ logged_at: new Date().toISOString() }),
      makeLog({ logged_at: daysAgo(2) }),
    ]), 1);
  });
  test('consecutive 5-day streak', () => {
    const logs = [0, 1, 2, 3, 4].map(n => makeLog({ logged_at: daysAgo(n) }));
    eq(getWorkoutStreak(logs), 5);
  });
  test('multiple logs on same day count as one streak day', () => {
    const today = new Date().toISOString();
    const logs = [
      makeLog({ logged_at: today, exercise_name: 'Bench Press' }),
      makeLog({ logged_at: today, exercise_name: 'Squats' }),
      makeLog({ logged_at: daysAgo(1) }),
    ];
    eq(getWorkoutStreak(logs), 2);
  });
  test('very old single log → 0 (not consecutive with today)', () => {
    eq(getWorkoutStreak([makeLog({ logged_at: daysAgo(30) })]), 0);
  });
});

group('estimateOneRepMax — Epley 1RM estimate', () => {
  test('1 rep returns the weight itself', () => eq(estimateOneRepMax(100, 1), 100));
  test('higher reps give a higher estimate', () => {
    ok(estimateOneRepMax(100, 10) > estimateOneRepMax(100, 1));
  });
  test('10kg×10 beats 11kg×1 (the reported bug)', () => {
    ok(estimateOneRepMax(10, 10) > estimateOneRepMax(11, 1));
  });
  test('null weight → null', () => eq(estimateOneRepMax(null, 5), null));
  test('zero weight → null', () => eq(estimateOneRepMax(0, 5), null));
  test('null reps treated as a single rep', () => eq(estimateOneRepMax(80, null), 80));
  test('reps below 1 → null', () => eq(estimateOneRepMax(80, 0), null));
});

group('isNewPersonalBest — e1RM-based PR detection', () => {
  const logs = [
    makeLog({ exercise_name: 'Bench Press', weight_kg: 100, reps: 5 }), // e1RM ≈ 116.7
  ];

  test('heavier single rep that beats e1RM → true', () => {
    ok(isNewPersonalBest(logs, 'Bench Press', 120, 1)); // 120 > 116.7
  });
  test('heavier single rep that does NOT beat e1RM → false', () => {
    notOk(isNewPersonalBest(logs, 'Bench Press', 110, 1)); // 110 < 116.7
  });
  test('more reps at the same weight can be a PR', () => {
    ok(isNewPersonalBest(logs, 'Bench Press', 100, 8)); // ≈126.7 > 116.7
  });
  test('11kg×1 is NOT a PR over 10kg×10', () => {
    const base = [makeLog({ exercise_name: 'Curl', weight_kg: 10, reps: 10 })]; // ≈13.3
    notOk(isNewPersonalBest(base, 'Curl', 11, 1)); // 11 < 13.3
  });
  test('no prior history → false', () => {
    notOk(isNewPersonalBest([], 'Bench Press', 100, 5));
  });
  test('zero or null weight → false', () => {
    notOk(isNewPersonalBest(logs, 'Bench Press', 0, 5));
    notOk(isNewPersonalBest(logs, 'Bench Press', null, 5));
  });
  test('different exercise uses its own history', () => {
    const mixedLogs = [
      makeLog({ exercise_name: 'Squats', weight_kg: 120, reps: 5 }),
      makeLog({ exercise_name: 'Bench Press', weight_kg: 80, reps: 5 }),
    ];
    ok(isNewPersonalBest(mixedLogs, 'Bench Press', 100, 5), 'BP e1RM up is a PR');
    notOk(isNewPersonalBest(mixedLogs, 'Squats', 120, 5), 'same Squat e1RM is not a PR');
  });
});

group('validateLogInput — addWorkoutLog input validation', () => {
  // Valid inputs
  test('valid: exercise + weight + reps + sets', () => {
    const r = validateLogInput('Bench Press', '100', '8', '3');
    ok(r.ok);
    eq(r.weight, 100); eq(r.reps, 8); eq(r.sets, 3);
  });
  test('valid: empty weight (bodyweight)', () => {
    const r = validateLogInput('Pull Up', '', '10', '3');
    ok(r.ok); eq(r.weight, null);
  });
  test('valid: empty reps', () => {
    const r = validateLogInput('Plank', '0', '', '1');
    ok(r.ok); eq(r.reps, null);
  });
  test('valid: weight = 0 (bodyweight)', () => {
    ok(validateLogInput('Push Up', '0', '20', '1').ok);
  });
  test('valid: weight = 1000 (upper bound)', () => {
    ok(validateLogInput('Bench Press', '1000', '1', '1').ok);
  });
  test('valid: sets = 20 (upper bound)', () => {
    ok(validateLogInput('Bench Press', '100', '5', '20').ok);
  });
  test('valid: reps = 999 (upper bound)', () => {
    ok(validateLogInput('Bench Press', '0', '999', '1').ok);
  });
  test('valid: decimal weight', () => {
    const r = validateLogInput('Bench Press', '102.5', '8', '3');
    ok(r.ok); eq(r.weight, 102.5);
  });
  test('valid: sets defaults to 1 when empty', () => {
    const r = validateLogInput('Bench Press', '100', '8', '');
    ok(r.ok); eq(r.sets, 1);
  });

  // Invalid: missing exercise
  test('invalid: empty exercise name', () => {
    notOk(validateLogInput('', '100', '8', '3').ok);
  });
  test('invalid: whitespace-only exercise name', () => {
    notOk(validateLogInput('   ', '100', '8', '3').ok);
  });

  // Invalid: weight
  test('invalid: negative weight', () => {
    notOk(validateLogInput('Bench Press', '-1', '8', '3').ok);
  });
  test('invalid: weight > 1000', () => {
    notOk(validateLogInput('Bench Press', '1001', '8', '3').ok);
  });
  test('invalid: non-numeric weight', () => {
    notOk(validateLogInput('Bench Press', 'heavy', '8', '3').ok);
  });
  test('invalid: Infinity weight', () => {
    notOk(validateLogInput('Bench Press', String(Infinity), '8', '3').ok);
  });

  // Invalid: reps
  test('invalid: reps = 0', () => {
    notOk(validateLogInput('Bench Press', '100', '0', '3').ok);
  });
  test('invalid: reps > 999', () => {
    notOk(validateLogInput('Bench Press', '100', '1000', '3').ok);
  });
  test('invalid: decimal reps', () => {
    notOk(validateLogInput('Bench Press', '100', '8.5', '3').ok);
  });
  test('invalid: non-numeric reps', () => {
    notOk(validateLogInput('Bench Press', '100', 'many', '3').ok);
  });

  // Invalid: sets
  test('invalid: sets = 0', () => {
    notOk(validateLogInput('Bench Press', '100', '8', '0').ok);
  });
  test('invalid: sets > 20', () => {
    notOk(validateLogInput('Bench Press', '100', '8', '21').ok);
  });
  test('invalid: decimal sets', () => {
    notOk(validateLogInput('Bench Press', '100', '8', '2.5').ok);
  });
  test('invalid: negative sets', () => {
    notOk(validateLogInput('Bench Press', '100', '8', '-1').ok);
  });
});

group('validateBodyWeight — body weight entry', () => {
  test('valid: normal weight', () => ok(validateBodyWeight('75')));
  test('valid: decimal', () => ok(validateBodyWeight('82.5')));
  test('valid: boundary 1', () => ok(validateBodyWeight('1')));
  test('valid: boundary 500', () => ok(validateBodyWeight('500')));
  test('invalid: 0', () => notOk(validateBodyWeight('0')));
  test('invalid: negative', () => notOk(validateBodyWeight('-5')));
  test('invalid: > 500', () => notOk(validateBodyWeight('501')));
  test('invalid: empty string', () => notOk(validateBodyWeight('')));
  test('invalid: text', () => notOk(validateBodyWeight('heavy')));
  test('invalid: NaN', () => notOk(validateBodyWeight('NaN')));
  test('invalid: Infinity', () => notOk(validateBodyWeight('Infinity')));
});

group('validateImportRow — backup import validation', () => {
  test('valid row passes', () => ok(validateImportRow(makeRow())));
  test('valid: null weight (bodyweight)', () => ok(validateImportRow(makeRow({ weight_kg: null }))));
  test('valid: null reps', () => ok(validateImportRow(makeRow({ reps: null }))));
  test('valid: weight = 0', () => ok(validateImportRow(makeRow({ weight_kg: 0 }))));
  test('valid: weight = 1000', () => ok(validateImportRow(makeRow({ weight_kg: 1000 }))));

  // Missing or invalid id
  test('invalid: missing id', () => notOk(validateImportRow(makeRow({ id: undefined }))));
  test('invalid: null id', () => notOk(validateImportRow(makeRow({ id: null }))));
  test('invalid: empty id', () => notOk(validateImportRow(makeRow({ id: '' }))));
  test('invalid: whitespace id', () => notOk(validateImportRow(makeRow({ id: '   ' }))));
  test('invalid: numeric id', () => notOk(validateImportRow(makeRow({ id: 123 }))));

  // Exercise name
  test('invalid: missing exercise_name', () => notOk(validateImportRow(makeRow({ exercise_name: undefined }))));
  test('invalid: empty exercise_name', () => notOk(validateImportRow(makeRow({ exercise_name: '' }))));
  test('invalid: exercise_name > 200 chars', () => {
    notOk(validateImportRow(makeRow({ exercise_name: 'A'.repeat(201) })));
  });
  test('valid: exercise_name exactly 200 chars', () => {
    ok(validateImportRow(makeRow({ exercise_name: 'A'.repeat(200) })));
  });

  // logged_at date
  test('invalid: missing logged_at', () => notOk(validateImportRow(makeRow({ logged_at: undefined }))));
  test('invalid: non-string logged_at', () => notOk(validateImportRow(makeRow({ logged_at: 12345 }))));
  test('invalid: non-date string logged_at', () => notOk(validateImportRow(makeRow({ logged_at: 'not-a-date' }))));
  test('invalid: "Invalid Date" string', () => notOk(validateImportRow(makeRow({ logged_at: 'Invalid Date' }))));
  test('valid: ISO 8601 full datetime', () => ok(validateImportRow(makeRow({ logged_at: '2024-01-15T23:59:59.999Z' }))));
  test('valid: ISO 8601 date only', () => ok(validateImportRow(makeRow({ logged_at: '2024-01-15' }))));

  // weight_kg
  test('invalid: weight = -1', () => notOk(validateImportRow(makeRow({ weight_kg: -1 }))));
  test('invalid: weight > 1000', () => notOk(validateImportRow(makeRow({ weight_kg: 1001 }))));
  test('invalid: weight = Infinity', () => notOk(validateImportRow(makeRow({ weight_kg: Infinity }))));
  test('invalid: weight = NaN', () => notOk(validateImportRow(makeRow({ weight_kg: Number.NaN }))));
  test('invalid: weight is string', () => notOk(validateImportRow(makeRow({ weight_kg: '100' }))));

  // reps
  test('invalid: reps = 0', () => notOk(validateImportRow(makeRow({ reps: 0 }))));
  test('invalid: reps > 999', () => notOk(validateImportRow(makeRow({ reps: 1000 }))));
  test('invalid: decimal reps', () => notOk(validateImportRow(makeRow({ reps: 8.5 }))));
  test('invalid: reps is string', () => notOk(validateImportRow(makeRow({ reps: '8' }))));

  // set_count
  test('invalid: set_count = 0', () => notOk(validateImportRow(makeRow({ set_count: 0 }))));
  test('invalid: set_count > 20', () => notOk(validateImportRow(makeRow({ set_count: 21 }))));
  test('invalid: missing set_count', () => notOk(validateImportRow(makeRow({ set_count: undefined }))));
  test('invalid: decimal set_count', () => notOk(validateImportRow(makeRow({ set_count: 1.5 }))));
});

group('Import deduplication — seenIds within file', () => {
  test('new unique rows are all added', () => {
    const toAdd = runImportDedup([], [
      makeLog({ id: 'a' }), makeLog({ id: 'b' }), makeLog({ id: 'c' }),
    ]);
    eq(toAdd.length, 3);
  });
  test('row already in existing logs is skipped', () => {
    const existing = [makeLog({ id: 'existing-1' })];
    const toAdd = runImportDedup(existing, [makeLog({ id: 'existing-1' }), makeLog({ id: 'new-1' })]);
    eq(toAdd.length, 1);
    eq(toAdd[0].id, 'new-1');
  });
  test('duplicate ids within import file: only first is kept', () => {
    const toAdd = runImportDedup([], [
      makeLog({ id: 'dup', weight_kg: 80 }),
      makeLog({ id: 'dup', weight_kg: 90 }),
    ]);
    eq(toAdd.length, 1);
    eq(toAdd[0].weight_kg, 80);
  });
  test('all duplicates skipped → empty toAdd', () => {
    const existing = [makeLog({ id: 'x' })];
    const toAdd = runImportDedup(existing, [makeLog({ id: 'x' })]);
    eq(toAdd.length, 0);
  });
});

group('Import object sanitization — no extra properties', () => {
  test('extra properties are stripped', () => {
    const row = {
      id: 'test-1',
      exercise_name: 'Bench Press',
      weight_kg: 100,
      reps: 8,
      set_count: 3,
      note: null,
      logged_at: '2024-01-01T00:00:00.000Z',
      pr: false,
      evil_field: 'hacked',
      __extra: true,
    };
    const sanitized = sanitizeRow(row);
    ok(!('evil_field' in sanitized), 'evil_field should be stripped');
    ok(!('__extra' in sanitized), '__extra should be stripped');
  });
  test('note is capped at 500 chars', () => {
    const row = {
      id: 'test-2',
      exercise_name: 'Squats',
      weight_kg: 100,
      reps: 5,
      set_count: 5,
      note: 'x'.repeat(600),
      logged_at: '2024-01-01T00:00:00.000Z',
      pr: false,
    };
    eq(sanitizeRow(row).note.length, 500);
  });
  test('exercise_name is trimmed and capped at 200', () => {
    const row = {
      id: 'test-3',
      exercise_name: '  ' + 'A'.repeat(250) + '  ',
      weight_kg: 100,
      reps: 5,
      set_count: 3,
      note: null,
      logged_at: '2024-01-01T00:00:00.000Z',
      pr: false,
    };
    const s = sanitizeRow(row);
    eq(s.exercise_name.length, 200);
    ok(!s.exercise_name.startsWith(' '), 'should be trimmed');
  });
  test('pr: coerced to boolean — only true if exactly true', () => {
    const base = { id: 'x', exercise_name: 'Bench Press', weight_kg: 100, reps: 5, set_count: 3, note: null, logged_at: '2024-01-01T00:00:00.000Z' };
    eq(sanitizeRow({ ...base, pr: true }).pr, true);
    eq(sanitizeRow({ ...base, pr: 1 }).pr, false);
    eq(sanitizeRow({ ...base, pr: 'true' }).pr, false);
    eq(sanitizeRow({ ...base, pr: false }).pr, false);
    eq(sanitizeRow({ ...base, pr: undefined }).pr, false);
  });
  test('null weight_kg preserved as null', () => {
    const row = { id: 'x', exercise_name: 'Pull Up', weight_kg: null, reps: 8, set_count: 3, note: null, logged_at: '2024-01-01T00:00:00.000Z', pr: false };
    eq(sanitizeRow(row).weight_kg, null);
  });
  test('undefined weight_kg → null', () => {
    const row = { id: 'x', exercise_name: 'Pull Up', weight_kg: undefined, reps: 8, set_count: 3, note: null, logged_at: '2024-01-01T00:00:00.000Z', pr: false };
    eq(sanitizeRow(row).weight_kg, null);
  });
});

group('getGroupedSessions — history grouping', () => {
  test('empty logs → empty array', () => eq(getGroupedSessions([]), []));
  test('single log → one group', () => {
    eq(getGroupedSessions([makeLog()]).length, 1);
  });
  test('two logs same day → one group with two entries', () => {
    const today = new Date().toISOString();
    const groups = getGroupedSessions([
      makeLog({ logged_at: today, exercise_name: 'Bench Press' }),
      makeLog({ logged_at: today, exercise_name: 'Squats' }),
    ]);
    eq(groups.length, 1);
    eq(groups[0].entries.length, 2);
  });
  test('logs on different days → separate groups', () => {
    const groups = getGroupedSessions([
      makeLog({ logged_at: daysAgo(0) }),
      makeLog({ logged_at: daysAgo(1) }),
      makeLog({ logged_at: daysAgo(2) }),
    ]);
    eq(groups.length, 3);
  });
  test('volume computed correctly', () => {
    const groups = getGroupedSessions([
      makeLog({ logged_at: new Date().toISOString(), weight_kg: 100, reps: 8, set_count: 3 }),
    ]);
    eq(groups[0].totalVolume, 2400); // 100 * 8 * 3
  });
  test('null weight skipped in volume', () => {
    const groups = getGroupedSessions([
      makeLog({ weight_kg: null, reps: 10, set_count: 3 }),
    ]);
    eq(groups[0].totalVolume, 0);
  });
});

group('buildCatalog — exercise catalog integrity', () => {
  const fullCatalog = (() => {
    // Re-build with full MASTER_EXERCISES list (minimal copy for structure tests)
    const map = new Map();
    for (const [name, category, equipment] of MASTER_EXERCISES) {
      map.set(name, { name, category, equipment });
    }
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
  })();

  test('catalog is sorted alphabetically', () => {
    for (let i = 1; i < fullCatalog.length; i++) {
      const a = fullCatalog[i - 1].name;
      const b = fullCatalog[i].name;
      ok(a.localeCompare(b) <= 0, `${a} should come before ${b}`);
    }
  });
  test('no duplicate exercise names', () => {
    const names = fullCatalog.map(c => c.name);
    eq(new Set(names).size, names.length);
  });
  test('all entries have name, category, equipment', () => {
    for (const item of fullCatalog) {
      ok(item.name, `${item.name} missing name`);
      ok(item.category === 'Big' || item.category === 'Small', `${item.name} has invalid category: ${item.category}`);
      ok(item.equipment, `${item.name} missing equipment`);
    }
  });
  test('category only Big or Small', () => {
    ok(fullCatalog.every(c => ['Big', 'Small'].includes(c.category)));
  });
});

group('Edge cases — boundary & weird input handling', () => {
  test('log with weight exactly 0 is valid input', () => {
    ok(validateLogInput('Push Up', '0', '20', '1').ok);
  });
  test('log with weight string "0.0" is valid', () => {
    const r = validateLogInput('Bench Press', '0.0', '5', '1');
    ok(r.ok); eq(r.weight, 0);
  });
  test('leading/trailing spaces in weight are stripped', () => {
    const r = validateLogInput('Bench Press', '  80  ', '8', '3');
    ok(r.ok); eq(r.weight, 80);
  });
  test('leading zeros in weight are handled', () => {
    const r = validateLogInput('Bench Press', '080', '8', '3');
    ok(r.ok); eq(r.weight, 80);
  });
  test('scientific notation weight rejected by range check', () => {
    notOk(validateLogInput('Bench Press', '1e4', '8', '3').ok);
  });
  test('scientific notation weight within range accepted', () => {
    const r = validateLogInput('Bench Press', '1e2', '8', '3');
    ok(r.ok); eq(r.weight, 100);
  });
  test('escapeHtml handles all HTML special chars in one string', () => {
    eq(escapeHtml('<"it\'s a & test">'), '&lt;&quot;it&#39;s a &amp; test&quot;&gt;');
  });
  test('streak with all logs from today counts only today', () => {
    const logs = [
      makeLog({ exercise_name: 'Bench Press' }),
      makeLog({ exercise_name: 'Squats' }),
      makeLog({ exercise_name: 'Deadlift' }),
    ];
    eq(getWorkoutStreak(logs), 1);
  });
  test('personal best not triggered on first log (no prior history)', () => {
    notOk(isNewPersonalBest([], 'Bench Press', 100, 5));
  });
  test('personal best on second log if e1RM higher', () => {
    const logs = [makeLog({ exercise_name: 'Bench Press', weight_kg: 90, reps: 8 })];
    ok(isNewPersonalBest(logs, 'Bench Press', 91, 8));
  });
  test('grouped sessions totalVolume is zero when weight=0', () => {
    const groups = getGroupedSessions([makeLog({ weight_kg: 0, reps: 10, set_count: 3 })]);
    eq(groups[0].totalVolume, 0);
  });
});

// These read the real source, so they can't drift from the app.
group('Starter plans — every exercise exists in the catalog', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '../WorkoutLogger/web-app.js'), 'utf8');
  const literal = (name) => new Function(`return ${src.match(new RegExp(`const ${name} = (\\[[\\s\\S]*?\\n\\]);`))[1]}`)();
  const names = new Set(literal('MASTER_EXERCISES').map(([name]) => name));
  for (const plan of literal('PLAN_TEMPLATES')) {
    test(plan.name, () => {
      for (const day of plan.days) for (const [name, sets, min, max] of day.exercises) {
        ok(names.has(name), `Not in catalog: ${name}`);
        ok(sets >= 1 && min >= 1 && max >= min, `Bad sets or reps: ${name}`);
      }
    });
  }
});

// Runs the real functions from web-app.js against a small fake state.
group('Clear logging: the button and boxes match what a press does', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '../WorkoutLogger/web-app.js'), 'utf8');
  const names = ['normalizeExerciseName', 'escapeHtml', 'localDateKey', 'kgToDisplay', 'fmtRepRange', 'fmtWeight', 'estimateOneRepMax',
    'findByName', 'personalRecordIds', 'earlierLogs', 'workoutSetsDone', 'workoutIndexFor', 'targetWorkoutExercise', 'setSummary', 'setsToday',
    'renderSets', 'renderBestSet', 'renderGoal', 'saveLabel', 'showSetsInput'];
  const code = names.map((n) => src.match(new RegExp(`\\nfunction ${n}\\([\\s\\S]*?\\n}`))[0]).join('\n');
  const load = (state) => new Function('state', `const LB_PER_KG = 2.2046226218, renderSuggestion = () => '', renderWarmups = () => '';${code}\nreturn { ${names.join(', ')} };`)(state);
  const bench = { name: 'Bench Press', sets: 4, repMin: 8, repMax: 12, logIds: ['a', 'b'] };
  const log = (id, extra) => ({ id, exercise_name: 'Bench Press', weight_kg: 80, reps: 8, set_count: 1, logged_at: new Date().toISOString(), ...extra });
  const base = (extra) => ({ unit: 'kg', logs: [], workout: null, editingLogId: null, form: { exerciseName: 'Bench Press', setCount: '1' }, ...extra });
  const guided = (extra) => base({ workout: { index: 0, exercises: [bench] }, logs: [log('b'), log('a')], ...extra });

  test('workout button names the set', () => eq(load(guided()).saveLabel(), 'Log set 3 of 4'));
  test('workout button when all sets are done', () => eq(load(guided({ logs: [log('a', { set_count: 4 })] })).saveLabel(), 'Log extra set 5'));
  test('off-plan exercise in a workout logs one set', () => {
    const app = load(guided({ form: { exerciseName: 'Plank', setCount: '3' } }));
    eq(app.saveLabel(), 'Log 1 set');
    notOk(app.showSetsInput());
  });
  test('plain log follows the Sets box', () => {
    for (const [value, label] of [['', 'Log 1 set'], ['1', 'Log 1 set'], ['3', 'Log 3 sets'], ['0', 'Log sets'], ['x', 'Log sets']]) {
      eq(load(base({ form: { exerciseName: 'Bench Press', setCount: value } })).saveLabel(), label);
    }
  });
  test('Sets box returns for an older entry holding several sets', () => {
    ok(load(guided({ logs: [log('a', { set_count: 3 })], editingLogId: 'a' })).showSetsInput());
    notOk(load(guided({ editingLogId: 'a' })).showSetsInput());
  });
  test('boxes: done, now and to come', () => {
    const html = load(guided()).renderSets();
    eq((html.match(/data-action="edit-log"/g) || []).length, 2);
    ok(html.includes('80 kg × 8') && html.includes('Now') && html.includes('Set 4'));
  });
  test('an entry of three sets counts as three', () => ok(load(guided({ logs: [log('a', { set_count: 3 })] })).renderSets().includes('Sets 1–3')));
  test('outside a workout only sets from today show', () => {
    const app = load(base({ logs: [log('a'), log('old', { logged_at: '2020-01-01T10:00:00Z' })] }));
    eq((app.renderSets().match(/edit-log/g) || []).length, 1);
  });
  test('target is reps in a workout, best set otherwise', () => {
    ok(load(guided()).renderGoal().includes('8–12 reps'));
    ok(load(base()).renderBestSet({ best: log('a') }).includes('80 kg × 8 reps'));
  });
});

group('Rest per exercise (real source)', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '../WorkoutLogger/web-app.js'), 'utf8');
  const between = (from, to) => src.slice(src.indexOf(from), src.indexOf(to, src.indexOf(from)));
  const setup = (over = {}) => {
    const state = { rest: { big: 180, small: 90 }, restMemory: Object.create(null), plan: [], workout: null, logs: [], ...over };
    const storage = {};
    const api = new Function('state', 'storage', `
      const REST_MAX = 600, REST_MEMORY_KEY = 'k';
      const catalog = [{ name: 'Bench Press', category: 'Big' }, { name: 'Lateral Raises', category: 'Small' }];
      const localStorage = { getItem: (k) => storage[k] ?? null, setItem: (k, v) => { storage[k] = v; } };
      ${between('function normalizeExerciseName', 'function escapeHtml')}
      ${between('function workoutSetsDone', 'function workoutSetsLeft')}
      ${between('function workoutIndexFor', '// The plan exercise the next logged set')}
      ${between('function isRestSeconds', '// The rest change being made')}
      ${between('function readBackupExtras', 'function importLogsFromJson')}
      return { restFor, rememberRest, readRestMemory, loadRestMemory, readBackupExtras, workoutSetNumber };`)(state, storage);
    return { state, storage, ...api };
  };
  const workout = (restSec) => ({ index: 0, exercises: [{ name: 'Bench Press', sets: 3, logIds: [], ...(restSec === undefined ? {} : { restSec }) }] });

  test('falls back to Stats by kind', () => {
    const t = setup();
    eq(t.restFor('Bench Press', 1), 180); eq(t.restFor('Lateral Raises'), 90); eq(t.restFor('My own lift'), 90);
  });
  test('plan rest counts only in a guided workout', () => {
    eq(setup({ workout: workout(120) }).restFor('Bench Press', 1), 120);
    eq(setup({ workout: workout(0) }).restFor('Bench Press', 1), 0);
    eq(setup({ plan: [{ exercises: [{ name: 'Bench Press', restSec: 120 }] }] }).restFor('Bench Press'), 180);
  });
  test('remembered set, then remembered exercise, then plan', () => {
    const t = setup({ workout: workout(120) });
    t.rememberRest('bench-press', 150);
    t.rememberRest('Bench Press', 240, 3);
    eq(t.restFor('Bench Press', 1), 150); eq(t.restFor('Bench Press', 3), 240);
    t.rememberRest('Bench Press', 0, 2);
    eq(t.restFor('Bench Press', 2), 0);
  });
  test('all sets clears single sets, except when asked to keep them', () => {
    const t = setup();
    t.rememberRest('Bench Press', 240, 3);
    t.rememberRest('Bench Press', 150, null, true);
    eq(t.restFor('Bench Press', 3), 240);
    t.rememberRest('Bench Press', 165);
    eq(t.restFor('Bench Press', 3), 165);
  });
  test('back at the Stats value is forgotten, unless the plan says otherwise', () => {
    const t = setup();
    t.rememberRest('Bench Press', 150); t.rememberRest('Bench Press', 180);
    eq(Object.keys(t.state.restMemory).length, 0);
    t.state.plan = [{ exercises: [{ name: 'Bench Press', restSec: 120 }] }];
    t.state.workout = workout(120);
    t.rememberRest('Bench Press', 180);
    eq(t.restFor('Bench Press', 1), 180);
  });
  test('survives a reload', () => {
    const t = setup();
    t.rememberRest('Bench Press', 240, 3);
    eq(JSON.stringify(t.loadRestMemory()), '{"benchpress":{"sets":{"3":240}}}');
  });
  test('bad remembered values are dropped', () => {
    const t = setup();
    for (const bad of [null, 'x', 5, [], { a: null }, { a: { all: -1 } }, { a: { all: 601 } }, { a: { all: 1.5, sets: { 0: 60, x: 60, 2: '60' } } }]) {
      eq(Object.keys(t.readRestMemory(bad)).length, 0);
    }
    eq(t.restFor('Constructor'), 90);
  });
  test('backup keeps a valid restSec, drops a bad one, and reads old files', () => {
    const t = setup();
    const read = (restSec) => t.readBackupExtras({ plan: [{ title: 'A', exercises: [{ name: 'Bench Press', restSec }] }] }).plan[0].exercises[0];
    eq(read(0).restSec, 0); eq(read(600).restSec, 600);
    for (const bad of [undefined, null, -15, 615, 90.5, '90']) notOk('restSec' in read(bad));
    eq(Object.keys(t.readBackupExtras({}).restMemory).length, 0);
    eq(t.readBackupExtras({ restMemory: { benchpress: { all: 150 } } }).restMemory.benchpress.all, 150);
  });
});

// Runs the real unit, date and suggestion code from the app against a made-up state.
group('Suggested weight and warm-ups', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '../WorkoutLogger/web-app.js'), 'utf8');
  const section = (title) => src.slice(src.indexOf(`// ===== ${title} =====`)).split(/\n(?=\/\/ ===== )/)[0];
  const make = new Function('state', 'catalog', `
    ${src.match(/const LB_PER_KG = .*/)[0]}
    ${src.match(/const BAR_OPTIONS = .*/)[0]}
    ${section('UNITS')}
    ${section('HELPERS')}
    ${section('SUGGESTED WEIGHT AND WARM-UPS')}
    return { suggestTarget, warmupSteps, kgToDisplay, displayToKg };`);
  const catalog = [['Bench', 'Barbell'], ['Raise', 'Dumbbell'], ['Row', 'Machine'], ['Pull Up', 'Bodyweight']].map(([name, equipment]) => ({ name, equipment }));

  // rows: [weight in the unit on screen, reps, set_count, extra], oldest first, all on one day.
  const suggest = (rows, { unit = 'kg', name = 'Bench', sets = 3, repMin = 6, repMax = 8, workout = null, older = [], plan = [] } = {}) => {
    const state = { unit, logs: [], workout, plan: [{ exercises: plan.map(([min, max]) => ({ name, sets, repMin: min, repMax: max })) }] };
    const api = make(state, catalog);
    const add = (list, date) => list.forEach(([w, reps, n = 1, extra], i) => state.logs.unshift({
      id: `${date}-${i}`, exercise_name: name, weight_kg: api.displayToKg(w), reps, set_count: n, logged_at: `${date}T12:0${i}:00`, ...extra,
    }));
    add(older, '2026-01-01');
    add(rows, '2026-01-08');
    const t = api.suggestTarget({ name, sets, repMin, repMax });
    return t && { ...t, weight: api.kgToDisplay(t.weightKg) };
  };
  const is = (t, weight, reps) => eq([t.weight, t.reps], [weight, reps]);

  test('no history: nothing', () => eq(suggest([]), null));
  test('only sets without reps: nothing', () => eq(suggest([[80, null]]), null));
  test('every set at the top: more weight, bottom of the range', () => {
    const t = suggest([[80, 8, 3]]);
    is(t, 82.5, 6); eq(t.reason, 'You hit 8 on every set last time, so try a little more weight.');
  });
  test('more sets than planned, one short: still goes up', () => ok(suggest([[80, 8, 3], [80, 6]]).reason.startsWith('You hit 8 on 3 sets')));
  test('fewer sets than planned: same weight', () => {
    const t = suggest([[80, 8, 2]]);
    is(t, 80, 8); eq(t.reason, 'Last time: 2 sets of 8. Add weight once all 3 sets reach 8.');
  });
  test('in the range: same weight, one more rep', () => {
    const t = suggest([[80, 7], [80, 6], [80, 6]]);
    is(t, 80, 8); eq(t.reason, 'Last time: 7, 6, 6 reps. Add weight once all 3 sets reach 8.');
  });
  test('just under the range: same weight, aim for the bottom', () => is(suggest([[80, 5, 3]]), 80, 6));
  test('well short on most sets: a little less', () => { is(suggest([[80, 4, 3]]), 75, 6); is(suggest([[200, 3, 3]]), 190, 6); });
  test('well short on one set only: same weight', () => is(suggest([[80, 7], [80, 6], [80, 4]]), 80, 8));
  test('fixed reps (5 to 5)', () => {
    is(suggest([[100, 5, 3]], { repMin: 5, repMax: 5 }), 102.5, 5);
    is(suggest([[100, 5, 2], [100, 4]], { repMin: 5, repMax: 5 }), 100, 5);
  });
  test('drop part is ignored', () => is(suggest([[80, 8, 3, { drop_weight_kg: 60, drop_reps: 3 }]]), 82.5, 6));
  test('ramping up: judged on the top weight', () => {
    const t = suggest([[60, 8], [70, 8], [80, 8]]);
    is(t, 80, 8); ok(t.reason.startsWith('Last time at this weight: 1 set of 8.'));
  });
  test('heavy single before normal sets does not count', () => is(suggest([[100, 2], [80, 8, 3]]), 82.5, 6));
  test('light warm-up does not hide a missed weight', () => is(suggest([[60, 8], [80, 3, 3]]), 75, 6));
  test('only the last day counts', () => is(suggest([[80, 8, 3]], { older: [[90, 8, 3]] }), 82.5, 6));
  test('sets of the running workout are left out', () => {
    const workout = { exercises: [{ logIds: ['2026-01-08-0'] }] };
    is(suggest([[85, 3]], { older: [[80, 8, 3]], workout }), 82.5, 6);
    eq(suggest([[85, 3]], { workout }), null);
  });
  test('bodyweight: reps only', () => {
    is(suggest([[null, 6, 3]], { name: 'Pull Up' }), null, 7);
    const t = suggest([[0, 8, 3]], { name: 'Pull Up' });
    is(t, null, 8); ok(t.reason.includes('add weight'));
  });
  test('never under the bar, never down to nothing', () => {
    is(suggest([[20, 3, 3]]), 20, 6);
    is(suggest([[21, 3, 3]]), 20, 6);
    is(suggest([[2.5, 3, 3]], { name: 'Row' }), 2.5, 6);
  });
  test('kg dumbbells follow the rack in use', () => {
    const up = (w) => suggest([[w, 8, 3]], { name: 'Raise' }).weight;
    eq([5, 8, 12, 22.5, 24].map(up), [6, 9, 14, 25, 26]);
  });
  test('lb goes up and down in 5s', () => {
    is(suggest([[185, 8, 3]], { unit: 'lb' }), 190, 6);
    is(suggest([[185, 3, 3]], { unit: 'lb' }), 175, 6);
    is(suggest([[185, 7, 3]], { unit: 'lb' }), 185, 8);
  });
  test('kg history shown in lb is tidied, and the other way round', () => {
    const in100kg = { weight_kg: 100 };
    is(suggest([[0, 8, 3, in100kg]], { unit: 'lb' }), 225, 6);
    is(suggest([[0, 6, 3, in100kg]], { unit: 'lb' }), 220, 7);
    is(suggest([[47.627, 6, 3]], { name: 'Row' }), 47.5, 7); // 105 lb
    is(suggest([[24.948, 8, 3]], { name: 'Row' }), 27.5, 6); // 55 lb: not 25, which is the same weight
  });
  test('an odd weight that was really used stays as it is', () => {
    for (const w of [22.7, 22.3, 81.25, 20.4]) is(suggest([[w, 6, 3]], { name: 'Row' }), w, 7);
    is(suggest([[220.5, 6, 3]], { unit: 'lb' }), 220.5, 7);
  });
  test('more weight is the next step up, never two', () => {
    const up = (w, unit, name = 'Row') => suggest([[w, 8, 3]], { unit, name }).weight;
    eq([3, 5, 8, 10, 12].map(w => up(w, 'lb')), [5, 10, 10, 15, 15]);
    eq([2, 2.5, 4, 81, 82.5].map(w => up(w, 'kg')), [2.5, 5, 5, 82.5, 85]);
  });

  test('more reps than the range: more weight, never back to an old lighter one', () => {
    const o = { name: 'Row', repMin: 8, repMax: 12 };
    is(suggest([[25, 16, 3]], { ...o, older: [[20, 10, 3]] }), 27.5, 8);
    is(suggest([[20, 15, 3]], { ...o, older: [[20, 10, 3]] }), 22.5, 8);
    is(suggest([[20, 15, 3]], o), 22.5, 8);
  });
  test('a lighter day with far more reps does not set the heavy weight', () => {
    is(suggest([[90, 15, 3]], { repMin: 5, repMax: 5, older: [[140, 5, 3]] }), 142.5, 5);
    eq(suggest([[90, 15, 3]], { repMin: 5, repMax: 5 }), null);
  });

  // Heavy day 5 reps, light day 10 to 12, of the same lift.
  const heavyLight = [[5, 5], [10, 12]];
  test('heavy and light day: each gets its own weight', () => {
    const light = suggest([[100, 5, 3]], { repMin: 10, repMax: 12, older: [[60, 10, 3]], plan: heavyLight });
    is(light, 60, 11); ok(light.reason.startsWith('Last time in this rep range: 3 sets of 10.'), light.reason);
    is(suggest([[60, 12, 3]], { repMin: 5, repMax: 5, older: [[100, 5, 3]], plan: heavyLight }), 102.5, 5);
  });
  test('heavy day only so far: no advice for the light day, and the other way round', () => {
    eq(suggest([[100, 5, 3]], { repMin: 10, repMax: 12, plan: heavyLight }), null);
    eq(suggest([[60, 12, 3]], { repMin: 5, repMax: 5, plan: heavyLight }), null);
  });
  test('a heavy day that is in no plan does not count either', () => {
    is(suggest([[100, 3, 3]], { older: [[80, 7, 3]] }), 80, 8);
    eq(suggest([[120, 1, 3]]), null);
  });
  test('well short after a good day at about this weight: a little less', () => {
    is(suggest([[82.5, 3, 3]], { older: [[80, 8, 3]], plan: [[6, 8]] }), 77.5, 6);
    is(suggest([[82.5, 2, 3]], { older: [[80, 8, 3]] }), 77.5, 6);
  });
  test('bodyweight above or below the range still counts', () => {
    is(suggest([[null, 15, 3]], { name: 'Pull Up' }), null, 8);
    is(suggest([[null, 2, 3]], { name: 'Pull Up' }), null, 6);
  });

  const steps = (weight, equipment = 'Barbell', unit = 'kg') => make({ unit, logs: [] }, catalog).warmupSteps(weight, equipment).map(s => `${s.weight}x${s.reps}`);
  test('warm-up: heavy barbell starts with the empty bar', () => eq(steps(100), ['20x10', '40x8', '60x5', '80x3']));
  test('warm-up: rounds to loadable weights', () => eq(steps(72.5), ['30x8', '42.5x5', '57.5x3']));
  test('warm-up: light barbell has fewer, none under the bar', () => {
    eq(steps(30), ['20x8', '22.5x4']); eq(steps(25), ['20x8']); eq(steps(20), []); eq(steps(15), []);
  });
  test('warm-up: lb', () => {
    eq(steps(225, 'Barbell', 'lb'), ['45x10', '90x8', '135x5', '180x3']);
    eq(steps(50, 'Dumbbell', 'lb'), ['25x8', '35x4']);
  });
  test('warm-up: dumbbells and empty or bad weights', () => {
    eq(steps(24, 'Dumbbell'), ['12x8', '18x4']);
    eq(steps(0), []); eq(steps(NaN), []); eq(steps(99999), []);
  });
  test('warm-up: always rising, below the working weight, no repeats', () => {
    for (const unit of ['kg', 'lb']) for (const eqp of ['Barbell', 'Dumbbell', 'Machine']) for (let w = 0.5; w <= 400; w += 0.5) {
      const list = make({ unit, logs: [] }, catalog).warmupSteps(w, eqp);
      ok(list.length <= 4 && list.every((s, i) => s.weight < w && s.weight > (list[i - 1]?.weight ?? 0)), `${w} ${unit} ${eqp}`);
    }
  });
});

// Runs the real functions from web-app.js.
group('Supersets and RIR (real source)', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '../WorkoutLogger/web-app.js'), 'utf8');
  const names = ['workoutSetsDone', 'workoutIndexFor', 'recordWorkoutSet', 'restFollowsNextSet', 'isRestSeconds', 'readRestMemory', 'findByName', 'nextWorkoutIndex', 'supersetRange', 'supersetTurn', 'supersetPartner', 'restStartsAfter', 'normalizeSupersets', 'toggleSuperset', 'removeExerciseFromDay', 'readRir', 'fmtRir', 'readBackupExtras', 'parseTextImport'];
  const code = names.map(n => src.match(new RegExp(`function ${n}\\([\\s\\S]*?\\n}\\n`))[0]).join('\n');
  const real = (state) => new Function('state', `
    const REST_MAX = 600, render = () => {}, findCatalogMatch = () => null, generateId = () => 'id';
    const normalizeExerciseName = (v) => v.trim().toLowerCase();
    const goToWorkoutExercise = (i) => { state.workout.index = i; };
    ${code}
    return { ${names.join(', ')} };`)(state);
  // spec: 'A3+ B3 C2' = A and B are a superset, C is on its own.
  const workout = (spec) => {
    const state = { logs: [], workout: { index: 0, exercises: spec.split(' ').map(x => ({ name: x[0], sets: Number(x[1]), logIds: [], ...(x[2] ? { superset: true } : {}) })) } };
    const fns = real(state);
    let id = 0;
    const log = (name, set_count = 1) => {
      state.logs.unshift({ id: `l${++id}`, set_count });
      const rest = fns.restStartsAfter(fns.recordWorkoutSet(name, `l${id}`));
      return fns.nextWorkoutIndex() ? rest : false;
    };
    const current = () => state.workout.exercises[state.workout.index].name;
    // Follow the app to the end; '|' marks a rest.
    const run = () => { let out = ''; for (let i = 0; i < 50 && fns.nextWorkoutIndex(); i++) { out += current(); if (log(current())) out += '|'; } return out; };
    return { state, fns, log, current, run, jump: (i) => { state.workout.index = i; } };
  };

  test('normal exercises: one after the other, rest after every set', () => eq(workout('A2 B2').run(), 'A|A|B|B'));
  test('superset alternates, rests after each round', () => eq(workout('A2+ B2 C1').run(), 'AB|AB|C'));
  test('three in a superset', () => eq(workout('A2+ B2+ C2').run(), 'ABC|ABC'));
  test('exercise with fewer sets drops out', () => {
    eq(workout('A3+ B1 C1').run(), 'AB|A|A|C');
    eq(workout('A1+ B3').run(), 'AB|B|B');
  });
  test('two supersets in a row stay separate', () => eq(workout('A2+ B2 C1+ D1').run(), 'AB|AB|CD'));
  test('starting a round with the second exercise', () => {
    const w = workout('A2+ B2'); w.jump(1);
    eq(w.run(), 'BA|AB');
  });
  test('jumping to a normal exercise is respected, then wraps round', () => {
    const w = workout('A2+ B2 C2'); w.log('A'); w.jump(2);
    eq(w.run(), 'C|C|B|AB');
  });
  test('skipping into a half-done superset picks the one that is behind', () => {
    const w = workout('A1 B2+ C2'); w.jump(1); w.log('B'); w.jump(0);
    eq(w.run(), 'A|C|BC');
  });
  test('several sets logged at once', () => {
    const w = workout('A2+ B2');
    notOk(w.log('A', 2)); eq(w.current(), 'B');
    ok(w.log('B') && w.current() === 'B');
  });
  test('off-plan set keeps the place, and rests', () => {
    const w = workout('A2+ B2'); w.log('A'); w.jump(0);
    ok(w.log('Z')); eq(w.current(), 'A');
  });
  test('the Rest row shows only when a rest follows', () => {
    const w = workout('A2+ B2');
    const follows = () => { w.state.form = { exerciseName: w.current() }; return w.fns.restFollowsNextSet(); };
    const seen = [];
    for (let i = 0; i < 4; i++) { seen.push(follows()); w.log(w.current()); }
    eq(seen, [false, true, false, false]);
  });
  test('deleting a set reopens it', () => {
    const w = workout('A2+ B2'); w.log('A'); w.log('B'); w.log('A');
    w.state.logs = w.state.logs.filter(l => l.id !== 'l2');
    ok(w.log('B')); eq(w.current(), 'B'); // two sets of B in a row need a rest
  });
  test('a link on the last exercise is ignored and cleaned up', () => {
    eq(workout('A1 B2+').run(), 'A|B|B');
    const days = [{ exercises: [{ superset: true }, { superset: true }] }, { exercises: [] }];
    real({}).normalizeSupersets(days);
    eq(JSON.stringify(days[0].exercises), '[{"superset":true},{}]');
  });
  test('removing an exercise never links two that were not linked', () => {
    const left = (spec, at) => {
      const state = { plan: [{ exercises: workout(spec).state.workout.exercises }] };
      real(state).removeExerciseFromDay(0, at);
      return state.plan[0].exercises.map(e => e.name + (e.superset ? '+' : '')).join(' ');
    };
    eq(left('A1+ B1 C1', 1), 'A C');
    eq(left('A1+ B1+ C1', 1), 'A+ C');
    eq(left('A1+ B1+ C1', 2), 'A+ B');
    eq(left('A1+ B1 C1', 0), 'B C');
  });
  test('backup keeps superset links, and only real ones', () => {
    const { plan } = real({}).readBackupExtras({ plan: [{ title: 'x', exercises: [{ name: 'A', superset: true }, { name: 'B', superset: 'yes' }] }] });
    eq(plan[0].exercises[0].superset, true); notOk('superset' in plan[0].exercises[1]);
  });
  test('RIR is validated and shown', () => {
    const { readRir, fmtRir } = real({});
    eq(readRir(0), 0); eq(readRir(10), 10);
    for (const bad of [-1, 11, 1.5, '2', null, undefined]) eq(readRir(bad), null);
    eq(fmtRir(0), '0 in reserve'); eq(fmtRir(4), '4+ in reserve');
  });
  test('text export lines with RIR import again', () => {
    for (const rir of ['4+ RIR', '4+ in reserve']) { // before and since 1.7
      const { entries, skipped } = real({}).parseTextImport(`Bench Press, 80, 8, 1, 15/04/2025   # drop 60kg × 8 · ${rir} · easy`);
      eq(skipped.length, 0); eq(entries[0].reps, 8); eq(entries[0].weight_kg, 80);
    }
  });
});

// Also run against the real source.
group('Stats charts, body fat and muscle', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '../WorkoutLogger/web-app.js'), 'utf8');
  const names = ['localDateKey', 'estimateOneRepMax', 'axisRange', 'lastOf', 'chartXs', 'bestSetPerDay', 'bodyWeightEntry'];
  const code = names.map(n => src.match(new RegExp(`function ${n}\\([\\s\\S]*?\\n}\\n`))[0]).join('\n');
  const app = new Function(`${code}; return { ${names.join(', ')} };`)();
  const same = (a, b) => eq(JSON.stringify(a), JSON.stringify(b));
  const set = (day, weight_kg, reps) => ({ logged_at: `${day}T12:00:00`, weight_kg, reps });

  test('weight and reps come from the same set', () => {
    const [d] = app.bestSetPerDay([set('2026-01-05', 100, 5), set('2026-01-05', 40, 20)]);
    same([d.weight, d.reps], [100, 5]);
  });
  test('only days with the lift appear, oldest first', () => {
    const days = app.bestSetPerDay([set('2026-01-19', 82, 5), set('2026-01-05', 80, 5), set('2026-01-12', null, null)]);
    same(days.map(d => d.key), ['2026-01-05', '2026-01-19']);
  });
  test('no weight: the most reps wins, and there is no 1RM', () => {
    const [d] = app.bestSetPerDay([set('2026-01-05', null, 8), set('2026-01-05', 0, 12)]);
    same([d.weight, d.reps, d.e1rm], [null, 12, null]);
  });
  test('a 1 rep change stays small on the reps axis', () => {
    const { lo, hi } = app.axisRange([5, 6], 6, true);
    ok(hi - lo >= 6 && lo >= 0 && Number.isInteger(lo) && Number.isInteger(hi), `${lo}-${hi}`);
  });
  test('axis always contains the values and has a height', () => {
    for (const vals of [[1], [8, 8], [0.5, 1], [80, 82.5], [2.5, 300], [999, 1]]) {
      for (const whole of [true, false]) {
        const { lo, hi } = app.axisRange(vals, Math.max(...vals) * 0.1, whole);
        ok(lo >= 0 && lo <= Math.min(...vals) && hi >= Math.max(...vals) && hi > lo, `${vals}: ${lo}-${hi}`);
      }
    }
  });
  test('weights that all round to 0 still give the axis a height', () => {
    for (const vals of [[0], [0, 0, 0]]) { const { lo, hi } = app.axisRange(vals, 0); ok(lo === 0 && hi > 0, `${lo}-${hi}`); }
  });
  test('longer breaks get wider gaps, and points fill the width', () => {
    const xs = app.chartXs(['2026-01-01', '2026-01-03', '2026-02-01'], 0, 200);
    ok(xs[2] - xs[1] > xs[1] - xs[0] && xs[1] - xs[0] >= 14 && Math.abs(xs[2] - 200) < 0.01, String(xs));
  });
  test('body entry keeps good extras and drops bad ones, never the entry', () => {
    same(app.bodyWeightEntry('2026-01-01', 80, 18.5, 36), { date: '2026-01-01', kg: 80, fatPct: 18.5, muscleKg: 36 });
    same(app.bodyWeightEntry('2026-01-01', 80, 0, null), { date: '2026-01-01', kg: 80, fatPct: 0 });
    for (const bad of [-1, 76, NaN, '20', null, undefined, {}]) same(app.bodyWeightEntry('2026-01-01', 80, bad), { date: '2026-01-01', kg: 80 });
    for (const bad of [0, -5, 80, NaN, '36', Infinity]) same(app.bodyWeightEntry('2026-01-01', 80, undefined, bad), { date: '2026-01-01', kg: 80 });
  });
});

// Also run against the real source.
group('Home screen widget', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '../WorkoutLogger/web-app.js'), 'utf8');
  const names = ['localDateKey', 'getWorkoutStreak', 'getStats', 'workoutSetsDone', 'workoutSetsLeft', 'planDayOf', 'rememberTrainedDay', 'endForgottenWorkout', 'nextPlanDay', 'upcomingPlanDay', 'fmtRepRange', 'widgetWeights', 'widgetData', 'removeDayFromPlan', 'readBackupExtras'];
  const code = names.map(n => src.match(new RegExp(`function ${n}\\([\\s\\S]*?\\n}\\n`))[0]).join('\n');
  const real = (state, stored = null) => new Function('state', 'localStorage', `
    const WORKOUT_MAX_MS = 12 * 3600e3, WORKOUT_KEY = 'w';
    const startWeight = (ex) => ex.kg, kgToDisplay = (kg) => kg;
    const savePlanToDb = () => Promise.resolve(), saveWorkout = () => {}, render = () => {}, confirm = () => true;
    const readRestMemory = () => ({}), isRestSeconds = () => false;
    ${code}; return { ${names.join(', ')} };`)({ plan: [], logs: [], workout: null, unit: 'kg', ...state }, { getItem: () => stored });
  const same = (a, b) => eq(JSON.stringify(a), JSON.stringify(b));
  const plan = (...titles) => titles.map((title, i) => ({ dayNumber: i + 1, title, exercises: [{ name: 'X', sets: 3, repMin: 6, repMax: 8, kg: 80 }, { name: 'Y', sets: 2, repMin: 5, repMax: 5 }] }));
  const ago = (days) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - days); return d; };
  const log = (days, id = `l${days}`) => ({ id, exercise_name: 'X', set_count: 1, logged_at: ago(days).toISOString() });
  // A workout on this day with these sets logged for its first exercise.
  const run = (day, startedAt, logIds) => {
    day.startedAt = startedAt;
    return { dayNumber: day.dayNumber, title: day.title, startedAt, index: 0, exercises: day.exercises.map((ex, i) => ({ ...ex, logIds: i ? [] : logIds })) };
  };

  test('next day: first at the start, then the one after, wrapping round', () => {
    const p = plan('Push', 'Pull', 'Legs');
    const app = real({ plan: p });
    eq(app.nextPlanDay(p).title, 'Push');
    p[0].lastDone = 1; eq(app.nextPlanDay(p).title, 'Pull');
    p[2].lastDone = 2; eq(app.nextPlanDay(p).title, 'Push');
  });
  test('no plan, or only empty days: nothing next', () => {
    eq(real({}).widgetData().next, null);
    eq(real({ plan: [{ dayNumber: 1, title: 'A', exercises: [] }] }).widgetData().next, null);
  });
  test('empty days are skipped, and one day repeats', () => {
    const p = plan('A', 'B', 'C'); p[1].exercises = []; p[0].lastDone = 1;
    eq(real({}).nextPlanDay(p).title, 'C');
    const one = plan('A'); one[0].lastDone = 1; eq(real({}).nextPlanDay(one).title, 'A');
  });
  test('removing a day keeps the order right', () => {
    const make = () => { const p = plan('Push', 'Pull', 'Legs'); p[0].lastDone = 1; p[1].lastDone = 2; return p; };
    const after = (i) => { const state = { plan: make(), logs: [], workout: null }; const app = real(state); app.removeDayFromPlan.call(null, i); return app.nextPlanDay(state.plan).title; };
    eq(after(0), 'Legs'); // before the last trained day
    eq(after(1), 'Legs'); // the last trained day itself
    eq(after(2), 'Push'); // the day that was next
  });
  test('a workout counts only with a logged set, even if renamed or renumbered', () => {
    const p = plan('Push', 'Pull', 'Legs');
    const w = run(p[1], 500, ['l0']);
    real({ plan: p }).rememberTrainedDay(w); eq(p[1].lastDone, undefined);
    p.shift(); p.forEach((d, i) => { d.dayNumber = i + 1; }); p[0].title = 'Back';
    real({ plan: p, logs: [log(0)] }).rememberTrainedDay(w);
    eq(p[0].lastDone, 500); eq(real({}).nextPlanDay(p).title, 'Legs');
  });
  test('a workout never finished still counts once it expires', () => {
    const p = plan('Push', 'Pull');
    const w = run(p[0], 500, ['l1']);
    real({ plan: p, logs: [log(1)] }, JSON.stringify(w)).endForgottenWorkout();
    eq(p[0].lastDone, 500);
    real({ plan: p }, null).endForgottenWorkout();
    real({ plan: p }, '{bad').endForgottenWorkout();
  });
  test('running workout: sets done, when it expires, and the day after it', () => {
    const p = plan('Push', 'Pull'); const start = Date.now();
    const d = real({ plan: p, logs: [log(0, 'a'), log(0, 'b')], workout: run(p[0], start, ['a', 'b', 'gone']) }).widgetData();
    same(d.workout, { title: 'Push', done: 2, total: 5, until: start + 12 * 3600e3, now: 0,
      list: [{ name: 'X', plan: '3 × 6–8', done: 2, sets: 3 }, { name: 'Y', plan: '2 × 5', done: 0, sets: 2 }] });
    same(d.next, { title: 'Pull', exercises: 2, list: [{ name: 'X', plan: '3 × 6–8', weight: '80 kg' }, { name: 'Y', plan: '2 × 5', weight: '' }] });
  });
  test('week: the dates behind the number in the app', () => {
    const app = real({ logs: [log(0), log(0, 'x'), log(2), log(6), log(7), log(30), { ...log(1), logged_at: 'bad' }] });
    const d = app.widgetData();
    same(d.days, [6, 2, 0].map(n => app.localDateKey(ago(n))));
    eq(d.days.length, app.getStats().weekSessionDays);
  });
  test('last trained day survives a backup', () => {
    const read = (lastDone) => real({}).readBackupExtras({ plan: [{ ...plan('A')[0], lastDone }] }).plan[0].lastDone;
    eq(read(500), 500); eq(read('x'), undefined);
  });
});

// Starts the whole real app on a stand-in page, for what goes through several functions.
group('Whole app (real source)', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '../WorkoutLogger/web-app.js'), 'utf8')
    .replace(/\nrender\(\);\ninitializeStorage\(\);\ninitAlerts\(\);\s*$/, '');
  const boot = (over = {}) => {
    const page = { innerHTML: '', contains: () => false, querySelector: () => null };
    const document = {
      getElementById: (id) => (id === 'app' ? page : null), addEventListener() {}, querySelector: () => null, querySelectorAll: () => [],
      createElement: () => ({ addEventListener(_, fn) { this.change = fn; }, click() { document.input = this; } }),
    };
    const storage = {};
    const localStorage = { getItem: (k) => storage[k] ?? null, setItem: (k, v) => { storage[k] = String(v); }, removeItem: (k) => { delete storage[k]; } };
    const clock = { ms: 10000 };
    const alerts = [];
    class FileReader { readAsText(text) { this.result = text; this.onload(); } }
    const run = new Function('document', 'window', 'navigator', 'localStorage', 'performance', 'alert', 'confirm', 'FileReader', 'setTimeout', 'setInterval',
      `${src}\nsaveLogs = async () => {}; savePlanToDb = async () => {};\nreturn (code) => eval(code);`)(
      document, { addEventListener() {} }, {}, localStorage, { now: () => clock.ms }, (m) => alerts.push(m), () => true, FileReader, () => 0, () => 0);
    const state = run('state');
    Object.assign(state, { loading: false, ...over });
    return {
      run, state, page, storage, alerts,
      wait: (ms) => { clock.ms += ms; },
      fill: (form) => Object.assign(state.form, form),
      log(form = {}) { clock.ms += 1000; Object.assign(state.form, form); run('addWorkoutLog()'); return state.logs[0]; },
      importFile(text) { run('importLogsFromJson()'); document.input.files = [text]; document.input.change(); },
    };
  };
  const set = (id, exercise_name, weight_kg, reps, logged_at = '2026-01-05T12:00:00Z') => ({ id, exercise_name, weight_kg, reps, set_count: 1, logged_at });
  const plan = (...names) => [{ dayNumber: 1, title: 'A', exercises: names.map(name => ({ name, sets: 3, repMin: 6, repMax: 8, category: 'Big' })) }];
  const custom = (app, ...names) => { app.state.customExercises = names.map(name => ({ name, category: 'Small', equipment: 'Other', custom: true })); app.run('rebuildCatalog()'); };

  test('Stats ends with the version, only when the app knows it', () => {
    const app = boot();
    notOk(app.run('renderStats()').includes('app-version'));
    app.state.appVersion = '1.8';
    ok(app.run('renderStats()').includes('<div class="app-version">Just Lift 1.8</div>'));
  });
  test('widget weight is what the log form starts with, in either unit', () => {
    for (const unit of ['kg', 'lb']) {
      const app = boot({ plan: plan('Bench Press', 'Squats', 'Plank'), unit });
      app.state.logs = [set('a', 'Bench Press', 80, 8), set('b', 'Bench Press', 80, 8), set('c', 'Bench Press', 80, 8), set('d', 'Squats', 100, null), set('e', 'Plank', null, 7)];
      const { list, exercises } = app.run('widgetData()').next;
      app.run('startWorkout(1)');
      eq(exercises, 3);
      list.forEach((item, i) => { app.run(`goToWorkoutExercise(${i})`); eq(item.weight, app.state.form.weightKg ? `${app.state.form.weightKg} ${unit}` : ''); });
      eq(list[0].weight, unit === 'kg' ? '82.5 kg' : '180 lb'); ok(list[1].weight); eq(list[2].weight, '');
    }
  });
  test('widget weight counts the sets of a workout that is never finished', () => {
    const app = boot({ plan: plan('Bench Press') });
    app.state.logs = ['a', 'b', 'c'].map(id => set(id, 'Bench Press', 61.25, 8));
    eq(app.run('widgetData()').next.list[0].weight, '62.5 kg');
    app.run('startWorkout(1)');
    for (let i = 0; i < 3; i++) app.log({ weightKg: '80', reps: '8' });
    const { workout } = app.state;
    const { weight } = app.run('widgetData()').next.list[0];
    ok(app.state.workout === workout); eq(weight, '82.5 kg');
    app.state.workout = null; app.run('startWorkout(1)');
    eq(`${app.state.form.weightKg} kg`, weight);
  });
  test('widget data with a huge plan day', () => {
    const app = boot({ plan: plan(...Array.from({ length: 60 }, (_, i) => `${'x'.repeat(200)}${i}`)) });
    const { list, exercises } = app.run('widgetData()').next;
    eq([list.length, exercises, list[0].name.length], [60, 60, 60]);
  });
  test('the widget card: only in the app, after a workout, once', () => {
    const app = boot({ plan: plan('Bench Press') });
    const card = () => app.run('renderWidgetCard()');
    app.state.plan[0].lastDone = 5; eq(card(), ''); // a browser
    app.state.widget = { supported: true, canAdd: true, added: false }; ok(card().includes('add-widget'));
    app.state.widget.canAdd = false; ok(card().includes('tap Widgets') && !card().includes('add-widget'));
    app.state.widget.added = true; eq(card(), ''); app.state.widget.added = false;
    delete app.state.plan[0].lastDone; eq(card(), ''); app.state.plan[0].lastDone = 5;
    app.run('dismissWidgetCard()'); eq(card(), ''); eq(app.storage['just-lift-widget-card-v1'], '1');
  });

  test('names: any alphabet, and catalog names as before', () => {
    const { run } = boot();
    const key = run('normalizeExerciseName');
    for (const name of run('catalog').map(c => c.name)) eq(key(name), name.toLowerCase().replace(/[^a-z0-9]/g, ''));
    eq(key('Жим лёжа'), 'жимлёжа'); eq(key('ベンチ プレス'), 'ベンチプレス'); eq(key('ضغط الصدر'), 'ضغطالصدر');
    eq(key('Cafe\u0301'), key('Café')); eq(key(' 🔥 '), '🔥'); eq(key('  '), '');
    ok(key('Жим лёжа') !== key('Присед'));
  });
  test('non-Latin exercises keep their own sets', () => {
    const app = boot();
    custom(app, 'Жим лёжа', 'Присед', 'ベンチプレス', 'スクワット');
    for (const exerciseName of ['Присед', 'スクワット', 'Πιέσεις']) eq(app.log({ exerciseName, weightKg: '80', reps: '5' }).exercise_name, exerciseName);
    eq(app.run("findCatalogMatch('присед')").name, 'Присед');
  });
  test('non-Latin exercises in a workout are told apart', () => {
    const app = boot({ plan: plan('Жим лёжа', 'Присед') });
    app.run('startWorkout(1)'); app.run('goToWorkoutExercise(1)');
    const { id } = app.log({ weightKg: '100', reps: '5' });
    eq(app.state.workout.exercises.map(ex => ex.logIds), [[], [id]]);
  });
  test('the exact name wins over one spelled nearly the same', () => {
    const app = boot({ plan: plan('Press up', 'Press-up') });
    custom(app, 'Press up', 'Press-up');
    eq(app.log({ exerciseName: 'Press-up', reps: '5' }).exercise_name, 'Press-up');
    app.run('startWorkout(1)');
    eq(app.run("workoutIndexFor('Press-up')"), 1); eq(app.run("workoutIndexFor('PRESS UP')"), 0);
  });

  test('editing a set to another exercise moves its credit, and is saved', () => {
    const app = boot({ plan: plan('Bench Press', 'Squats') });
    app.run('startWorkout(1)');
    const { id } = app.log({ weightKg: '80', reps: '8' });
    const credit = () => app.state.workout.exercises.map(ex => ex.logIds.length);
    const saved = () => JSON.parse(app.storage['just-lift-active-workout-v1']).exercises.map(ex => ex.logIds.length);
    const edit = (exerciseName) => { app.run(`startEditLog('${id}')`); app.log({ exerciseName }); eq(app.state.logs[0].exercise_name, exerciseName); };
    eq(credit(), [1, 0]);
    edit('Squats'); eq([credit(), saved()], [[0, 1], [0, 1]]);
    edit('Plank'); eq([credit(), saved()], [[0, 0], [0, 0]]);
    edit('Bench Press'); eq([credit(), saved()], [[1, 0], [1, 0]]);
  });
  test('an older set edited during a workout gets no credit', () => {
    const app = boot({ plan: plan('Bench Press'), logs: [set('old', 'Plank', null, 30)] });
    app.run('startWorkout(1)'); app.run("startEditLog('old')"); app.log({ exerciseName: 'Bench Press' });
    eq(app.state.workout.exercises[0].logIds, []);
  });

  test('a double tap saves one set, the next real set still counts', () => {
    const app = boot();
    app.log({ exerciseName: 'Bench Press', weightKg: '80', reps: '8' });
    app.wait(300); app.run('addWorkoutLog()'); eq(app.state.logs.length, 1);
    app.wait(300); app.run('addWorkoutLog()'); eq(app.state.logs.length, 2);
  });
  test('a double tap on Save changes does not log a set', () => {
    const app = boot({ plan: plan('Bench Press') });
    app.run('startWorkout(1)');
    const { id } = app.log({ weightKg: '80', reps: '8' });
    app.run(`startEditLog('${id}')`); app.log({ reps: '7' }); app.run('addWorkoutLog()');
    eq(app.state.logs.map(l => l.reps), [7]);
  });
  test('an error message does not block the corrected press', () => {
    const app = boot();
    app.log({ exerciseName: 'Bench Press', reps: 'x' }); app.fill({ reps: '8' }); app.run('addWorkoutLog()');
    eq(app.state.logs.length, 1);
  });

  test('a decimal comma works for lifts, drop sets, plates and the unit switch', () => {
    const app = boot();
    const l = app.log({ exerciseName: 'Bench Press', weightKg: '80,5', reps: '8', dropWeightKg: '60,25' });
    eq([l.weight_kg, l.drop_weight_kg], [80.5, 60.25]);
    app.log({ exerciseName: 'Bench Press', weightKg: '80abc', reps: '8' }); eq(app.state.logs.length, 1);
    app.log({ exerciseName: 'Bench Press', weightKg: '1,000', reps: '8' }); eq(app.state.logs.length, 1);
    app.fill({ plateWeight: '102,5' }); ok(app.run('renderPlateResult()').includes('1×1.25kg'));
  });
  test('Start after a workout was left open since yesterday begins a new one', () => {
    const app = boot();
    app.state.plan = [{ dayNumber: 1, title: 'Push', exercises: [{ name: 'Bench Press', sets: 3, repMin: 6, repMax: 8 }] }];
    app.run('startWorkout(1)'); app.log({ exerciseName: 'Bench Press', weightKg: '80', reps: '8' });
    app.state.workout.startedAt -= 20 * 3600e3; app.state.plan[0].startedAt = app.state.workout.startedAt;
    const old = app.state.workout.startedAt;
    app.run('startFromWidget({ resume: false })');
    eq([app.state.workout.exercises[0].logIds.length, app.state.plan[0].lastDone, app.state.logs.length], [0, old, 1]);
  });
  test('body weight: comma yes, trailing letters no', () => {
    const app = boot();
    for (const bad of ['80abc', '', '0', '-5', '501']) { app.fill({ bodyWeightKg: bad }); app.run('logBodyWeight()'); eq(app.state.bodyWeightLogs.length, 0); }
    app.fill({ bodyWeightKg: '80,5', bodyMuscle: '40,5' }); app.run('logBodyWeight()');
    eq([app.state.bodyWeightLogs[0].kg, app.state.bodyWeightLogs[0].muscleKg], [80.5, 40.5]);
  });

  test('prefill agrees with the advice, and Last means last time', () => {
    const app = boot({ plan: plan('Bench Press'), logs: [set('heavy', 'Bench Press', 100, 3, '2026-01-08T12:00:00Z'), set('fit', 'Bench Press', 80, 7)] });
    app.run('startWorkout(1)');
    eq([app.state.form.weightKg, app.state.form.reps], ['80', '8']);
    ok(app.page.innerHTML.includes('Why 80 kg?') && app.page.innerHTML.includes('Last: <b>100 kg × 3</b>'));
    app.log({ weightKg: '85', reps: '8' });
    ok(app.page.innerHTML.includes('Last: <b>100 kg × 3</b>') && !app.page.innerHTML.includes('toggle-why'));
    eq(app.state.form.weightKg, '85');
  });
  test('first time ever: no Last', () => {
    const app = boot({ plan: plan('Bench Press') });
    app.run('startWorkout(1)'); app.log({ weightKg: '80', reps: '8' });
    notOk(app.page.innerHTML.includes('Last:'));
  });

  test('PR badge: only on sets that beat the earlier best', () => {
    const app = boot({ logs: [set('e', 'Bench Press', 82.5, 8), set('d', 'Bench Press', 70, 8), set('c', 'Bench Press', 80, 8), set('b', 'Bench Press', 80, 8), set('a', 'Bench Press', 60, 8), set('p', 'Plank', null, 30)] });
    eq([...app.run('personalRecordIds()')], ['b', 'e']);
    eq((app.run('renderHistory(getStats())').match(/pr-badge/g) || []).length, 2);
  });
  test('History leaves out a weight that was not entered', () => {
    const app = boot({ logs: [set('a', 'Plank', null, 30), set('b', 'Bench Press', 80, 1)] });
    const html = app.run('renderHistory(getStats())');
    ok(html.includes('>30 reps<') && html.includes('80 kg × 1 rep<') && !html.includes('– kg'));
  });

  const backup = (logs, extra) => JSON.stringify({ version: 1, logs, ...extra });
  test('import takes 100,000 entries and refuses more', () => {
    const rows = Array.from({ length: 100001 }, (_, i) => set(`i${i}`, 'Bench Press', 80, 8));
    const app = boot();
    app.importFile(backup(rows)); eq(app.state.logs.length, 0); ok(app.state.errorMessage.includes('100,000'));
    app.importFile(backup(rows.slice(1))); eq(app.state.logs.length, 100000);
  });
  test('a damaged backup is refused, not read as text', () => {
    const good = backup([set('a', 'Bench Press', 80, 8)]);
    for (const bad of [good.slice(0, -5), ` \n${good}}`, '[1, 2', '<html>, 1, 2', 'null', '0', '""']) {
      const app = boot();
      app.importFile(bad); eq(app.state.logs.length, 0, bad); ok(app.state.errorMessage, bad); eq(app.alerts.length, 0);
    }
    const app = boot();
    app.importFile('Bench Press, 80, 8'); eq(app.state.logs.length, 1); // plain text still works
  });
  test('more than 20 sets in a plan comes back as 20', () => {
    const read = (sets) => boot().run('readBackupExtras')({ plan: [{ title: 'A', exercises: [{ name: 'Bench Press', sets, repMin: 8, repMax: 12 }] }] }).plan[0].exercises[0].sets;
    eq([1, 20, 25, 0, 2.5, '4', undefined].map(read), [1, 20, 20, 3, 3, 3, 3]);
  });
});

// ─── Summary ───────────────────────────────────────────────────────────────
const total = passed + failed;
console.log(`\n${'─'.repeat(50)}`);
if (failed === 0) {
  console.log(`✓  All ${total} tests passed`);
} else {
  console.log(`✗  ${failed} of ${total} tests FAILED`);
}
console.log('─'.repeat(50));

process.exit(failed > 0 ? 1 : 0);
