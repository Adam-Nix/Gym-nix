import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as SQLite from 'expo-sqlite';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';

const DAY_PLAN = [
  {
    dayNumber: 1,
    title: 'CHEST / SHOULDERS / TRICEPS',
    exercises: [
      {
        name: 'Bench Press',
        sets: 4,
        repMin: 6,
        repMax: 8,
        notes: '',
        category: 'Big',
      },
      { name: 'Incline Dumbbell Press', sets: 3, repMin: 8, repMax: 10, notes: '', category: 'Big' },
      { name: 'Shoulder Press', sets: 3, repMin: 8, repMax: 10, notes: '', category: 'Big' },
      { name: 'Lateral Raises', sets: 3, repMin: 12, repMax: 15, notes: '', category: 'Small' },
      { name: 'Tricep Rope Pushdown', sets: 3, repMin: 10, repMax: 12, notes: '', category: 'Small' },
    ],
  },
  {
    dayNumber: 2,
    title: 'BACK / BICEPS',
    exercises: [
      {
        name: 'Lat Pulldown',
        sets: 4,
        repMin: 8,
        repMax: 10,
        notes: '',
        category: 'Big',
      },
      {
        name: 'Seated Row',
        sets: 3,
        repMin: 8,
        repMax: 10,
        notes: '',
        category: 'Big',
      },
      {
        name: 'Single Arm Dumbbell Row',
        sets: 3,
        repMin: 8,
        repMax: 10,
        notes: '',
        category: 'Big',
      },
      { name: 'Bicep Curls', sets: 3, repMin: 8, repMax: 10, notes: '', category: 'Small' },
      { name: 'Hammer Curls', sets: 3, repMin: 10, repMax: 12, notes: '', category: 'Small' },
    ],
  },
  {
    dayNumber: 3,
    title: 'LEGS',
    exercises: [
      { name: 'Squats', sets: 4, repMin: 6, repMax: 8, notes: '', category: 'Big' },
      { name: 'Leg Press', sets: 3, repMin: 8, repMax: 10, notes: '', category: 'Big' },
      { name: 'Romanian Deadlift', sets: 3, repMin: 8, repMax: 10, notes: '', category: 'Big' },
      { name: 'Hamstring Curl', sets: 3, repMin: 10, repMax: 12, notes: '', category: 'Small' },
      { name: 'Leg Extension', sets: 3, repMin: 10, repMax: 12, notes: '', category: 'Small' },
      { name: 'Calf Raises', sets: 4, repMin: 12, repMax: 15, notes: '', category: 'Small' },
    ],
  },
];

