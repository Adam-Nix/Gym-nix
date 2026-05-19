const MASTER_EXERCISES = [
  // Chest
  ['Bench Press', 'Big', 'Barbell'],
  ['Incline Bench Press', 'Big', 'Barbell'],
  ['Decline Bench Press', 'Big', 'Barbell'],
  ['Close Grip Bench Press', 'Big', 'Barbell'],
  ['Smith Machine Bench Press', 'Big', 'Machine'],
  ['Incline Dumbbell Press', 'Big', 'Dumbbell'],
  ['Flat Dumbbell Press', 'Big', 'Dumbbell'],
  ['Decline Dumbbell Press', 'Big', 'Dumbbell'],
  ['Chest Fly Machine', 'Small', 'Machine'],
  ['Pec Deck', 'Small', 'Machine'],
  ['Cable Fly', 'Small', 'Cable'],
  ['Incline Cable Fly', 'Small', 'Cable'],
  ['Decline Cable Fly', 'Small', 'Cable'],
  ['Push Up', 'Big', 'Bodyweight'],
  ['Chest Dips', 'Big', 'Bodyweight'],
  // Shoulders
  ['Shoulder Press', 'Big', 'Dumbbell'],
  ['Seated Dumbbell Shoulder Press', 'Big', 'Dumbbell'],
  ['Barbell Overhead Press', 'Big', 'Barbell'],
  ['Arnold Press', 'Big', 'Dumbbell'],
  ['Behind The Neck Press', 'Big', 'Barbell'],
  ['Smith Machine Shoulder Press', 'Big', 'Machine'],
  ['Lateral Raises', 'Small', 'Dumbbell'],
  ['Cable Lateral Raise', 'Small', 'Cable'],
  ['Front Raise', 'Small', 'Dumbbell'],
  ['Rear Delt Fly', 'Small', 'Dumbbell'],
  ['Face Pull', 'Small', 'Cable'],
  ['Upright Row', 'Small', 'Barbell'],
  ['Shrugs', 'Small', 'Barbell'],
  // Triceps
  ['Tricep Rope Pushdown', 'Small', 'Cable'],
  ['Tricep Bar Pushdown', 'Small', 'Cable'],
  ['Single Arm Tricep Pushdown', 'Small', 'Cable'],
  ['Overhead Tricep Extension', 'Small', 'Dumbbell'],
  ['Cable Overhead Tricep Extension', 'Small', 'Cable'],
  ['Skull Crushers', 'Small', 'Barbell'],
  ['Diamond Push Up', 'Small', 'Bodyweight'],
  ['Tricep Dips', 'Small', 'Bodyweight'],
  // Back
  ['Lat Pulldown', 'Big', 'Cable'],
  ['Wide Grip Lat Pulldown', 'Big', 'Cable'],
  ['Close Grip Lat Pulldown', 'Big', 'Cable'],
  ['Straight Arm Pulldown', 'Small', 'Cable'],
  ['Seated Row', 'Big', 'Machine'],
  ['Cable Row', 'Big', 'Cable'],
  ['Barbell Row', 'Big', 'Barbell'],
  ['Pendlay Row', 'Big', 'Barbell'],
  ['Single Arm Dumbbell Row', 'Big', 'Dumbbell'],
  ['Incline Dumbbell Row', 'Big', 'Dumbbell'],
  ['Chest Supported Row', 'Big', 'Machine'],
  ['T Bar Row', 'Big', 'Machine'],
  ['Meadows Row', 'Big', 'Barbell'],
  ['Pull Up', 'Big', 'Bodyweight'],
  ['Chin Up', 'Big', 'Bodyweight'],
  ['Rack Pull', 'Big', 'Barbell'],
  // Biceps
  ['Bicep Curls', 'Small', 'Dumbbell'],
  ['Hammer Curls', 'Small', 'Dumbbell'],
  ['Concentration Curl', 'Small', 'Dumbbell'],
  ['Incline Dumbbell Curl', 'Small', 'Dumbbell'],
  ['Spider Curl', 'Small', 'Dumbbell'],
  ['Zottman Curl', 'Small', 'Dumbbell'],
  ['Preacher Curl', 'Small', 'Machine'],
  ['EZ Bar Curl', 'Small', 'Barbell'],
  ['Barbell Curl', 'Small', 'Barbell'],
  ['Reverse Curl', 'Small', 'Barbell'],
  ['Cable Curl', 'Small', 'Cable'],
  // Legs
  ['Squats', 'Big', 'Barbell'],
  ['Front Squat', 'Big', 'Barbell'],
  ['Box Squat', 'Big', 'Barbell'],
  ['Sumo Squat', 'Big', 'Barbell'],
  ['Smith Machine Squat', 'Big', 'Machine'],
  ['Hack Squat', 'Big', 'Machine'],
  ['Leg Press', 'Big', 'Machine'],
  ['Single Leg Press', 'Big', 'Machine'],
  ['Goblet Squat', 'Big', 'Dumbbell'],
  ['Bulgarian Split Squat', 'Big', 'Dumbbell'],
  ['Walking Lunges', 'Big', 'Dumbbell'],
  ['Reverse Lunge', 'Big', 'Dumbbell'],
  ['Step Up', 'Big', 'Dumbbell'],
  ['Romanian Deadlift', 'Big', 'Barbell'],
  ['Stiff Leg Deadlift', 'Big', 'Barbell'],
  ['Nordic Curl', 'Small', 'Bodyweight'],
  ['Hamstring Curl', 'Small', 'Machine'],
  ['Leg Extension', 'Small', 'Machine'],
  ['Hip Thrust', 'Big', 'Barbell'],
  ['Glute Bridge', 'Big', 'Barbell'],
  ['Calf Raises', 'Small', 'Machine'],
  ['Seated Calf Raise', 'Small', 'Machine'],
  ['Standing Calf Raise', 'Small', 'Machine'],
  ['Leg Press Calf Raise', 'Small', 'Machine'],
  // Deadlifts
  ['Deadlift', 'Big', 'Barbell'],
  ['Sumo Deadlift', 'Big', 'Barbell'],
  ['Trap Bar Deadlift', 'Big', 'Barbell'],
  // Core
  ['Plank', 'Small', 'Bodyweight'],
  ['Side Plank', 'Small', 'Bodyweight'],
  ['Crunch', 'Small', 'Bodyweight'],
  ['Decline Crunch', 'Small', 'Bodyweight'],
  ['Bicycle Crunch', 'Small', 'Bodyweight'],
  ['Leg Raise', 'Small', 'Bodyweight'],
  ['Hanging Leg Raise', 'Small', 'Bodyweight'],
  ['Ab Wheel Rollout', 'Small', 'Other'],
  ['Russian Twist', 'Small', 'Bodyweight'],
  ['Cable Crunch', 'Small', 'Cable'],
  ['Mountain Climber', 'Small', 'Bodyweight'],
  ['Dead Bug', 'Small', 'Bodyweight'],
  ['Pallof Press', 'Small', 'Cable'],
  // Full Body
  ['Kettlebell Swing', 'Big', 'Other'],
  ['Farmers Walk', 'Big', 'Other'],
  ['Battle Rope', 'Small', 'Other'],
  ['Clean And Press', 'Big', 'Barbell'],
  ['Power Clean', 'Big', 'Barbell'],
];

