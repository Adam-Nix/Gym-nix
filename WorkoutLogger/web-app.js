const MASTER_EXERCISES = [
  // Chest
  ['Bench Press', 'Big', 'Barbell'],
  ['Incline Bench Press', 'Big', 'Barbell'],
  ['Decline Bench Press', 'Big', 'Barbell'],
  ['Close Grip Bench Press', 'Big', 'Barbell'],
  ['Floor Press', 'Big', 'Barbell'],
  ['Smith Machine Bench Press', 'Big', 'Machine'],
  ['Machine Chest Press', 'Big', 'Machine'],
  ['Incline Dumbbell Press', 'Big', 'Dumbbell'],
  ['Flat Dumbbell Press', 'Big', 'Dumbbell'],
  ['Decline Dumbbell Press', 'Big', 'Dumbbell'],
  ['Dumbbell Pullover', 'Small', 'Dumbbell'],
  ['Chest Fly Machine', 'Small', 'Machine'],
  ['Pec Deck', 'Small', 'Machine'],
  ['Cable Fly', 'Small', 'Cable'],
  ['High Cable Fly', 'Small', 'Cable'],
  ['Low Cable Fly', 'Small', 'Cable'],
  ['Incline Cable Fly', 'Small', 'Cable'],
  ['Decline Cable Fly', 'Small', 'Cable'],
  ['Svend Press', 'Small', 'Other'],
  ['Push Up', 'Big', 'Bodyweight'],
  ['Chest Dips', 'Big', 'Bodyweight'],
  // Shoulders
  ['Shoulder Press', 'Big', 'Dumbbell'],
  ['Seated Dumbbell Shoulder Press', 'Big', 'Dumbbell'],
  ['Barbell Overhead Press', 'Big', 'Barbell'],
  ['Arnold Press', 'Big', 'Dumbbell'],
  ['Behind The Neck Press', 'Big', 'Barbell'],
  ['Landmine Press', 'Big', 'Barbell'],
  ['Smith Machine Shoulder Press', 'Big', 'Machine'],
  ['Lateral Raises', 'Small', 'Dumbbell'],
  ['Cable Lateral Raise', 'Small', 'Cable'],
  ['Machine Lateral Raise', 'Small', 'Machine'],
  ['Front Raise', 'Small', 'Dumbbell'],
  ['Plate Front Raise', 'Small', 'Other'],
  ['Rear Delt Fly', 'Small', 'Dumbbell'],
  ['Bent Over Lateral Raise', 'Small', 'Dumbbell'],
  ['Cable Rear Delt Fly', 'Small', 'Cable'],
  ['Machine Rear Delt Fly', 'Small', 'Machine'],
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
  ['EZ Bar Skull Crusher', 'Small', 'Barbell'],
  ['JM Press', 'Small', 'Barbell'],
  ['Dumbbell Kickback', 'Small', 'Dumbbell'],
  ['Machine Tricep Extension', 'Small', 'Machine'],
  ['Diamond Push Up', 'Small', 'Bodyweight'],
  ['Tricep Dips', 'Small', 'Bodyweight'],
  // Back
  ['Lat Pulldown', 'Big', 'Cable'],
  ['Wide Grip Lat Pulldown', 'Big', 'Cable'],
  ['Close Grip Lat Pulldown', 'Big', 'Cable'],
  ['Kneeling Pulldown', 'Big', 'Cable'],
  ['Straight Arm Pulldown', 'Small', 'Cable'],
  ['Seated Row', 'Big', 'Machine'],
  ['Cable Row', 'Big', 'Cable'],
  ['Barbell Row', 'Big', 'Barbell'],
  ['Pendlay Row', 'Big', 'Barbell'],
  ['Single Arm Dumbbell Row', 'Big', 'Dumbbell'],
  ['Incline Dumbbell Row', 'Big', 'Dumbbell'],
  ['Chest Supported Row', 'Big', 'Machine'],
  ['Chest Supported Dumbbell Row', 'Big', 'Dumbbell'],
  ['T Bar Row', 'Big', 'Machine'],
  ['Meadows Row', 'Big', 'Barbell'],
  ['Inverted Row', 'Big', 'Bodyweight'],
  ['Pull Up', 'Big', 'Bodyweight'],
  ['Chin Up', 'Big', 'Bodyweight'],
  ['Rack Pull', 'Big', 'Barbell'],
  ['Barbell Shrug', 'Small', 'Barbell'],
  ['Dumbbell Shrug', 'Small', 'Dumbbell'],
  // Biceps
  ['Bicep Curls', 'Small', 'Dumbbell'],
  ['Hammer Curls', 'Small', 'Dumbbell'],
  ['Cross Body Hammer Curl', 'Small', 'Dumbbell'],
  ['Concentration Curl', 'Small', 'Dumbbell'],
  ['Incline Dumbbell Curl', 'Small', 'Dumbbell'],
  ['Spider Curl', 'Small', 'Dumbbell'],
  ['Zottman Curl', 'Small', 'Dumbbell'],
  ['Preacher Curl', 'Small', 'Machine'],
  ['EZ Bar Curl', 'Small', 'Barbell'],
  ['Barbell Curl', 'Small', 'Barbell'],
  ['Reverse Curl', 'Small', 'Barbell'],
  ['Cable Curl', 'Small', 'Cable'],
  ['Machine Curl', 'Small', 'Machine'],
  // Legs
  ['Squats', 'Big', 'Barbell'],
  ['Front Squat', 'Big', 'Barbell'],
  ['Box Squat', 'Big', 'Barbell'],
  ['Pause Squat', 'Big', 'Barbell'],
  ['Zercher Squat', 'Big', 'Barbell'],
  ['Sumo Squat', 'Big', 'Barbell'],
  ['Goblet Squat', 'Big', 'Dumbbell'],
  ['Smith Machine Squat', 'Big', 'Machine'],
  ['Hack Squat', 'Big', 'Machine'],
  ['Leg Press', 'Big', 'Machine'],
  ['Single Leg Press', 'Big', 'Machine'],
  ['Bulgarian Split Squat', 'Big', 'Dumbbell'],
  ['Walking Lunges', 'Big', 'Dumbbell'],
  ['Reverse Lunge', 'Big', 'Dumbbell'],
  ['Step Up', 'Big', 'Dumbbell'],
  ['Good Morning', 'Big', 'Barbell'],
  ['Romanian Deadlift', 'Big', 'Barbell'],
  ['Stiff Leg Deadlift', 'Big', 'Barbell'],
  ['Hip Thrust', 'Big', 'Barbell'],
  ['Glute Bridge', 'Big', 'Barbell'],
  ['Nordic Curl', 'Small', 'Bodyweight'],
  ['Sissy Squat', 'Small', 'Bodyweight'],
  ['Hamstring Curl', 'Small', 'Machine'],
  ['Lying Leg Curl', 'Small', 'Machine'],
  ['Leg Extension', 'Small', 'Machine'],
  ['Leg Adductor Machine', 'Small', 'Machine'],
  ['Leg Abductor Machine', 'Small', 'Machine'],
  ['Calf Raises', 'Small', 'Machine'],
  ['Seated Calf Raise', 'Small', 'Machine'],
  ['Standing Calf Raise', 'Small', 'Machine'],
  ['Donkey Calf Raise', 'Small', 'Machine'],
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
  ['Oblique Crunch', 'Small', 'Bodyweight'],
  ['Tuck Crunch', 'Small', 'Bodyweight'],
  ['Reverse Crunch', 'Small', 'Bodyweight'],
  ['Leg Raise', 'Small', 'Bodyweight'],
  ['Hanging Leg Raise', 'Small', 'Bodyweight'],
  ['V Up', 'Small', 'Bodyweight'],
  ['Flutter Kicks', 'Small', 'Bodyweight'],
  ['Hollow Body Hold', 'Small', 'Bodyweight'],
  ['Dragon Flag', 'Small', 'Bodyweight'],
  ['L Sit', 'Small', 'Bodyweight'],
  ['Bird Dog', 'Small', 'Bodyweight'],
  ['Dead Bug', 'Small', 'Bodyweight'],
  ['Ab Wheel Rollout', 'Small', 'Other'],
  ['Russian Twist', 'Small', 'Bodyweight'],
  ['Side Bend', 'Small', 'Dumbbell'],
  ['Windshield Wiper', 'Small', 'Bodyweight'],
  ['Cable Crunch', 'Small', 'Cable'],
  ['Cable Woodchop', 'Small', 'Cable'],
  ['Mountain Climber', 'Small', 'Bodyweight'],
  ['Pallof Press', 'Small', 'Cable'],
  // Full Body / Olympic
  ['Clean And Press', 'Big', 'Barbell'],
  ['Power Clean', 'Big', 'Barbell'],
  ['Push Press', 'Big', 'Barbell'],
  ['Push Jerk', 'Big', 'Barbell'],
  ['Kettlebell Swing', 'Big', 'Other'],
  ['Farmers Walk', 'Big', 'Other'],
  ['Battle Rope', 'Small', 'Other'],
  // Cardio
  ['Elliptical', 'Small', 'Other'],
  ['Jump Rope', 'Small', 'Other'],
  ['Rowing Machine', 'Big', 'Other'],
  ['Stair Climber', 'Small', 'Other'],
  ['Stationary Bike', 'Small', 'Other'],
  ['Treadmill Run', 'Small', 'Other'],
];

const STORAGE_KEY = 'workout-logger-web-state-v1';
const DB_NAME = 'workout-logger-db';
const DB_VERSION = 2;
const LOG_STORE = 'logs';
const PLAN_STORE = 'plan';
const PLAN_KEY = 'user-plan';
const BODY_WEIGHT_KEY = 'just-lift-bodyweight-v1';
const WELCOMED_KEY = 'just-lift-welcomed-v1';
const CUSTOM_EXERCISES_KEY = 'just-lift-custom-exercises-v1';
const UNIT_KEY = 'just-lift-unit-v1';
const REST_KEY = 'just-lift-rest-v1';
const REST_MEMORY_KEY = 'just-lift-rest-memory-v1';
const ALERTS_ASKED_KEY = 'just-lift-alerts-asked-v1';
const WORKOUT_KEY = 'just-lift-active-workout-v1';
const WORKOUT_MAX_MS = 12 * 60 * 60 * 1000; // a workout left open longer than this is over
const RIR_KEY = 'just-lift-track-rir-v1';
const WIDGET_CARD_KEY = 'just-lift-widget-card-v1';
const WIDGET_STEPS = 'Hold an empty spot on your home screen, tap Widgets, then find Just Lift.';
const REST_DEFAULTS = { big: 180, small: 90 };
const REST_MAX = 600;
const REST_STEP = 15;
const REST_NOTIFICATION_ID = 1;
const REST_CHANNEL_ID = 'rest-timer';
const LB_PER_KG = 2.2046226218;
const PLATE_SETS = { kg: [25, 20, 15, 10, 5, 2.5, 1.25], lb: [45, 35, 25, 10, 5, 2.5] };
const BAR_OPTIONS = { kg: ['20', '15', '10'], lb: ['45', '35', '15'] };
const TAB = { plan: 'plan', log: 'log', history: 'history', stats: 'stats' };
// Starter plans. Exercise rows are [name, sets, repMin, repMax]; every name must
// exist in MASTER_EXERCISES (scripts/tests.js checks this).
const PLAN_TEMPLATES = [
  {
    id: 'ppl', name: 'Push / Pull / Legs', sub: '3 days · a classic split',
    days: [
      { title: 'Push', exercises: [['Bench Press', 4, 6, 8], ['Barbell Overhead Press', 3, 8, 10], ['Incline Dumbbell Press', 3, 8, 12], ['Lateral Raises', 3, 12, 15], ['Tricep Rope Pushdown', 3, 10, 15]] },
      { title: 'Pull', exercises: [['Deadlift', 3, 5, 5], ['Lat Pulldown', 3, 8, 12], ['Barbell Row', 3, 8, 10], ['Face Pull', 3, 12, 15], ['Bicep Curls', 3, 10, 12]] },
      { title: 'Legs', exercises: [['Squats', 4, 6, 8], ['Romanian Deadlift', 3, 8, 10], ['Leg Press', 3, 10, 12], ['Lying Leg Curl', 3, 10, 12], ['Standing Calf Raise', 4, 12, 15]] },
    ],
  },
  {
    id: 'upper-lower', name: 'Upper / Lower', sub: '2 days · repeat twice a week',
    days: [
      { title: 'Upper', exercises: [['Bench Press', 4, 6, 8], ['Barbell Row', 4, 6, 8], ['Shoulder Press', 3, 8, 12], ['Lat Pulldown', 3, 8, 12], ['Bicep Curls', 3, 10, 12], ['Tricep Rope Pushdown', 3, 10, 15]] },
      { title: 'Lower', exercises: [['Squats', 4, 6, 8], ['Romanian Deadlift', 3, 8, 10], ['Leg Press', 3, 10, 12], ['Lying Leg Curl', 3, 10, 12], ['Standing Calf Raise', 4, 12, 15]] },
    ],
  },
  {
    id: 'full-body', name: 'Full Body', sub: '2 days · alternate them, good for beginners',
    days: [
      { title: 'Full Body A', exercises: [['Squats', 3, 8, 10], ['Bench Press', 3, 8, 10], ['Lat Pulldown', 3, 8, 12], ['Crunch', 3, 12, 15]] },
      { title: 'Full Body B', exercises: [['Deadlift', 3, 5, 5], ['Barbell Overhead Press', 3, 8, 10], ['Seated Row', 3, 8, 12], ['Walking Lunges', 3, 10, 12]] },
    ],
  },
];
const APP_FEATURES = [
  { section: 'Log & Track', items: ['One tap logs one set — see which sets are done and what to aim for', 'Drop sets and notes — there when you need them', 'Rest timer — starts by itself, with its own time for each exercise', 'Reps in reserve (RIR) — optionally note how many reps you had left', 'Personal records — automatic PR detection'] },
  { section: 'Planning', items: ['Workout plans — start from a ready-made plan or build your own', 'Guided workouts — tap Start and go through the day set by set', 'Suggested weights — see what to lift next and why, with warm-up sets', 'Supersets — link exercises and go back and forth', 'History to plan — save any past session as a plan day', 'Android home screen widget — see your next workout and start it with one tap'] },
  { section: 'Progress', items: ['Exercise charts — weight and reps of your best set each day', '1RM estimator — estimated one-rep max from your logs', 'Workouts per week — 12-week consistency chart', 'Works in kg or lb — switch anytime in Stats', 'Body weight tracking — with optional body fat and muscle', 'Streaks — consecutive training day counter'] },
  { section: 'Tools', items: ['Plate calculator — know exactly what to load on the bar', 'Custom exercises — add any exercise not in the list', 'Export & import — back up your data anytime'] },
  { section: 'Privacy', items: ['No account needed', 'No internet required', 'Everything stays on your device'] },
];
const TOUR_STEPS = [
  { tab: 'Plan', title: 'Plan your training', svg: `<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`, text: 'Pick a ready-made plan or build your own. Tap Start on any day and the app takes you through it, exercise by exercise.' },
  { tab: 'Log', title: 'Log your sets', svg: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>`, text: 'Pick an exercise, enter weight and reps, and press the button after each set. A rest timer starts by itself, and you can change the rest for any exercise.' },
  { tab: 'History', title: 'Review your sessions', svg: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`, text: 'Every workout is saved by date. Edit, repeat or delete entries, and export a backup of your data anytime.' },
  { tab: 'Stats', title: 'Watch your progress', svg: `<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>`, text: 'Charts for every lift, estimated 1RM, workouts per week and body weight tracking — plus a plate calculator.' },
];

const app = document.getElementById('app');
let catalog = buildCatalog();

const state = {
  activeTab: TAB.plan,
  logs: [],
  plan: [],
  form: {
    exerciseName: '',
    weightKg: '',
    reps: '',
    setCount: '1',
    note: '',
    search: '',
    statsSearch: '',
    bodyWeightKg: '',
    bodyFatPct: '',
    bodyMuscle: '',
    pasteText: '',
    pastePlanText: '',
    plateWeight: '',
    barWeight: localStorage.getItem(UNIT_KEY) === 'lb' ? '45' : '20',
    moreOpen: false,
    dropWeightKg: '',
    dropReps: '',
    rir: null,
    customName: '',
    customBodyPart: 'Chest',
    customCategory: 'Big',
  },
  pickerOpen: false,
  pickerCreating: false,
  pickerMode: 'log',
  pickerTargetDay: null,
  installEvent: null,
  loading: true,
  storageReady: false,
  errorMessage: null,
  errorTimerId: null,
  undoEntry: null,
  undoTimerId: null,
  whyOpen: false,
  restTimer: { active: false, remaining: 0, total: 0 },
  _timerInterval: null,
  rest: loadRestTimes(),
  restMemory: loadRestMemory(),
  restEdit: null,
  // Screen-off alerts, Android app only. display/exact: Android has granted it.
  alerts: { supported: false, display: false, exact: false },
  widget: { supported: false, canAdd: false, added: false }, // Android app only
  appVersion: '', // Android app only
  widgetCardSeen: localStorage.getItem(WIDGET_CARD_KEY) === '1',
  workout: null,
  savedAt: -Infinity, // performance.now() of the last saved set
  planEditMode: false,
  editingLogId: null,
  editReturnName: null,
  progressExercise: null,
  statsProgressExercise: null,
  bodyWeightLogs: [],
  showBodyExtras: null, // null: open only if the latest entry has body fat or muscle
  showWelcome: false,
  onboardingStep: 0,
  showPasteImport: false,
  showPastePlan: false,
  showExportMenu: false,
  showWelcomeFeatures: false,
  customExercises: [],
  toastMessage: null,
  toastTimerId: null,
  unit: localStorage.getItem(UNIT_KEY) === 'lb' ? 'lb' : 'kg',
  trackRir: localStorage.getItem(RIR_KEY) === '1',
};

// ===== CATALOG =====

function buildCatalog(customExercises = []) {
  const map = new Map();
  for (const [name, category, equipment] of MASTER_EXERCISES) {
    map.set(name, { name, category, equipment });
  }
  for (const ex of customExercises) {
    map.set(ex.name, ex);
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function rebuildCatalog() {
  catalog = buildCatalog(state.customExercises);
}

function getCatalogCategory(name) {
  return catalog.find(c => c.name === name)?.category ?? 'Big';
}

function loadCustomExercises() {
  try {
    const raw = localStorage.getItem(CUSTOM_EXERCISES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function saveCustomExercises() {
  localStorage.setItem(CUSTOM_EXERCISES_KEY, JSON.stringify(state.customExercises));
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
    request.onerror = () => { db.close(); reject(request.error || new Error('Could not read workout logs.')); };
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
    transaction.onerror = () => { db.close(); reject(transaction.error || new Error('Could not save workout logs.')); };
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
    request.onerror = () => { db.close(); reject(request.error); };
    transaction.oncomplete = () => db.close();
  });
}

async function savePlanToDb(days) {
  normalizeSupersets(days);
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
    transaction.onerror = () => { db.close(); reject(transaction.error); };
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
  }

  state.bodyWeightLogs = loadBodyWeightLogs();
  state.customExercises = loadCustomExercises();
  rebuildCatalog();
  state.workout = loadWorkout();
  if (state.workout) goToWorkoutExercise(state.workout.index);
  else endForgottenWorkout();
  if (!localStorage.getItem(WELCOMED_KEY)) state.showWelcome = true;

  state.loading = false;
  render();
  // Only now: a tap that opened the app waits until the plan and logs are here.
  widgetPlugin()?.addListener('start', startFromWidget);
  widgetPlugin()?.addListener('resume', refreshWidgetInfo); // also after Android's box to add it closes
  refreshWidgetInfo();
}

async function saveLogs() {
  if (!state.storageReady) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.logs));
    return;
  }
  await overwriteLogsInDb(state.logs);
  localStorage.removeItem(STORAGE_KEY);
}

// ===== BODY WEIGHT STORAGE =====