const MASTER_EXERCISES = [
  { name: 'Bench Press', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Incline Bench Press', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Decline Bench Press', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Incline Dumbbell Press', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Flat Dumbbell Press', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Chest Fly Machine', category: 'Small', equipment: 'Machine', isCompound: 0 },
  { name: 'Cable Fly', category: 'Small', equipment: 'Cable', isCompound: 0 },
  { name: 'Push Up', category: 'Big', equipment: 'Bodyweight', isCompound: 1 },
  { name: 'Chest Dips', category: 'Big', equipment: 'Bodyweight', isCompound: 1 },
  { name: 'Shoulder Press', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Seated Dumbbell Shoulder Press', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Barbell Overhead Press', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Lateral Raises', category: 'Small', equipment: 'Dumbbell', isCompound: 0 },
  { name: 'Front Raise', category: 'Small', equipment: 'Dumbbell', isCompound: 0 },
  { name: 'Rear Delt Fly', category: 'Small', equipment: 'Dumbbell', isCompound: 0 },
  { name: 'Face Pull', category: 'Small', equipment: 'Cable', isCompound: 0 },
  { name: 'Upright Row', category: 'Small', equipment: 'Barbell', isCompound: 0 },
  { name: 'Tricep Rope Pushdown', category: 'Small', equipment: 'Cable', isCompound: 0 },
  { name: 'Overhead Tricep Extension', category: 'Small', equipment: 'Cable', isCompound: 0 },
  { name: 'Skull Crusher', category: 'Small', equipment: 'Barbell', isCompound: 0 },
  { name: 'Close Grip Bench Press', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Lat Pulldown', category: 'Big', equipment: 'Cable', isCompound: 1 },
  { name: 'Wide Grip Lat Pulldown', category: 'Big', equipment: 'Cable', isCompound: 1 },
  { name: 'Close Grip Lat Pulldown', category: 'Big', equipment: 'Cable', isCompound: 1 },
  { name: 'Seated Row', category: 'Big', equipment: 'Machine', isCompound: 1 },
  { name: 'Cable Row', category: 'Big', equipment: 'Cable', isCompound: 1 },
  { name: 'Barbell Row', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Single Arm Dumbbell Row', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'T Bar Row', category: 'Big', equipment: 'Machine', isCompound: 1 },
  { name: 'Pull Up', category: 'Big', equipment: 'Bodyweight', isCompound: 1 },
  { name: 'Chin Up', category: 'Big', equipment: 'Bodyweight', isCompound: 1 },
  { name: 'Straight Arm Pulldown', category: 'Small', equipment: 'Cable', isCompound: 0 },
  { name: 'Back Extension', category: 'Small', equipment: 'Machine', isCompound: 0 },
  { name: 'Bicep Curls', category: 'Small', equipment: 'Dumbbell', isCompound: 0 },
  { name: 'Hammer Curls', category: 'Small', equipment: 'Dumbbell', isCompound: 0 },
  { name: 'Preacher Curl', category: 'Small', equipment: 'Machine', isCompound: 0 },
  { name: 'Cable Curl', category: 'Small', equipment: 'Cable', isCompound: 0 },
  { name: 'Barbell Curl', category: 'Small', equipment: 'Barbell', isCompound: 0 },
  { name: 'Squats', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Front Squat', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Hack Squat', category: 'Big', equipment: 'Machine', isCompound: 1 },
  { name: 'Leg Press', category: 'Big', equipment: 'Machine', isCompound: 1 },
  { name: 'Romanian Deadlift', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Stiff Leg Deadlift', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Hamstring Curl', category: 'Small', equipment: 'Machine', isCompound: 0 },
  { name: 'Leg Extension', category: 'Small', equipment: 'Machine', isCompound: 0 },
  { name: 'Calf Raises', category: 'Small', equipment: 'Machine', isCompound: 0 },
  { name: 'Seated Calf Raise', category: 'Small', equipment: 'Machine', isCompound: 0 },
  { name: 'Hip Thrust', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Glute Bridge', category: 'Small', equipment: 'Bodyweight', isCompound: 0 },
  { name: 'Bulgarian Split Squat', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Walking Lunges', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Reverse Lunges', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Step Up', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Goblet Squat', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Deadlift', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Sumo Deadlift', category: 'Big', equipment: 'Barbell', isCompound: 1 },
  { name: 'Shrug', category: 'Small', equipment: 'Dumbbell', isCompound: 0 },
  { name: 'Farmer Carry', category: 'Big', equipment: 'Dumbbell', isCompound: 1 },
  { name: 'Plank', category: 'Small', equipment: 'Bodyweight', isCompound: 0 },
  { name: 'Side Plank', category: 'Small', equipment: 'Bodyweight', isCompound: 0 },
  { name: 'Cable Crunch', category: 'Small', equipment: 'Cable', isCompound: 0 },
  { name: 'Hanging Leg Raise', category: 'Small', equipment: 'Bodyweight', isCompound: 0 },
  { name: 'Russian Twist', category: 'Small', equipment: 'Bodyweight', isCompound: 0 },
  { name: 'Ab Wheel Rollout', category: 'Small', equipment: 'Bodyweight', isCompound: 0 },
  { name: 'Pec Deck', category: 'Small', equipment: 'Machine', isCompound: 0 },
  { name: 'Machine Shoulder Press', category: 'Big', equipment: 'Machine', isCompound: 1 },
  { name: 'Assisted Pull Up', category: 'Big', equipment: 'Machine', isCompound: 1 },
  { name: 'Assisted Dip', category: 'Big', equipment: 'Machine', isCompound: 1 },
];

const TAB = {
  PLAN: 'PLAN',
  LOG: 'LOG',
  HISTORY: 'HISTORY',
  DATA: 'DATA',
};

const BACKUP_SCHEMA_VERSION = 1;

export default function App() {
  const [db, setDb] = useState(null);
  const [activeTab, setActiveTab] = useState(TAB.PLAN);
  const [plan, setPlan] = useState([]);
  const [catalog, setCatalog] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [exerciseName, setExerciseName] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [reps, setReps] = useState('');
  const [setCount, setSetCount] = useState('1');
  const [logNote, setLogNote] = useState('');
  const [bulkImportText, setBulkImportText] = useState('');
  const [isExercisePickerOpen, setIsExercisePickerOpen] = useState(false);
  const [exerciseSearch, setExerciseSearch] = useState('');

  useEffect(() => {
    let isMounted = true;

    const init = async () => {
      try {
        const database = await SQLite.openDatabaseAsync('workout_logger.db');
        await setupDatabase(database);
        if (isMounted) {
          setDb(database);
          await refreshAll(database);
        }
      } catch (error) {
        if (__DEV__) console.error('DB init failed', error);
        Alert.alert('Database Error', 'Could not initialize local database.');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    init();

    return () => {
      isMounted = false;
    };
  }, []);

  const refreshAll = async (database) => {
    await Promise.all([loadPlan(database), loadCatalog(database), loadLogs(database)]);
  };

  const setupDatabase = async (database) => {
    await database.execAsync(`
      PRAGMA journal_mode = WAL;

      CREATE TABLE IF NOT EXISTS app_meta (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS plan_days (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        day_number INTEGER NOT NULL UNIQUE,
        title TEXT NOT NULL,
        rest_big_minutes INTEGER NOT NULL,
        rest_small_minutes INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS plan_exercises (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        day_id INTEGER NOT NULL,
        sort_order INTEGER NOT NULL,
        name TEXT NOT NULL,
        sets INTEGER NOT NULL,
        rep_min INTEGER NOT NULL,
        rep_max INTEGER NOT NULL,
        category TEXT NOT NULL,
        notes TEXT,
        FOREIGN KEY(day_id) REFERENCES plan_days(id)
      );

      CREATE TABLE IF NOT EXISTS exercise_catalog (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        category TEXT NOT NULL,
        equipment TEXT NOT NULL,
        is_compound INTEGER NOT NULL DEFAULT 0
      );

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

    const row = await database.getFirstAsync('SELECT value FROM app_meta WHERE key = ?', ['seed_version']);
    if (row?.value !== '3') {
      await database.execAsync('DELETE FROM plan_exercises; DELETE FROM plan_days;');

      for (const day of DAY_PLAN) {
        await database.runAsync(
          'INSERT INTO plan_days (day_number, title, rest_big_minutes, rest_small_minutes) VALUES (?, ?, ?, ?)',
          day.dayNumber,
          day.title,
          3,
          1
        );

        const insertedDay = await database.getFirstAsync('SELECT id FROM plan_days WHERE day_number = ?', [day.dayNumber]);
        for (let i = 0; i < day.exercises.length; i += 1) {
          const ex = day.exercises[i];
          await database.runAsync(
            'INSERT INTO plan_exercises (day_id, sort_order, name, sets, rep_min, rep_max, category, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            insertedDay.id,
            i + 1,
            ex.name,
            ex.sets,
            ex.repMin,
            ex.repMax,
            ex.category,
            ex.notes || null
          );
        }
      }
    }

    await database.execAsync('DELETE FROM exercise_catalog;');
    for (const ex of MASTER_EXERCISES) {
      await database.runAsync(
        'INSERT OR IGNORE INTO exercise_catalog (name, category, equipment, is_compound) VALUES (?, ?, ?, ?)',
        ex.name,
        ex.category,
        ex.equipment,
        ex.isCompound
      );
    }

    for (const day of DAY_PLAN) {
      for (const ex of day.exercises) {
        await database.runAsync(
          'INSERT OR IGNORE INTO exercise_catalog (name, category, equipment, is_compound) VALUES (?, ?, ?, ?)',
          ex.name,
          ex.category,
          'Mixed',
          ex.category === 'Big' ? 1 : 0
        );
      }
    }

    await database.runAsync(
      'INSERT INTO app_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
      'seed_version',
      '3'
    );
  };

  const loadPlan = async (database) => {
    const rows = await database.getAllAsync(`
      SELECT
        d.id AS day_id,
        d.day_number,
        d.title,
        d.rest_big_minutes,
        d.rest_small_minutes,
        e.id AS exercise_id,
        e.sort_order,
        e.name,
        e.sets,
        e.rep_min,
        e.rep_max,
        e.category,
        e.notes
      FROM plan_days d
      LEFT JOIN plan_exercises e ON e.day_id = d.id
      ORDER BY d.day_number, e.sort_order
    `);

    const grouped = [];
    for (const row of rows) {
      let day = grouped.find((item) => item.day_id === row.day_id);
      if (!day) {
        day = {
          day_id: row.day_id,
          day_number: row.day_number,
          title: row.title,
          rest_big_minutes: row.rest_big_minutes,
          rest_small_minutes: row.rest_small_minutes,
          exercises: [],
        };
        grouped.push(day);
      }

      if (row.exercise_id) {
        day.exercises.push({
          id: row.exercise_id,
          sort_order: row.sort_order,
          name: row.name,
          sets: row.sets,
          rep_min: row.rep_min,
          rep_max: row.rep_max,
          category: row.category,
          notes: row.notes,
        });
      }
    }

    setPlan(grouped);
  };

  const loadCatalog = async (database) => {
    const rows = await database.getAllAsync(
      'SELECT id, name, category, equipment, is_compound FROM exercise_catalog ORDER BY name ASC'
    );
    setCatalog(rows);
  };

  const loadLogs = async (database) => {
    const rows = await database.getAllAsync(
      'SELECT id, exercise_name, weight_kg, reps, set_count, note, logged_at FROM workout_logs ORDER BY datetime(logged_at) DESC, id DESC'
    );
    setLogs(rows);
  };

  const suggestions = useMemo(() => {
    if (!exerciseName.trim()) {
      return catalog.slice(0, 10);
    }

    const term = exerciseName.toLowerCase();
    return catalog.filter((item) => item.name.toLowerCase().includes(term)).slice(0, 10);
  }, [catalog, exerciseName]);

  const filteredCatalog = useMemo(() => {
    if (!exerciseSearch.trim()) {
      return catalog;
    }

    const term = exerciseSearch.toLowerCase();
    return catalog.filter((item) => item.name.toLowerCase().includes(term));
  }, [catalog, exerciseSearch]);

  const normalizeExerciseName = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, '');

  const findCatalogMatch = (name) => {
    const norm = normalizeExerciseName(name || '');
    if (!norm) {
      return null;
    }

    const exact = catalog.find((item) => normalizeExerciseName(item.name) === norm);
    if (exact) {
      return exact;
    }

    const close = catalog.find((item) => {
      const itemNorm = normalizeExerciseName(item.name);
      return itemNorm.includes(norm) || norm.includes(itemNorm);
    });

    return close || null;
  };

  const addWorkoutLog = async () => {
    if (!db) {
      return;
    }

    const matchedExercise = findCatalogMatch(exerciseName);
    if (!matchedExercise) {
      Alert.alert('Select exercise', 'Choose an exercise from the list.');
      return;
    }

    const parsedWeight = weightKg.trim() ? Number(weightKg) : null;
    const parsedReps = reps.trim() ? Number(reps) : null;
    const parsedSets = setCount.trim() ? Number(setCount) : 1;

    if ((parsedWeight !== null && Number.isNaN(parsedWeight)) || (parsedReps !== null && Number.isNaN(parsedReps))) {
      Alert.alert('Invalid values', 'Weight and reps must be numbers.');
      return;
    }
    if (parsedWeight !== null && (parsedWeight < 0 || parsedWeight > 1000)) {
      Alert.alert('Invalid weight', 'Weight must be between 0 and 1000 kg.');
      return;
    }
    if (parsedReps !== null && (!Number.isInteger(parsedReps) || parsedReps < 1 || parsedReps > 999)) {
      Alert.alert('Invalid reps', 'Reps must be a whole number between 1 and 999.');
      return;
    }
    if (!Number.isInteger(parsedSets) || parsedSets < 1 || parsedSets > 20) {
      Alert.alert('Invalid sets', 'Sets must be a whole number between 1 and 20.');
      return;
    }

    const loggedAt = new Date().toISOString();
    await db.runAsync(
      'INSERT INTO workout_logs (exercise_name, weight_kg, reps, set_count, note, logged_at) VALUES (?, ?, ?, ?, ?, ?)',
      matchedExercise.name,
      parsedWeight,
      parsedReps,
      parsedSets,
      logNote.trim() || null,
      loggedAt
    );

    await loadLogs(db);

    setWeightKg('');
    setReps('');
    setSetCount('1');
    setLogNote('');
    Alert.alert('Saved', 'Workout entry saved locally on this phone.');
  };

  const deleteLog = async (id) => {
    if (!db) {
      return;
    }

    await db.runAsync('DELETE FROM workout_logs WHERE id = ?', id);
    await loadLogs(db);
  };

  const parseDateString = (raw) => {
    if (!raw) {
      return new Date().toISOString();
    }

    const cleaned = raw.trim();
    const match = cleaned.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
    if (!match) {
      return new Date().toISOString();
    }

    const day = Number(match[1]);
    const month = Number(match[2]);
    let year = Number(match[3]);
    if (year < 100) {
      year += 2000;
    }

    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return new Date().toISOString();
    }

    const parsed = new Date(year, month - 1, day, 12, 0, 0, 0);
    if (Number.isNaN(parsed.getTime()) || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) {
      return new Date().toISOString();
    }

    return parsed.toISOString();
  };

  const parseSegmentEntry = (exercise, segment) => {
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

    if (weight === null && repsValue === null) {
      return null;
    }

    return {
      exerciseName: exercise,
      weightKg: weight,
      reps: repsValue,
      setCount: setsValue,
      note: segment.trim().slice(0, 500),
      loggedAt: parseDateString(dateMatch ? dateMatch[1] : ''),
    };
  };

  const importFromNotes = async () => {
    if (!db) {
      return;
    }

    const rawText = bulkImportText.trim();
    if (!rawText) {
      Alert.alert('No import text', 'Paste your old notes in the import box first.');
      return;
    }

    const lines = rawText
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const entries = [];
    for (const line of lines) {
      const bracketSegments = [...line.matchAll(/\(([^)]+)\)/g)].map((m) => m[1]);
      const baseName = line.split('(')[0].replace(/\.+$/g, '').trim();
      const fallbackName = baseName || line;

      if (bracketSegments.length > 0) {
        for (const segment of bracketSegments) {
          const parsed = parseSegmentEntry(fallbackName, segment);
          if (parsed) {
            entries.push(parsed);
          }
        }
        continue;
      }

      const parsedWhole = parseSegmentEntry(fallbackName, line);
      if (parsedWhole) {
        entries.push(parsedWhole);
      }
    }

    if (entries.length === 0) {
      Alert.alert('Nothing imported', 'No valid kg/reps lines were detected.');
      return;
    }

    let skipped = 0;
    await db.withTransactionAsync(async () => {
      for (const item of entries) {
        const matchedExercise = findCatalogMatch(item.exerciseName);
        if (!matchedExercise) {
          skipped += 1;
          continue;
        }

        await db.runAsync(
          'INSERT INTO workout_logs (exercise_name, weight_kg, reps, set_count, note, logged_at) VALUES (?, ?, ?, ?, ?, ?)',
          matchedExercise.name,
          item.weightKg,
          item.reps,
          item.setCount,
          item.note,
          item.loggedAt
        );
      }
    });

    await loadLogs(db);
    setBulkImportText('');
    setActiveTab(TAB.HISTORY);
    Alert.alert('Import complete', `Imported ${entries.length - skipped} entries. Skipped ${skipped} unmatched lines.`);
  };

  const mergeSimilarExerciseNames = async () => {
    if (!db) {
      return;
    }

    const rows = await db.getAllAsync('SELECT id, exercise_name FROM workout_logs');
    let updated = 0;
    let unmatched = 0;

    for (const row of rows) {
      const matchedExercise = findCatalogMatch(row.exercise_name);
      if (!matchedExercise) {
        unmatched += 1;
        continue;
      }

      if (matchedExercise.name !== row.exercise_name) {
        await db.runAsync('UPDATE workout_logs SET exercise_name = ? WHERE id = ?', matchedExercise.name, row.id);
        updated += 1;
      }
    }

    await loadLogs(db);
    Alert.alert('Merge complete', `Updated ${updated} log names. ${unmatched} still unmatched.`);
  };

  const exportData = async () => {
    if (!db) return;

    try {
      const rows = await db.getAllAsync(
        'SELECT exercise_name, weight_kg, reps, set_count, note, logged_at FROM workout_logs ORDER BY logged_at ASC'
      );

      if (rows.length === 0) {
        Alert.alert('Nothing to export', 'Log a workout first, then come back to back up your data.');
        return;
      }

      const payload = JSON.stringify(
        { schemaVersion: BACKUP_SCHEMA_VERSION, exportedAt: new Date().toISOString(), logs: rows },
        null,
        2
      );
      const path = FileSystem.documentDirectory + 'gym-backup.json';

      await FileSystem.writeAsStringAsync(path, payload, { encoding: FileSystem.EncodingType.UTF8 });

      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(path, { mimeType: 'application/json', dialogTitle: 'Save your gym backup' });
      } else {
        Alert.alert('Exported', `Backup saved to:\n${path}`);
      }
    } catch (err) {
      if (__DEV__) console.error('Export failed', err);
      Alert.alert('Export failed', 'Could not write the backup file. Free up some storage and try again.');
    }
  };

  const importData = async () => {
    if (!db) return;

    const result = await DocumentPicker.getDocumentAsync({ type: 'application/json', copyToCacheDirectory: true });
    if (result.canceled) return;

    let parsed;
    try {
      const raw = await FileSystem.readAsStringAsync(result.assets[0].uri, { encoding: FileSystem.EncodingType.UTF8 });
      parsed = JSON.parse(raw);
    } catch {
      Alert.alert('Import failed', 'Could not read the file. Make sure it is a valid gym backup.');
      return;
    }

    if (parsed?.schemaVersion !== BACKUP_SCHEMA_VERSION || !Array.isArray(parsed?.logs)) {
      Alert.alert('Import failed', 'File format not recognised. Only backups from this app are supported.');
      return;
    }

    const valid = parsed.logs.filter((row) => {
      if (typeof row.exercise_name !== 'string' || !row.exercise_name.trim()) return false;
      if (typeof row.logged_at !== 'string') return false;
      if (row.weight_kg !== null && (typeof row.weight_kg !== 'number' || row.weight_kg < 0 || row.weight_kg > 1000)) return false;
      if (row.reps !== null && (typeof row.reps !== 'number' || row.reps < 1 || row.reps > 999)) return false;
      if (!Number.isInteger(row.set_count) || row.set_count < 1 || row.set_count > 20) return false;
      return true;
    });

    if (valid.length === 0) {
      Alert.alert('Nothing to import', 'No valid log entries found in the backup.');
      return;
    }

    Alert.alert(
      'Confirm import',
      `Import ${valid.length} log entries? Existing logs are not removed.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Import',
          onPress: async () => {
            let inserted = 0;
            try {
              await db.withTransactionAsync(async () => {
                for (const row of valid) {
                  const existing = await db.getFirstAsync(
                    'SELECT id FROM workout_logs WHERE exercise_name = ? AND logged_at = ?',
                    row.exercise_name,
                    row.logged_at
                  );
                  if (existing) continue;
                  await db.runAsync(
                    'INSERT INTO workout_logs (exercise_name, weight_kg, reps, set_count, note, logged_at) VALUES (?, ?, ?, ?, ?, ?)',
                    row.exercise_name,
                    row.weight_kg ?? null,
                    row.reps ?? null,
                    row.set_count,
                    typeof row.note === 'string' ? row.note.slice(0, 500) : null,
                    row.logged_at
                  );
                  inserted += 1;
                }
              });
              await loadLogs(db);
              Alert.alert('Import complete', `Added ${inserted} entries (${valid.length - inserted} already existed).`);
            } catch (err) {
              if (__DEV__) console.error('Import failed', err);
              Alert.alert('Import failed', 'An error occurred during import. Your existing data was not changed.');
            }
          },
        },
      ]
    );
  };

  const renderPlan = () => (
    <ScrollView contentContainerStyle={styles.scrollBody}>
      {plan.map((day) => (
        <View key={day.day_id} style={styles.dayCard}>
          <View style={styles.dayHeader}>
            <Text style={styles.dayLabel}>DAY {day.day_number}</Text>
            <Text style={styles.dayTitle}>{day.title}</Text>
          </View>

          {day.exercises.map((item) => (
            <View key={item.id} style={styles.exerciseRow}>
              <View style={styles.exerciseMain}>
                <Text style={styles.exerciseName}>{item.name}</Text>
                <Text style={styles.exerciseMeta}>
                  {item.sets} sets • {item.rep_min}-{item.rep_max} reps • {item.category}
                </Text>
                {item.notes ? <Text style={styles.exerciseNotes}>{item.notes}</Text> : null}
              </View>
            </View>
          ))}

          <View style={styles.restBlock}>
            <Text style={styles.restLine}>Big exercises: rest {day.rest_big_minutes}–{day.rest_big_minutes + 1} minutes</Text>
            <Text style={styles.restLine}>Small exercises: rest {day.rest_small_minutes} minute</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );

  const renderLog = () => (
    <ScrollView contentContainerStyle={styles.scrollBody} keyboardShouldPersistTaps="handled">
      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>Log Workout</Text>
        <Pressable style={styles.selectorButton} onPress={() => setIsExercisePickerOpen(true)}>
          <Text style={exerciseName ? styles.selectorText : styles.selectorPlaceholder}>
            {exerciseName || 'Select exercise from list'}
          </Text>
        </Pressable>

        <Modal visible={isExercisePickerOpen} transparent animationType="slide" onRequestClose={() => setIsExercisePickerOpen(false)}>
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Choose Exercise</Text>
              <TextInput
                style={styles.input}
                value={exerciseSearch}
                onChangeText={setExerciseSearch}
                placeholder="Search exercise"
                placeholderTextColor="#7f8c8d"
              />
              <FlatList
                data={filteredCatalog}
                keyExtractor={(item) => String(item.id)}
                style={styles.modalList}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.modalListItem}
                    onPress={() => {
                      setExerciseName(item.name);
                      setIsExercisePickerOpen(false);
                      setExerciseSearch('');
                    }}
                  >
                    <Text style={styles.modalListName}>{item.name}</Text>
                    <Text style={styles.modalListMeta}>{item.category} • {item.equipment}</Text>
                  </Pressable>
                )}
              />
              <Pressable
                style={styles.modalCloseButton}
                onPress={() => {
                  setIsExercisePickerOpen(false);
                  setExerciseSearch('');
                }}
              >
                <Text style={styles.modalCloseText}>Close</Text>
              </Pressable>
            </View>
          </View>
        </Modal>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestionWrap}>
          {suggestions.map((item) => (
            <Pressable key={item.id} onPress={() => setExerciseName(item.name)} style={styles.suggestionChip}>
              <Text style={styles.suggestionText}>{item.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            value={weightKg}
            onChangeText={setWeightKg}
            keyboardType="decimal-pad"
            placeholder="Weight kg"
            placeholderTextColor="#7f8c8d"
          />
          <TextInput
            style={[styles.input, styles.halfInput]}
            value={reps}
            onChangeText={setReps}
            keyboardType="number-pad"
            placeholder="Reps"
            placeholderTextColor="#7f8c8d"
          />
        </View>

        <TextInput
          style={styles.input}
          value={setCount}
          onChangeText={setSetCount}
          keyboardType="number-pad"
          placeholder="Sets"
          placeholderTextColor="#7f8c8d"
        />

        <TextInput
          style={[styles.input, styles.noteInput]}
          value={logNote}
          onChangeText={setLogNote}
          placeholder="Optional note"
          placeholderTextColor="#7f8c8d"
          multiline
          maxLength={500}
        />

        <Pressable style={styles.primaryButton} onPress={addWorkoutLog}>
          <Text style={styles.primaryButtonText}>Save Workout</Text>
        </Pressable>

        <View style={styles.importCard}>
          <Text style={styles.importTitle}>Bulk Import From Notes</Text>
          <Text style={styles.importHint}>Paste lines like: Bench Press (35kg 8 reps 3/4/26)</Text>
          <TextInput
            style={[styles.input, styles.importInput]}
            value={bulkImportText}
            onChangeText={setBulkImportText}
            placeholder="Paste your old notes here"
            placeholderTextColor="#7f8c8d"
            multiline
            maxLength={50000}
          />
          <Pressable style={styles.secondaryButton} onPress={importFromNotes}>
            <Text style={styles.secondaryButtonText}>Import Notes</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );

  const renderHistory = () => (
    <FlatList
      data={logs}
      contentContainerStyle={styles.historyList}
      keyExtractor={(item) => String(item.id)}
      ListHeaderComponent={
        <Pressable style={styles.secondaryButton} onPress={mergeSimilarExerciseNames}>
          <Text style={styles.secondaryButtonText}>Merge Similar Exercise Names</Text>
        </Pressable>
      }
      ListEmptyComponent={<Text style={styles.emptyText}>No workouts logged yet.</Text>}
      renderItem={({ item }) => {
        const date = new Date(item.logged_at);
        return (
          <View style={styles.historyItem}>
            <View style={styles.historyLeft}>
              <Text style={styles.historyName}>{item.exercise_name}</Text>
              <Text style={styles.historyMeta}>
                {item.weight_kg ?? '-'} kg • {item.reps ?? '-'} reps • {item.set_count} sets
              </Text>
              <Text style={styles.historyDate}>{date.toLocaleString()}</Text>
              {item.note ? <Text style={styles.historyNote}>{item.note}</Text> : null}
            </View>

            <Pressable onPress={() => deleteLog(item.id)} style={styles.deleteButton}>
              <Text style={styles.deleteText}>Delete</Text>
            </Pressable>
          </View>
        );
      }}
    />
  );

  const renderData = () => (
    <ScrollView contentContainerStyle={styles.scrollBody}>
      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>Backup & Restore</Text>
        <Text style={styles.dataHint}>
          Your data lives only on this device. Export a backup file to keep it safe or transfer it to a new phone.
        </Text>

        <Pressable style={styles.primaryButton} onPress={exportData}>
          <Text style={styles.primaryButtonText}>Export Data</Text>
        </Pressable>

        <Pressable style={[styles.secondaryButton, styles.dataImportButton]} onPress={importData}>
          <Text style={styles.secondaryButtonText}>Import Backup</Text>
        </Pressable>

        <Text style={styles.dataFootnote}>
          Exported files are plain JSON — open in any text editor. Importing never removes existing entries.
        </Text>
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView style={styles.flexOne} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.header}>
          <View style={styles.spriteBand}>
            <View style={[styles.sprite, styles.spriteOne]} />
            <View style={[styles.sprite, styles.spriteTwo]} />
            <View style={[styles.sprite, styles.spriteThree]} />
          </View>
          <Text style={styles.headerTitle}>Workout Logger Pro</Text>
          <Text style={styles.headerSubtitle}>Local mode active • data stored on device</Text>
        </View>

        <View style={styles.tabBar}>
          {[TAB.PLAN, TAB.LOG, TAB.HISTORY, TAB.DATA].map((tab) => (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tabButton, activeTab === tab ? styles.tabActive : null]}
            >
              <Text style={[styles.tabText, activeTab === tab ? styles.tabTextActive : null]}>{tab}</Text>
            </Pressable>
          ))}
        </View>

        {loading ? (
          <View style={styles.loadingWrap}>
            <Text style={styles.loadingText}>Loading local database...</Text>
          </View>
        ) : null}

        {!loading && activeTab === TAB.PLAN ? renderPlan() : null}
        {!loading && activeTab === TAB.LOG ? renderLog() : null}
        {!loading && activeTab === TAB.HISTORY ? renderHistory() : null}
        {!loading && activeTab === TAB.DATA ? renderData() : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c1117',
  },
  flexOne: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 16,
    paddingBottom: 14,
    backgroundColor: '#121922',
    borderBottomWidth: 1,
    borderBottomColor: '#1f2a36',
  },
  spriteBand: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  sprite: {
    height: 8,
    borderRadius: 4,
  },
  spriteOne: {
    width: 26,
    backgroundColor: '#3ecf8e',
  },
  spriteTwo: {
    width: 48,
    backgroundColor: '#e67e22',
  },
  spriteThree: {
    width: 20,
    backgroundColor: '#2eaadc',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f5f7fa',
  },
  headerSubtitle: {
    marginTop: 2,
    fontSize: 13,
    color: '#8fa3b8',
  },
  tabBar: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: '#0f151d',
    borderBottomWidth: 1,
    borderBottomColor: '#1f2a36',
  },
  tabButton: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#223447',
  },
  tabText: {
    color: '#93a5b6',
    fontWeight: '700',
    fontSize: 13,
  },
  tabTextActive: {
    color: '#f2f6fb',
  },
  scrollBody: {
    padding: 14,
    paddingBottom: 12,
    gap: 12,
  },
  dayCard: {
    backgroundColor: '#121a23',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1d2a38',
  },
  dayHeader: {
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#3ecf8e',
    paddingLeft: 8,
  },
  dayLabel: {
    fontSize: 12,
    color: '#9eb0c2',
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  dayTitle: {
    fontSize: 16,
    color: '#f4f7fb',
    fontWeight: '800',
    marginTop: 2,
  },
  exerciseRow: {
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#18222f',
  },
  exerciseMain: {
    gap: 2,
  },
  exerciseName: {
    color: '#e8eef5',
    fontSize: 15,
    fontWeight: '700',
  },
  exerciseMeta: {
    color: '#9db0c3',
    fontSize: 13,
  },
  exerciseNotes: {
    color: '#7fb6db',
    fontSize: 12,
    marginTop: 2,
  },
  restBlock: {
    marginTop: 10,
    backgroundColor: '#0f151d',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1b2734',
  },
  restLine: {
    color: '#b8c7d6',
    fontSize: 12,
    marginBottom: 4,
  },
  formCard: {
    backgroundColor: '#121a23',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1d2a38',
  },
  sectionTitle: {
    color: '#f4f7fb',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 10,
  },
  selectorButton: {
    backgroundColor: '#0d141c',
    borderWidth: 1,
    borderColor: '#233345',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 10,
  },
  selectorText: {
    color: '#f2f6fb',
    fontSize: 15,
    fontWeight: '600',
  },
  selectorPlaceholder: {
    color: '#7f8c8d',
    fontSize: 15,
  },
  input: {
    backgroundColor: '#0d141c',
    borderWidth: 1,
    borderColor: '#233345',
    borderRadius: 10,
    color: '#f2f6fb',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    fontSize: 15,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  halfInput: {
    flex: 1,
  },
  noteInput: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  suggestionWrap: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  suggestionChip: {
    backgroundColor: '#1d2b39',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#2c4257',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  suggestionText: {
    color: '#d8e1ea',
    fontSize: 12,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalCard: {
    maxHeight: '80%',
    backgroundColor: '#121a23',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1d2a38',
  },
  modalTitle: {
    color: '#f2f6fb',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 8,
  },
  modalList: {
    maxHeight: 420,
  },
  modalListItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#1c2835',
    paddingVertical: 10,
  },
  modalListName: {
    color: '#edf3f9',
    fontSize: 15,
    fontWeight: '700',
  },
  modalListMeta: {
    color: '#96a9bc',
    fontSize: 12,
    marginTop: 2,
  },
  modalCloseButton: {
    marginTop: 12,
    backgroundColor: '#283747',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 10,
  },
  modalCloseText: {
    color: '#e7f1fb',
    fontWeight: '700',
    fontSize: 14,
  },
  primaryButton: {
    backgroundColor: '#24a66a',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 12,
    marginTop: 4,
  },
  primaryButtonText: {
    color: '#f7fafc',
    fontWeight: '800',
    fontSize: 15,
  },
  importCard: {
    marginTop: 14,
    backgroundColor: '#0f151d',
    borderWidth: 1,
    borderColor: '#213243',
    borderRadius: 10,
    padding: 10,
  },
  importTitle: {
    color: '#dce7f2',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  importHint: {
    color: '#95a9bc',
    fontSize: 12,
    marginBottom: 8,
  },
  importInput: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  secondaryButton: {
    backgroundColor: '#2b82c9',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 11,
  },
  secondaryButtonText: {
    color: '#f5fbff',
    fontWeight: '800',
    fontSize: 14,
  },
  historyList: {
    padding: 14,
    gap: 10,
    paddingBottom: 10,
  },
  historyItem: {
    backgroundColor: '#121a23',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1d2a38',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  historyLeft: {
    flex: 1,
  },
  historyName: {
    color: '#f2f6fb',
    fontSize: 16,
    fontWeight: '800',
  },
  historyMeta: {
    marginTop: 2,
    color: '#9cb0c4',
    fontSize: 13,
  },
  historyDate: {
    marginTop: 2,
    color: '#7994ab',
    fontSize: 12,
  },
  historyNote: {
    marginTop: 4,
    color: '#bdd3e3',
    fontSize: 12,
  },
  deleteButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#6d2020',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  deleteText: {
    color: '#ffd7d7',
    fontSize: 12,
    fontWeight: '700',
  },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: '#b4c4d4',
    fontSize: 15,
  },
  emptyText: {
    color: '#9cb0c4',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 14,
  },
  dataHint: {
    color: '#9cb0c4',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  dataImportButton: {
    marginTop: 12,
  },
  dataFootnote: {
    marginTop: 20,
    color: '#7994ab',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
});