const DEFAULT_PLAN = [
  {
    dayNumber: 1,
    title: 'Chest / Shoulders / Triceps',
    exercises: [
      { name: 'Bench Press', sets: 4, repMin: 6, repMax: 8, category: 'Big' },
      { name: 'Incline Dumbbell Press', sets: 3, repMin: 8, repMax: 10, category: 'Big' },
      { name: 'Shoulder Press', sets: 3, repMin: 8, repMax: 10, category: 'Big' },
      { name: 'Lateral Raises', sets: 3, repMin: 12, repMax: 15, category: 'Small' },
      { name: 'Tricep Rope Pushdown', sets: 3, repMin: 10, repMax: 12, category: 'Small' },
    ],
  },
  {
    dayNumber: 2,
    title: 'Back / Biceps',
    exercises: [
      { name: 'Lat Pulldown', sets: 4, repMin: 8, repMax: 10, category: 'Big' },
      { name: 'Seated Row', sets: 3, repMin: 8, repMax: 10, category: 'Big' },
      { name: 'Single Arm Dumbbell Row', sets: 3, repMin: 8, repMax: 10, category: 'Big' },
      { name: 'Bicep Curls', sets: 3, repMin: 8, repMax: 10, category: 'Small' },
      { name: 'Hammer Curls', sets: 3, repMin: 10, repMax: 12, category: 'Small' },
    ],
  },
  {
    dayNumber: 3,
    title: 'Legs',
    exercises: [
      { name: 'Squats', sets: 4, repMin: 6, repMax: 8, category: 'Big' },
      { name: 'Leg Press', sets: 3, repMin: 8, repMax: 10, category: 'Big' },
      { name: 'Romanian Deadlift', sets: 3, repMin: 8, repMax: 10, category: 'Big' },
      { name: 'Hamstring Curl', sets: 3, repMin: 10, repMax: 12, category: 'Small' },
      { name: 'Leg Extension', sets: 3, repMin: 10, repMax: 12, category: 'Small' },
      { name: 'Calf Raises', sets: 4, repMin: 12, repMax: 15, category: 'Small' },
    ],
  },
];

const STORAGE_KEY = 'workout-logger-web-state-v1';
const DB_NAME = 'workout-logger-db';
const DB_VERSION = 2;
const LOG_STORE = 'logs';
const PLAN_STORE = 'plan';
const PLAN_KEY = 'user-plan';
const TAB = { plan: 'plan', log: 'log', history: 'history' };

const app = document.getElementById('app');
const catalog = buildCatalog();

const state = {
  activeTab: TAB.plan,
  logs: [],
  plan: JSON.parse(JSON.stringify(DEFAULT_PLAN)),
  form: {
    exerciseName: '',
    weightKg: '',
    reps: '',
    setCount: '1',
    note: '',
    bulkImportText: '',
    search: '',
  },
  pickerOpen: false,
  pickerMode: 'log',
  pickerTargetDay: null,
  importOpen: false,
  installEvent: null,
  loading: true,
  storageReady: false,
  errorMessage: null,
  errorTimerId: null,
  undoEntry: null,
  undoTimerId: null,
  restTimer: { active: false, remaining: 0, total: 0 },
  _timerInterval: null,
  planEditMode: false,
  editingLogId: null,
  progressExercise: null,
};

// ===== CATALOG =====

function buildCatalog() {
  const map = new Map();
  for (const [name, category, equipment] of MASTER_EXERCISES) {
    map.set(name, { name, category, equipment });
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function getCatalogCategory(name) {
  return catalog.find(c => c.name === name)?.category ?? 'Big';
}

// ===== STORAGE =====

function readLegacyLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(LOG_STORE)) {
        db.createObjectStore(LOG_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(PLAN_STORE)) {
        db.createObjectStore(PLAN_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open IndexedDB.'));
  });
}

async function getAllLogsFromDb() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(LOG_STORE, 'readonly');
    const store = transaction.objectStore(LOG_STORE);
    const request = store.getAll();
    request.onsuccess = () => {
      const rows = Array.isArray(request.result) ? request.result : [];
      rows.sort((a, b) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime());
      resolve(rows);
    };
    request.onerror = () => reject(request.error || new Error('Could not read workout logs.'));
    transaction.oncomplete = () => db.close();
  });
}

async function overwriteLogsInDb(logs) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(LOG_STORE, 'readwrite');
    const store = transaction.objectStore(LOG_STORE);
    store.clear();
    for (const item of logs) store.put(item);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => reject(transaction.error || new Error('Could not save workout logs.'));
  });
}

async function getPlanFromDb() {
  if (!state.storageReady) {
    try {
      const raw = localStorage.getItem('workout-logger-plan-v1');
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(PLAN_STORE, 'readonly');
    const store = transaction.objectStore(PLAN_STORE);
    const request = store.get(PLAN_KEY);
    request.onsuccess = () => resolve(request.result?.days ?? null);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
}

async function savePlanToDb(days) {
  if (!state.storageReady) {
    localStorage.setItem('workout-logger-plan-v1', JSON.stringify(days));
    return;
  }
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(PLAN_STORE, 'readwrite');
    const store = transaction.objectStore(PLAN_STORE);
    store.put({ id: PLAN_KEY, days });
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => reject(transaction.error);
  });
}