function loadBodyWeightLogs() {
  try {
    const raw = localStorage.getItem(BODY_WEIGHT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.sort((a, b) => b.date.localeCompare(a.date)) : [];
  } catch { return []; }
}

function saveBodyWeightLogs() {
  localStorage.setItem(BODY_WEIGHT_KEY, JSON.stringify(state.bodyWeightLogs));
}

function addCustomExercise() {
  const name = state.form.customName.trim();
  if (!name) { showError('Enter an exercise name.'); return; }
  if (catalog.some(c => c.name.toLowerCase() === name.toLowerCase())) {
    showError('An exercise with that name already exists.'); return;
  }
  state.customExercises.push({ name, category: state.form.customCategory, equipment: state.form.customBodyPart, custom: true });
  saveCustomExercises();
  rebuildCatalog();
  state.pickerCreating = false;
  state.form.customName = '';
  render();
}

function deleteCustomExercise(name) {
  state.customExercises = state.customExercises.filter(e => e.name !== name);
  saveCustomExercises();
  rebuildCatalog();
  render();
}

// One entry, with body fat (%) and muscle (kg) only when they are sensible.
function bodyWeightEntry(date, kg, fatPct, muscleKg) {
  const entry = { date, kg };
  if (typeof fatPct === 'number' && fatPct >= 0 && fatPct <= 75) entry.fatPct = fatPct;
  if (typeof muscleKg === 'number' && muscleKg > 0 && muscleKg < kg) entry.muscleKg = muscleKg;
  return entry;
}

function bodyExtrasOpen() {
  const latest = state.bodyWeightLogs[0];
  return state.showBodyExtras ?? (latest?.fatPct != null || latest?.muscleKg != null);
}

function logBodyWeight() {
  const today = localDateKey();
  const existing = state.bodyWeightLogs.find(e => e.date === today);
  const fatPct = typedNumber(state.form.bodyFatPct);
  const muscle = typedNumber(state.form.bodyMuscle);
  // Already weighed in today: body fat or muscle can be added without retyping the weight.
  const keepWeight = existing && !state.form.bodyWeightKg.trim() && (fatPct !== null || muscle !== null);
  const entered = keepWeight ? kgToDisplay(existing.kg) : typedNumber(state.form.bodyWeightKg);
  const maxBody = state.unit === 'lb' ? 1100 : 500;
  if (!(entered > 0 && entered <= maxBody)) { showError(`Enter a valid weight between 1 and ${maxBody} ${state.unit}.`); return; }
  if (fatPct !== null && !(fatPct >= 0 && fatPct <= 75)) { showError('Body fat must be between 0 and 75%.'); return; }
  const kg = keepWeight ? existing.kg : displayToKg(entered);
  const muscleKg = displayToKg(muscle);
  if (muscleKg !== null && !(muscleKg > 0 && muscleKg < kg)) { showError('Muscle must be more than 0 and less than your weight.'); return; }
  // Fields left empty keep what was logged earlier today.
  const entry = bodyWeightEntry(today, kg, fatPct ?? existing?.fatPct, muscleKg ?? existing?.muscleKg);
  state.bodyWeightLogs = [entry, ...state.bodyWeightLogs.filter(e => e.date !== today)]
    .sort((a, b) => b.date.localeCompare(a.date));
  saveBodyWeightLogs();
  state.form.bodyWeightKg = '';
  state.form.bodyFatPct = '';
  state.form.bodyMuscle = '';
  render();
}

function deleteBodyWeight(date) {
  state.bodyWeightLogs = state.bodyWeightLogs.filter(e => e.date !== date);
  saveBodyWeightLogs();
  render();
}

function dismissWelcome() {
  localStorage.setItem(WELCOMED_KEY, '1');
  state.showWelcome = false;
  state.onboardingStep = 0;
  state.showWelcomeFeatures = false;
  render();
}

// ===== UNITS =====
// All weights are stored in kg; state.unit only affects input and display.

function kgToDisplay(kg) {
  if (kg == null) return null;
  if (state.unit !== 'lb') return kg;
  return Math.round(kg * LB_PER_KG * 10) / 10;
}

function displayToKg(value) {
  if (value == null) return null;
  if (state.unit !== 'lb') return value;
  return Math.round((value / LB_PER_KG) * 1000) / 1000;
}

function fmtRepRange({ repMin, repMax }) {
  return repMin === repMax ? String(repMax) : `${repMin}–${repMax}`;
}

function fmtWeight(kg) {
  const v = kgToDisplay(kg);
  return v == null ? '–' : String(Math.round(v * 10) / 10);
}

function maxWeightInput() {
  return state.unit === 'lb' ? 2200 : 1000;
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

// Letters and digits of any alphabet, so "Bench-Press" matches "bench press". A name
// without any keeps its own text: two different names must never both become ''.
function normalizeExerciseName(value) {
  const name = String(value || '').normalize('NFC').toLowerCase();
  return name.replace(/[^\p{L}\p{M}\p{N}]/gu, '') || name.trim();
}

// The item with this name: spelled exactly the same if there is one, else nearly the same.
function findByName(list, name) {
  const key = normalizeExerciseName(name);
  return list.find((item) => item.name === name)
    || list.find((item) => normalizeExerciseName(item.name) === key);
}

// A number as typed, null when empty. Much of Europe types 80,5. Number() rather than
// parseFloat(), which would read "80abc" as 80. "1,000" could mean two things: refuse it.
function typedNumber(text) {
  const value = String(text ?? '').trim();
  if (/,\d{3}$/.test(value)) return NaN;
  return value ? Number(value.replace(',', '.')) : null;
}

// "80 kg × 8 reps", leaving out whatever was not entered.
function fmtSet(kg, reps) {
  const parts = [];
  if (kg != null) parts.push(`${fmtWeight(kg)} ${state.unit}`);
  if (reps != null) parts.push(`${reps} rep${reps === 1 ? '' : 's'}`);
  return parts.join(' × ') || 'Done';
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
  const singular = (value) => normalizeExerciseName(value).replace(/s$/, '');
  return findByName(catalog, name)
    // "Squat" must find "Squats", not the first name containing it ("Box Squat").
    || catalog.find((item) => singular(item.name) === singular(name))
    // Shorthand such as "Bench". Never the reverse: a more specific name such as
    // "Paused Bench Press" is a different lift from "Bench Press".
    || catalog.find((item) => normalizeExerciseName(item.name).includes(normalized))
    || null;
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

// Calendar day in the user's own timezone (toISOString() would give the UTC day).
function localDateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function formatShortDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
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
  const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  const yest = new Date(today);
  yest.setDate(yest.getDate() - 1);
  const yestKey = `${yest.getFullYear()}-${yest.getMonth()}-${yest.getDate()}`;
  // No workout today or yesterday means the streak is broken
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
    totalSets: state.logs.reduce((n, l) => n + (l.set_count || 1), 0),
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
    const e1rm = estimateOneRepMax(item.weight_kg, item.reps);
    if (e1rm == null) return top;
    if (!top || e1rm > top._e1rm) return { ...item, _e1rm: e1rm };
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

// Estimated one-rep max (Epley). A set of 10kg×10 (≈13.3kg e1RM) beats
// 11kg×1 (≈11.4kg e1RM), so PRs reflect real strength, not just top weight.
function estimateOneRepMax(weightKg, reps) {
  if (weightKg == null || weightKg <= 0) return null;
  const r = reps == null ? 1 : reps;
  if (!Number.isFinite(r) || r < 1) return null;
  if (r === 1) return weightKg;
  return weightKg * (1 + r / 30);
}

// Ids of the sets that beat every earlier set of that exercise. Equal sets and the very
// first one don't. Worked out from the logs, so it stays right after edits and imports.
function personalRecordIds() {
  const bests = new Map();
  const ids = new Set();
  for (let i = state.logs.length - 1; i >= 0; i--) { // oldest first
    const { id, exercise_name: name, weight_kg: weight, reps } = state.logs[i];
    const e1rm = estimateOneRepMax(weight, reps);
    if (e1rm == null) continue;
    const best = bests.get(name);
    if (best != null && e1rm > best + 1e-9) ids.add(id);
    if (best == null || e1rm > best) bests.set(name, e1rm);
  }
  return ids;
}

// A set is a PR when its estimated 1RM beats every prior set of that exercise.
function isNewPersonalBest(exerciseName, weightKg, reps) {
  const e1rm = estimateOneRepMax(weightKg, reps);
  if (e1rm == null) return false;
  const history = state.logs.filter((l) => l.exercise_name === exerciseName && l.weight_kg != null);
  if (history.length === 0) return false;
  const bestPrior = Math.max(...history.map((l) => estimateOneRepMax(l.weight_kg, l.reps) ?? 0));
  return e1rm > bestPrior + 1e-9;
}

// ===== ACTIONS =====

function showToast(msg) {
  clearTimeout(state.toastTimerId);
  state.toastMessage = msg;
  state.errorMessage = null;
  render();
  state.toastTimerId = setTimeout(() => { state.toastMessage = null; render(); }, 3000);
}

function showError(msg) {
  clearTimeout(state.errorTimerId);
  state.errorMessage = msg;
  render();
  state.errorTimerId = setTimeout(() => { state.errorMessage = null; render(); }, 3500);
}

function resetLogForm(keepExercise = true) {
  state.restEdit = null;
  state.form = {
    ...state.form,
    exerciseName: keepExercise ? state.form.exerciseName : '',
    weightKg: '',
    reps: '',
    setCount: '1',
    note: '',
    moreOpen: false,
    dropWeightKg: '',
    dropReps: '',
    rir: null,
  };
}

function addWorkoutLog() {
  // The second half of a double tap must not save another set.
  if (performance.now() - state.savedAt < 500) return;
  const name = state.form.exerciseName.trim();
  if (!name) { showError('Enter or select an exercise name.'); return; }

  // Exact match only: a fuzzy match would relabel e.g. "Paused Bench Press" as
  // "Bench Press" once that custom exercise is no longer in the catalog.
  const matchedExercise = findByName(catalog, name);
  const exerciseName = matchedExercise ? matchedExercise.name : name;

  const parsedWeight = typedNumber(state.form.weightKg);
  const parsedReps = state.form.reps.trim() ? Number(state.form.reps) : null;
  // In a guided workout one press is always one set.
  const oneSet = !!state.workout && !state.editingLogId;
  const parsedSets = !oneSet && state.form.setCount.trim() ? Number(state.form.setCount) : 1;

  if ((parsedWeight !== null && Number.isNaN(parsedWeight)) || (parsedReps !== null && Number.isNaN(parsedReps))) {
    showError('Weight and reps must be valid numbers.'); return;
  }
  if (parsedWeight !== null && (parsedWeight < 0 || parsedWeight > maxWeightInput())) {
    showError(`Weight must be between 0 and ${maxWeightInput()} ${state.unit}.`); return;
  }
  if (parsedReps !== null && (!Number.isInteger(parsedReps) || parsedReps < 1 || parsedReps > 999)) {
    showError('Reps must be a whole number between 1 and 999.'); return;
  }
  if (!Number.isInteger(parsedSets) || parsedSets < 1 || parsedSets > 20) {
    showError('Sets must be a whole number between 1 and 20.'); return;
  }

  const parsedDropWeight = typedNumber(state.form.dropWeightKg);
  const parsedDropReps = state.form.dropReps.trim() ? Number(state.form.dropReps) : null;
  if (parsedDropWeight !== null && (Number.isNaN(parsedDropWeight) || parsedDropWeight < 0 || parsedDropWeight > maxWeightInput())) {
    showError(`Drop weight must be between 0 and ${maxWeightInput()} ${state.unit}.`); return;
  }
  if (parsedDropReps !== null && (!Number.isInteger(parsedDropReps) || parsedDropReps < 1 || parsedDropReps > 999)) {
    showError('Drop reps must be a whole number between 1 and 999.'); return;
  }
  state.errorMessage = null; // everything is filled in correctly now

  const weightKgVal = displayToKg(parsedWeight);
  const dropWeightKgVal = displayToKg(parsedDropWeight);

  state.savedAt = performance.now();
  if (state.editingLogId) {
    moveWorkoutCredit(state.editingLogId, exerciseName);
    state.logs = state.logs.map(l => {
      if (l.id !== state.editingLogId) return l;
      return { ...l, exercise_name: exerciseName, weight_kg: weightKgVal, reps: parsedReps, set_count: parsedSets, note: state.form.note.trim() || null, drop_weight_kg: dropWeightKgVal, drop_reps: parsedDropReps, rir: state.form.rir };
    });
    saveLogs().catch(err => console.error('Failed to save edit', err));
    leaveEdit();
    render();
    return;
  }

  // Read before the set is recorded: that moves the workout on to the next set.
  const rest = restFor(exerciseName, workoutSetNumber(exerciseName));
  const isPR = isNewPersonalBest(exerciseName, weightKgVal, parsedReps);
  const logId = generateId();
  state.logs.unshift({
    id: logId,
    exercise_name: exerciseName,
    weight_kg: weightKgVal,
    reps: parsedReps,
    set_count: parsedSets,
    note: state.form.note.trim() || null,
    drop_weight_kg: dropWeightKgVal,
    drop_reps: parsedDropReps,
    rir: state.form.rir,
    logged_at: new Date().toISOString(),
    pr: isPR,
  });
  saveLogs().catch((err) => console.error('Failed to persist workout log', err));
  // Stay here with the same numbers filled in, ready for the next set.
  resetLogForm(false);
  loadLastUsed(exerciseName);
  let restNow = true;
  if (state.workout) {
    restNow = restStartsAfter(recordWorkoutSet(exerciseName, logId));
    if (!nextWorkoutIndex()) { finishWorkout(); return; }
  }
  if (restNow) startRestTimer(rest);
  else stopRestTimer(); // the rest before this round may still be counting
  render();
}

// ===== GUIDED WORKOUT =====
// Tapping Start on a plan day copies it into state.workout. Progress is derived
// from the logged sets, so deleting, undoing or editing a set stays in step. It is
// kept in localStorage because Android may kill the app between sets.

function loadWorkout() {
  try {
    const w = JSON.parse(localStorage.getItem(WORKOUT_KEY));
    const fresh = Date.now() - w.startedAt < WORKOUT_MAX_MS;
    return fresh && w.exercises[w.index] && w.exercises.every(ex => Array.isArray(ex.logIds)) ? w : null;
  } catch { return null; }
}

function saveWorkout() {
  if (state.workout) localStorage.setItem(WORKOUT_KEY, JSON.stringify(state.workout));
  else localStorage.removeItem(WORKOUT_KEY);
}

function workoutSetsDone(ex) {
  return state.logs.reduce((n, l) => (ex.logIds.includes(l.id) ? n + (l.set_count || 1) : n), 0);
}

function workoutSetsLeft() {
  return state.workout.exercises.reduce((n, ex) => n + Math.max(0, ex.sets - workoutSetsDone(ex)), 0);
}

// loadWorkout() drops a workout left open too long, but Android can keep the app in memory
// for days, so check again before starting or resuming one.
function endExpiredWorkout() {
  if (!state.workout || Date.now() - state.workout.startedAt < WORKOUT_MAX_MS) return;
  rememberTrainedDay(state.workout);
  state.workout = null;
  saveWorkout();
}

function startWorkout(dayNumber) {
  endExpiredWorkout();
  const day = state.plan.find(d => d.dayNumber === dayNumber);
  if (!day) return;
  if (isActiveWorkoutDay(day)) { state.activeTab = TAB.log; render(); return; }
  if (day.exercises.length === 0) { showError('Add some exercises to this day first.'); return; }
  if (state.workout && !confirm(`End "${state.workout.title}" and start "${day.title}"? Sets you logged are kept.`)) return;
  if (state.workout) rememberTrainedDay(state.workout);
  state.editingLogId = null;
  state.workout = {
    dayNumber, title: day.title, startedAt: Date.now(), index: 0,
    exercises: day.exercises.map(ex => ({ ...ex, logIds: [] })),
  };
  day.startedAt = state.workout.startedAt; // links the workout to its day, see planDayOf()
  savePlanToDb(state.plan).catch(err => console.error('Failed to save plan', err));
  goToWorkoutExercise(0);
  state.activeTab = TAB.log;
  render();
}

function isActiveWorkoutDay(day) {
  return !!state.workout && state.workout.dayNumber === day.dayNumber && state.workout.title === day.title;
}

// The weight to start with: the suggestion, or else the last one used.
function startWeight(ex, target = suggestTarget(ex)) {
  if (target) return target.weightKg;
  return (earlierLogs(ex.name)[0] ?? state.logs.find(l => l.exercise_name === ex.name))?.weight_kg;
}

// Load an exercise into the log form: last weight used, and the target reps.
function goToWorkoutExercise(index) {
  const ex = state.workout.exercises[index];
  if (!ex) return;
  if (ex.name !== state.form.exerciseName) state.whyOpen = false;
  state.workout.index = index;
  resetLogForm(false);
  state.form.exerciseName = ex.name;
  const started = state.logs.find(l => ex.logIds.includes(l.id));
  // First set: start from the suggestion shown on screen. After that, repeat the last set.
  const target = started ? null : suggestTarget(ex);
  const weightKg = started ? started.weight_kg : startWeight(ex, target);
  if (weightKg != null) state.form.weightKg = String(kgToDisplay(weightKg));
  const reps = started ? started.reps : target?.reps ?? ex.repMax;
  state.form.reps = reps != null ? String(reps) : '';
  saveWorkout();
}

// Where a set of this exercise counts in the workout, or -1 if it isn't in the plan.
function workoutIndexFor(exerciseName) {
  const { exercises, index } = state.workout;
  // The current exercise first: the same one can be in a day twice.
  return exercises.indexOf(findByName([exercises[index], ...exercises], exerciseName));
}

// The plan exercise the next logged set counts towards, or null.
function targetWorkoutExercise() {
  if (!state.workout || state.editingLogId) return null;
  return state.workout.exercises[workoutIndexFor(state.form.exerciseName)] || null;
}

// Credit a set to the workout, then load whatever comes next. A set of an exercise
// that isn't in the plan is still logged, but the workout stays where it was.
// Returns the plan position the set counted for, or -1.
function recordWorkoutSet(exerciseName, logId) {
  const at = workoutIndexFor(exerciseName);
  if (at < 0) return -1;
  state.workout.exercises[at].logIds.push(logId);
  state.workout.index = at;
  const next = nextWorkoutIndex();
  goToWorkoutExercise(next ? next.index : state.workout.index);
  return at;
}

// A set of this workout edited to another exercise counts for that one from now on, or
// for none when it isn't in the plan. Called before the set itself is changed.
function moveWorkoutCredit(logId, exerciseName) {
  const entry = state.logs.find(l => l.id === logId);
  if (!state.workout || !entry || entry.exercise_name === exerciseName) return;
  const { exercises, startedAt } = state.workout;
  const from = exercises.find(ex => ex.logIds.includes(logId));
  if (from) from.logIds = from.logIds.filter(id => id !== logId);
  else if (new Date(entry.logged_at).getTime() < startedAt) return; // an older set from History
  exercises[workoutIndexFor(exerciseName)]?.logIds.push(logId);
  saveWorkout();
}

// The current exercise until its sets are done, then the next unfinished one,
// wrapping round to any that were skipped. Null when everything is done.
// A superset counts as one stop: its exercises take turns until all are done.
function nextWorkoutIndex() {
  const { exercises, index } = state.workout;
  const done = exercises.map(workoutSetsDone);
  for (let i = 0; i < exercises.length; i++) {
    const at = supersetTurn(exercises, done, (index + i) % exercises.length);
    if (at >= 0) return { index: at };
  }
  return null;
}

// ===== SUPERSETS =====
// `superset: true` on a plan exercise means "back to back with the next one", so
// a run of them plus the exercise after it is one group.

function supersetRange(exercises, index) {
  const linked = (i) => exercises[i]?.superset === true && i < exercises.length - 1;
  let start = index;
  let end = index;
  while (linked(start - 1)) start--;
  while (linked(end)) end++;
  return { start, end };
}

// Whose turn it is in the group around `index`: the unfinished exercise with the
// fewest sets done, earliest first. -1 when the whole group is done. A normal
// exercise is a group of one.
function supersetTurn(exercises, done, index) {
  const { start, end } = supersetRange(exercises, index);
  let turn = -1;
  for (let i = start; i <= end; i++) {
    if (done[i] < exercises[i].sets && (turn < 0 || done[i] < done[turn])) turn = i;
  }
  return turn;
}

// After a set of `index` (already counted in `done`): the exercise that still owes
// a set in the same round, or -1 when the round is over and it is time to rest.
function supersetPartner(exercises, done, index) {
  const turn = supersetTurn(exercises, done, index);
  return turn >= 0 && turn !== index && done[turn] < done[index] ? turn : -1;
}

function restStartsAfter(index) {
  if (index < 0) return true;
  const { exercises } = state.workout;
  return supersetPartner(exercises, exercises.map(workoutSetsDone), index) < 0;
}

// Whether a rest starts after the set about to be logged: not in the middle of a
// superset round, and not after the last set of the workout.
function restFollowsNextSet() {
  const at = state.workout ? workoutIndexFor(state.form.exerciseName) : -1;
  if (at < 0) return true;
  const { exercises } = state.workout;
  const done = exercises.map(workoutSetsDone);
  done[at] += 1;
  return supersetPartner(exercises, done, at) < 0 && exercises.some((ex, i) => done[i] < ex.sets);
}

// The last exercise of a day has nothing after it to link to.
function normalizeSupersets(days) {
  for (const { exercises } of days) {
    if (exercises.length > 0) delete exercises[exercises.length - 1].superset;
  }
}

function toggleSuperset(dayIndex, exIndex) {
  const ex = state.plan[dayIndex]?.exercises[exIndex];
  if (!ex) return;
  if (ex.superset) delete ex.superset;
  else ex.superset = true;
  render();
}

// Wrap each superset in a labelled outline. Used around the items of any list
// that is drawn in plan order.
function supersetOpen(exercises, index) {
  const { start, end } = supersetRange(exercises, index);
  return end > start && index === start ? '<div class="superset-group"><div class="superset-tag">Superset</div>' : '';
}

function supersetClose(exercises, index) {
  const { start, end } = supersetRange(exercises, index);
  return end > start && index === end ? '</div>' : '';
}

function renderSupersetLink(day, dayIndex, exIndex) {
  const next = day.exercises[exIndex + 1];
  if (!next) return '';
  const { name, superset } = day.exercises[exIndex];
  return `
          <button class="superset-link${superset ? ' active' : ''}" data-action="toggle-superset" data-day-index="${dayIndex}" data-ex-index="${exIndex}"
                  aria-pressed="${!!superset}" aria-label="Superset ${escapeHtml(name)} with ${escapeHtml(next.name)}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>
            ${superset ? 'Superset. Tap to unlink' : 'Superset with next'}
          </button>`;
}

// What to do after the set on screen, for exercises in a superset only.
function renderSupersetNext() {
  const { exercises, index } = state.workout;
  const { start, end } = supersetRange(exercises, index);
  if (start === end || state.form.exerciseName !== exercises[index].name) return '';
  const done = exercises.map(workoutSetsDone);
  done[index] += 1;
  const partner = supersetPartner(exercises, done, index);
  const turn = supersetTurn(exercises, done, index);
  if (turn < 0) return '';
  // The slider below shows which exercise is next.
  return `<div class="superset-next">${partner >= 0 ? 'Superset, no rest yet' : 'Superset, rest after this set'}</div>`;
}

// ===== REPS IN RESERVE (RIR) =====
// How many more reps the user could have done. Optional, and
// never used in any calculation. 4 means "4 or more".

function fmtRir(rir) {
  return `${rir === 4 ? '4+' : rir} in reserve`;
}

function readRir(value) {
  return Number.isInteger(value) && value >= 0 && value <= 10 ? value : null;
}

function toggleTrackRir() {
  state.trackRir = !state.trackRir;
  localStorage.setItem(RIR_KEY, state.trackRir ? '1' : '0');
  // Never save a value from a row that is no longer on screen.
  if (!state.trackRir && !state.editingLogId) state.form.rir = null;
  render();
}

function setRir(value) {
  state.form.rir = value === Math.min(4, state.form.rir ?? -1) ? null : value;
  render();
}

function renderRirRow() {
  const edited = state.editingLogId && state.logs.find(l => l.id === state.editingLogId);
  if (!state.trackRir && edited?.rir == null) return '';
  const { rir } = state.form;
  return `
        <div class="input-row rir-row">
          <span class="input-row-label">In reserve</span>
          <div class="rir-choices" role="group" aria-label="Reps in reserve: how many more you could have done">
            ${[0, 1, 2, 3, 4].map(n => {
              const on = rir != null && Math.min(4, rir) === n;
              return `<button class="rir-btn${on ? ' active' : ''}" data-action="set-rir" data-rir="${n}" aria-pressed="${on}">${n === 4 ? '4+' : n}</button>`;
            }).join('')}
          </div>
        </div>`;
}

function renderRirSetting() {
  return `
          <div class="rest-setting rir-setting">
            <div>
              <div class="rest-setting-label">Reps in reserve (RIR)</div>
              <div class="rir-help">How many more reps you could have done. 0 means none left.</div>
            </div>
            <button class="rir-toggle${state.trackRir ? ' active' : ''}" data-action="toggle-rir" aria-pressed="${state.trackRir}" aria-label="Track reps in reserve (RIR)">${state.trackRir ? 'On' : 'Off'}</button>
          </div>`;
}

function finishWorkout() {
  const w = state.workout;
  const sets = w.exercises.reduce((n, ex) => n + workoutSetsDone(ex), 0);
  const mins = Math.max(1, Math.round((Date.now() - w.startedAt) / 60000));
  rememberTrainedDay(w);
  state.workout = null;
  saveWorkout();
  resetLogForm(false);
  stopRestTimer();
  state.activeTab = sets > 0 ? TAB.history : TAB.plan;
  showToast(sets > 0 ? `${w.title} finished: ${sets} set${sets === 1 ? '' : 's'} in ${mins} min` : `${w.title} ended`);
}

function endWorkoutEarly() {
  const left = workoutSetsLeft();
  if (left > 0 && !confirm(`Finish now? ${left} set${left === 1 ? ' is' : 's are'} left. Sets you logged are kept.`)) return;
  finishWorkout();
}

// Never pressed Finish: loadWorkout() has dropped it, but the sets were still done.
function endForgottenWorkout() {
  try { rememberTrainedDay(JSON.parse(localStorage.getItem(WORKOUT_KEY))); } catch { /* none, or unreadable */ }
  saveWorkout();
}

// Not by number or title: removing a day renumbers the rest, and titles can be edited.
function planDayOf(w) {
  return state.plan.find(d => d.startedAt === w.startedAt);
}

// Kept on the day itself, so it stays right when other days are removed.
function rememberTrainedDay(w) {
  const day = planDayOf(w);
  if (!day || !w.exercises.some(ex => workoutSetsDone(ex) > 0)) return;
  day.lastDone = w.startedAt;
  savePlanToDb(state.plan).catch(err => console.error('Failed to save plan', err));
}

// The day after the one trained last, wrapping round and skipping empty days.
// The first day if none was trained yet, null if there is nothing to train.
function nextPlanDay(days, last) {
  if (!last) last = days.reduce((best, d) => (d.lastDone > (best?.lastDone ?? 0) ? d : best), null);
  const from = days.indexOf(last) + 1;
  return [...days.slice(from), ...days.slice(0, from)].find(d => d.exercises.length > 0) || null;
}

// The next day once the running workout, if any, is over.
function upcomingPlanDay() {
  const w = state.workout;
  return nextPlanDay(state.plan, w && w.exercises.some(ex => workoutSetsDone(ex) > 0) ? planDayOf(w) : null);
}

// ===== HOME SCREEN WIDGET (Android app only) =====
// The widget is drawn while the app is closed, so it gets dates and an end time
// instead of a "this week" number or a running workout that would go stale.

function widgetPlugin() {
  return window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins.HomeWidget : null;
}

// The weights that will be filled in when this day starts. That is after the running
// workout, if there is one, so its sets count too.
function widgetWeights(day) {
  const running = state.workout;
  state.workout = null;
  try {
    return day.exercises.map(ex => {
      const kg = startWeight(ex);
      return kg > 0 ? `${kgToDisplay(kg)} ${state.unit}` : '';
    });
  } finally { state.workout = running; }
}

function widgetData() {
  const w = state.workout;
  const next = upcomingPlanDay();
  const weekStart = new Date(); // same seven days as getStats()
  weekStart.setDate(weekStart.getDate() - 6);
  const from = localDateKey(weekStart);
  const days = new Set(state.logs.map(l => localDateKey(new Date(l.logged_at))).filter(key => key >= from && !key.includes('N')));
  const total = w ? w.exercises.reduce((n, ex) => n + ex.sets, 0) : 0;
  const weights = next ? widgetWeights(next) : [];
  const row = (ex) => ({ name: ex.name.slice(0, 60), plan: `${ex.sets} × ${fmtRepRange(ex)}` });
  return {
    next: next && {
      title: (next.title.trim() || `Day ${next.dayNumber}`).slice(0, 80), exercises: next.exercises.length,
      list: next.exercises.map((ex, i) => ({ ...row(ex), weight: weights[i] })),
    },
    workout: w && {
      title: (w.title.trim() || `Day ${w.dayNumber}`).slice(0, 80), done: total - workoutSetsLeft(), total, until: w.startedAt + WORKOUT_MAX_MS,
      now: w.index, list: w.exercises.map(ex => ({ ...row(ex), done: workoutSetsDone(ex), sets: ex.sets })),
    },
    days: [...days].sort(),
    streak: getWorkoutStreak(),
  };
}

let widgetSent = '';
let widgetTimer = null;
function updateWidget() {
  const plugin = widgetPlugin();
  if (!plugin || state.loading) return;
  const data = JSON.stringify(widgetData());
  if (data === widgetSent) return;
  widgetSent = data;
  plugin.update({ data }).catch(() => { widgetSent = ''; });
}

// Can the app offer to add the widget, and is it on the home screen already?
async function refreshWidgetInfo() {
  const plugin = widgetPlugin();
  if (!plugin) return;
  const before = JSON.stringify(state.widget);
  try {
    const { canAdd, added } = await plugin.info();
    state.widget = { supported: true, canAdd, added };
  } catch (err) { console.warn('Could not read widget info', err); }
  if (JSON.stringify(state.widget) !== before && (state.activeTab === TAB.stats || state.activeTab === TAB.plan)) render();
}

function addWidget() {
  dismissWidgetCard();
  // Android shows its own box to place it. refreshWidgetInfo() runs when that closes.
  widgetPlugin()?.add().catch(() => showError(`Couldn't add it from here. ${WIDGET_STEPS}`));
}

function dismissWidgetCard() {
  state.widgetCardSeen = true;
  localStorage.setItem(WIDGET_CARD_KEY, '1');
}

// Shown once, after the first finished workout.
function renderWidgetCard() {
  const { supported, canAdd, added } = state.widget;
  if (!supported || added || state.widgetCardSeen || state.workout || !state.plan.some(d => d.lastDone)) return '';
  return `
      <div class="widget-card">
        <div class="widget-card-title">See your next workout on your home screen</div>
        ${canAdd ? `
        <div class="widget-card-btns">
          <button class="start-btn" data-action="add-widget">Add widget</button>
          <button class="widget-card-later" data-action="dismiss-widget-card">Not now</button>
        </div>` : `
        <div class="widget-card-text">${WIDGET_STEPS}</div>
        <div class="widget-card-btns"><button class="widget-card-later" data-action="dismiss-widget-card">Got it</button></div>`}
      </div>`;
}

function renderWidgetSetting() {
  const { supported, canAdd, added } = state.widget;
  if (!supported) return '';
  const help = added ? 'On your home screen. Hold and drag its edge to see more.' : canAdd ? 'See your next workout without opening the app.' : WIDGET_STEPS;
  return `
          <div class="rest-setting rir-setting">
            <div>
              <div class="rest-setting-label">Home screen widget</div>
              <div class="rir-help">${help}</div>
            </div>
            ${canAdd && !added ? '<button class="rir-toggle active" data-action="add-widget" aria-label="Add the home screen widget">Add</button>' : ''}
          </div>`;
}

// Start or Resume was tapped on the widget. startWorkout() asks before it ends another one.
function startFromWidget({ resume }) {
  endExpiredWorkout();
  state.pickerOpen = false;
  const next = resume ? null : upcomingPlanDay();
  if (next) { startWorkout(next.dayNumber); render(); return; }
  state.activeTab = state.workout ? TAB.log : TAB.plan;
  render();
}

function renderWorkoutCard() {
  const w = state.workout;
  const ex = w.exercises[w.index];
  const done = workoutSetsDone(ex);
  return `
    <div class="workout-card">
      <div class="workout-head">
        <div>
          <div class="workout-kicker">${escapeHtml(w.title)} · ${w.index + 1} of ${w.exercises.length}</div>
          <div class="workout-now">${escapeHtml(ex.name)}</div>
          ${done >= ex.sets ? `<div class="workout-target">All ${ex.sets} sets done</div>` : ''}
          ${renderSupersetNext()}
        </div>
        <button class="workout-finish-btn" data-action="finish-workout">Finish</button>
      </div>
      <div class="workout-steps">
        ${w.exercises.map((e, i) => {
          const n = workoutSetsDone(e);
          return `${supersetOpen(w.exercises, i)}<button class="workout-step${i === w.index ? ' current' : ''}${n >= e.sets ? ' done' : ''}" data-action="workout-goto" data-index="${i}">${escapeHtml(e.name)} <b>${n >= e.sets ? '✓' : `${n}/${e.sets}`}</b></button>${supersetClose(w.exercises, i)}`;
        }).join('')}
        ${state.form.exerciseName === ex.name ? '<button class="workout-step" data-action="open-picker">+ Other</button>' : ''}
      </div>
    </div>`;
}

// ===== SUGGESTED WEIGHT AND WARM-UPS =====
// Double progression: add reps until every planned set reaches the top of the range,
// then add a little weight and start again from the bottom of it. All of this works in
// the unit on screen, so lb users are never offered a converted kg number.

function getEquipment(name) {
  return findByName(catalog, name)?.equipment;
}

// Smallest jump most gyms can load. Kg dumbbells go up in 1s when light, and in
// 2s or 2.5s after that depending on the gym, so follow the weight being used.
function weightStep(equipment, weight) {
  if (state.unit === 'lb') return 5;
  if (equipment === 'Dumbbell') {
    if (weight < 10 && weight % 1 === 0) return 1;
    if (weight % 2.5 !== 0 && weight % 2 === 0) return 2;
  }
  return 2.5;
}

function roundToStep(weight, step) {
  return Math.ceil(weight / step - 0.5 - 1e-9) * step;
}

// Sets of this exercise from before the running workout, newest first.
function earlierLogs(name) {
  const running = new Set((state.workout?.exercises || []).flatMap(e => e.logIds));
  const key = normalizeExerciseName(name);
  return state.logs.filter(l => !running.has(l.id) && normalizeExerciseName(l.exercise_name) === key);
}

// The sets to judge: the last day most reps were near this range, so the heavy and the
// light day of one lift don't get each other's weight. If the last day fell short of the
// range it counts too, so a weight that is too heavy still comes down, and if it went over,
// so a weight that is too light still goes up. But not when it looks like another kind of
// day: planned that way, a clearly different weight, or under half or over twice the reps.
// Null when no day fits.
function lastDayInRange(name, lo, hi) {
  const days = new Map();
  for (const l of earlierLogs(name)) {
    if (l.reps == null) continue;
    const day = localDateKey(new Date(l.logged_at));
    if (!days.has(day)) days.set(day, []);
    // One item per set, oldest first. The drop part of a drop set is left out.
    days.get(day).unshift(...Array(l.set_count || 1).fill({ kg: l.weight_kg || null, weight: kgToDisplay(l.weight_kg) || 0, reps: l.reps }));
  }
  const list = [...days.values()];
  if (list.length === 0) return null;
  const mostly = (sets, test) => sets.filter(test).length * 2 > sets.length;
  const near = (sets, min, max) => mostly(sets, s => s.reps >= min - 2 && s.reps <= max + 2);
  const heaviest = (sets) => Math.max(...sets.map(s => s.weight));
  const last = list[0];
  const fit = list.find(sets => near(sets, lo, hi));
  const key = normalizeExerciseName(name);
  const plannedElsewhere = () => state.plan.some(day => day.exercises.some(o => normalizeExerciseName(o.name) === key
    && near(last, Math.min(o.repMin, o.repMax), Math.max(o.repMin, o.repMax))));
  const fellShort = last !== fit && mostly(last, s => s.reps < lo)
    && (fit ? heaviest(last) <= heaviest(fit) * 1.1 : mostly(last, s => s.reps * 2 >= lo)) && !plannedElsewhere();
  const wentOver = last !== fit && mostly(last, s => s.reps > hi)
    && (fit ? heaviest(last) >= heaviest(fit) : mostly(last, s => s.reps <= hi * 2)) && !plannedElsewhere();
  // Without weight there is only one kind of day.
  if (fellShort || wentOver || (!fit && heaviest(last) === 0)) return { sets: last, when: 'last time' };
  return fit ? { sets: fit, when: fit === last ? 'last time' : 'last time in this rep range' } : null;
}

// What to aim for, from the last day in this rep range before this workout. weightKg is
// null when no weight was used. Null when there is nothing to go on.
function suggestTarget(ex) {
  const lo = Math.min(ex.repMin, ex.repMax);
  const hi = Math.max(ex.repMin, ex.repMax);
  const day = lastDayInRange(ex.name, lo, hi);
  if (!day) return null;
  const { sets: all, when } = day;
  const wellShort = (set) => set.reps <= lo - 2;
  let sets = all;
  let weight;
  // Judge the heaviest weight, but skip past a heavy single done on top of normal sets.
  for (;;) {
    weight = Math.max(...sets.map(s => s.weight));
    const top = sets.filter(s => s.weight === weight);
    if (top.length === sets.length || !top.every(wellShort) || top.length * 2 >= sets.length) { sets = top; break; }
    sets = sets.filter(s => s.weight < weight);
  }

  const equipment = getEquipment(ex.name);
  const step = weightStep(equipment, weight);
  // Tidy a weight that was clearly logged in the other unit: odd in this one, round in that one.
  const kg = sets[sets.length - 1].kg;
  const round = (w) => [1, 1.25].some(part => Math.abs(w - Math.round(w / part) * part) < 0.0012);
  const converted = !round(weight) && round(state.unit === 'lb' ? kg : kg * LB_PER_KG);
  if (converted) weight = Math.max(step, roundToStep(weight, step));
  const result = (value, reps, reason) => ({ weightKg: value > 0 ? displayToKg(value) : null, reps, reason });

  if (sets.filter(s => s.reps >= hi).length >= ex.sets) {
    const hit = `You hit ${hi} on ${sets.every(s => s.reps >= hi) ? 'every set' : `${ex.sets} sets`} ${when}`;
    if (weight === 0) return result(0, hi, `${hit}. If it feels easy, do a few more or add weight.`);
    const heavier = (Math.floor(weight / step + 1e-9) + 1) * step;
    if (heavier <= maxWeightInput()) return result(heavier, lo, `${hit}, so try a little more weight.`);
  }

  if (weight > 0 && sets.filter(wellShort).length * 2 > sets.length) {
    const bar = Number(BAR_OPTIONS[state.unit][0]);
    let lighter = roundToStep(weight - Math.max(step, weight * 0.05), step);
    if (equipment === 'Barbell' && weight >= bar) lighter = Math.max(lighter, bar);
    if (lighter > 0 && lighter < weight) return result(lighter, lo, `Most sets were under ${lo} ${when}, so try a little less weight.`);
  }

  const best = Math.max(...sets.map(s => s.reps));
  const list = sets.every(s => s.reps === best) ? `${sets.length} set${sets.length === 1 ? '' : 's'} of ${best}` : `${sets.map(s => s.reps).join(', ')} reps`;
  const goal = `${ex.sets === 1 ? 'your set reaches' : `all ${ex.sets} sets reach`} ${hi}`;
  const since = when === 'last time' && sets.length < all.length ? 'last time at this weight' : when;
  const same = result(weight, Math.min(hi, Math.max(lo, best + 1)), `L${since.slice(1)}: ${list}. ${weight > 0 ? `Add weight once ${goal}.` : `Build up until ${goal}.`}`);
  return converted ? same : { ...same, weightKg: kg }; // exactly what was used
}

// The workout exercise on screen, or null when editing or logging something else.
function shownWorkoutExercise() {
  const ex = state.editingLogId ? null : state.workout?.exercises[state.workout.index];
  return ex && ex.name === state.form.exerciseName ? ex : null;
}

// The suggested weight and why, one tap away. The first set is already filled in from it.
function renderSuggestion() {
  const ex = shownWorkoutExercise();
  const target = ex && suggestTarget(ex);
  if (!target || workoutSetsDone(ex) > 0) return '';
  const weight = target.weightKg != null ? `${fmtWeight(target.weightKg)} ${state.unit}` : '';
  return `
        <button class="log-link" data-action="toggle-why" aria-expanded="${state.whyOpen}">Why ${weight || `${target.reps} reps`}?</button>
        ${state.whyOpen ? `<div class="suggestion"><b class="suggestion-value">${weight ? `${weight} × ` : ''}${target.reps} reps</b> <span class="suggestion-reason">${escapeHtml(target.reason)}</span></div>` : ''}`;
}

// Warm-up sets for a working weight in the unit on screen, lightest first.
function warmupSteps(weight, equipment) {
  if (!(weight > 0) || weight > maxWeightInput()) return [];
  const bar = Number(BAR_OPTIONS[state.unit][0]);
  const step = weightStep(equipment, weight);
  const lightest = equipment === 'Barbell' ? bar : step;
  const plan = weight < bar * 2 ? [[0.5, 8], [0.75, 4]] : [[0.4, 8], [0.6, 5], [0.8, 3]];
  if (equipment === 'Barbell' && weight >= bar * 4) plan.unshift([0, 10]); // empty bar first
  const steps = [];
  for (const [part, reps] of plan) {
    const w = Math.max(lightest, roundToStep(weight * part, step));
    if (w < weight && w > (steps[steps.length - 1]?.weight ?? 0)) steps.push({ weight: w, reps });
  }
  return steps;
}

// In its own container, so typing a weight can update it without redrawing the input
// that has the focus. The link shows even without a weight, so it doesn't come and go.
function renderWarmups() {
  return `<div id="warmups">${renderWarmupSteps()}</div>`;
}

function renderWarmupSteps() {
  const ex = shownWorkoutExercise();
  if (!ex || workoutSetsDone(ex) > 0 || (ex.category ?? getCatalogCategory(ex.name)) !== 'Big') return '';
  const equipment = getEquipment(ex.name);
  if (equipment === 'Bodyweight' || equipment === 'Other') return '';
  const weight = typedNumber(state.form.weightKg);
  const steps = warmupSteps(weight, equipment);
  const ticked = ex.warmupsDone || [];
  const done = steps.filter(s => ticked.includes(s.reps)).length;
  return `
      <button class="log-link warmup-toggle" data-action="toggle-warmups" aria-expanded="${!!ex.warmupsOpen}">Warm-up${done > 0 ? ` <span class="warmup-count">${done} of ${steps.length} done</span>` : ''}</button>
      ${ex.warmupsOpen ? `
    <div class="warmup-card">
      ${steps.map(s => {
        const on = ticked.includes(s.reps);
        return `<button class="warmup-step${on ? ' done' : ''}" role="checkbox" aria-checked="${on}" data-action="tick-warmup" data-reps="${s.reps}"><span class="warmup-box" aria-hidden="true">${on ? '✓' : ''}</span>${s.weight} ${state.unit} × ${s.reps} reps</button>`;
      }).join('')}
      <div class="warmup-note">${steps.length > 0 ? 'Based on the weight below. Not saved to your history.'
        : weight > 0 && weight <= maxWeightInput() ? 'Light enough to start without a warm-up.' : 'Enter your weight first.'}</div>
    </div>` : ''}`;
}

// While a weight is typed, an open list may grow or shrink above the input: never let it
// get smaller, and scroll along when it grows, so the input stays where it is.
function updateWarmups() {
  const box = document.getElementById('warmups');
  if (!box) return;
  const input = document.activeElement;
  const top = input.getBoundingClientRect().top;
  const height = box.querySelector('.warmup-card')?.offsetHeight;
  box.innerHTML = renderWarmupSteps();
  const card = box.querySelector('.warmup-card');
  if (card && height) card.style.minHeight = `${height}px`;
  window.scrollBy(0, input.getBoundingClientRect().top - top);
}

function toggleWarmups() {
  const ex = shownWorkoutExercise();
  if (!ex) return;
  ex.warmupsOpen = !ex.warmupsOpen;
  saveWorkout();
  render();
}

// Ticks are kept by rep count: it is different for every step and, unlike the
// weight, stays the same when the working weight changes.
function tickWarmup(reps) {
  const ex = shownWorkoutExercise();
  if (!ex) return;
  const ticked = ex.warmupsDone || [];
  ex.warmupsDone = ticked.includes(reps) ? ticked.filter(r => r !== reps) : [...ticked, reps];
  saveWorkout();
  render();
}

// ===== PLAN AND LOG ACTIONS =====

function applyPlanTemplate(id) {
  const template = PLAN_TEMPLATES.find(t => t.id === id);
  if (!template || state.plan.length > 0) return;
  state.plan = template.days.map((day, i) => ({
    dayNumber: i + 1,
    title: day.title,
    exercises: day.exercises.map(([name, sets, repMin, repMax]) => ({ name, sets, repMin, repMax, category: getCatalogCategory(name) })),
  }));
  savePlanToDb(state.plan).catch(err => console.error('Failed to save plan', err));
  showToast(`${template.name} added. Tap Edit Plan to change it.`);
}

function startEditLog(id) {
  const entry = state.logs.find(l => l.id === id);
  if (!entry) return;
  // Opened from the Log screen: come back to the same exercise afterwards.
  if (!state.editingLogId) state.editReturnName = state.activeTab === TAB.log ? state.form.exerciseName : null;
  state.editingLogId = id;
  state.form.exerciseName = entry.exercise_name;
  state.form.weightKg = entry.weight_kg != null ? String(kgToDisplay(entry.weight_kg)) : '';
  state.form.reps = entry.reps != null ? String(entry.reps) : '';
  state.form.setCount = entry.set_count != null ? String(entry.set_count) : '1';
  state.form.note = entry.note || '';
  state.form.moreOpen = entry.drop_weight_kg != null || entry.drop_reps != null || !!entry.note;
  state.form.dropWeightKg = entry.drop_weight_kg != null ? String(kgToDisplay(entry.drop_weight_kg)) : '';
  state.form.dropReps = entry.drop_reps != null ? String(entry.drop_reps) : '';
  state.form.rir = entry.rir ?? null;
  state.activeTab = TAB.log;
  render();
}

// Back to the running workout or the exercise being logged, otherwise to History.
function leaveEdit() {
  const name = state.editReturnName;
  state.editingLogId = null;
  state.editReturnName = null;
  resetLogForm(false);
  state.activeTab = state.workout || name ? TAB.log : TAB.history;
  if (state.workout && (!name || workoutIndexFor(name) >= 0)) goToWorkoutExercise(state.workout.index);
  else if (name) loadLastUsed(name);
}

function cancelEditLog() {
  leaveEdit();
  render();
}

// Select an exercise with the weight and reps of its latest set.
function loadLastUsed(name) {
  const last = state.logs.find(l => l.exercise_name === name);
  state.form.exerciseName = name;
  state.form.weightKg = last?.weight_kg != null ? String(kgToDisplay(last.weight_kg)) : '';
  state.form.reps = last?.reps != null ? String(last.reps) : '';
}

function deleteLog(id) {
  const entry = state.logs.find((item) => item.id === id);
  if (!entry) return;
  clearTimeout(state.undoTimerId);
  state.undoEntry = entry;
  state.logs = state.logs.filter((item) => item.id !== id);
  saveLogs().catch((err) => console.error('Failed to persist delete', err));
  if (state.editingLogId === id) {
    const tab = state.activeTab;
    leaveEdit();
    if (tab === TAB.history) state.activeTab = tab;
  }
  render();
  state.undoTimerId = setTimeout(() => { state.undoEntry = null; state.undoTimerId = null; render(); }, 5000);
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
  state.editingLogId = null;
  resetLogForm(false);
  state.form.exerciseName = entry.exercise_name;
  if (state.workout && workoutIndexFor(entry.exercise_name) >= 0) goToWorkoutExercise(workoutIndexFor(entry.exercise_name));
  state.form.weightKg = entry.weight_kg != null ? String(kgToDisplay(entry.weight_kg)) : '';
  state.form.reps = entry.reps != null ? String(entry.reps) : '';
  state.form.setCount = entry.set_count != null ? String(entry.set_count) : '1';
  state.form.rir = state.trackRir ? entry.rir ?? null : null;
  state.activeTab = TAB.log;
  render();
}

function parseTextImport(rawText) {
  // A damaged JSON backup or a web page, which would come out as junk exercises.
  if (/^[{[<]/.test(rawText.trim())) return { entries: [], skipped: [] };
  // Strip inline "# ..." comments too, so our own .txt exports (which annotate
  // notes/drop sets after a #) re-import cleanly without losing the date.
  const lines = rawText.split('\n').map(l => l.replace(/#.*$/, '').trim()).filter(l => l.length > 0);
  const entries = [];
  const skipped = [];

  for (let i = 0; i < lines.length; i++) {
    const parts = lines[i].split(',').map(p => p.trim());
    const exerciseRaw = parts[0];
    if (!exerciseRaw) { skipped.push(i + 1); continue; }

    const match = findCatalogMatch(exerciseRaw);
    const exerciseName = (match ? match.name : exerciseRaw).slice(0, 200);

    const weightStr = (parts[1] ?? '').replaceAll(/[^0-9.]/g, '');
    const weight = weightStr ? Number.parseFloat(weightStr) : null;
    if (weight !== null && (Number.isNaN(weight) || weight < 0 || weight > 1000)) { skipped.push(i + 1); continue; }

    const repsStr = (parts[2] ?? '').replaceAll(/\D/g, '');
    const reps = repsStr ? Number.parseInt(repsStr, 10) : null;
    if (reps !== null && (Number.isNaN(reps) || reps < 1 || reps > 999)) { skipped.push(i + 1); continue; }

    const setsStr = (parts[3] ?? '').replaceAll(/\D/g, '');
    const sets = setsStr ? Math.min(20, Math.max(1, Number.parseInt(setsStr, 10))) : 1;

    let loggedAt = new Date().toISOString();
    const dateRaw = (parts[4] ?? '').trim().toLowerCase();
    if (dateRaw && dateRaw !== 'today') {
      if (dateRaw === 'yesterday') {
        const d = new Date(); d.setDate(d.getDate() - 1); d.setHours(12, 0, 0, 0);
        loggedAt = d.toISOString();
      } else {
        const m = dateRaw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (m) {
          const d = new Date(`${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}T12:00:00`);
          if (!Number.isNaN(d.getTime())) loggedAt = d.toISOString();
        }
      }
    }

    entries.push({ id: generateId(), exercise_name: exerciseName, weight_kg: weight, reps, set_count: sets, note: null, logged_at: loggedAt, pr: false });
  }
  return { entries, skipped };
}

function importFromPaste() {
  const text = (state.form.pasteText || '').trim();
  if (!text) { showError('Paste some workout data first.'); return; }
  const { entries, skipped } = parseTextImport(text);
  if (entries.length === 0) { showError('Could not read any entries — check the format and try again.'); return; }
  const existingIds = new Set(state.logs.map(l => l.id));
  const toAdd = entries.filter(e => !existingIds.has(e.id));
  if (toAdd.length === 0) { showError('All entries already exist.'); return; }
  state.logs = [...state.logs, ...toAdd].sort((a, b) => new Date(b.logged_at) - new Date(a.logged_at));
  saveLogs().catch(() => {});
  state.form.pasteText = '';
  state.showPasteImport = false;
  state.activeTab = TAB.history;
  render();
  const note = skipped.length > 0 ? ` (${skipped.length} lines skipped)` : '';
  alert(`Imported ${toAdd.length} entr${toAdd.length === 1 ? 'y' : 'ies'}${note}.`);
}

async function downloadFile(contents, mimeType, extension) {
  const filename = `just-lift-backup-${localDateKey()}.${extension}`;

  // Inside the Android WebView the <a download> + link.click() trick is a no-op:
  // there is no browser download manager, so nothing is ever saved. When running
  // natively we write the file with the Filesystem plugin and open the share sheet
  // so the user can save it to Files / Drive / etc.
  const cap = window.Capacitor;
  if (cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform()) {
    const { Filesystem, Share } = cap.Plugins;
    try {
      const file = { path: filename, data: contents, encoding: 'utf8' }; // utf8 = plain text, not base64
      let uri;
      try {
        ({ uri } = await Filesystem.writeFile({ ...file, directory: 'DOCUMENTS' }));
        showToast(`Backup saved as ${filename}. You can open it from Files or share it.`);
      } catch (docErr) {
        // Documents isn't writable on Android 10 and older, or when a file of the
        // same name belongs to an earlier install. Share a private copy instead.
        console.warn('Documents not writable, sharing from cache', docErr);
        ({ uri } = await Filesystem.writeFile({ ...file, directory: 'CACHE' }));
        showToast('Choose where to save your backup.');
      }
      try {
        await Share.share({
          title: 'Just Lift backup',
          url: uri,
          dialogTitle: 'Save or share your backup',
        });
      } catch (shareErr) {
        console.warn('Share sheet unavailable after saving backup', shareErr);
      }
    } catch (err) {
      console.error('Native export failed', err);
      showError('Could not save the file.');
    }
    return;
  }

  // Browser fallback.
  const blob = new Blob([contents], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportLogsAsJson() {
  if (state.logs.length === 0 && state.bodyWeightLogs.length === 0 && state.plan.length === 0 && state.customExercises.length === 0) { showError('No data to export yet.'); return; }
  state.showExportMenu = false;
  showToast('Downloading JSON backup…');
  const payload = { exportedAt: new Date().toISOString(), app: 'Just Lift', version: 1, logs: state.logs, bodyWeightLogs: state.bodyWeightLogs, plan: state.plan, customExercises: state.customExercises, restMemory: state.restMemory };
  downloadFile(JSON.stringify(payload, null, 2), 'application/json', 'json');
}

// Plain-text export. Lines are CSV in the same shape parseTextImport() reads,
// so a .txt export can be re-imported via "Import from text" without errors.
function exportLogsAsText() {
  if (state.logs.length === 0) { showError('No workouts to export yet.'); return; }
  state.showExportMenu = false;
  showToast('Downloading text backup…');

  const fmtDate = (iso) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  };

  const lines = [
    '# Just Lift workout export',
    `# Generated ${new Date().toLocaleString()}`,
    '# Format: Exercise, weight(kg), reps, sets, DD/MM/YYYY',
    '# Re-import these lines via History → Import from text.',
    '',
  ];

  // Oldest first reads more naturally in a text log.
  const ordered = [...state.logs].sort((a, b) => new Date(a.logged_at) - new Date(b.logged_at));
  let lastDay = '';
  for (const log of ordered) {
    const day = fmtDate(log.logged_at);
    if (day !== lastDay) { lines.push(`# ${formatSessionDate(log.logged_at)} (${day})`); lastDay = day; }
    const parts = [
      log.exercise_name,
      log.weight_kg != null ? log.weight_kg : '',
      log.reps != null ? log.reps : '',
      log.set_count != null ? log.set_count : 1,
      day,
    ];
    let line = parts.join(', ');
    const extras = [];
    if (log.drop_weight_kg != null || log.drop_reps != null) {
      extras.push(`drop ${log.drop_weight_kg ?? '–'}kg × ${log.drop_reps ?? '–'}`);
    }
    if (log.rir != null) extras.push(fmtRir(log.rir));
    if (log.note) extras.push(log.note);
    if (extras.length) line += `   # ${extras.join(' · ')}`;
    lines.push(line);
  }

  downloadFile(lines.join('\n'), 'text/plain', 'txt');
}

// Plan and custom exercises from a JSON backup, validated. Both are absent from
// backups made before v1.5.
function readBackupExtras(parsed) {
  const list = (v) => (Array.isArray(v) ? v : []);
  const isName = (v) => typeof v === 'string' && v.trim() !== '' && v.length <= 200;
  const int = (v, fallback, max) => (Number.isInteger(v) && v >= 1 ? Math.min(v, max) : fallback);
  const cat = (v) => (v === 'Big' ? 'Big' : 'Small');
  const seen = new Set();
  const customExercises = list(parsed.customExercises)
    .filter(ex => isName(ex?.name) && !seen.has(ex.name.trim().toLowerCase()) && seen.add(ex.name.trim().toLowerCase()))
    .slice(0, 500)
    .map(ex => ({ name: ex.name.trim(), category: cat(ex.category), equipment: isName(ex.equipment) ? ex.equipment : 'Other', custom: true }));
  const plan = list(parsed.plan)
    .filter(day => Array.isArray(day?.exercises))
    .slice(0, 100)
    .map((day, i) => ({
      dayNumber: i + 1,
      title: typeof day.title === 'string' ? day.title.slice(0, 200) : `Day ${i + 1}`,
      ...(Number.isFinite(day.lastDone) ? { lastDone: day.lastDone } : {}),
      exercises: day.exercises.filter(ex => isName(ex?.name)).slice(0, 100).map(ex => ({
        name: ex.name, sets: int(ex.sets, 3, 20), repMin: int(ex.repMin, 8, 999), repMax: int(ex.repMax, 12, 999), category: cat(ex.category),
        ...(isRestSeconds(ex.restSec) ? { restSec: ex.restSec } : {}),
        ...(ex.superset === true ? { superset: true } : {}),
      })),
    }));
  return { plan, customExercises, restMemory: readRestMemory(parsed.restMemory) };
}

function importLogsFromJson() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,.txt,application/json,text/plain';
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = reader.result;

      // Plain-text backup (.txt)
      let parsed;
      let isJson = true;
      try { parsed = JSON.parse(raw); } catch { isJson = false; }
      if (!isJson) {
        const { entries, skipped } = parseTextImport(raw);
        if (entries.length === 0) { showError('Could not read file — make sure it is a valid backup.'); return; }
        const existingIds = new Set(state.logs.map(l => l.id));
        const toAdd = entries.filter(e => !existingIds.has(e.id));
        if (toAdd.length === 0) { showError('All entries already exist.'); return; }
        state.logs = [...state.logs, ...toAdd].sort((a, b) => new Date(b.logged_at) - new Date(a.logged_at));
        saveLogs().catch(() => {});
        state.activeTab = TAB.history;
        render();
        const note = skipped.length > 0 ? ` (${skipped.length} lines skipped)` : '';
        alert(`Imported ${toAdd.length} entr${toAdd.length === 1 ? 'y' : 'ies'} from text backup${note}.`);
        return;
      }

      if (parsed?.version !== 1 || !Array.isArray(parsed?.logs)) { showError('File format not recognised.'); return; }
      if (parsed.logs.length > 100000) { showError('Backup too large — max 100,000 entries.'); return; }
      const valid = parsed.logs.filter((row) => {
        if (!row) return false;
        if (typeof row.id !== 'string' || !row.id.trim()) return false;
        if (typeof row.exercise_name !== 'string' || !row.exercise_name.trim()) return false;
        if (row.exercise_name.length > 200) return false;
        if (typeof row.logged_at !== 'string') return false;
        if (Number.isNaN(new Date(row.logged_at).getTime())) return false;
        if (row.weight_kg != null && (typeof row.weight_kg !== 'number' || !Number.isFinite(row.weight_kg) || row.weight_kg < 0 || row.weight_kg > 1000)) return false;
        if (row.reps != null && (!Number.isInteger(row.reps) || row.reps < 1 || row.reps > 999)) return false;
        if (!Number.isInteger(row.set_count) || row.set_count < 1 || row.set_count > 20) return false;
        return true;
      });
      const { plan, customExercises, restMemory } = readBackupExtras(parsed);
      const newCustom = customExercises.filter(ex => !catalog.some(c => c.name.toLowerCase() === ex.name.toLowerCase()));
      // Never overwrite a plan the user already has.
      const restorePlan = plan.length > 0 && state.plan.length === 0;
      const hasBodyWeight = Array.isArray(parsed.bodyWeightLogs) && parsed.bodyWeightLogs.length > 0;
      // Rest times already remembered on this phone are newer, so they stay.
      const newRest = Object.entries(restMemory).filter(([key]) => !(key in state.restMemory));
      const hasExtras = hasBodyWeight || restorePlan || newCustom.length > 0 || newRest.length > 0;
      if (valid.length === 0 && !hasExtras) { showError('Nothing new to import from that backup file.'); return; }
      const existingIds = new Set(state.logs.map((l) => l.id));
      const seenIds = new Set();
      const toAdd = valid
        .filter((row) => {
          if (existingIds.has(row.id) || seenIds.has(row.id)) return false;
          seenIds.add(row.id);
          return true;
        })
        .map((row) => ({
          id: row.id,
          exercise_name: row.exercise_name.trim().slice(0, 200),
          weight_kg: row.weight_kg ?? null,
          reps: row.reps ?? null,
          set_count: row.set_count,
          note: typeof row.note === 'string' ? row.note.slice(0, 500) : null,
          drop_weight_kg: Number.isFinite(row.drop_weight_kg) && row.drop_weight_kg >= 0 && row.drop_weight_kg <= 1000 ? row.drop_weight_kg : null,
          drop_reps: Number.isInteger(row.drop_reps) && row.drop_reps >= 1 && row.drop_reps <= 999 ? row.drop_reps : null,
          rir: readRir(row.rir),
          logged_at: row.logged_at,
          pr: row.pr === true,
        }));
      if (toAdd.length === 0 && !hasExtras) { showError('All entries in that backup already exist.'); return; }
      state.logs = [...state.logs, ...toAdd].sort((a, b) => new Date(b.logged_at).getTime() - new Date(a.logged_at).getTime());
      saveLogs().catch(() => {});

      // Restore body weight logs — merge by date, backup wins on conflict
      if (Array.isArray(parsed.bodyWeightLogs)) {
        const validBW = parsed.bodyWeightLogs.filter(r =>
          /^\d{4}-\d{2}-\d{2}$/.test(r?.date) && typeof r.kg === 'number' && Number.isFinite(r.kg) && r.kg > 0 && r.kg < 500
        );
        const bwMap = new Map(state.bodyWeightLogs.map(r => [r.date, r]));
        for (const r of validBW) {
          // A backup from before body fat and muscle existed must not wipe them.
          const mine = bwMap.get(r.date);
          const own = bodyWeightEntry(r.date, r.kg, r.fatPct, r.muscleKg);
          bwMap.set(r.date, bodyWeightEntry(r.date, r.kg, own.fatPct ?? mine?.fatPct, own.muscleKg ?? mine?.muscleKg));
        }
        state.bodyWeightLogs = [...bwMap.values()].sort((a, b) => b.date.localeCompare(a.date));
        saveBodyWeightLogs();
      }

      if (newCustom.length > 0) {
        state.customExercises.push(...newCustom);
        saveCustomExercises();
        rebuildCatalog();
      }
      if (newRest.length > 0) {
        for (const [key, saved] of newRest) state.restMemory[key] = saved;
        saveRestMemory();
      }
      if (restorePlan) {
        state.plan = plan;
        savePlanToDb(state.plan).catch(err => console.error('Failed to save plan', err));
      }

      state.activeTab = TAB.history;
      render();
      alert(`Imported ${toAdd.length} entries (${valid.length - toAdd.length} already existed).${restorePlan ? ' Your plan was restored.' : ''}`);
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

function parsePlanText(rawText) {
  const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0 && !l.startsWith('#'));
  const exercises = [];
  const skipped = [];
  for (let i = 0; i < lines.length; i++) {
    const parts = lines[i].split(',').map(p => p.trim());
    const exerciseRaw = parts[0];
    if (!exerciseRaw) { skipped.push(i + 1); continue; }
    const match = findCatalogMatch(exerciseRaw);
    const name = (match ? match.name : exerciseRaw).slice(0, 200);
    const category = match ? match.category : 'Small';
    const setsRaw = (parts[1] ?? '').replaceAll(/\D/g, '');
    const sets = setsRaw ? Math.min(20, Math.max(1, Number.parseInt(setsRaw, 10))) : 3;
    const repsRaw = (parts[2] ?? '').trim();
    let repMin = 8;
    let repMax = 12;
    if (repsRaw) {
      const range = repsRaw.match(/^(\d+)\s*[-–]\s*(\d+)$/);
      if (range) {
        repMin = Math.min(Number.parseInt(range[1], 10), 999);
        repMax = Math.min(Number.parseInt(range[2], 10), 999);
      } else {
        const single = repsRaw.replaceAll(/\D/g, '');
        if (single) { repMin = repMax = Math.min(Number.parseInt(single, 10), 999); }
      }
    }
    exercises.push({ name, sets, repMin, repMax, category });
  }
  return { exercises, skipped };
}

function importPlanFromPaste() {
  const text = (state.form.pastePlanText || '').trim();
  if (!text) { showError('Paste some exercises first.'); return; }
  const { exercises, skipped } = parsePlanText(text);
  if (exercises.length === 0) { showError('Could not read any exercises — check the format and try again.'); return; }
  const n = state.plan.length + 1;
  state.plan.push({ dayNumber: n, title: `Day ${n}`, exercises });
  savePlanToDb(state.plan).catch(err => console.error('Failed to save plan', err));
  state.form.pastePlanText = '';
  state.showPastePlan = false;
  render();
  const note = skipped.length > 0 ? ` (${skipped.length} lines skipped)` : '';
  alert(`Day ${n} added with ${exercises.length} exercise${exercises.length === 1 ? '' : 's'}${note}.`);
}

function saveSessionAsPlanDay(dateKey) {
  const session = getGroupedSessions().find(s => s.dateKey === dateKey);
  if (!session) return;
  const exercises = [];
  for (const entry of session.entries) {
    // Sets are usually logged one by one: add them up into one plan exercise.
    const seen = exercises.find(ex => ex.name === entry.exercise_name);
    if (seen) {
      seen.sets = Math.min(20, seen.sets + (entry.set_count || 1));
      if (entry.reps) { seen.repMin = Math.min(seen.repMin, entry.reps); seen.repMax = Math.max(seen.repMax, entry.reps); }
      continue;
    }
    const match = catalog.find(c => c.name === entry.exercise_name);
    const sets = entry.set_count || 1;
    const reps = entry.reps || 8;
    exercises.push({ name: entry.exercise_name, sets, repMin: reps, repMax: reps, category: match ? match.category : 'Small' });
  }
  if (exercises.length === 0) return;
  const label = formatSessionDate(session.date);
  const n = state.plan.length + 1;
  state.plan.push({ dayNumber: n, title: label, exercises });
  savePlanToDb(state.plan).catch(err => console.error('Failed to save plan', err));
  state.activeTab = TAB.plan;
  render();
  alert(`"${label}" added to your plan as Day ${n}.`);
}

function addDayToPlan() {
  const n = state.plan.length + 1;
  state.plan.push({ dayNumber: n, title: `Day ${n}`, exercises: [] });
  render();
}

function removeDayFromPlan(dayIndex) {
  const day = state.plan[dayIndex];
  if (!day) return;
  const count = day.exercises.length;
  if (count > 0 && !confirm(`Remove "${day.title}" and its ${count} exercise${count === 1 ? '' : 's'}? This can't be undone.`)) return;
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
  const { exercises } = state.plan[dayIndex];
  const [removed] = exercises.splice(exIndex, 1);
  // The end of a superset is gone: don't link the one before to a new neighbour.
  if (!removed?.superset && exercises[exIndex - 1]) delete exercises[exIndex - 1].superset;
  render();
}

function finishPlanEdit() {
  state.planEditMode = false;
  savePlanToDb(state.plan).catch(err => console.error('Failed to save plan', err));
  render();
}

// ===== REST TIMER =====

function loadRestTimes() {
  const valid = (v, fallback) => (Number.isInteger(v) && v >= 0 && v <= REST_MAX ? v : fallback);
  try {
    const saved = JSON.parse(localStorage.getItem(REST_KEY)) || {};
    return { big: valid(saved.big, REST_DEFAULTS.big), small: valid(saved.small, REST_DEFAULTS.small) };
  } catch { return { ...REST_DEFAULTS }; }
}

function adjustRestTime(kind, delta) {
  if (!(kind in REST_DEFAULTS)) return;
  state.rest[kind] = Math.min(REST_MAX, Math.max(0, state.rest[kind] + delta));
  localStorage.setItem(REST_KEY, JSON.stringify(state.rest));
  render();
}

function isRestSeconds(v) {
  return Number.isInteger(v) && v >= 0 && v <= REST_MAX;
}

function clampRest(seconds) {
  return Math.min(REST_MAX, Math.max(0, seconds));
}

// --- Rest per exercise. What the user last chose for an exercise is remembered as
// { all: seconds, sets: { 3: seconds } }, both optional, under its normalized name.

// Validates remembered rest times from storage or a backup. No prototype, so an
// exercise called "Constructor" doesn't find something that was never saved.
function readRestMemory(raw) {
  const memory = Object.create(null);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return memory;
  for (const [key, saved] of Object.entries(raw).slice(0, 2000)) {
    if (!key || key.length > 200 || !saved || typeof saved !== 'object') continue;
    const sets = Object.entries(saved.sets || {}).filter(([n, v]) => /^[1-9]\d?$/.test(n) && isRestSeconds(v));
    const entry = {};
    if (isRestSeconds(saved.all)) entry.all = saved.all;
    if (sets.length > 0) entry.sets = Object.fromEntries(sets);
    if (Object.keys(entry).length > 0) memory[key] = entry;
  }
  return memory;
}

function loadRestMemory() {
  try { return readRestMemory(JSON.parse(localStorage.getItem(REST_MEMORY_KEY))); } catch { return readRestMemory(null); }
}

function saveRestMemory() {
  localStorage.setItem(REST_MEMORY_KEY, JSON.stringify(state.restMemory));
}

function restKind(name) {
  return findByName(catalog, name)?.category === 'Big' ? 'big' : 'small';
}

// The exercise as it stands in the running workout, if it is part of it.
function workoutExercise(name) {
  return state.workout?.exercises[workoutIndexFor(name)] ?? null;
}

// The set about to be logged (1, 2, ...), or null outside a guided workout.
function workoutSetNumber(name) {
  const ex = workoutExercise(name);
  return ex ? workoutSetsDone(ex) + 1 : null;
}

// Seconds of rest after a set: what was used last time for that set, else for that
// exercise, else the plan, else the Stats setting. 0 = no timer.
function restFor(exerciseName, setNumber, planned = workoutExercise(exerciseName)?.restSec) {
  const saved = state.restMemory[normalizeExerciseName(exerciseName)];
  return saved?.sets?.[setNumber] ?? saved?.all
    ?? (isRestSeconds(planned) ? planned : state.rest[restKind(exerciseName)]);
}

// setNumber: change that set only. Otherwise the whole exercise, where keepSets
// leaves sets with their own rest alone.
function rememberRest(name, seconds, setNumber, keepSets) {
  const key = normalizeExerciseName(name);
  const saved = state.restMemory[key];
  // Back at the Stats value: forget it, so later changes in Stats apply again.
  // Not when a plan day sets its own rest, which would then win over this choice.
  const inPlan = state.plan.some(day => day.exercises.some(ex => normalizeExerciseName(ex.name) === key && isRestSeconds(ex.restSec)));
  const usual = inPlan ? undefined : state.rest[restKind(name)];
  let all = saved?.all;
  const sets = setNumber || keepSets ? { ...saved?.sets } : {};
  if (setNumber) {
    if (seconds === (all ?? usual)) delete sets[setNumber]; else sets[setNumber] = seconds;
  } else {
    all = seconds === usual ? undefined : seconds;
  }
  setRestMemory(key, { all, sets });
}

function setRestMemory(key, saved) {
  // Through the validator, which also drops an entry with nothing left in it.
  const entry = readRestMemory({ [key]: saved })[key];
  if (entry) state.restMemory[key] = entry; else delete state.restMemory[key];
  saveRestMemory();
}

// The rest change being made on the log screen. `before` is what was remembered
// until then, so switching between all sets and this set only leaves no trace.
function currentRestEdit() {
  const name = state.form.exerciseName;
  const key = normalizeExerciseName(name);
  const setNumber = workoutSetNumber(name);
  if (state.restEdit?.key === key && state.restEdit.setNumber === setNumber) return state.restEdit;
  const before = state.restMemory[key];
  return { key, setNumber, before, scope: before?.sets?.[setNumber] != null ? 'set' : 'all' };
}

function changeLogRest(delta, scope) {
  const name = state.form.exerciseName;
  const edit = currentRestEdit();
  const seconds = clampRest(restFor(name, edit.setNumber) + delta);
  if (scope) edit.scope = scope;
  state.restEdit = edit;
  setRestMemory(edit.key, edit.before);
  rememberRest(name, seconds, edit.scope === 'set' ? edit.setNumber : null, edit.setNumber === null);
  render();
}

function renderRestRow() {
  const name = state.form.exerciseName;
  if (!name || state.editingLogId || !restFollowsNextSet()) return ''; // editing an old set starts no timer
  const { setNumber, scope } = currentRestEdit();
  const seconds = restFor(name, setNumber);
  const showScope = setNumber !== null && (state.restEdit !== null || scope === 'set');
  const scopeBtn = (id, label) => `<button class="unit-switch-btn${scope === id ? ' active' : ''}" data-action="rest-scope" data-scope="${id}" aria-pressed="${scope === id}">${label}</button>`;
  return `
        <div class="input-row rest-row">
          <span class="input-row-label">Rest</span>
          <div class="stepper">
            <button class="stepper-btn" data-action="log-rest" data-delta="-${REST_STEP}" aria-label="Shorter rest after this set" ${seconds <= 0 ? 'disabled' : ''}>−</button>
            <span class="stepper-value" id="log-rest" aria-live="polite">${fmtRest(seconds)}</span>
            <button class="stepper-btn" data-action="log-rest" data-delta="${REST_STEP}" aria-label="Longer rest after this set" ${seconds >= REST_MAX ? 'disabled' : ''}>+</button>
          </div>
          ${showScope ? `<div class="unit-switch rest-scope" role="group" aria-label="Use this rest for">${scopeBtn('all', 'All sets')}${scopeBtn('set', `Only set ${setNumber}`)}</div>` : ''}
        </div>`;
}

// Changing the rest in the plan is the newest choice, so it replaces what was
// remembered. Back at the Stats value nothing is stored and Stats applies again.
function adjustPlanRest(dayIndex, exIndex, delta) {
  const day = state.plan[dayIndex];
  const ex = day?.exercises[exIndex];
  if (!ex) return;
  const seconds = clampRest(restFor(ex.name, null, ex.restSec) + delta);
  const store = (target) => {
    if (seconds === state.rest[restKind(ex.name)]) delete target.restSec; else target.restSec = seconds;
  };
  store(ex);
  setRestMemory(normalizeExerciseName(ex.name), null);
  state.restEdit = null;
  const running = isActiveWorkoutDay(day) && workoutExercise(ex.name);
  if (running) { store(running); saveWorkout(); }
  render();
}

function hasOwnRest(ex) {
  return isRestSeconds(ex.restSec) || normalizeExerciseName(ex.name) in state.restMemory;
}

// "2:00 rest", or "2:00 to 4:00 rest" when sets differ.
function ownRestText(ex) {
  const saved = Object.entries(state.restMemory[normalizeExerciseName(ex.name)]?.sets || {}).filter(([n]) => Number(n) <= ex.sets).map(([, v]) => v);
  const values = saved.length < ex.sets ? [restFor(ex.name, null, ex.restSec), ...saved] : saved;
  const min = Math.min(...values), max = Math.max(...values);
  return min === max ? restText(min) : `${fmtRest(min)} to ${fmtRest(max)} rest`;
}

// The usual rest per kind, left out when every such exercise shows its own.
function renderRestGuide(day) {
  const item = (kind, label) => {
    const exercises = day.exercises.filter(ex => restKind(ex.name) === kind);
    if (exercises.length > 0 && exercises.every(hasOwnRest)) return '';
    return `<span class="rest-item">${label}: ${restText(state.rest[kind])}</span>`;
  };
  return `<div class="rest-guide">${item('big', 'Big lifts')} ${item('small', 'Accessories')}</div>`;
}

function fmtRest(seconds) {
  return seconds === 0 ? 'Off' : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

// --- Screen-off alert. The timer itself is JS, which Android suspends in the
// background, so when the app is hidden the end time is handed to Android as a
// scheduled notification, and taken back when the app returns.

function notificationsPlugin() {
  return window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins.LocalNotifications : null;
}

async function refreshAlerts() {
  const plugin = notificationsPlugin();
  if (!plugin) return;
  try {
    const { display } = await plugin.checkPermissions();
    const { exact_alarm: exact } = await plugin.checkExactNotificationSetting();
    const next = { supported: true, display: display === 'granted', exact: exact === 'granted' };
    const changed = JSON.stringify(next) !== JSON.stringify(state.alerts);
    state.alerts = next;
    if (changed && state.activeTab === TAB.stats) render();
  } catch (err) { console.warn('Could not read notification settings', err); }
}

async function initAlerts() {
  const plugin = notificationsPlugin();
  if (!plugin) return;
  await refreshAlerts();
  plugin.createChannel({ id: REST_CHANNEL_ID, name: 'Rest timer', description: 'Tells you when your rest is over', importance: 4, visibility: 1, vibration: true })
    .catch(err => console.warn('Could not create notification channel', err));
}

async function requestAlerts() {
  const plugin = notificationsPlugin();
  if (!plugin) return;
  localStorage.setItem(ALERTS_ASKED_KEY, '1');
  try { await plugin.requestPermissions(); } catch (err) { console.warn('Notification permission request failed', err); }
  await refreshAlerts();
}

async function enableAlertsFromSettings() {
  await requestAlerts();
  if (!state.alerts.display) showError('Notifications are blocked. Allow them for Just Lift in your phone settings.');
}

async function requestExactAlerts() {
  const plugin = notificationsPlugin();
  if (!plugin) return;
  try { await plugin.changeExactNotificationSetting(); } catch (err) { console.warn('Could not open alarm settings', err); }
  await refreshAlerts();
}

function scheduleRestAlert() {
  const plugin = notificationsPlugin();
  const { active, endsAt } = state.restTimer;
  if (!plugin || !state.alerts.display || !active || endsAt - Date.now() < 1000) return;
  plugin.schedule({
    notifications: [{
      id: REST_NOTIFICATION_ID,
      channelId: REST_CHANNEL_ID,
      title: 'Rest over',
      body: state.workout ? `Next: ${state.workout.exercises[state.workout.index].name}` : 'Time for your next set.',
      schedule: { at: new Date(endsAt), allowWhileIdle: true },
      // Asking for an exact alarm without the permission makes the plugin open
      // Android's settings screen, so only ask when it is already granted.
      isExactNotification: state.alerts.exact,
    }],
  }).catch(err => console.warn('Could not schedule rest alert', err));
}

function clearRestAlert() {
  const plugin = notificationsPlugin();
  if (!plugin) return;
  const notifications = [{ id: REST_NOTIFICATION_ID }];
  plugin.cancel({ notifications }).catch(() => {});
  plugin.removeDeliveredNotifications({ notifications }).catch(() => {});
}

function startRestTimer(duration) {
  if (duration === 0) { stopRestTimer(); return; }
  // Ask once, the first time an alert would be useful.
  if (state.alerts.supported && !state.alerts.display && !localStorage.getItem(ALERTS_ASKED_KEY)) requestAlerts();
  clearInterval(state._timerInterval);
  state.restTimer = { active: true, remaining: duration, total: duration, endsAt: Date.now() + duration * 1000 };
  state._timerInterval = setInterval(tick, 1000);
  updateTimerBar();
}

function tick() {
  if (!state.restTimer.active) return;
  // Measured against the clock: Android pauses JS timers while the screen is off.
  state.restTimer.remaining = Math.max(0, Math.ceil((state.restTimer.endsAt - Date.now()) / 1000));
  if (state.restTimer.remaining <= 0) {
    clearInterval(state._timerInterval);
    state._timerInterval = null;
    state.restTimer.active = false;
    // If it ran out while the app was hidden, the notification already buzzed.
    if (navigator.vibrate && Date.now() - state.restTimer.endsAt < 2000) navigator.vibrate([100, 60, 100, 60, 250]);
  }
  updateTimerBar();
}

// The buttons on the bar change this one rest only and are not remembered: they are
// for a busy rack or a hard set. The Rest row on the log screen sets the usual rest.
function adjustRunningTimer(delta) {
  const timer = state.restTimer;
  if (!timer.active) return;
  const now = Date.now();
  // The screen-off alert reads endsAt when the app is hidden, so it follows along.
  timer.endsAt = Math.min(now + REST_MAX * 1000, Math.max(now, timer.endsAt + delta * 1000));
  tick();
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
  document.body.classList.toggle('timer-active', state.restTimer.active);
  if (!state.restTimer.active) { bar.hidden = true; return; }
  bar.hidden = false;
  const mins = Math.floor(state.restTimer.remaining / 60);
  const secs = state.restTimer.remaining % 60;
  const display = document.getElementById('timer-display');
  if (display) display.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
}

function updateBottomNav() {
  const nav = document.getElementById('bottom-nav');
  if (!nav) return;
  const tabs = [
    { id: TAB.plan, label: 'Plan', svg: `<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>` },
    { id: TAB.log, label: 'Log', svg: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>` },
    { id: TAB.history, label: 'History', svg: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>` },
    { id: TAB.stats, label: 'Stats', svg: `<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>` },
  ];
  nav.innerHTML = `<div class="nav-inner">${tabs.map((t) => `
    <button class="nav-tab ${state.activeTab === t.id ? 'active' : ''}" data-action="switch-tab" data-tab="${t.id}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t.svg}</svg>
      <span class="nav-tab-label">${t.label}</span>
    </button>`).join('')}</div>`;
}

// ===== PROGRESS CHARTS =====

function getSessionDuration(entries) {
  if (entries.length < 2) return null;
  const times = entries.map(e => new Date(e.logged_at).getTime());
  const mins = Math.round((Math.max(...times) - Math.min(...times)) / 60000);
  return mins >= 2 ? mins : null;
}

function renderWorkoutsPerWeekChart() {
  const WEEKS = 12;
  const W = 280, H = 116, PX = 6, PB = 20, PT = 16;
  const plotH = H - PT - PB;
  const baseY = PT + plotH;

  // Count distinct training days per week (Mon-based)
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dayOfWeek = (today.getDay() + 6) % 7;
  const gridStart = new Date(today);
  gridStart.setDate(today.getDate() - dayOfWeek - (WEEKS - 1) * 7);

  const trainedDays = new Set();
  for (const log of state.logs) {
    const d = new Date(log.logged_at);
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    trainedDays.add(key);
  }

  const weeks = [];
  for (let w = 0; w < WEEKS; w++) {
    const weekStart = new Date(gridStart);
    weekStart.setDate(gridStart.getDate() + w * 7);
    let days = 0;
    for (let d = 0; d < 7; d++) {
      const day = new Date(weekStart);
      day.setDate(weekStart.getDate() + d);
      if (day > today) break;
      const key = `${day.getFullYear()}-${String(day.getMonth()+1).padStart(2,'0')}-${String(day.getDate()).padStart(2,'0')}`;
      if (trainedDays.has(key)) days++;
    }
    weeks.push({ weekStart, days });
  }

  if (weeks.every(w => w.days === 0)) return '<div class="chart-empty">Log some workouts to see your weekly consistency.</div>';

  const gap = 4;
  const barW = (W - PX * 2 - gap * (WEEKS - 1)) / WEEKS;
  const r = Math.min(4, barW / 2);
  const avgVal = weeks.reduce((s, w) => s + w.days, 0) / WEEKS;

  // Faint full-height track columns so short/empty weeks still read as a grid
  const tracks = weeks.map((_, i) => {
    const x = PX + i * (barW + gap);
    return `<rect x="${x.toFixed(1)}" y="${PT}" width="${barW.toFixed(1)}" height="${plotH}" rx="${r}" class="wk-track"/>`;
  }).join('');

  const bars = weeks.map(({ weekStart, days }, i) => {
    const isThis = i === WEEKS - 1;
    const x = PX + i * (barW + gap);
    if (days === 0) return '';
    const barH = Math.max(r * 2, (days / 7) * plotH);
    const y = baseY - barH;
    const tip = `${formatShortDate(localDateKey(weekStart))}: ${days} day${days !== 1 ? 's' : ''}`;
    const cls = isThis ? 'wk-bar wk-bar-now' : 'wk-bar';
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="${r}" class="${cls}"><title>${escapeHtml(tip)}</title></rect>
      <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" class="chart-pt-label${isThis ? ' wk-now-label' : ''}">${days}</text>`;
  }).join('');

  // Dashed average reference line across the plot
  const avgY = baseY - (avgVal / 7) * plotH;
  const avgLine = avgVal > 0
    ? `<line x1="${PX}" y1="${avgY.toFixed(1)}" x2="${W - PX}" y2="${avgY.toFixed(1)}" class="wk-avg-line"/>`
    : '';

  // Bottom-axis labels: a month name when the month rolls over, "Now" on the
  // current week — so the timeline is readable without relying on tooltips.
  let lastMonth = -1;
  const xLabels = weeks.map(({ weekStart }, i) => {
    const isThis = i === WEEKS - 1;
    const m = weekStart.getMonth();
    const monthChanged = m !== lastMonth;
    lastMonth = m;
    const x = PX + i * (barW + gap) + barW / 2;
    if (isThis) {
      return `<text x="${x.toFixed(1)}" y="${(baseY + 14).toFixed(1)}" text-anchor="middle" class="wk-axis-label wk-axis-now">Now</text>`;
    }
    if (!monthChanged) return '';
    const label = weekStart.toLocaleDateString([], { month: 'short' });
    return `<text x="${x.toFixed(1)}" y="${(baseY + 14).toFixed(1)}" text-anchor="middle" class="wk-axis-label">${escapeHtml(label)}</text>`;
  }).join('');

  const thisWeek = weeks[WEEKS - 1].days;
  const avg = avgVal.toFixed(1);

  return `
    <div class="chart-wrap">
      <svg viewBox="0 0 ${W} ${H}" class="progress-chart" role="img" aria-label="Training days per week over the last ${WEEKS} weeks">${tracks}${avgLine}${bars}${xLabels}</svg>
      <div class="chart-meta">
        <span class="chart-meta-chip"><b>${thisWeek}</b> day${thisWeek !== 1 ? 's' : ''} this week</span>
        <span class="chart-meta-chip"><span class="wk-avg-key" aria-hidden="true"></span><b>${avg}</b> weekly avg</span>
      </div>
    </div>`;
}

// Operates entirely in the current display unit — plate denominations differ
// between kg and lb gyms, so nothing here converts.
function calculatePlates(target, bar) {
  const PLATES = PLATE_SETS[state.unit];
  let remaining = Math.round(((target - bar) / 2) * 100) / 100;
  if (remaining < 0) return null;
  const result = [];
  for (const plate of PLATES) {
    const count = Math.floor(Math.round((remaining / plate) * 1000) / 1000);
    if (count > 0) {
      result.push({ weight: plate, count });
      remaining = Math.round((remaining - count * plate) * 100) / 100;
    }
  }
  return { plates: result, remainder: remaining };
}

function renderPlateResult() {
  const target = typedNumber(state.form.plateWeight);
  const bar = Number.parseFloat(state.form.barWeight);
  if (!(target > 0)) return '<div class="plate-hint">Enter a target weight above.</div>';
  if (target < bar) return '<div class="plate-hint">Target is less than the bar weight.</div>';
  if (target === bar) return '<div class="plate-hint">Just the bar — no plates needed.</div>';
  const result = calculatePlates(target, bar);
  if (!result) return '<div class="plate-hint">Can\'t make that weight.</div>';
  if (result.plates.length === 0) return '<div class="plate-hint">No plates needed.</div>';
  const platesStr = result.plates.map(p => `${p.count}×${p.weight}${state.unit}`).join(' + ');
  const exact = result.remainder < 0.01;
  return `
    <div class="plate-result-row">
      <span class="plate-result-label">Each side</span>
      <span class="plate-result-plates">${platesStr}</span>
    </div>
    ${!exact ? `<div class="plate-hint">Closest possible — ${result.remainder}${state.unit} remainder</div>` : ''}`;
}


// Richer line chart: a value label on every point, native hover/long-press
// tooltips, and faint min/max gridlines for contrast.
// `points` = [{ val, label, tooltip }]. Returns an <svg> string. The scale covers
// at least `minSpan`, so small day-to-day changes look small.
function renderPointLineChart(points, accent, minSpan) {
  const vals = points.map(p => p.val);
  const range = Math.max(Math.max(...vals) - Math.min(...vals), minSpan);
  const minV = (Math.min(...vals) + Math.max(...vals) - range) / 2;
  const W = 280, H = 124, PX = 16, PT = 26, PB = 22;
  const plotW = W - PX * 2;
  const plotH = H - PT - PB;
  const n = points.length;

  const coords = points.map((p, i) => ({
    x: PX + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW),
    y: PT + (1 - (p.val - minV) / range) * plotH,
    ...p,
  }));

  const polyPts = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const gridTop = PT.toFixed(1);
  const gridBot = (PT + plotH).toFixed(1);

  const circles = coords.map((c, i) => {
    const isLast = i === n - 1;
    return `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${isLast ? 4 : 3}" fill="${isLast ? accent : 'var(--surface3)'}" stroke="${accent}" stroke-width="1.5"><title>${escapeHtml(c.tooltip)}</title></circle>`;
  }).join('');

  // Stagger labels above/below the line so neighbours are less likely to overlap.
  const labels = coords.map((c, i) => {
    const above = i % 2 === 0;
    let ly = above ? c.y - 8 : c.y + 14;
    ly = Math.min(H - 4, Math.max(9, ly));
    return `<text x="${c.x.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" class="chart-pt-label" style="fill:${accent}">${escapeHtml(c.label)}</text>`;
  }).join('');

  return `
    <svg viewBox="0 0 ${W} ${H}" class="progress-chart" role="img">
      <line x1="${PX}" y1="${gridTop}" x2="${W - PX}" y2="${gridTop}" class="chart-grid"/>
      <line x1="${PX}" y1="${gridBot}" x2="${W - PX}" y2="${gridBot}" class="chart-grid"/>
      <polyline points="${polyPts}" fill="none" stroke="${accent}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
      ${circles}
      ${labels}
    </svg>`;
}

// ----- Shared chart pieces -----

const CHART_W = 280;
const CHART_LEFT = 32; // room for the axis numbers

// Array.at() is missing from the WebView on older phones.
function lastOf(list) {
  return list[list.length - 1];
}

// Axis ends for a chart. The span never drops below minSpan, so a small change
// looks small instead of filling the whole height, nor to 0 when every value is 0.
function axisRange(vals, minSpan, wholeNumbers) {
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = Math.max(max - min, minSpan, 0.4);
  let lo = (min + max - span) / 2;
  if (lo < 0) lo = 0;
  const hi = Math.max(lo + span, max);
  const base = 10 ** Math.floor(Math.log10(span / 4));
  let step = [1, 2, 2.5, 5, 10].map(m => m * base).find(s => s >= span / 4 - 1e-9);
  if (wholeNumbers) step = Math.max(1, Math.ceil(step));
  const tidy = (v) => Math.round(v * 100) / 100;
  return { lo: tidy(Math.floor(lo / step + 1e-9) * step), hi: tidy(Math.ceil(hi / step - 1e-9) * step) };
}

// X position for each date. Longer breaks get wider gaps, and every gap keeps a
// minimum width so neighbouring days can still be told apart and tapped.
function chartXs(dateKeys, left, right) {
  const n = dateKeys.length;
  if (n === 1) return [(left + right) / 2];
  const days = dateKeys.map(k => Date.parse(`${k}T12:00:00Z`) / 86400000);
  const gaps = days.slice(1).map((d, i) => (d - days[i] > 0 ? d - days[i] : 1));
  const total = gaps.reduce((a, b) => a + b, 0);
  const minGap = Math.min(14, ((right - left) * 0.6) / (n - 1));
  const spare = right - left - minGap * (n - 1);
  const xs = [left];
  for (const gap of gaps) xs.push(lastOf(xs) + minGap + (gap / total) * spare);
  return xs;
}

// A different shape per line, so they can be told apart without colour.
function chartMark(shape, x, y, color, filled) {
  const paint = `fill="${filled ? color : 'var(--surface)'}" stroke="${color}" stroke-width="1.5"`;
  const at = (v) => v.toFixed(1);
  if (shape === 'square') return `<rect x="${at(x - 3)}" y="${at(y - 3)}" width="6" height="6" ${paint}/>`;
  if (shape === 'diamond') return `<path d="M${at(x)} ${at(y - 4.2)}l4.2 4.2l-4.2 4.2l-4.2 -4.2z" ${paint}/>`;
  return `<circle cx="${at(x)}" cy="${at(y)}" r="3.3" ${paint}/>`;
}

// One plot area: top and bottom axis lines with their values, and a line per
// series. Missing values (null) are skipped and the points on each side joined.
function chartPanel({ xs, series, range, top, height, right }) {
  const yOf = (v) => top + (1 - (v - range.lo) / (range.hi - range.lo)) * height;
  const axis = [range.hi, range.lo].map(v => `
    <line x1="${CHART_LEFT}" y1="${yOf(v)}" x2="${right}" y2="${yOf(v)}" class="chart-axis"/>
    <text x="${CHART_LEFT - 6}" y="${yOf(v) + 3.5}" text-anchor="end" class="chart-axis-label">${v}</text>`).join('');
  const lines = series.map(({ vals, color, shape }) => {
    const pts = vals.map((v, i) => (v == null ? null : { x: xs[i], y: yOf(v) })).filter(Boolean);
    return `<polyline points="${pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`
      // Past 15 points the marks would touch, so only the latest is drawn.
      + pts.map((p, i) => (pts.length <= 15 || i === pts.length - 1 ? chartMark(shape, p.x, p.y, color, i === pts.length - 1) : '')).join('');
  }).join('');
  return { svg: axis + lines, yOf };
}

// Tap areas: a full-height strip per date, split halfway between neighbours, so
// close points stay easy to hit. `ys` are the points to ring when tapped.
function chartHits(xs, items, right, height) {
  return items.map(({ attrs, ys }, i) => {
    const from = i === 0 ? Math.max(0, xs[0] - 20) : (xs[i - 1] + xs[i]) / 2;
    const to = i === xs.length - 1 ? right + 8 : (xs[i] + xs[i + 1]) / 2;
    const data = Object.entries(attrs).map(([k, v]) => `data-${k}="${escapeHtml(v == null ? '' : String(v))}"`).join(' ');
    return `<g class="chart-hit" data-action="chart-point" ${data}>
      <rect x="${from.toFixed(1)}" y="0" width="${(to - from).toFixed(1)}" height="${height}"/>
      ${ys.map(y => `<circle class="chart-ring" cx="${xs[i].toFixed(1)}" cy="${y.toFixed(1)}" r="8"/>`).join('')}
    </g>`;
  }).join('');
}

const BODY_SERIES = [
  { key: 'weight', name: 'Weight', color: 'var(--green)', shape: 'circle' },
  { key: 'muscle', name: 'Muscle', color: 'var(--blue)', shape: 'square' },
  { key: 'fat', name: 'Fat', color: 'var(--orange)', shape: 'diamond' },
];

// Weight, muscle and fat mass on one shared scale, in the user's unit.
function renderBodyCompositionChart(sorted) {
  const H = 190, TOP = 12, PLOT_H = 168, RIGHT = CHART_W - 42;
  const shown = (kg) => (kg == null ? null : Number(fmtWeight(kg)));
  const rows = sorted.map(e => ({
    date: e.date,
    weight: shown(e.kg),
    muscle: shown(e.muscleKg),
    fat: e.fatPct == null ? null : shown(e.kg * e.fatPct / 100),
    fatPct: e.fatPct,
  }));
  const series = BODY_SERIES
    .map(s => ({ ...s, vals: rows.map(r => r[s.key]) }))
    .filter(s => s.vals.some(v => v != null));
  const all = series.flatMap(s => s.vals).filter(v => v != null);
  const xs = chartXs(rows.map(r => r.date), CHART_LEFT + 6, RIGHT - 6);
  const { svg, yOf } = chartPanel({ xs, series, range: axisRange(all, Math.max(...all) * 0.06), top: TOP, height: PLOT_H, right: RIGHT });

  // Names at the line ends, nudged apart when two lines finish close together.
  const names = series.map(s => ({ name: s.name, y: yOf(lastOf(s.vals.filter(v => v != null))) + 3.5 })).sort((a, b) => a.y - b.y);
  names.forEach((l, i) => { if (i > 0) l.y = Math.max(l.y, names[i - 1].y + 11); });
  for (let i = names.length - 1, max = H - 3; i >= 0; i--, max -= 11) names[i].y = Math.min(names[i].y, max);

  const hits = chartHits(xs, rows.map(r => ({
    attrs: { date: formatShortDate(r.date), weight: r.weight, unit: state.unit, fatpct: r.fatPct, fat: r.fat, muscle: r.muscle },
    ys: series.filter(s => r[s.key] != null).map(s => yOf(r[s.key])),
  })), RIGHT, H);

  const legend = series.map(s => {
    const vals = s.vals.filter(v => v != null);
    const diff = Math.round((lastOf(vals) - vals[0]) * 10) / 10;
    const change = vals.length < 2 ? '' : diff === 0 ? 'no change' : `${diff > 0 ? '+' : '−'}${Math.abs(diff)} ${state.unit}`;
    return `
      <div class="body-legend-row">
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">${chartMark(s.shape, 6, 6, s.color, true)}</svg>
        <span class="body-legend-name">${s.name}</span>
        <span class="body-legend-change">${change}</span>
        <b>${lastOf(vals)} ${state.unit}</b>
      </div>`;
  }).join('');

  return `
    <svg viewBox="0 0 ${CHART_W} ${H}" class="progress-chart" role="img" aria-label="${series.map(s => s.name).join(', ')} over time in ${state.unit}. Latest values are listed below.">
      ${svg}
      ${names.map(l => `<text x="${RIGHT + 5}" y="${l.y.toFixed(1)}" class="chart-end-label">${l.name}</text>`).join('')}
      ${hits}
    </svg>
    ${chartDates(formatShortDate(rows[0].date), `${rows.length} entries`, formatShortDate(lastOf(rows).date))}
    <div class="body-legend">${legend}</div>
    <div class="chart-caption">Latest value, and the change since the first point shown.</div>`;
}

function chartDates(first, middle, last) {
  return `
      <div class="chart-meta">
        <span>${escapeHtml(first)}</span>
        <span class="chart-range">${middle}</span>
        <span>${escapeHtml(last)}</span>
      </div>`;
}

function renderBodyWeightChart(entries) {
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  if (sorted.some(e => e.fatPct != null || e.muscleKg != null)) {
    return `<div class="chart-wrap">${renderBodyCompositionChart(sorted)}</div>`;
  }
  const minW = Math.min(...sorted.map(e => kgToDisplay(e.kg)));
  const maxW = Math.max(...sorted.map(e => kgToDisplay(e.kg)));
  const points = sorted.map(e => ({
    val: kgToDisplay(e.kg),
    label: `${kgToDisplay(e.kg)}`,
    tooltip: `${formatShortDate(e.date)}: ${kgToDisplay(e.kg)} ${state.unit}`,
  }));

  return `
    <div class="chart-wrap">
      ${renderPointLineChart(points, 'var(--green)', maxW * 0.06)}
      ${chartDates(formatShortDate(sorted[0].date), `${minW}–${maxW} ${state.unit} · ${sorted.length} entries`, formatShortDate(lastOf(sorted).date))}
    </div>`;
}

// The best set of each day this lift was done, oldest first: highest estimated
// 1RM, or most reps when no weight was logged. Weight and reps stay from the
// same set. Days without the lift are not in the list at all.
function bestSetPerDay(logs) {
  const days = new Map();
  for (const log of logs) {
    const weight = log.weight_kg > 0 ? log.weight_kg : null;
    if (weight == null && log.reps == null) continue;
    const key = localDateKey(new Date(log.logged_at));
    const set = { key, date: log.logged_at, weight, reps: log.reps ?? null, e1rm: estimateOneRepMax(weight, log.reps) };
    const best = days.get(key);
    const better = !best || (set.e1rm ?? 0) > (best.e1rm ?? 0)
      || ((set.e1rm ?? 0) === (best.e1rm ?? 0) && (set.reps ?? 0) > (best.reps ?? 0));
    if (better) days.set(key, set);
  }
  return [...days.values()].sort((a, b) => a.key.localeCompare(b.key));
}

// Weight above, reps below, sharing the same dates. Two panels rather than two
// scales in one plot, where the lines seem to cross and dip for no reason.
function renderSetChart(sessions) {
  const RIGHT = CHART_W - 34;
  const xs = chartXs(sessions.map(s => s.key), CHART_LEFT + 6, RIGHT - 6);
  const weights = sessions.map(s => (s.weight == null ? null : Number(fmtWeight(s.weight))));
  const reps = sessions.map(s => s.reps);
  const has = (vals) => vals.some(v => v != null);
  const panels = [];
  if (has(weights)) {
    panels.push({ title: `Weight (${state.unit})`, vals: weights, color: 'var(--blue)', shape: 'circle', height: 74,
      range: axisRange(weights.filter(v => v != null), Math.max(...weights) * 0.1) });
  }
  if (has(reps)) {
    panels.push({ title: 'Reps', vals: reps, color: 'var(--orange)', shape: 'square', height: 50,
      range: axisRange(reps.filter(v => v != null), 6, true) });
  }

  let top = 22;
  const ys = sessions.map(() => []);
  const drawn = panels.map(p => {
    const { svg, yOf } = chartPanel({ xs, series: [p], range: p.range, top, height: p.height, right: RIGHT });
    p.vals.forEach((v, i) => { if (v != null) ys[i].push(yOf(v)); });
    const last = p.vals.lastIndexOf(lastOf(p.vals.filter(v => v != null)));
    const out = `<text x="${CHART_LEFT}" y="${top - 8}" class="chart-panel-title">${p.title}</text>${svg}
      <text x="${(xs[last] + 8).toFixed(1)}" y="${(yOf(p.vals[last]) + 3.5).toFixed(1)}" class="chart-end-label">${p.vals[last]}</text>`;
    top += p.height + 34;
    return out;
  }).join('');
  const H = top - 34 + 8;

  const hits = chartHits(xs, sessions.map((s, i) => ({
    attrs: { date: formatSessionDate(s.date), weight: weights[i], reps: s.reps, e1rm: s.e1rm == null ? null : Math.round(kgToDisplay(s.e1rm)), unit: state.unit },
    ys: ys[i],
  })), RIGHT, H);
  return `
    <svg viewBox="0 0 ${CHART_W} ${H}" class="progress-chart" role="img" aria-label="${panels.map(p => p.title).join(' and ')} of your best set on each day you did this lift">
      ${drawn}
      ${hits}
    </svg>`;
}

function renderExerciseProgressChart(exerciseName) {
  const sessions = bestSetPerDay(state.logs.filter(l => l.exercise_name === exerciseName)).slice(-12);
  if (sessions.length === 0) return '<div class="chart-empty">No weight or reps logged yet for this exercise.</div>';
  if (sessions.length === 1) {
    const { weight, reps } = sessions[0];
    const best = [weight == null ? '' : `${fmtWeight(weight)} ${state.unit}`, reps == null ? '' : `${reps} rep${reps === 1 ? '' : 's'}`].filter(Boolean).join(' × ');
    return `<div class="chart-empty">1 day logged so far. Best set: ${best}. Do this lift on another day to see a chart.</div>`;
  }

  // No 1RM to show for lifts logged without weight.
  const e1rms = sessions.map(s => s.e1rm).filter(v => v != null).map(kgToDisplay);
  const delta = e1rms.length ? Math.round(lastOf(e1rms) - e1rms[0]) : 0;
  const trendClass = delta > 0 ? 'up' : delta < 0 ? 'down' : '';
  const trendStr = e1rms.length < 2 ? '' : delta === 0 ? 'no change' : `${delta > 0 ? '▲' : '▼'} ${Math.abs(delta)} ${state.unit}`;

  return `
    <div class="chart-wrap">
      <div class="chart-caption">Best set each day you did this lift. Other days are left out.</div>
      ${renderSetChart(sessions)}
      ${chartDates(formatSessionDate(sessions[0].date), `${sessions.length} days logged`, formatSessionDate(lastOf(sessions).date))}
      ${e1rms.length ? `
      <div class="orm-row">
        <span class="orm-label">Est. 1RM</span>
        <span class="orm-right">
          <span class="orm-trend ${trendClass}">${trendStr}</span>
          <span class="orm-value">${Math.round(Math.max(...e1rms))} ${state.unit}</span>
        </span>
      </div>` : ''}
    </div>`;
}

function renderFeatureList() {
  return `<div class="feature-list" id="welcomeFeatureList">${APP_FEATURES.map(group => `
    <div class="feature-group">
      <div class="feature-group-label">${escapeHtml(group.section)}</div>
      ${group.items.map(item => `<div class="feature-item">• ${escapeHtml(item)}</div>`).join('')}
    </div>`).join('')}
  </div>`;
}

// ===== WELCOME CARD =====

function renderWelcomeCard() {
  if (!state.showWelcome) return '';
  if (state.onboardingStep > 0) return renderTourStep();
  return `
    <div class="overlay welcome-overlay">
      <div class="welcome-card">
        <div class="welcome-title">Just Lift</div>
        <div class="welcome-body">
          <p>Log your sets, follow a plan, and watch your lifts climb.</p>
          <p>No account. No internet. Your data stays on your device.</p>
        </div>
        <button class="welcome-features-btn${state.showWelcomeFeatures ? ' active' : ''}" data-action="toggle-welcome-features" aria-expanded="${state.showWelcomeFeatures ? 'true' : 'false'}" aria-controls="welcomeFeatureList">${state.showWelcomeFeatures ? 'Show less ↑' : 'Show full features ↓'}</button>
        ${state.showWelcomeFeatures ? renderFeatureList() : ''}
        <button class="welcome-btn" data-action="welcome-next">Take the tour →</button>
        <button class="welcome-skip-btn" data-action="dismiss-welcome">Skip — start lifting</button>
      </div>
    </div>`;
}

function renderTourStep() {
  const idx = state.onboardingStep - 1;
  const step = TOUR_STEPS[idx];
  if (!step) return '';
  const isLast = idx === TOUR_STEPS.length - 1;
  return `
    <div class="overlay welcome-overlay">
      <div class="welcome-card tour-card">
        <div class="tour-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${step.svg}</svg></div>
        <div class="tour-tab-label">${escapeHtml(step.tab)} tab</div>
        <div class="tour-title">${escapeHtml(step.title)}</div>
        <div class="welcome-body"><p>${escapeHtml(step.text)}</p></div>
        <div class="tour-dots">${TOUR_STEPS.map((_, i) => `<span class="tour-dot${i === idx ? ' active' : ''}"></span>`).join('')}</div>
        <div class="tour-nav">
          ${idx > 0 ? `<button class="tour-back-btn" data-action="welcome-back">Back</button>` : ''}
          <button class="welcome-btn tour-next-btn" data-action="${isLast ? 'dismiss-welcome' : 'welcome-next'}">${isLast ? 'Start lifting →' : 'Next →'}</button>
        </div>
        ${isLast ? '' : `<button class="welcome-skip-btn" data-action="dismiss-welcome">Skip tour</button>`}
      </div>
    </div>`;
}

// ===== RENDER =====

function restText(seconds) {
  return seconds === 0 ? 'no timer' : `${fmtRest(seconds)} rest`;
}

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
            ${isActiveWorkoutDay(day) ? 'Resume' : 'Start'}
          </button>
        </div>
      </div>
      <div class="exercise-rows">
        ${day.exercises.map((ex, i) => {
          const cat = ex.category ?? getCatalogCategory(ex.name);
          return `${supersetOpen(day.exercises, i)}<div class="ex-row">
            <div>
              <div class="ex-name">${escapeHtml(ex.name)}</div>
              <div class="ex-sub">${ex.sets} sets · ${fmtRepRange(ex)} reps${hasOwnRest(ex) ? ` · ${ownRestText(ex)}` : ''}</div>
            </div>
            <span class="ex-tag ${cat === 'Big' ? 'big' : 'small'}">${cat}</span>
          </div>${supersetClose(day.exercises, i)}`;
        }).join('')}
      </div>
      ${renderRestGuide(day)}
    </div>`;
}

function renderPlanRest(ex, dayIndex, exIndex) {
  const seconds = restFor(ex.name, null, ex.restSec);
  const button = (delta, label, sign, off) => `<button class="stepper-btn" data-action="plan-rest" data-day-index="${dayIndex}" data-ex-index="${exIndex}" data-delta="${delta}" aria-label="${label} rest for ${escapeHtml(ex.name)}" ${off ? 'disabled' : ''}>${sign}</button>`;
  return `
            <div class="plan-ex-rest">
              <span class="plan-sep">Rest</span>
              ${button(-REST_STEP, 'Shorter', '−', seconds <= 0)}
              <span class="stepper-value">${fmtRest(seconds)}</span>
              ${button(REST_STEP, 'Longer', '+', seconds >= REST_MAX)}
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
              <input class="plan-num-input" type="number" min="1" max="20" inputmode="numeric"
                     data-plan-day="${dayIndex}" data-plan-ex="${exIndex}" data-plan-field="sets"
                     value="${ex.sets}" />
              <span class="plan-sep">sets</span>
              <input class="plan-num-input" type="number" min="1" max="999" inputmode="numeric"
                     data-plan-day="${dayIndex}" data-plan-ex="${exIndex}" data-plan-field="repMin"
                     value="${ex.repMin}" />
              <span class="plan-sep">–</span>
              <input class="plan-num-input" type="number" min="1" max="999" inputmode="numeric"
                     data-plan-day="${dayIndex}" data-plan-ex="${exIndex}" data-plan-field="repMax"
                     value="${ex.repMax}" />
              <span class="plan-sep">reps</span>
              <button class="plan-ex-remove" data-action="remove-plan-ex"
                      data-day-index="${dayIndex}" data-ex-index="${exIndex}">✕</button>
            </div>
            ${renderPlanRest(ex, dayIndex, exIndex)}
          </div>${renderSupersetLink(day, dayIndex, exIndex)}
        `).join('')}
      </div>
      <button class="add-ex-btn" data-action="open-plan-picker" data-day-index="${dayIndex}">+ Add Exercise</button>
    </div>`;
}

function renderPlan(stats) {
  const editMode = state.planEditMode;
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

    ${!editMode ? `
      <div class="stats-row">
        <div class="stat-chip"><span class="stat-value ${stats.streak > 0 ? 'orange' : ''}">${stats.streak}</span><span class="stat-label">Streak</span></div>
        <div class="stat-chip"><span class="stat-value green">${stats.weekSessionDays}</span><span class="stat-label">This week</span></div>
        <div class="stat-chip"><span class="stat-value blue">${stats.totalSets}</span><span class="stat-label">Total sets</span></div>
        <div class="stat-chip"><span class="stat-value">${stats.uniqueExercises}</span><span class="stat-label">Exercises</span></div>
      </div>
      ${state.installEvent ? `
        <div class="install-banner">
          <span class="install-text">Add to home screen for the full app experience</span>
          <button class="install-action" data-action="install-app">Install</button>
        </div>` : ''}
    ` : ''}

    <div class="section-stack">
      ${editMode ? '' : renderWidgetCard()}
      ${state.plan.length === 0 && !editMode ? `
        <div class="empty-state">
          <div class="empty-icon">📋</div>
          <div class="empty-title">No training days yet</div>
          <div class="empty-text">Start from a ready-made plan. You can change anything later.</div>
          <div class="template-list">
            ${PLAN_TEMPLATES.map(t => `
              <button class="template-btn" data-action="use-template" data-template="${t.id}">
                <span class="template-name">${escapeHtml(t.name)}</span>
                <span class="template-sub">${escapeHtml(t.sub)}</span>
              </button>`).join('')}
          </div>
          <button class="plan-edit-btn" data-action="start-plan-edit">Or build your own</button>
        </div>` :
        state.plan.map((day, dayIndex) => editMode ? renderDayCardEdit(day, dayIndex) : renderDayCard(day)).join('')}
      ${editMode ? `
        <button class="add-day-btn" data-action="add-day">+ Add Day</button>
        <div class="paste-import-wrap">
          <button class="ghost-btn" data-action="toggle-paste-plan">${state.showPastePlan ? 'Cancel text import' : 'Import day from text'}</button>
          ${state.showPastePlan ? `
            <div class="paste-import-section">
              <div class="paste-import-hint">One exercise per line: <code>Exercise, sets, reps</code><br>Reps can be a range like <code>8-12</code>. Sets and reps are optional.</div>
              <textarea class="paste-textarea" data-field="pastePlanText" placeholder="Bench Press, 3, 8-12&#10;Squat, 5, 5&#10;Pull Up, 4, 6-10&#10;Lateral Raises, 3, 12-15">${escapeHtml(state.form.pastePlanText || '')}</textarea>
              <button class="primary-btn" data-action="import-plan-paste">Add as plan day</button>
            </div>` : ''}
        </div>` : ''}
    </div>`;
}

function setSummary(log) {
  const weight = log.weight_kg != null ? `${fmtWeight(log.weight_kg)} ${state.unit}` : '';
  const reps = log.reps != null ? (weight ? log.reps : `${log.reps} reps`) : '';
  return [weight, reps].filter(Boolean).join(' × ') || 'Done';
}

// Today's entries for an exercise, oldest first.
function setsToday(name) {
  const today = localDateKey();
  return state.logs.filter(l => l.exercise_name === name && localDateKey(new Date(l.logged_at)) === today).reverse();
}

// One box per set: the logged ones (tap to edit) and, in a workout, the ones to come.
function renderSets() {
  const ex = targetWorkoutExercise();
  const logs = ex ? state.logs.filter(l => ex.logIds.includes(l.id)).reverse() : setsToday(state.form.exerciseName);
  if (state.editingLogId || (!ex && logs.length === 0)) return '';
  const records = personalRecordIds();
  let done = 0;
  const boxes = logs.map((l) => {
    const from = done + 1;
    done += l.set_count || 1;
    const drop = l.drop_weight_kg != null || l.drop_reps != null;
    return `<button class="set-box done" data-action="edit-log" data-id="${escapeHtml(l.id)}">
      <span class="set-box-label">${done > from ? `Sets ${from}–${done}` : `Set ${from}`} ✓${records.has(l.id) ? ' <b>PR</b>' : ''}${drop ? ' + drop' : ''}</span>
      <span class="set-box-value">${setSummary(l)}</span>
    </button>`;
  });
  for (let n = done + 1; ex && n <= ex.sets; n++) {
    boxes.push(`<div class="set-box${n === done + 1 ? ' now' : ''}"><span class="set-box-label">Set ${n}</span><span class="set-box-value">${n === done + 1 ? 'Now' : '–'}</span></div>`);
  }
  // In a workout, explain the boxes only until a first workout has been done.
  const firstTime = ex && state.logs.every(l => state.workout.exercises.some(e => e.logIds.includes(l.id)));
  const hint = !ex ? 'Logged today. Tap a set to change it.'
    : !firstTime ? '' : logs.length ? 'Tap a logged set to change it.' : state.logs.length ? '' : 'Each press of the button logs one set.';
  return `
    <div>
      ${hint ? `<div class="set-hint">${hint}</div>` : ''}
      <div class="set-strip">${boxes.join('')}</div>
    </div>`;
}

// What to aim for: the planned reps in a workout, otherwise the best set so far.
function renderBestSet(comparison) {
  const best = comparison?.best;
  return `<div><div class="perf-label">Best set</div><div class="perf-value ${best ? 'pr-color' : ''}">${best ? `${fmtWeight(best.weight_kg)} ${state.unit} × ${best.reps ?? 1} reps` : '–'}</div></div>`;
}

// One line in a workout: last time (not this workout), the goal, and links that open the details.
function renderGoal() {
  const ex = targetWorkoutExercise();
  const last = earlierLogs(ex.name)[0];
  const reps = fmtRepRange(ex);
  return `
      <div class="log-goal">
        <div class="goal-line">${last ? `<span>Last: <b>${setSummary(last)}</b></span>` : ''}<span>Goal: <b>${reps} reps</b></span></div>
        ${renderSuggestion()}
        ${renderWarmups()}
      </div>`;
}

// The button says exactly what a press will do.
function saveLabel() {
  if (state.editingLogId) return 'Save changes';
  const ex = targetWorkoutExercise();
  if (ex) {
    const next = workoutSetsDone(ex) + 1;
    return next > ex.sets ? `Log extra set ${next}` : `Log set ${next} of ${ex.sets}`;
  }
  if (state.workout) return 'Log 1 set';
  const sets = state.form.setCount.trim() ? Number(state.form.setCount) : 1;
  if (!Number.isInteger(sets) || sets < 1 || sets > 20) return 'Log sets';
  return `Log ${sets} set${sets === 1 ? '' : 's'}`;
}

// Hidden for sets of a running workout, except an older entry that holds several.
function showSetsInput() {
  if (!state.workout) return true;
  const entry = state.logs.find(l => l.id === state.editingLogId);
  return !!entry && (entry.set_count > 1 || !state.workout.exercises.some(ex => ex.logIds.includes(entry.id)));
}

// Drop set and notes, closed unless wanted.
function renderMore() {
  const { moreOpen, dropWeightKg, dropReps, note } = state.form;
  const restRow = renderRestRow();
  const rest = restRow && `Rest ${fmtRest(restFor(state.form.exerciseName, currentRestEdit().setNumber))}`;
  const filled = !moreOpen && [dropWeightKg, dropReps, note].some(v => v.trim());
  return `
        <button class="more-toggle" data-action="toggle-more" aria-expanded="${moreOpen}">
          <span>${rest ? `${rest}, drop set, note` : 'Drop set or note'}${filled ? ' (added)' : ''}</span><svg class="more-chevron${moreOpen ? ' open' : ''}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        ${moreOpen ? `${restRow}
        <div class="more-hint">Drop set: lower the weight and keep going without resting. Logged as part of this set.</div>
        <div class="input-row"><span class="input-row-label">Lower weight</span><input class="input-field" data-field="dropWeightKg" aria-label="Drop set weight in ${state.unit}" value="${escapeHtml(dropWeightKg)}" inputmode="decimal" placeholder="${state.unit}, e.g. ${state.unit === 'lb' ? '165' : '75'}" /></div>
        <div class="input-row"><span class="input-row-label">Reps at that weight</span><input class="input-field" data-field="dropReps" aria-label="Drop set reps" value="${escapeHtml(dropReps)}" inputmode="numeric" placeholder="e.g. 12" /></div>
        <div class="input-row"><span class="input-row-label">Note</span><input class="input-field" data-field="note" aria-label="Note" value="${escapeHtml(note)}" placeholder="Optional" maxlength="500" /></div>` : ''}`;
}

function renderLog(comparison) {
  // Nothing to choose from when the only suggestion is the exercise already chosen.
  const suggestions = getSuggestions().filter((item, i, all) => all.length > 1 || item.name !== state.form.exerciseName);
  const isEditing = !!state.editingLogId;
  const inWorkout = !!state.workout && !isEditing;
  // The workout card already names the exercise; repeat it only when off-plan.
  const showPicker = !inWorkout || state.form.exerciseName !== state.workout.exercises[state.workout.index].name;
  const lastStr = comparison?.latest ? fmtSet(comparison.latest.weight_kg, comparison.latest.reps) : 'No history yet';
  // The boxes show today's sets, which leaves room for the Log button above the timer.
  const loggedToday = !isEditing && setsToday(state.form.exerciseName).length > 0;
  return `
    ${inWorkout ? '' : `<div class="page-header">
      <div class="page-title">${isEditing ? 'Edit Set' : 'Log Set'}</div>
    </div>`}
    <div class="log-stack${inWorkout ? ' in-workout' : ''}">
      ${inWorkout ? renderWorkoutCard() : ''}
      ${showPicker ? `<button class="exercise-picker-btn" data-action="open-picker">
        <div class="picker-btn-inner">
          <div class="picker-btn-kicker">Exercise</div>
          <div class="picker-btn-value ${state.form.exerciseName ? '' : 'empty'}">${escapeHtml(state.form.exerciseName || 'Select exercise')}</div>
        </div>
        <svg class="picker-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      </button>` : ''}
      ${inWorkout || loggedToday || suggestions.length === 0 ? '' : `<div class="chips-scroll">
        ${suggestions.map((item) => `
          <button class="chip-btn ${state.form.exerciseName === item.name ? 'selected' : ''}" data-action="pick-suggestion" data-name="${escapeHtml(item.name)}">${escapeHtml(item.name)}</button>
        `).join('')}
      </div>`}
      ${targetWorkoutExercise() ? renderGoal() : comparison && !loggedToday ? `
        <div class="perf-card">
          <div><div class="perf-label">Last logged</div><div class="perf-value">${escapeHtml(lastStr)}</div></div>
          ${renderBestSet(comparison)}
        </div>` : ''}
      ${renderSets()}
      <div class="input-card">
        <div class="input-row">
          <span class="input-row-label">Weight</span>
          <input class="input-field" data-field="weightKg" aria-label="Weight" value="${escapeHtml(state.form.weightKg)}" inputmode="decimal" placeholder="${getEquipment(state.form.exerciseName) === 'Bodyweight' ? 'Optional' : `e.g. ${state.unit === 'lb' ? '225' : '100'}`}" />
          <div class="unit-switch" role="group" aria-label="Weight unit">
            <button class="unit-switch-btn${state.unit === 'kg' ? ' active' : ''}" data-action="set-unit" data-unit="kg" aria-pressed="${state.unit === 'kg'}">kg</button>
            <button class="unit-switch-btn${state.unit === 'lb' ? ' active' : ''}" data-action="set-unit" data-unit="lb" aria-pressed="${state.unit === 'lb'}">lb</button>
          </div>
        </div>
        <div class="input-row"><span class="input-row-label">Reps</span><input class="input-field" data-field="reps" aria-label="Reps" value="${escapeHtml(state.form.reps)}" inputmode="numeric" placeholder="e.g. 8" /></div>
        ${showSetsInput() ? `<div class="input-row"><span class="input-row-label">Sets</span><input class="input-field" data-field="setCount" aria-label="Sets" value="${escapeHtml(state.form.setCount)}" inputmode="numeric" placeholder="1" /></div>` : ''}
        ${renderRirRow()}
        ${renderMore()}
      </div>
      <button class="save-btn" data-action="save-log">${saveLabel()}</button>
      ${inWorkout && showPicker ? `<button class="ghost-btn" data-action="workout-goto" data-index="${state.workout.index}">Back to ${escapeHtml(state.workout.exercises[state.workout.index].name)}</button>` : ''}
      ${isEditing ? `<div class="edit-actions">
        <button class="ghost-btn" data-action="cancel-edit">Cancel</button>
        <button class="ghost-btn danger" data-action="delete-log" data-id="${escapeHtml(state.editingLogId)}">Delete</button>
      </div>` : ''}
      ${state.undoEntry ? `<div class="undo-toast"><span>Set deleted</span><button class="undo-btn" data-action="undo-delete">Undo</button></div>` : ''}
    </div>`;
}

function renderHistory(stats) {
  const sessions = getGroupedSessions();
  const records = personalRecordIds();
  return `
    <div class="page-header">
      <div class="page-title">History</div>
      ${stats.personalBest ? `<div class="page-subtitle">Top lift: ${escapeHtml(stats.personalBest.exercise_name)} ${fmtWeight(stats.personalBest.weight_kg)} ${state.unit}</div>` : ''}
    </div>
    <div class="history-actions">
      <button class="ghost-btn${state.showExportMenu ? ' active' : ''}" data-action="toggle-export-menu">Export ${state.showExportMenu ? '▴' : '▾'}</button>
      <button class="ghost-btn" data-action="import-json">Import backup</button>
    </div>
    ${state.showExportMenu ? `
      <div class="export-menu">
        <button class="export-option" data-action="export-txt">
          <span class="export-option-title">Plain text (.txt)</span>
          <span class="export-option-sub">Readable — re-importable via "Import from text"</span>
        </button>
        <button class="export-option" data-action="export-json">
          <span class="export-option-title">JSON (.json)</span>
          <span class="export-option-sub">Complete backup — restore via "Import backup"</span>
        </button>
      </div>` : ''}
    <div class="backup-hint">Only files exported from this app can be imported back in.</div>
    <div class="paste-import-wrap">
      <button class="ghost-btn" data-action="toggle-paste-import">${state.showPasteImport ? 'Cancel text import' : 'Import from text'}</button>
      ${state.showPasteImport ? `
        <div class="paste-import-section">
          <div class="paste-import-hint">One entry per line: <code>Exercise, weight kg, reps, sets, DD/MM/YYYY</code><br>Weight, reps, sets, and date are optional. Lines starting with # are ignored.</div>
          <textarea class="paste-textarea" data-field="pasteText" placeholder="Bench Press, 80, 8, 3, 15/04/2025&#10;Squat, 100, 5, 5, 15/04/2025&#10;Pull Up, , 10, 4, today">${escapeHtml(state.form.pasteText || '')}</textarea>
          <button class="primary-btn" data-action="import-paste">Import entries</button>
        </div>` : ''}
    </div>
    <div class="storage-bar">
      <span class="storage-dot ${state.storageReady ? 'green' : 'orange'}"></span>
      ${state.loading ? 'Loading…' : state.storageReady ? 'Saved on this device' : 'Limited storage — export a backup'}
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
              <div class="session-head-right">
                ${(() => { const mins = getSessionDuration(session.entries); return mins ? `<span class="session-volume-label">${mins} min</span>` : ''; })()}
                ${session.totalVolume > 0 ? `<span class="session-volume-label">${Math.round(kgToDisplay(session.totalVolume)).toLocaleString()} ${state.unit}</span>` : ''}
                <button class="session-plan-btn" data-action="save-session-as-plan" data-datekey="${escapeHtml(session.dateKey)}" title="Save as plan day">+ Plan</button>
              </div>
            </div>
            <div class="session-entries">
              ${(() => {
                const exMap = new Map();
                for (const entry of session.entries) {
                  if (!exMap.has(entry.exercise_name)) exMap.set(entry.exercise_name, []);
                  exMap.get(entry.exercise_name).push(entry);
                }
                return [...exMap.entries()].map(([exName, entries]) => {
                  const totalSets = entries.reduce((s, e) => s + (e.set_count || 1), 0);
                  return `
                  <div class="hist-exercise-group">
                    <div class="hist-exercise-header">
                      <button class="hist-name-btn" data-action="show-progress" data-name="${escapeHtml(exName)}">${escapeHtml(exName)}</button>
                      <span class="hist-ex-summary">${totalSets} set${totalSets === 1 ? '' : 's'}</span>
                    </div>
                    ${entries.map((entry) => `
                      <div class="hist-set-row">
                        <div class="hist-set-left">
                          <span class="hist-set-stats">${fmtSet(entry.weight_kg, entry.reps)}${entry.set_count > 1 ? ` × ${entry.set_count} sets` : ''}</span>
                        </div>
                        <div class="hist-right">
                          ${records.has(entry.id) ? `<span class="pr-badge">PR</span>` : ''}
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
                        ${[
                          entry.drop_weight_kg != null || entry.drop_reps != null ? `Drop set: ${fmtSet(entry.drop_weight_kg, entry.drop_reps)}` : '',
                          entry.rir != null ? fmtRir(entry.rir) : '',
                        ].filter(Boolean).join(' · ').replace(/.+/, '<div class="hist-detail">$&</div>')}
                        ${entry.note ? `<div class="hist-note">${escapeHtml(entry.note)}</div>` : ''}
                      </div>`).join('')}
                  </div>`;
                }).join('');
              })()}
            </div>
          </div>`).join('')}
      </div>`}`;
}

function renderPickerItem(item) {
  if (item.custom) {
    return `
      <div class="sheet-item-row">
        <button class="sheet-item" data-action="pick-exercise" data-name="${escapeHtml(item.name)}">
          <div><span class="sheet-item-name">${escapeHtml(item.name)}</span><span class="sheet-item-meta">${escapeHtml(item.equipment)}</span></div>
          <span class="sheet-item-tag">${escapeHtml(item.category)}</span>
        </button>
        <button class="delete-custom-btn" data-action="delete-custom-exercise" data-name="${escapeHtml(item.name)}" title="Delete">✕</button>
      </div>`;
  }
  return `
    <button class="sheet-item" data-action="pick-exercise" data-name="${escapeHtml(item.name)}">
      <div><span class="sheet-item-name">${escapeHtml(item.name)}</span><span class="sheet-item-meta">${escapeHtml(item.equipment)}</span></div>
      <span class="sheet-item-tag">${escapeHtml(item.category)}</span>
    </button>`;
}

function renderCreateExerciseForm() {
  const BODY_PARTS = ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Legs', 'Core', 'Other'];
  return `
    <div class="create-ex-form">
      <input class="sheet-search" style="margin:0.75rem 1.1rem 0;" data-field="customName"
             value="${escapeHtml(state.form.customName)}" placeholder="Exercise name…" id="customNameInput" />
      <div class="create-ex-label">Muscle Group</div>
      <div class="body-part-grid">
        ${BODY_PARTS.map(part => `
          <button class="body-part-btn${state.form.customBodyPart === part ? ' active' : ''}"
                  data-action="set-body-part" data-part="${escapeHtml(part)}">${escapeHtml(part)}</button>`).join('')}
      </div>
      <div class="create-ex-label">Type</div>
      <div class="category-toggle">
        <button class="cat-btn${state.form.customCategory === 'Big' ? ' active' : ''}"
                data-action="set-custom-category" data-cat="Big">Big (Compound)</button>
        <button class="cat-btn${state.form.customCategory === 'Small' ? ' active' : ''}"
                data-action="set-custom-category" data-cat="Small">Small (Isolation)</button>
      </div>
      <div style="padding:0.75rem 1.1rem;">
        <button class="save-btn" data-action="save-custom-exercise">Save Exercise</button>
      </div>
    </div>`;
}

function renderPicker() {
  const title = state.pickerMode === 'plan' && state.pickerTargetDay !== null
    ? `Add to Day ${state.plan[state.pickerTargetDay]?.dayNumber ?? ''}`
    : 'Choose Exercise';
  return `
    <div class="overlay" ${state.pickerOpen ? '' : 'hidden'}>
      <div class="picker-sheet">
        <div class="sheet-handle"><div class="sheet-handle-bar"></div></div>
        <div class="sheet-header">
          <span class="sheet-title">${state.pickerCreating ? 'Create Exercise' : escapeHtml(title)}</span>
          <button class="sheet-close" data-action="${state.pickerCreating ? 'cancel-create-exercise' : 'close-picker'}">✕</button>
        </div>
        ${state.pickerCreating ? renderCreateExerciseForm() : `
          <input class="sheet-search" id="pickerSearch" data-field="search" value="${escapeHtml(state.form.search)}" placeholder="Search…" />
          <div class="sheet-list">
            ${getFilteredCatalog().map(renderPickerItem).join('')}
            <button class="sheet-create-btn" data-action="open-create-exercise">+ Create custom exercise</button>
          </div>`}
      </div>
    </div>`;
}

function renderStatsExerciseResults() {
  const searchTerm = state.form.statsSearch.trim().toLowerCase();
  if (!searchTerm) return `<div class="chart-empty">Search for an exercise to see your progress.</div>`;
  const results = catalog.filter(c => c.name.toLowerCase().includes(searchTerm)).slice(0, 8);
  if (results.length === 0) return `<div class="chart-empty">No exercises found.</div>`;
  return `<div class="stats-exercise-list">
    ${results.map(item => `
      <button class="sheet-item" data-action="pick-stats-exercise" data-name="${escapeHtml(item.name)}">
        <div><span class="sheet-item-name">${escapeHtml(item.name)}</span><span class="sheet-item-meta">${escapeHtml(item.equipment)}</span></div>
        <span class="sheet-item-tag">${escapeHtml(item.category)}</span>
      </button>`).join('')}
  </div>`;
}

function renderRestSetting(kind, label) {
  const value = state.rest[kind];
  return `
    <div class="rest-setting">
      <span class="rest-setting-label">${label}</span>
      <div class="stepper">
        <button class="stepper-btn" data-action="adjust-rest" data-kind="${kind}" data-delta="-${REST_STEP}" aria-label="Shorter rest for ${label}" ${value <= 0 ? 'disabled' : ''}>−</button>
        <span class="stepper-value" id="rest-${kind}" aria-live="polite">${fmtRest(value)}</span>
        <button class="stepper-btn" data-action="adjust-rest" data-kind="${kind}" data-delta="${REST_STEP}" aria-label="Longer rest for ${label}" ${value >= REST_MAX ? 'disabled' : ''}>+</button>
      </div>
    </div>`;
}

function renderAlertSetting() {
  const { supported, display, exact } = state.alerts;
  if (!supported) return '';
  const row = (text, action, button) => `
    <div class="rest-setting">
      <span class="rest-setting-label">${text}</span>
      ${button ? `<button class="start-btn" data-action="${action}">${button}</button>` : ''}
    </div>`;
  if (!display) return row('Alert when the screen is off', 'enable-alerts', 'Turn on');
  if (!exact) return row('Screen-off alerts are on, but Android may delay them', 'enable-exact-alerts', 'Fix timing');
  return row('Screen-off alerts are on');
}

// Optional extras under the weight box, closed unless the user opens them.
function renderBodyExtras(todayEntry) {
  const open = bodyExtrasOpen();
  const toggle = `<button class="body-extras-toggle" data-action="toggle-body-extras" aria-expanded="${open}">${open ? 'Hide body fat and muscle' : 'Add body fat or muscle'}</button>`;
  if (!open) return toggle;
  const field = (name, label, unit, today) => `
    <label class="body-extra">
      <span>${label} (${unit})</span>
      <input class="weight-input" data-field="${name}" value="${escapeHtml(state.form[name])}" inputmode="decimal"
             placeholder="${today == null ? 'Optional' : `Today: ${today}`}" />
    </label>`;
  return `
    <div class="body-extras">
      ${field('bodyFatPct', 'Body fat', '%', todayEntry?.fatPct)}
      ${field('bodyMuscle', 'Muscle', state.unit, todayEntry?.muscleKg == null ? null : fmtWeight(todayEntry.muscleKg))}
    </div>
    ${toggle}`;
}

function renderBodyEntryExtras(entry) {
  const parts = [];
  if (entry.fatPct != null) parts.push(`${entry.fatPct}% fat`);
  if (entry.muscleKg != null) parts.push(`${fmtWeight(entry.muscleKg)} ${state.unit} muscle`);
  return parts.length ? `<span class="weight-entry-extras">${escapeHtml(parts.join(' · '))}</span>` : '';
}

function renderStats() {
  const entries = state.bodyWeightLogs;
  const todayStr = localDateKey();
  const todayEntry = entries.find(e => e.date === todayStr);
  const recent = entries.slice(0, 5);
  const selected = state.statsProgressExercise;

  return `
    <div class="page-header stats-header">
      <div class="page-title">Stats</div>
      <button class="settings-btn" data-action="go-to-settings" aria-label="Go to settings">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.8 1.17V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 7.2 19.7l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.3 7.2l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 2.8 1.17l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.8 10H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
      </button>
    </div>
    <div class="stats-sections">
      <div class="stats-section-block">
        <div class="stats-section-label">Workouts per Week</div>
        <div class="day-card">
          <div style="padding: 1rem 1.1rem 0.85rem;">
            ${renderWorkoutsPerWeekChart()}
          </div>
        </div>
      </div>

      <div class="stats-section-block">
        <div class="stats-section-label">Exercise Progress</div>
        <div class="day-card">
          <div style="padding: 1rem 1.1rem 0.85rem;">
            ${selected ? `
              <div class="progress-ex-header">
                <span class="progress-ex-name">${escapeHtml(selected)}</span>
                <button class="ghost-btn" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;" data-action="clear-stats-exercise">Change</button>
              </div>
              ${renderExerciseProgressChart(selected)}
            ` : `
              <input class="sheet-search" id="statsSearch" data-field="statsSearch"
                     value="${escapeHtml(state.form.statsSearch)}"
                     placeholder="Search exercise…"
                     style="margin: 0 0 0.6rem;" />
              <div id="statsExerciseResults">
                ${renderStatsExerciseResults()}
              </div>
            `}
          </div>
        </div>
      </div>

      <div class="stats-section-block">
        <div class="stats-section-label">Body Weight</div>
        <div class="day-card">
          <div style="padding: 1rem 1.1rem 0.85rem;">
            <div class="weight-form">
              <input class="weight-input" data-field="bodyWeightKg"
                     value="${escapeHtml(state.form.bodyWeightKg)}"
                     inputmode="decimal"
                     placeholder="${todayEntry ? `Today: ${fmtWeight(todayEntry.kg)} ${state.unit} — update` : `Enter weight in ${state.unit}`}" />
              <button class="weight-log-btn" data-action="log-body-weight">Log</button>
            </div>
            ${renderBodyExtras(todayEntry)}
            ${entries.length >= 2 ? renderBodyWeightChart(entries.slice(0, 30).reverse()) : ''}
            ${entries.length > 0 ? `
              <div class="weight-entries-list">
                ${recent.map(e => `
                  <div class="weight-entry-row">
                    <span class="weight-entry-date">${escapeHtml(formatShortDate(e.date))}${e.date === todayStr ? ' · Today' : ''}${renderBodyEntryExtras(e)}</span>
                    <span class="weight-entry-kg">${fmtWeight(e.kg)} ${state.unit}</span>
                    <button class="icon-btn delete" data-action="delete-body-weight" data-date="${escapeHtml(e.date)}" title="Delete">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                    </button>
                  </div>`).join('')}
              </div>` : `<div class="chart-empty">No weight logged yet — enter your weight above.</div>`}
          </div>
        </div>
      </div>

      <div class="stats-section-block">
        <div class="stats-section-label">Plate Calculator</div>
        <div class="day-card">
          <div style="padding: 1rem 1.1rem 0.85rem;">
            <div class="plate-calc-row">
              <input class="input-field plate-weight-input" data-field="plateWeight" id="plateWeightInput"
                     value="${escapeHtml(state.form.plateWeight)}" inputmode="decimal" placeholder="Target weight ${state.unit}" />
              <div class="bar-btns">
                ${BAR_OPTIONS[state.unit].map(w => `<button class="bar-btn${state.form.barWeight === w ? ' active' : ''}" data-action="set-bar-weight" data-weight="${w}">${w}${state.unit} bar</button>`).join('')}
              </div>
            </div>
            <div id="plateResult">${renderPlateResult()}</div>
          </div>
        </div>
      </div>

      <div class="stats-section-block" id="settings">
        <div class="stats-section-label">Settings</div>
        <div class="day-card rest-settings">
          <div class="rest-setting">
            <span class="rest-setting-label">Units</span>
            <div class="unit-switch" role="group" aria-label="Units">
              <button class="unit-switch-btn${state.unit === 'kg' ? ' active' : ''}" data-action="set-unit" data-unit="kg" aria-pressed="${state.unit === 'kg'}">kg</button>
              <button class="unit-switch-btn${state.unit === 'lb' ? ' active' : ''}" data-action="set-unit" data-unit="lb" aria-pressed="${state.unit === 'lb'}">lb</button>
            </div>
          </div>
          ${renderRestSetting('big', 'Rest, big lifts')}
          ${renderRestSetting('small', 'Rest, accessories')}
          ${renderAlertSetting()}
          ${renderRirSetting()}
          ${renderWidgetSetting()}
        </div>
      </div>

      <div class="stats-section-block">
        <div class="stats-section-label">Help</div>
        <button class="ghost-btn" data-action="replay-tutorial">Replay app tour</button>
        <a class="ghost-btn help-link" href="https://adamnix.com/privacy" target="_blank" rel="noopener">Privacy policy</a>
      </div>
      ${state.appVersion ? `<div class="app-version">Just Lift ${escapeHtml(state.appVersion)}</div>` : ''}
    </div>`;
}

// render() replaces the whole DOM, including when a toast times out. Put focus and
// the caret back so the keyboard doesn't close while the user is typing.
function captureFocus() {
  const el = document.activeElement;
  if (!el || !app.contains(el) || !el.matches('input, textarea')) return null;
  const { field, planDay, planEx, planField } = el.dataset;
  const selector = field
    ? `[data-field="${field}"]`
    : `[data-plan-day="${planDay}"][data-plan-field="${planField}"]${planEx !== undefined ? `[data-plan-ex="${planEx}"]` : ''}`;
  return { selector, start: el.selectionStart, end: el.selectionEnd };
}

function restoreFocus(focus) {
  const el = focus && app.querySelector(focus.selector);
  if (!el) return;
  el.focus({ preventScroll: true });
  if (focus.start != null) el.setSelectionRange(focus.start, focus.end);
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
  } else if (state.activeTab === TAB.stats) {
    tabContent = renderStats();
  }
  const focus = captureFocus();
  const notice = state.errorMessage
    ? `<div class="app-toast app-toast--error${state.activeTab === TAB.log ? '' : ' app-toast--low'}" role="alert">${escapeHtml(state.errorMessage)}</div>`
    : state.toastMessage ? `<div class="app-toast${state.activeTab === TAB.log ? '' : ' app-toast--low'}" role="status">${escapeHtml(state.toastMessage)}</div>` : '';
  app.innerHTML = tabContent + renderPicker() + renderWelcomeCard() + notice;
  restoreFocus(focus);
  // Keep the current set in view when there are more than fit.
  const strip = app.querySelector('.set-strip');
  const box = strip && (strip.querySelector('.now') || strip.lastElementChild);
  if (box) strip.scrollLeft = box.offsetLeft + box.offsetWidth - strip.clientWidth;
  // Same for the exercise in the workout slider.
  const steps = app.querySelector('.workout-steps');
  const current = steps?.querySelector('.current');
  // Start of a superset: show its label too.
  const step = current?.previousElementSibling?.className === 'superset-tag' ? current.parentElement : current;
  if (step) steps.scrollLeft += step.getBoundingClientRect().left - steps.getBoundingClientRect().left - 24;
  updateBottomNav();
  updateTimerBar();
  // A moment later, so it never slows down a tap. Leaving the app also updates it.
  clearTimeout(widgetTimer);
  widgetTimer = setTimeout(updateWidget, 300);
}

// ===== EVENT HANDLERS =====

// Android WebView sometimes ignores CSS user-select:none for native long-press selection.
// Preventing selectstart and contextmenu here ensures no text selection popup appears on
// non-editable elements even on devices where the CSS hint is ignored.
const EDITABLE = 'input, textarea, [contenteditable="true"]';
document.addEventListener('selectstart', (e) => {
  if (!e.target.closest(EDITABLE)) e.preventDefault();
});
document.addEventListener('contextmenu', (e) => {
  if (!e.target.closest(EDITABLE)) e.preventDefault();
});

document.addEventListener('input', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;

  if (target.dataset.planDay !== undefined) {
    const dayIndex = Number(target.dataset.planDay);
    const field = target.dataset.planField;
    if (target.dataset.planEx !== undefined) {
      const exIndex = Number(target.dataset.planEx);
      // The same limits as in a backup, or the plan would not come back the same.
      const max = field === 'sets' ? 20 : 999;
      if (Number(target.value) > max) target.value = max;
      state.plan[dayIndex].exercises[exIndex][field] = Math.max(1, Math.floor(Number(target.value)) || 1);
    } else {
      state.plan[dayIndex][field] = target.value;
    }
    return;
  }

  const field = target.dataset.field;
  if (!field) return;
  state.form[field] = target.value;

  if (field === 'setCount') {
    const btn = document.querySelector('.save-btn');
    if (btn) btn.textContent = saveLabel();
  }

  if (field === 'search' && state.pickerOpen) {
    const list = document.querySelector('.sheet-list');
    if (list) {
      list.innerHTML = getFilteredCatalog().map(renderPickerItem).join('') +
        '<button class="sheet-create-btn" data-action="open-create-exercise">+ Create custom exercise</button>';
    }
  }

  if (field === 'weightKg') updateWarmups();
  if (field === 'statsSearch' && state.activeTab === TAB.stats && !state.statsProgressExercise) {
    const container = document.getElementById('statsExerciseResults');
    if (container) container.innerHTML = renderStatsExerciseResults();
  }
  if (field === 'plateWeight' && state.activeTab === TAB.stats) {
    const container = document.getElementById('plateResult');
    if (container) container.innerHTML = renderPlateResult();
  }
});

// Tap-to-inspect popover for chart nodes (touch has no hover, so <title> is useless).
function hideChartTips() {
  document.querySelectorAll('.chart-tip.visible').forEach(t => t.classList.remove('visible'));
  document.querySelectorAll('.chart-hit.active').forEach(c => c.classList.remove('active'));
}

function showChartPoint(hit) {
  const wrap = hit.closest('.chart-wrap');
  if (!wrap) return;
  hideChartTips();

  let tip = wrap.querySelector('.chart-tip');
  if (!tip) { tip = document.createElement('div'); tip.className = 'chart-tip'; wrap.appendChild(tip); }

  const d = hit.dataset;
  const stats = [];
  if (d.weight) stats.push(`<b>${d.weight}</b> ${d.unit}`);
  if (d.reps) stats.push(`<b>${d.reps}</b> reps`);
  if (d.e1rm) stats.push(`~${d.e1rm} ${d.unit} 1RM`);
  if (d.fat) stats.push(`<b>${d.fat}</b> ${d.unit} fat (${d.fatpct}%)`);
  if (d.muscle) stats.push(`<b>${d.muscle}</b> ${d.unit} muscle`);
  tip.innerHTML = `<div class="chart-tip-date">${d.date}</div><div class="chart-tip-stats">${stats.join(' · ')}</div>`;

  const cRect = (hit.querySelector('.chart-ring') || hit).getBoundingClientRect();
  const wRect = wrap.getBoundingClientRect();
  const half = tip.offsetWidth / 2;
  const cx = Math.max(half, Math.min(wRect.width - half, cRect.left + cRect.width / 2 - wRect.left));
  const topY = cRect.top - wRect.top;
  tip.style.left = `${cx}px`;
  if (topY < 52) { // not enough room above the node — flip below it
    tip.style.top = `${cRect.bottom - wRect.top}px`;
    tip.classList.add('below');
  } else {
    tip.style.top = `${topY}px`;
    tip.classList.remove('below');
  }
  tip.classList.add('visible');
  hit.classList.add('active');
}

document.addEventListener('click', (event) => {
  const chartHit = event.target.closest('.chart-hit');
  if (chartHit) { showChartPoint(chartHit); return; }
  hideChartTips(); // tap anywhere else dismisses an open popover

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
    state.pickerCreating = false; state.form.customName = '';
    render(); return;
  }
  if (action === 'open-create-exercise') {
    state.pickerCreating = true; state.form.customName = '';
    render(); document.getElementById('customNameInput')?.focus(); return;
  }
  if (action === 'cancel-create-exercise') {
    state.pickerCreating = false; state.form.customName = ''; render(); return;
  }
  if (action === 'save-custom-exercise') { addCustomExercise(); return; }
  if (action === 'delete-custom-exercise') { deleteCustomExercise(target.dataset.name); return; }
  if (action === 'set-body-part') {
    state.form.customBodyPart = target.dataset.part;
    document.querySelectorAll('.body-part-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.part === state.form.customBodyPart);
    });
    return;
  }
  if (action === 'set-custom-category') {
    state.form.customCategory = target.dataset.cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cat === state.form.customCategory);
    });
    return;
  }
  if (action === 'pick-exercise' || action === 'pick-suggestion') {
    const name = target.dataset.name || '';
    if (state.pickerMode === 'plan' && state.pickerTargetDay !== null) {
      addExerciseToPlanDay(state.pickerTargetDay, name);
    } else {
      // Another exercise must not inherit the weight and reps of the last one.
      // Picking the one already on screen leaves what was typed alone.
      const other = !state.editingLogId && state.form.exerciseName !== name;
      if (other && state.form.exerciseName) resetLogForm(false);
      state.form.exerciseName = name; state.pickerOpen = false; state.form.search = '';
      if (other && state.workout && workoutIndexFor(name) >= 0) goToWorkoutExercise(workoutIndexFor(name));
      render();
    }
    return;
  }
  if (action === 'start-day') { startWorkout(Number(target.dataset.day)); return; }
  if (action === 'workout-goto') {
    const index = Number(target.dataset.index);
    // The one already on screen: keep what was typed.
    if (index !== state.workout.index || !shownWorkoutExercise()) { goToWorkoutExercise(index); render(); }
    return;
  }
  if (action === 'toggle-why') { state.whyOpen = !state.whyOpen; render(); return; }
  if (action === 'toggle-warmups') { toggleWarmups(); return; }
  if (action === 'tick-warmup') { tickWarmup(Number(target.dataset.reps)); return; }
  if (action === 'finish-workout') { endWorkoutEarly(); return; }
  if (action === 'use-template') { applyPlanTemplate(target.dataset.template); return; }
  if (action === 'adjust-rest') { adjustRestTime(target.dataset.kind, Number(target.dataset.delta)); return; }
  if (action === 'log-rest') { changeLogRest(Number(target.dataset.delta)); return; }
  if (action === 'rest-scope') { changeLogRest(0, target.dataset.scope); return; }
  if (action === 'plan-rest') { adjustPlanRest(Number(target.dataset.dayIndex), Number(target.dataset.exIndex), Number(target.dataset.delta)); return; }
  if (action === 'adjust-timer') { adjustRunningTimer(Number(target.dataset.delta)); return; }
  if (action === 'enable-alerts') { enableAlertsFromSettings(); return; }
  if (action === 'enable-exact-alerts') { requestExactAlerts(); return; }
  if (action === 'start-plan-edit') { state.planEditMode = true; render(); return; }
  if (action === 'finish-plan-edit') { finishPlanEdit(); return; }
  if (action === 'add-day') { addDayToPlan(); return; }
  if (action === 'remove-day') { removeDayFromPlan(Number(target.dataset.dayIndex)); return; }
  if (action === 'remove-plan-ex') { removeExerciseFromDay(Number(target.dataset.dayIndex), Number(target.dataset.exIndex)); return; }
  if (action === 'toggle-superset') { toggleSuperset(Number(target.dataset.dayIndex), Number(target.dataset.exIndex)); return; }
  if (action === 'set-rir') { setRir(Number(target.dataset.rir)); return; }
  if (action === 'toggle-rir') { toggleTrackRir(); return; }
  if (action === 'toggle-more') { state.form.moreOpen = !state.form.moreOpen; render(); return; }
  if (action === 'save-log') { addWorkoutLog(); return; }
  if (action === 'cancel-edit') { cancelEditLog(); return; }
  if (action === 'edit-log') { startEditLog(target.dataset.id); return; }
  if (action === 'quick-log') { quickLogEntry(target.dataset.id); return; }
  if (action === 'delete-log') { deleteLog(target.dataset.id); return; }
  if (action === 'undo-delete') { undoDelete(); return; }
  if (action === 'toggle-export-menu') { state.showExportMenu = !state.showExportMenu; render(); return; }
  if (action === 'export-json') { exportLogsAsJson(); render(); return; }
  if (action === 'export-txt') { exportLogsAsText(); render(); return; }
  if (action === 'import-json') { state.showExportMenu = false; importLogsFromJson(); return; }
  if (action === 'toggle-paste-import') { state.showPasteImport = !state.showPasteImport; render(); return; }
  if (action === 'save-session-as-plan') { saveSessionAsPlanDay(target.dataset.datekey); return; }
  if (action === 'toggle-paste-plan') { state.showPastePlan = !state.showPastePlan; render(); return; }
  if (action === 'set-bar-weight') {
    state.form.barWeight = target.dataset.weight;
    document.querySelectorAll('.bar-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.weight === state.form.barWeight);
    });
    const container = document.getElementById('plateResult');
    if (container) container.innerHTML = renderPlateResult();
    return;
  }
  if (action === 'import-plan-paste') { importPlanFromPaste(); return; }
  if (action === 'import-paste') { importFromPaste(); return; }
  if (action === 'skip-timer') { stopRestTimer(); return; }
  if (action === 'install-app') { maybeInstallApp(); return; }
  if (action === 'show-progress') {
    state.statsProgressExercise = target.dataset.name || null;
    state.activeTab = TAB.stats;
    render();
    return;
  }
  if (action === 'log-body-weight') { logBodyWeight(); return; }
  if (action === 'toggle-body-extras') {
    state.showBodyExtras = !bodyExtrasOpen();
    // Hidden boxes must not log anything.
    if (!state.showBodyExtras) { state.form.bodyFatPct = ''; state.form.bodyMuscle = ''; }
    render(); return;
  }
  if (action === 'delete-body-weight') { deleteBodyWeight(target.dataset.date); return; }
  if (action === 'pick-stats-exercise') {
    state.statsProgressExercise = target.dataset.name || null;
    state.form.statsSearch = '';
    render();
    return;
  }
  if (action === 'clear-stats-exercise') { state.statsProgressExercise = null; render(); return; }
  if (action === 'set-unit') {
    const newUnit = target.dataset.unit === 'lb' ? 'lb' : 'kg';
    if (newUnit !== state.unit) {
      // Convert any half-typed weights so switching units mid-entry doesn't
      // silently reinterpret them; the plate target/bar resets since plate
      // denominations differ between unit systems.
      const factor = newUnit === 'lb' ? LB_PER_KG : 1 / LB_PER_KG;
      const convert = (s) => {
        const n = typedNumber(s);
        return n != null && !Number.isNaN(n) ? String(Math.round(n * factor * 10) / 10) : '';
      };
      // An untouched suggestion becomes the suggestion in the new unit, not 181.9 lb.
      const suggestion = () => {
        const ex = shownWorkoutExercise();
        const kg = ex && suggestTarget(ex)?.weightKg;
        return kg != null ? String(kgToDisplay(kg)) : null;
      };
      const untouched = state.form.weightKg !== '' && state.form.weightKg === suggestion();
      state.form.weightKg = convert(state.form.weightKg);
      state.form.dropWeightKg = convert(state.form.dropWeightKg);
      state.form.bodyWeightKg = convert(state.form.bodyWeightKg);
      state.form.bodyMuscle = convert(state.form.bodyMuscle);
      state.form.plateWeight = '';
      state.form.barWeight = BAR_OPTIONS[newUnit][0];
      state.unit = newUnit;
      if (untouched) state.form.weightKg = suggestion() ?? state.form.weightKg;
      localStorage.setItem(UNIT_KEY, newUnit);
      render();
    }
    return;
  }
  if (action === 'dismiss-welcome') { dismissWelcome(); return; }
  if (action === 'toggle-welcome-features') { state.showWelcomeFeatures = !state.showWelcomeFeatures; render(); return; }
  if (action === 'welcome-next') {
    if (state.onboardingStep >= TOUR_STEPS.length) { dismissWelcome(); return; }
    state.onboardingStep += 1; render(); return;
  }
  if (action === 'welcome-back') {
    state.onboardingStep = Math.max(0, state.onboardingStep - 1); render(); return;
  }
  if (action === 'add-widget') { addWidget(); render(); return; }
  if (action === 'dismiss-widget-card') { dismissWidgetCard(); render(); return; }
  if (action === 'go-to-settings') { document.getElementById('settings')?.scrollIntoView({ behavior: 'smooth' }); return; }
  if (action === 'replay-tutorial') {
    state.showWelcome = true; state.onboardingStep = 1; state.showWelcomeFeatures = false;
    render(); return;
  }
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault(); state.installEvent = event; render();
});

// Android hardware back: close whatever is on top first, then fall back to the
// Plan tab, and only exit the app from there. Registering a backButton listener
// disables Capacitor's default exit-on-back, so exitApp() is explicit.
function handleBackButton(exitApp) {
  if (state.pickerCreating) {
    state.pickerCreating = false; state.form.customName = ''; render(); return;
  }
  if (state.pickerOpen) {
    state.pickerOpen = false; state.pickerMode = 'log'; state.pickerTargetDay = null; state.form.search = '';
    render(); return;
  }
  if (state.showWelcome) {
    if (state.onboardingStep > 0) { state.onboardingStep -= 1; render(); } else { dismissWelcome(); }
    return;
  }
  if (state.showExportMenu || state.showPasteImport || state.showPastePlan) {
    state.showExportMenu = false; state.showPasteImport = false; state.showPastePlan = false;
    render(); return;
  }
  if (state.editingLogId) { cancelEditLog(); return; }
  if (state.activeTab !== TAB.plan) {
    state.activeTab = TAB.plan; render(); return;
  }
  exitApp();
}

if (window.Capacitor?.isNativePlatform?.()) {
  const AppPlugin = window.Capacitor.Plugins.App;
  AppPlugin?.addListener('backButton', () => {
    handleBackButton(() => AppPlugin.exitApp());
  });
  AppPlugin?.getInfo().then(({ version }) => {
    state.appVersion = version;
    if (state.activeTab === TAB.stats) render();
  }).catch(err => console.error('Failed to read the app version', err));
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    clearRestAlert();
    refreshAlerts();
    tick();
    return;
  }
  scheduleRestAlert();
  // Android may kill the app in the background; don't lose unsaved plan edits.
  if (state.planEditMode) savePlanToDb(state.plan).catch(err => console.error('Failed to save plan', err));
  updateWidget(); // typing in the plan editor doesn't call render()
});

if ('serviceWorker' in navigator && !window.Capacitor) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
}

render();
initializeStorage();
initAlerts();
