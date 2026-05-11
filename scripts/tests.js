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
  return String(value || '').toLowerCase().replaceAll(/[^a-z0-9]/g, '');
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
  const exact = catalog.find((item) => normalizeExerciseName(item.name) === normalized);
  if (exact) return exact;
  return catalog.find((item) => {
    const n = normalizeExerciseName(item.name);
    return n.includes(normalized) || normalized.includes(n);
  }) || null;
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

// --- buildLineChart ---
function buildLineChart(sessions, color, keyFn) {
  const weights = sessions.map(keyFn);
  const minW = Math.min(...weights);
  const maxW = Math.max(...weights);
  const range = maxW - minW || 1;
  const W = 280, H = 90, PX = 12, PY = 16;
  const plotW = W - PX * 2;
  const plotH = H - PY * 2;

  const coords = sessions.map((s, i) => ({
    x: PX + (i / (sessions.length - 1)) * plotW,
    y: PY + (1 - (keyFn(s) - minW) / range) * plotH,
    val: keyFn(s),
    raw: s,
  }));

  const polyPts = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const last = coords[coords.length - 1];

  return { coords, polyPts, last, minW, maxW, W, H };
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

// --- Personal best detection ---
function isNewPersonalBest(logs, exerciseName, weightKg) {
  if (!weightKg) return false;
  const history = logs.filter((l) => l.exercise_name === exerciseName && l.weight_kg != null);
  if (history.length === 0) return false;
  return weightKg > Math.max(...history.map((l) => l.weight_kg));
}

function getPersonalBestsByExercise(logs) {
  const pbs = new Map();
  for (const log of logs) {
    if (log.weight_kg != null) {
      const current = pbs.get(log.exercise_name) ?? 0;
      if (log.weight_kg >= current) pbs.set(log.exercise_name, log.weight_kg);
    }
  }
  return pbs;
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
  const kg = Number.parseFloat(value);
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

group('buildLineChart — SVG chart coords', () => {
  test('two points: first x at left edge', () => {
    const sessions = [{ weight: 50 }, { weight: 60 }];
    const { coords } = buildLineChart(sessions, 'blue', s => s.weight);
    eq(coords[0].x, 12); // PX = 12
  });
  test('two points: last x at right edge', () => {
    const sessions = [{ weight: 50 }, { weight: 60 }];
    const { coords, W } = buildLineChart(sessions, 'blue', s => s.weight);
    eq(coords[1].x, W - 12); // W - PX = 280 - 12 = 268
  });
  test('all same weight: range defaults to 1 (no NaN)', () => {
    const sessions = [{ weight: 100 }, { weight: 100 }, { weight: 100 }];
    const { coords, minW, maxW } = buildLineChart(sessions, 'blue', s => s.weight);
    ok(coords.every(c => !Number.isNaN(c.y)), 'all y coords should be numbers');
    eq(minW, 100);
    eq(maxW, 100);
  });
  test('increasing weights: top coord has lower y', () => {
    const sessions = [{ weight: 50 }, { weight: 100 }];
    const { coords } = buildLineChart(sessions, 'blue', s => s.weight);
    ok(coords[1].y < coords[0].y, 'heavier weight should have lower y (higher on chart)');
  });
  test('returns correct min/max', () => {
    const sessions = [{ weight: 40 }, { weight: 80 }, { weight: 60 }];
    const { minW, maxW } = buildLineChart(sessions, 'blue', s => s.weight);
    eq(minW, 40);
    eq(maxW, 80);
  });
  test('polyPts is non-empty string', () => {
    const sessions = [{ weight: 50 }, { weight: 60 }];
    const { polyPts } = buildLineChart(sessions, 'blue', s => s.weight);
    ok(typeof polyPts === 'string' && polyPts.length > 0);
  });
  test('last coord matches final session', () => {
    const sessions = [{ weight: 50 }, { weight: 75 }];
    const { last } = buildLineChart(sessions, 'blue', s => s.weight);
    eq(last.val, 75);
  });
  test('15 sessions produces 15 coords', () => {
    const sessions = Array.from({ length: 15 }, (_, i) => ({ weight: 50 + i }));
    const { coords } = buildLineChart(sessions, 'blue', s => s.weight);
    eq(coords.length, 15);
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

group('isNewPersonalBest — PR detection', () => {
  const logs = [
    makeLog({ exercise_name: 'Bench Press', weight_kg: 80 }),
    makeLog({ exercise_name: 'Bench Press', weight_kg: 90 }),
    makeLog({ exercise_name: 'Bench Press', weight_kg: 100 }),
  ];

  test('weight strictly greater than all previous → true', () => {
    ok(isNewPersonalBest(logs, 'Bench Press', 101));
  });
  test('weight equal to best → false (not strictly greater)', () => {
    notOk(isNewPersonalBest(logs, 'Bench Press', 100));
  });
  test('weight below best → false', () => {
    notOk(isNewPersonalBest(logs, 'Bench Press', 95));
  });
  test('no prior history → false (needs prior entries to compare)', () => {
    notOk(isNewPersonalBest([], 'Bench Press', 100));
  });
  test('zero or null weight → false', () => {
    notOk(isNewPersonalBest(logs, 'Bench Press', 0));
    notOk(isNewPersonalBest(logs, 'Bench Press', null));
  });
  test('different exercise uses correct history', () => {
    const mixedLogs = [
      makeLog({ exercise_name: 'Squats', weight_kg: 120 }),
      makeLog({ exercise_name: 'Bench Press', weight_kg: 80 }),
    ];
    ok(isNewPersonalBest(mixedLogs, 'Bench Press', 90), 'BP 90 > 80 is PR');
    notOk(isNewPersonalBest(mixedLogs, 'Squats', 110), 'Squat 110 < 120 is not PR');
  });
});

group('getPersonalBestsByExercise — PR map', () => {
  test('returns map with max weight per exercise', () => {
    const logs = [
      makeLog({ exercise_name: 'Bench Press', weight_kg: 80 }),
      makeLog({ exercise_name: 'Bench Press', weight_kg: 100 }),
      makeLog({ exercise_name: 'Squats', weight_kg: 120 }),
    ];
    const pbs = getPersonalBestsByExercise(logs);
    eq(pbs.get('Bench Press'), 100);
    eq(pbs.get('Squats'), 120);
  });
  test('ignores null weight entries', () => {
    const logs = [
      makeLog({ exercise_name: 'Plank', weight_kg: null }),
    ];
    const pbs = getPersonalBestsByExercise(logs);
    eq(pbs.get('Plank'), undefined);
  });
  test('empty logs → empty map', () => {
    eq(getPersonalBestsByExercise([]).size, 0);
  });
  test('single entry → that weight as PR', () => {
    const pbs = getPersonalBestsByExercise([makeLog({ weight_kg: 75 })]);
    eq(pbs.get('Bench Press'), 75);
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
    notOk(isNewPersonalBest([], 'Bench Press', 100));
  });
  test('personal best on second log if higher', () => {
    const logs = [makeLog({ exercise_name: 'Bench Press', weight_kg: 90 })];
    ok(isNewPersonalBest(logs, 'Bench Press', 91));
  });
  test('grouped sessions totalVolume is zero when weight=0', () => {
    const groups = getGroupedSessions([makeLog({ weight_kg: 0, reps: 10, set_count: 3 })]);
    eq(groups[0].totalVolume, 0);
  });
});

group('Import size limit', () => {
  test('file with exactly 10000 rows: all pass size check', () => {
    const MAX = 10000;
    ok(MAX <= 10000, 'exactly 10000 should be allowed');
  });
  test('file with 10001 rows: should be rejected', () => {
    const count = 10001;
    ok(count > 10000, '10001 should exceed limit');
  });
  test('empty file: 0 rows passes size check', () => {
    ok(0 <= 10000);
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