async function initializeStorage() {
  try {
    const storedLogs = await getAllLogsFromDb();
    if (storedLogs.length > 0) {
      state.logs = storedLogs;
    } else {
      const legacyLogs = readLegacyLogs();
      state.logs = legacyLogs;
      if (legacyLogs.length > 0) await overwriteLogsInDb(legacyLogs);
    }
    state.storageReady = true;
  } catch (error) {
    console.error('IndexedDB init failed', error);
    state.logs = readLegacyLogs();
    state.storageReady = false;
  }

  try {
    const savedPlan = await getPlanFromDb();
    if (savedPlan) state.plan = savedPlan;
  } catch (error) {
    console.error('Failed to load plan', error);
  } finally {
    state.loading = false;
    render();
  }
}

async function saveLogs() {
  if (!state.storageReady) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.logs));
    return;
  }
  await overwriteLogsInDb(state.logs);
  localStorage.removeItem(STORAGE_KEY);
}

// ===== HELPERS =====

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) =>
    (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
  );
}

function normalizeExerciseName(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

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

function parseDateString(raw) {
  if (!raw) return new Date().toISOString();
  const match = String(raw).trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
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

function parseSegmentEntry(exercise, segment) {
  const weightMatch = segment.match(/(\d+(?:\.\d+)?)\s*kg/i);
  const repsMatch = segment.match(/(\d+)\s*reps?/i);
  const setsMatch = segment.match(/(\d+)\s*sets?/i);
  const dateMatch = segment.match(/(\d{1,2}\/\d{1,2}\/\d{2,4})/);
  let weight = weightMatch ? Number(weightMatch[1]) : null;
  let repsValue = repsMatch ? Number(repsMatch[1]) : null;
  let setsValue = setsMatch ? Number(setsMatch[1]) : 1;
  if (weight !== null && (Number.isNaN(weight) || weight < 0 || weight > 1000)) weight = null;
  if (repsValue !== null && (!Number.isInteger(repsValue) || repsValue < 1 || repsValue > 999)) repsValue = null;
  if (!Number.isInteger(setsValue) || setsValue < 1 || setsValue > 20) setsValue = 1;
  if (weight === null && repsValue === null) return null;
  return {
    id: generateId(),
    exercise_name: exercise,
    weight_kg: weight,
    reps: repsValue,
    set_count: setsValue,
    note: segment.trim().slice(0, 500),
    logged_at: parseDateString(dateMatch ? dateMatch[1] : ''),
  };
}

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

// ===== DATA / STATS =====

function getWorkoutStreak() {
  if (state.logs.length === 0) return 0;
  const workoutDays = new Set(
    state.logs.map((l) => {
      const d = new Date(l.logged_at);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    })
  );
  const today = new Date();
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

function getStats() {
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 6);
  weekStart.setHours(0, 0, 0, 0);
  const weekLogs = state.logs.filter((item) => {
    const d = new Date(item.logged_at);
    return !Number.isNaN(d.getTime()) && d >= weekStart;
  });
  const weekSessionDays = new Set(
    weekLogs.map((l) => {
      const d = new Date(l.logged_at);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    })
  ).size;
  const personalBest = state.logs.reduce((best, item) => {
    if (item.weight_kg == null) return best;
    if (!best || item.weight_kg > best.weight_kg) return item;
    return best;
  }, null);
  return {
    totalEntries: state.logs.length,
    uniqueExercises: new Set(state.logs.map((item) => item.exercise_name)).size,
    weekSessionDays,
    lastLoggedAt: state.logs[0]?.logged_at || null,
    personalBest,
    streak: getWorkoutStreak(),
  };
}

function getSuggestions() {
  const term = state.form.exerciseName.trim().toLowerCase();
  if (!term) return catalog.slice(0, 10);
  return catalog.filter((item) => item.name.toLowerCase().includes(term)).slice(0, 10);
}

function getFilteredCatalog() {
  const term = state.form.search.trim().toLowerCase();
  if (!term) return catalog;
  return catalog.filter((item) => item.name.toLowerCase().includes(term));
}

function getExerciseComparison() {
  const match = findCatalogMatch(state.form.exerciseName);
  if (!match) return null;
  const history = state.logs.filter((l) => l.exercise_name === match.name);
  if (history.length === 0) return { name: match.name, latest: null, best: null };
  const latest = history[0];
  const best = history.reduce((top, item) => {
    if (item.weight_kg == null) return top;
    if (!top || item.weight_kg > top.weight_kg) return item;
    return top;
  }, null);
  return { name: match.name, latest, best };
}

function getGroupedSessions() {
  if (state.logs.length === 0) return [];
  const groups = new Map();
  for (const log of state.logs) {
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

function getPersonalBestsByExercise() {
  const pbs = new Map();
  for (const log of state.logs) {
    if (log.weight_kg != null) {
      const current = pbs.get(log.exercise_name) ?? 0;
      if (log.weight_kg >= current) pbs.set(log.exercise_name, log.weight_kg);
    }
  }
  return pbs;
}

function isNewPersonalBest(exerciseName, weightKg) {
  if (!weightKg) return false;
  const history = state.logs.filter((l) => l.exercise_name === exerciseName && l.weight_kg != null);
  if (history.length === 0) return false;
  return weightKg > Math.max(...history.map((l) => l.weight_kg));
}

// ===== ACTIONS =====

function showError(msg) {
  clearTimeout(state.errorTimerId);
  state.errorMessage = msg;
  render();
  state.errorTimerId = setTimeout(() => { state.errorMessage = null; render(); }, 3500);
}

function resetLogForm(keepExercise = true) {
  state.form = {
    ...state.form,
    exerciseName: keepExercise ? state.form.exerciseName : '',
    weightKg: '',
    reps: '',
    setCount: '1',
    note: '',
  };
}

function addWorkoutLog() {
  const name = state.form.exerciseName.trim();
  if (!name) { showError('Enter or select an exercise name.'); return; }

  const matchedExercise = findCatalogMatch(name);
  const exerciseName = matchedExercise ? matchedExercise.name : name;
  const category = matchedExercise ? matchedExercise.category : 'Small';

  const parsedWeight = state.form.weightKg.trim() ? Number(state.form.weightKg) : null;
  const parsedReps = state.form.reps.trim() ? Number(state.form.reps) : null;
  const parsedSets = state.form.setCount.trim() ? Number(state.form.setCount) : 1;

  if ((parsedWeight !== null && Number.isNaN(parsedWeight)) || (parsedReps !== null && Number.isNaN(parsedReps))) {
    showError('Weight and reps must be valid numbers.'); return;
  }
  if (parsedWeight !== null && (parsedWeight < 0 || parsedWeight > 1000)) {
    showError('Weight must be between 0 and 1000 kg.'); return;
  }
  if (parsedReps !== null && (!Number.isInteger(parsedReps) || parsedReps < 1 || parsedReps > 999)) {
    showError('Reps must be a whole number between 1 and 999.'); return;
  }
  if (!Number.isInteger(parsedSets) || parsedSets < 1 || parsedSets > 20) {
    showError('Sets must be a whole number between 1 and 20.'); return;
  }

  if (state.editingLogId) {
    state.logs = state.logs.map(l => {
      if (l.id !== state.editingLogId) return l;
      return { ...l, exercise_name: exerciseName, weight_kg: parsedWeight, reps: parsedReps, set_count: parsedSets, note: state.form.note.trim() || null };
    });
    state.editingLogId = null;
    saveLogs().catch(err => console.error('Failed to save edit', err));
    resetLogForm(false);
    state.activeTab = TAB.history;
    render();
    return;
  }

  const isPR = isNewPersonalBest(exerciseName, parsedWeight);
  state.logs.unshift({
    id: generateId(),
    exercise_name: exerciseName,
    weight_kg: parsedWeight,
    reps: parsedReps,
    set_count: parsedSets,
    note: state.form.note.trim() || null,
    logged_at: new Date().toISOString(),
    pr: isPR,
  });
  saveLogs().catch((err) => console.error('Failed to persist workout log', err));
  startRestTimer(category === 'Big');
  state.form.exerciseName = exerciseName;
  resetLogForm(true);
  state.activeTab = TAB.history;
  render();
}

function startEditLog(id) {
  const entry = state.logs.find(l => l.id === id);
  if (!entry) return;
  state.editingLogId = id;
  state.form.exerciseName = entry.exercise_name;
  state.form.weightKg = entry.weight_kg != null ? String(entry.weight_kg) : '';
  state.form.reps = entry.reps != null ? String(entry.reps) : '';
  state.form.setCount = entry.set_count != null ? String(entry.set_count) : '1';
  state.form.note = entry.note || '';
  state.activeTab = TAB.log;
  render();
}

function cancelEditLog() {
  state.editingLogId = null;
  resetLogForm(false);
  render();
}

function deleteLog(id) {
  const entry = state.logs.find((item) => item.id === id);
  if (!entry) return;
  clearTimeout(state.undoTimerId);
  state.undoEntry = entry;
  state.logs = state.logs.filter((item) => item.id !== id);
  saveLogs().catch((err) => console.error('Failed to persist delete', err));
  render();
  state.undoTimerId = setTimeout(() => { state.undoEntry = null; state.undoTimerId = null; }, 5000);
}

function undoDelete() {
  if (!state.undoEntry) return;
  clearTimeout(state.undoTimerId);
  const entry = state.undoEntry;
  state.undoEntry = null;
  state.undoTimerId = null;
  state.logs = [entry, ...state.logs].sort((a, b) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime());
  saveLogs().catch((err) => console.error('Failed to persist undo', err));
  render();
}

function quickLogEntry(id) {
  const entry = state.logs.find((l) => l.id === id);
  if (!entry) return;
  state.form.exerciseName = entry.exercise_name;
  state.form.weightKg = entry.weight_kg != null ? String(entry.weight_kg) : '';
  state.form.reps = entry.reps != null ? String(entry.reps) : '';
  state.form.setCount = entry.set_count != null ? String(entry.set_count) : '1';
  state.form.note = '';
  state.activeTab = TAB.log;
  render();
}

function importFromNotes() {
  const rawText = state.form.bulkImportText.trim();
  if (!rawText) { showError('Paste your old notes into the import box first.'); return; }
  const lines = rawText.split('\n').map((l) => l.trim()).filter(Boolean);
  const entries = [];
  for (const line of lines) {
    const bracketSegments = [...line.matchAll(/\(([^)]+)\)/g)].map((m) => m[1]);
    const baseName = line.split('(')[0].replace(/\.+$/g, '').trim();
    const fallbackName = baseName || line;
    if (bracketSegments.length > 0) {
      for (const segment of bracketSegments) {
        const parsed = parseSegmentEntry(fallbackName, segment);
        if (parsed) entries.push(parsed);
      }
      continue;
    }
    const parsedWhole = parseSegmentEntry(fallbackName, line);
    if (parsedWhole) entries.push(parsedWhole);
  }
  if (entries.length === 0) { showError('No valid kg/reps lines were detected.'); return; }
  let skipped = 0;
  const normalizedEntries = [];
  for (const item of entries) {
    const matchedExercise = findCatalogMatch(item.exercise_name);
    if (!matchedExercise) { skipped++; continue; }
    normalizedEntries.push({ ...item, exercise_name: matchedExercise.name });
  }
  state.logs = [...normalizedEntries, ...state.logs].sort((a, b) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime());
  state.form.bulkImportText = '';
  state.importOpen = false;
  saveLogs().catch((err) => console.error('Failed to persist import', err));
  state.activeTab = TAB.history;
  render();
  alert(`Imported ${normalizedEntries.length} entries. Skipped ${skipped} unmatched.`);
}

function exportLogsAsJson() {
  if (state.logs.length === 0) { showError('No workouts to export yet.'); return; }
  const payload = { exportedAt: new Date().toISOString(), app: 'Workout Logger', version: 1, logs: state.logs };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `workout-logger-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showError('✓ Backup downloaded successfully!');
}

function importLogsFromJson() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      let parsed;
      try { parsed = JSON.parse(reader.result); } catch { showError('Could not read file — make sure it is a valid backup.'); return; }
      if (parsed?.version !== 1 || !Array.isArray(parsed?.logs)) { showError('File format not recognised.'); return; }
      const valid = parsed.logs.filter((row) => {
        if (typeof row.exercise_name !== 'string' || !row.exercise_name.trim()) return false;
        if (typeof row.logged_at !== 'string') return false;
        if (row.weight_kg != null && (typeof row.weight_kg !== 'number' || row.weight_kg < 0 || row.weight_kg > 1000)) return false;
        if (row.reps != null && (!Number.isInteger(row.reps) || row.reps < 1 || row.reps > 999)) return false;
        if (!Number.isInteger(row.set_count) || row.set_count < 1 || row.set_count > 20) return false;
        return true;
      });
      if (valid.length === 0) { showError('No valid entries found in that backup file.'); return; }
      const existingIds = new Set(state.logs.map((l) => l.id));
      const toAdd = valid.filter((row) => !existingIds.has(row.id)).map((row) => ({ ...row, note: typeof row.note === 'string' ? row.note.slice(0, 500) : null }));
      if (toAdd.length === 0) { showError('All entries in that backup already exist.'); return; }
      state.logs = [...state.logs, ...toAdd].sort((a, b) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime());
      saveLogs().catch(() => {});
      state.activeTab = TAB.history;
      render();
      alert(`Imported ${toAdd.length} entries (${valid.length - toAdd.length} already existed).`);
    };
    reader.onerror = () => showError('Failed to read the file. Please try again.');
    reader.readAsText(file);
  });
  input.click();
}

function maybeInstallApp() {
  if (!state.installEvent) return;
  state.installEvent.prompt();
  state.installEvent.userChoice.finally(() => { state.installEvent = null; render(); });
}

// ===== PLAN EDITING =====

function addDayToPlan() {
  const n = state.plan.length + 1;
  state.plan.push({ dayNumber: n, title: `Day ${n}`, exercises: [] });
  render();
}

function removeDayFromPlan(dayIndex) {
  state.plan.splice(dayIndex, 1);
  state.plan.forEach((d, i) => { d.dayNumber = i + 1; });
  render();
}

function addExerciseToPlanDay(dayIndex, exerciseName) {
  const match = catalog.find(c => c.name === exerciseName);
  if (!match || dayIndex >= state.plan.length) return;
  state.plan[dayIndex].exercises.push({ name: match.name, sets: 3, repMin: 8, repMax: 12, category: match.category });
  state.pickerOpen = false;
  state.pickerMode = 'log';
  state.pickerTargetDay = null;
  state.form.search = '';
  render();
}

function removeExerciseFromDay(dayIndex, exIndex) {
  state.plan[dayIndex].exercises.splice(exIndex, 1);
  render();
}

function finishPlanEdit() {
  state.planEditMode = false;
  savePlanToDb(state.plan).catch(err => console.error('Failed to save plan', err));
  render();
}

// ===== REST TIMER =====

function startRestTimer(isHeavy) {
  const duration = isHeavy ? 180 : 90;
  clearInterval(state._timerInterval);
  state.restTimer = { active: true, remaining: duration, total: duration };
  state._timerInterval = setInterval(tick, 1000);
  updateTimerBar();
}

function tick() {
  state.restTimer.remaining--;
  if (state.restTimer.remaining <= 0) {
    clearInterval(state._timerInterval);
    state._timerInterval = null;
    state.restTimer.active = false;
    if (navigator.vibrate) navigator.vibrate([100, 60, 100, 60, 250]);
  }
  updateTimerBar();
}

function stopRestTimer() {
  clearInterval(state._timerInterval);
  state._timerInterval = null;
  state.restTimer.active = false;
  updateTimerBar();
}

function updateTimerBar() {
  const bar = document.getElementById('rest-timer-bar');
  if (!bar) return;
  if (!state.restTimer.active) { bar.hidden = true; return; }
  bar.hidden = false;
  const mins = Math.floor(state.restTimer.remaining / 60);
  const secs = state.restTimer.remaining % 60;
  const display = document.getElementById('timer-display');
  if (display) display.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
  const fill = document.getElementById('timer-fill');
  if (fill) {
    const pct = 1 - state.restTimer.remaining / state.restTimer.total;
    fill.style.transform = `scaleX(${pct})`;
  }
}

function updateBottomNav() {
  const nav = document.getElementById('bottom-nav');
  if (!nav) return;
  const tabs = [
    { id: TAB.plan, label: 'Plan', svg: `<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>` },
    { id: TAB.log, label: 'Log', svg: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>` },
    { id: TAB.history, label: 'History', svg: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>` },
  ];
  nav.innerHTML = `<div class="nav-inner">${tabs.map((t) => `
    <button class="nav-tab ${state.activeTab === t.id ? 'active' : ''}" data-action="switch-tab" data-tab="${t.id}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t.svg}</svg>
      <span class="nav-tab-label">${t.label}</span>
    </button>`).join('')}</div>`;
}

// ===== PROGRESS CHART =====

function renderProgressChart(exerciseName) {
  const sorted = state.logs
    .filter(l => l.exercise_name === exerciseName && l.weight_kg != null)
    .slice()
    .sort((a, b) => new Date(a.logged_at) - new Date(b.logged_at));

  if (sorted.length === 0) return '<div class="chart-empty">No weight data logged yet</div>';

  const sessionMap = new Map();
  for (const log of sorted) {
    const d = new Date(log.logged_at);
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const current = sessionMap.get(key);
    if (!current || log.weight_kg > current.weight) {
      sessionMap.set(key, { date: log.logged_at, weight: log.weight_kg });
    }
  }

  const sessions = [...sessionMap.values()].slice(-15);
  if (sessions.length < 2) {
    return `<div class="chart-empty">Only 1 session — ${sessions[0]?.weight ?? '–'} kg. Log more to see a trend.</div>`;
  }

  const weights = sessions.map(s => s.weight);
  const minW = Math.min(...weights);
  const maxW = Math.max(...weights);
  const range = maxW - minW || 1;
  const W = 280, H = 90, PX = 12, PY = 16;
  const plotW = W - PX * 2;
  const plotH = H - PY * 2;

  const coords = sessions.map((s, i) => ({
    x: PX + (i / (sessions.length - 1)) * plotW,
    y: PY + (1 - (s.weight - minW) / range) * plotH,
    weight: s.weight,
    date: s.date,
  }));

  const polyPts = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const last = coords[coords.length - 1];

  return `
    <div class="chart-wrap">
      <svg viewBox="0 0 ${W} ${H}" class="progress-chart" aria-hidden="true">
        <polyline points="${polyPts}" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
        ${coords.map((c, i) => `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${i === coords.length-1 ? 4 : 3}" fill="${i === coords.length-1 ? 'var(--blue)' : 'var(--surface3)'}" stroke="var(--blue)" stroke-width="1.5"/>`).join('')}
        <text x="${last.x.toFixed(1)}" y="${Math.max(PY - 3, last.y - 7).toFixed(1)}" text-anchor="middle" class="chart-label">${last.weight}kg</text>
      </svg>
      <div class="chart-meta">
        <span>${escapeHtml(formatSessionDate(sessions[0].date))}</span>
        <span class="chart-range">${minW}–${maxW} kg · ${sessions.length} sessions</span>
        <span>${escapeHtml(formatSessionDate(sessions[sessions.length-1].date))}</span>
      </div>
    </div>`;
}

function renderProgressModal() {
  if (!state.progressExercise) return '';
  return `
    <div class="overlay" id="progress-overlay">
      <div class="picker-sheet">
        <div class="sheet-handle"><div class="sheet-handle-bar"></div></div>
        <div class="sheet-header">
          <span class="sheet-title">${escapeHtml(state.progressExercise)}</span>
          <button class="sheet-close" data-action="close-progress">✕</button>
        </div>
        <div style="padding: 0.5rem 1.1rem 2rem;">
          ${renderProgressChart(state.progressExercise)}
        </div>
      </div>
    </div>`;
}

// ===== RENDER =====

function renderDayCard(day) {
  return `
    <div class="day-card">
      <div class="day-card-top">
        <div>
          <div class="day-number-label">Day ${day.dayNumber}</div>
          <div class="day-name">${escapeHtml(day.title)}</div>
        </div>
        <div class="day-top-right">
          <span class="day-count-pill">${day.exercises.length} moves</span>
          <button class="start-btn" data-action="start-day" data-day="${day.dayNumber}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Start
          </button>
        </div>
      </div>
      <div class="exercise-rows">
        ${day.exercises.map(ex => {
          const cat = ex.category ?? getCatalogCategory(ex.name);
          return `<div class="ex-row">
            <div>
              <div class="ex-name">${escapeHtml(ex.name)}</div>
              <div class="ex-sub">${ex.sets} sets · ${ex.repMin}–${ex.repMax} reps</div>
            </div>
            <span class="ex-tag ${cat === 'Big' ? 'big' : 'small'}">${cat}</span>
          </div>`;
        }).join('')}
      </div>
      <div class="rest-guide">
        <span class="rest-item">Big lifts: 3–4 min rest</span>
        <span class="rest-item">Accessories: 1 min rest</span>
      </div>
    </div>`;
}

function renderDayCardEdit(day, dayIndex) {
  return `
    <div class="day-card day-card--edit">
      <div class="day-edit-top">
        <div class="day-number-label">Day ${day.dayNumber}</div>
        <div class="day-edit-title-row">
          <input class="day-title-input" data-plan-day="${dayIndex}" data-plan-field="title"
                 value="${escapeHtml(day.title)}" placeholder="Day name" />
          <button class="remove-day-btn" data-action="remove-day" data-day-index="${dayIndex}" title="Remove day">✕</button>
        </div>
      </div>
      <div class="plan-ex-list">
        ${day.exercises.map((ex, exIndex) => `
          <div class="plan-ex-row">
            <span class="plan-ex-name">${escapeHtml(ex.name)}</span>
            <div class="plan-ex-controls">
              <input class="plan-num-input" type="number" min="1" max="10" inputmode="numeric"
                     data-plan-day="${dayIndex}" data-plan-ex="${exIndex}" data-plan-field="sets"
                     value="${ex.sets}" />
              <span class="plan-sep">sets</span>
              <input class="plan-num-input" type="number" min="1" max="50" inputmode="numeric"
                     data-plan-day="${dayIndex}" data-plan-ex="${exIndex}" data-plan-field="repMin"
                     value="${ex.repMin}" />
              <span class="plan-sep">–</span>
              <input class="plan-num-input" type="number" min="1" max="50" inputmode="numeric"
                     data-plan-day="${dayIndex}" data-plan-ex="${exIndex}" data-plan-field="repMax"
                     value="${ex.repMax}" />
              <span class="plan-sep">reps</span>
              <button class="plan-ex-remove" data-action="remove-plan-ex"
                      data-day-index="${dayIndex}" data-ex-index="${exIndex}">✕</button>
            </div>
          </div>
        `).join('')}
      </div>
      <button class="add-ex-btn" data-action="open-plan-picker" data-day-index="${dayIndex}">+ Add Exercise</button>
    </div>`;
}

function renderPlan(stats) {
  const editMode = state.planEditMode;
  const isNewUser = stats.totalEntries === 0;
  return `
    <div class="page-header">
      <div class="plan-header-row">
        <div>
          <div class="page-title">Your Plan</div>
          <div class="page-subtitle">${stats.lastLoggedAt ? formatSessionDate(stats.lastLoggedAt) : 'No sessions yet'}</div>
        </div>
        ${editMode
          ? `<button class="plan-done-btn" data-action="finish-plan-edit">Done</button>`
          : `<button class="plan-edit-btn" data-action="start-plan-edit">Edit Plan</button>`}
      </div>
    </div>

    ${isNewUser ? `
      <div class="welcome-card">
        <div class="welcome-icon">🏋️</div>
        <div class="welcome-title">Welcome to Workout Logger</div>
        <div class="welcome-text">Hi, my name is Adam. I'm a student in tech and I just started the gym. I couldn't find a good way to track my progress, so I decided to make this app. Start by exploring the default workout plan, or customize it to match your routine. Then head to the Log tab to begin tracking your sessions.</div>
      </div>
    ` : ''}

    ${!editMode ? `
      <div class="stats-row">
        <div class="stat-chip"><span class="stat-value ${stats.streak > 0 ? 'orange' : ''}">${stats.streak}</span><span class="stat-label">Streak</span></div>
        <div class="stat-chip"><span class="stat-value green">${stats.weekSessionDays}</span><span class="stat-label">This week</span></div>
        <div class="stat-chip"><span class="stat-value blue">${stats.totalEntries}</span><span class="stat-label">Total sets</span></div>
        <div class="stat-chip"><span class="stat-value">${stats.uniqueExercises}</span><span class="stat-label">Exercises</span></div>
      </div>
      ${state.installEvent ? `
        <div class="install-banner">
          <span class="install-text">Add to home screen for the full app experience</span>
          <button class="install-action" data-action="install-app">Install</button>
        </div>` : ''}
    ` : ''}

    <div class="section-stack">
      ${state.plan.map((day, dayIndex) => editMode ? renderDayCardEdit(day, dayIndex) : renderDayCard(day)).join('')}
      ${editMode ? `<button class="add-day-btn" data-action="add-day">+ Add Day</button>` : ''}
    </div>`;
}

function renderLog(comparison) {
  const suggestions = getSuggestions();
  const isEditing = !!state.editingLogId;
  const lastStr = comparison?.latest ? `${comparison.latest.weight_kg ?? '–'} kg × ${comparison.latest.reps ?? '–'} reps` : 'No history yet';
  const bestStr = comparison?.best ? `${comparison.best.weight_kg} kg` : '–';

  return `
    <div class="page-header">
      <div class="page-title">${isEditing ? 'Edit Set' : 'Log Set'}</div>
    </div>
    <div class="log-stack">
      ${state.errorMessage ? `<div class="error-banner">${escapeHtml(state.errorMessage)}</div>` : ''}
      <button class="exercise-picker-btn" data-action="open-picker">
        <div class="picker-btn-inner">
          <div class="picker-btn-kicker">Exercise</div>
          <div class="picker-btn-value ${state.form.exerciseName ? '' : 'empty'}">${escapeHtml(state.form.exerciseName || 'Select exercise')}</div>
        </div>
        <svg class="picker-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="chips-scroll">
        ${suggestions.map((item) => `
          <button class="chip-btn ${state.form.exerciseName === item.name ? 'selected' : ''}" data-action="pick-suggestion" data-name="${escapeHtml(item.name)}">${escapeHtml(item.name)}</button>
        `).join('')}
      </div>
      ${comparison ? `
        <div class="perf-card">
          <div><div class="perf-label">Last logged</div><div class="perf-value">${escapeHtml(lastStr)}</div></div>
          <div><div class="perf-label">Personal best</div><div class="perf-value ${comparison.best ? 'pr-color' : ''}">${escapeHtml(bestStr)}</div></div>
        </div>` : ''}
      <div class="input-card">
        <div class="input-row"><span class="input-row-label">Weight kg</span><input class="input-field" data-field="weightKg" value="${escapeHtml(state.form.weightKg)}" inputmode="decimal" placeholder="e.g. 35" /></div>
        <div class="input-row"><span class="input-row-label">Reps</span><input class="input-field" data-field="reps" value="${escapeHtml(state.form.reps)}" inputmode="numeric" placeholder="e.g. 8" /></div>
        <div class="input-row"><span class="input-row-label">Sets</span><input class="input-field" data-field="setCount" value="${escapeHtml(state.form.setCount)}" inputmode="numeric" placeholder="1" /></div>
        <div class="input-row"><span class="input-row-label">Notes</span><input class="input-field" data-field="note" value="${escapeHtml(state.form.note)}" placeholder="Optional" maxlength="500" /></div>
      </div>
      <button class="save-btn" data-action="save-log">${isEditing ? 'Update Set' : 'Log Set'}</button>
      ${isEditing ? `<button class="ghost-btn" data-action="cancel-edit">Cancel</button>` : `
        <button class="import-toggle-btn" data-action="toggle-import">
          <svg class="import-chevron ${state.importOpen ? 'open' : ''}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          Import from notes
        </button>
        ${state.importOpen ? `
          <div class="import-body">
            <p class="import-hint">Paste lines like: <em>Bench Press (35kg 8 reps 3/4/26)</em></p>
            <textarea class="textarea" data-field="bulkImportText" placeholder="Paste your old notes here" maxlength="50000">${escapeHtml(state.form.bulkImportText)}</textarea>
            <button class="ghost-btn" data-action="import-notes">Import</button>
          </div>` : ''}
      `}
    </div>`;
}

function renderHistory(stats) {
  const sessions = getGroupedSessions();
  const pbs = getPersonalBestsByExercise();
  return `
    <div class="page-header">
      <div class="page-title">History</div>
      ${stats.personalBest ? `<div class="page-subtitle">Top lift: ${escapeHtml(stats.personalBest.exercise_name)} ${stats.personalBest.weight_kg} kg</div>` : ''}
    </div>
    <div class="history-actions">
      <button class="ghost-btn" data-action="export-json">Download backup</button>
      <button class="ghost-btn" data-action="import-json">Import backup</button>
    </div>
    <div class="storage-bar">
      <span class="storage-dot ${state.storageReady ? 'green' : 'orange'}"></span>
      ${state.loading ? 'Loading…' : state.storageReady ? 'IndexedDB active' : 'Fallback storage'}
    </div>
    ${state.undoEntry ? `
      <div style="padding: 0 1.1rem 0.75rem;">
        <div class="undo-toast"><span>Entry deleted</span><button class="undo-btn" data-action="undo-delete">Undo</button></div>
      </div>` : ''}
    ${sessions.length === 0 ? `
      <div class="empty-state">
        <div class="empty-icon">🏋️</div>
        <div class="empty-title">No workouts yet</div>
        <div class="empty-text">Head to the Log tab to record your first set.</div>
      </div>` : `
      <div class="history-stack">
        ${sessions.map((session) => `
          <div class="session-group">
            <div class="session-head">
              <span class="session-date-label">${escapeHtml(formatSessionDate(session.date))}</span>
              ${session.totalVolume > 0 ? `<span class="session-volume-label">${Math.round(session.totalVolume).toLocaleString()} kg volume</span>` : ''}
            </div>
            <div class="session-entries">
              ${session.entries.map((entry) => {
                const isPB = entry.weight_kg != null && entry.weight_kg >= (pbs.get(entry.exercise_name) ?? -1);
                return `
                  <div class="hist-row">
                    <div class="hist-left">
                      <button class="hist-name-btn" data-action="show-progress" data-name="${escapeHtml(entry.exercise_name)}">${escapeHtml(entry.exercise_name)}</button>
                      <div class="hist-stats">${entry.weight_kg ?? '–'} kg × ${entry.reps ?? '–'} reps × ${entry.set_count} sets</div>
                      ${entry.note ? `<div class="hist-note">${escapeHtml(entry.note)}</div>` : ''}
                    </div>
                    <div class="hist-right">
                      ${isPB ? `<span class="pr-badge">PR</span>` : ''}
                      <button class="icon-btn edit" data-action="edit-log" data-id="${escapeHtml(entry.id)}" title="Edit">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                      </button>
                      <button class="icon-btn repeat" data-action="quick-log" data-id="${escapeHtml(entry.id)}" title="Log again">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.52"/></svg>
                      </button>
                      <button class="icon-btn delete" data-action="delete-log" data-id="${escapeHtml(entry.id)}" title="Delete">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                      </button>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>`).join('')}
      </div>`}`;
}

function renderPicker() {
  const results = getFilteredCatalog();
  const title = state.pickerMode === 'plan' && state.pickerTargetDay !== null
    ? `Add to Day ${state.plan[state.pickerTargetDay]?.dayNumber ?? ''}`
    : 'Choose Exercise';
  return `
    <div class="overlay" ${state.pickerOpen ? '' : 'hidden'}>
      <div class="picker-sheet">
        <div class="sheet-handle"><div class="sheet-handle-bar"></div></div>
        <div class="sheet-header">
          <span class="sheet-title">${escapeHtml(title)}</span>
          <button class="sheet-close" data-action="close-picker">✕</button>
        </div>
        <input class="sheet-search" id="pickerSearch" data-field="search" value="${escapeHtml(state.form.search)}" placeholder="Search…" />
        <div class="sheet-list">
          ${results.map((item) => `
            <button class="sheet-item" data-action="pick-exercise" data-name="${escapeHtml(item.name)}">
              <div><span class="sheet-item-name">${escapeHtml(item.name)}</span><span class="sheet-item-meta">${escapeHtml(item.equipment)}</span></div>
              <span class="sheet-item-tag">${escapeHtml(item.category)}</span>
            </button>`).join('')}
        </div>
      </div>
    </div>`;
}

function render() {
  const stats = getStats();
  const comparison = getExerciseComparison();
  let tabContent = '';
  if (state.loading) {
    tabContent = '<div class="loading-state">Loading your workouts…</div>';
  } else if (state.activeTab === TAB.plan) {
    tabContent = renderPlan(stats);
  } else if (state.activeTab === TAB.log) {
    tabContent = renderLog(comparison);
  } else if (state.activeTab === TAB.history) {
    tabContent = renderHistory(stats);
  }
  app.innerHTML = tabContent + renderPicker() + renderProgressModal();
  updateBottomNav();
  updateTimerBar();
}

// ===== EVENT HANDLERS =====

document.addEventListener('input', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;

  if (target.dataset.planDay !== undefined) {
    const dayIndex = Number(target.dataset.planDay);
    const field = target.dataset.planField;
    if (target.dataset.planEx !== undefined) {
      const exIndex = Number(target.dataset.planEx);
      const numFields = ['sets', 'repMin', 'repMax'];
      state.plan[dayIndex].exercises[exIndex][field] = numFields.includes(field)
        ? Math.max(1, Number(target.value) || 1)
        : target.value;
    } else {
      state.plan[dayIndex][field] = target.value;
    }
    return;
  }

  const field = target.dataset.field;
  if (!field) return;
  state.form[field] = target.value;

  if (field === 'search' && state.pickerOpen) {
    const list = document.querySelector('.sheet-list');
    if (list) {
      list.innerHTML = getFilteredCatalog().map((item) => `
        <button class="sheet-item" data-action="pick-exercise" data-name="${escapeHtml(item.name)}">
          <div><span class="sheet-item-name">${escapeHtml(item.name)}</span><span class="sheet-item-meta">${escapeHtml(item.equipment)}</span></div>
          <span class="sheet-item-tag">${escapeHtml(item.category)}</span>
        </button>`).join('');
    }
  }
});

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  if (action === 'switch-tab') { state.activeTab = target.dataset.tab; render(); return; }
  if (action === 'open-picker') {
    state.pickerMode = 'log'; state.pickerTargetDay = null; state.pickerOpen = true;
    render(); document.getElementById('pickerSearch')?.focus(); return;
  }
  if (action === 'open-plan-picker') {
    state.pickerMode = 'plan'; state.pickerTargetDay = Number(target.dataset.dayIndex); state.pickerOpen = true;
    render(); document.getElementById('pickerSearch')?.focus(); return;
  }
  if (action === 'close-picker') {
    state.pickerOpen = false; state.pickerMode = 'log'; state.pickerTargetDay = null; state.form.search = '';
    render(); return;
  }
  if (action === 'pick-exercise' || action === 'pick-suggestion') {
    const name = target.dataset.name || '';
    if (state.pickerMode === 'plan' && state.pickerTargetDay !== null) {
      addExerciseToPlanDay(state.pickerTargetDay, name);
    } else {
      state.form.exerciseName = name; state.pickerOpen = false; state.form.search = ''; render();
    }
    return;
  }
  if (action === 'start-day') {
    const dayNumber = Number(target.dataset.day);
    const day = state.plan.find(d => d.dayNumber === dayNumber);
    if (day?.exercises.length > 0) {
      const ex = day.exercises[0];
      state.form.exerciseName = ex.name;
      state.form.reps = String(ex.repMax || '');
      state.form.setCount = String(ex.sets || '1');
      state.activeTab = TAB.log;
      render();
    }
    return;
  }
  if (action === 'start-plan-edit') { state.planEditMode = true; render(); return; }
  if (action === 'finish-plan-edit') { finishPlanEdit(); return; }
  if (action === 'add-day') { addDayToPlan(); return; }
  if (action === 'remove-day') { removeDayFromPlan(Number(target.dataset.dayIndex)); return; }
  if (action === 'remove-plan-ex') { removeExerciseFromDay(Number(target.dataset.dayIndex), Number(target.dataset.exIndex)); return; }
  if (action === 'save-log') { addWorkoutLog(); return; }
  if (action === 'cancel-edit') { cancelEditLog(); return; }
  if (action === 'edit-log') { startEditLog(target.dataset.id); return; }
  if (action === 'quick-log') { quickLogEntry(target.dataset.id); return; }
  if (action === 'delete-log') { deleteLog(target.dataset.id); return; }
  if (action === 'undo-delete') { undoDelete(); return; }
  if (action === 'toggle-import') { state.importOpen = !state.importOpen; render(); return; }
  if (action === 'import-notes') { importFromNotes(); return; }
  if (action === 'export-json') { exportLogsAsJson(); return; }
  if (action === 'import-json') { importLogsFromJson(); return; }
  if (action === 'skip-timer') { stopRestTimer(); return; }
  if (action === 'install-app') { maybeInstallApp(); return; }
  if (action === 'show-progress') { state.progressExercise = target.dataset.name || null; render(); return; }
  if (action === 'close-progress') { state.progressExercise = null; render(); return; }
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault(); state.installEvent = event; render();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
}

render();
initializeStorage();
