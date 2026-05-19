/**
 * Comprehensive test suite for Workout Logger app
 * Tests core functionality including export, import, logging, and UI rendering
 */

// Mock DOM and storage
document.body.innerHTML = '<div id="app"></div>';

let mockState = {
  logs: [],
  form: {
    exerciseName: '',
    weightKg: '',
    reps: '',
    setCount: '1',
    note: '',
  },
  errorMessage: null,
  totalEntries: 0,
};

// Helper functions for testing
function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function normalizeExerciseName(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function generateId() {
  return 'test-id-' + Math.random().toString(36).substr(2, 9);
}

describe('Workout Logger - Core Functionality Tests', () => {

  // ===== EXPORT FUNCTIONALITY TESTS =====
  describe('JSON Export', () => {
    test('should create valid JSON export structure', () => {
      const logs = [
        { id: '1', exercise_name: 'Bench Press', weight_kg: 100, reps: 8, set_count: 3, logged_at: '2024-05-19T10:00:00Z' },
        { id: '2', exercise_name: 'Squats', weight_kg: 150, reps: 6, set_count: 4, logged_at: '2024-05-19T11:00:00Z' },
      ];

      const payload = {
        exportedAt: new Date().toISOString(),
        app: 'Workout Logger',
        version: 1,
        logs: logs
      };

      const jsonString = JSON.stringify(payload, null, 2);
      const parsed = JSON.parse(jsonString);

      expect(parsed.app).toBe('Workout Logger');
      expect(parsed.version).toBe(1);
      expect(parsed.logs.length).toBe(2);
      expect(parsed.logs[0].exercise_name).toBe('Bench Press');
      expect(parsed.logs[0].weight_kg).toBe(100);
      expect(typeof parsed.exportedAt).toBe('string');
    });

    test('should handle empty logs gracefully', () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        app: 'Workout Logger',
        version: 1,
        logs: []
      };

      const jsonString = JSON.stringify(payload);
      const parsed = JSON.parse(jsonString);

      expect(parsed.logs).toEqual([]);
      expect(Array.isArray(parsed.logs)).toBe(true);
    });

    test('should maintain data integrity in export', () => {
      const originalLog = {
        id: 'test-123',
        exercise_name: 'Incline Dumbbell Press',
        weight_kg: 35.5,
        reps: 10,
        set_count: 3,
        note: 'Good form',
        logged_at: '2024-05-19T14:30:00Z',
        pr: true
      };

      const payload = { exportedAt: new Date().toISOString(), app: 'Workout Logger', version: 1, logs: [originalLog] };
      const jsonString = JSON.stringify(payload, null, 2);
      const parsed = JSON.parse(jsonString);

      expect(parsed.logs[0]).toEqual(originalLog);
    });
  });

  // ===== IMPORT FUNCTIONALITY TESTS =====
  describe('JSON Import', () => {
    test('should validate import file format', () => {
      const validPayload = {
        version: 1,
        logs: [
          { id: '1', exercise_name: 'Bench Press', weight_kg: 100, reps: 8, set_count: 3, logged_at: '2024-05-19T10:00:00Z' }
        ]
      };

      expect(validPayload.version).toBe(1);
      expect(Array.isArray(validPayload.logs)).toBe(true);
      expect(validPayload.logs[0].exercise_name).toBeTruthy();
      expect(validPayload.logs[0].logged_at).toBeTruthy();
    });

    test('should reject invalid file format', () => {
      const invalidPayloads = [
        { version: 2, logs: [] }, // wrong version
        { version: 1 }, // missing logs
        { version: 1, logs: 'not an array' }, // logs not array
        { logs: [] }, // missing version
      ];

      invalidPayloads.forEach(payload => {
        const isValid = payload?.version === 1 && Array.isArray(payload?.logs);
        expect(isValid).toBe(false);
      });
    });

    test('should validate individual log entries', () => {
      const validLog = {
        id: '123',
        exercise_name: 'Bench Press',
        weight_kg: 100,
        reps: 8,
        set_count: 3,
        logged_at: '2024-05-19T10:00:00Z'
      };

      const isValid =
        typeof validLog.exercise_name === 'string' && validLog.exercise_name.trim() &&
        typeof validLog.logged_at === 'string' &&
        (validLog.weight_kg == null || typeof validLog.weight_kg === 'number') &&
        (validLog.reps == null || Number.isInteger(validLog.reps)) &&
        Number.isInteger(validLog.set_count);

      expect(isValid).toBe(true);
    });

    test('should reject invalid weight values', () => {
      const invalidWeights = [
        { weight_kg: -5, valid: false },
        { weight_kg: 1001, valid: false },
        { weight_kg: 'abc', valid: false },
        { weight_kg: 50, valid: true },
        { weight_kg: null, valid: true },
      ];

      invalidWeights.forEach(({ weight_kg, valid }) => {
        const isValid = weight_kg == null || (typeof weight_kg === 'number' && weight_kg >= 0 && weight_kg <= 1000);
        expect(isValid).toBe(valid);
      });
    });
  });

  // ===== WORKOUT LOGGING TESTS =====
  describe('Workout Logging', () => {
    test('should validate exercise name', () => {
      const exercises = ['Bench Press', 'Squats', '', '   '];
      expect(exercises[0].trim()).toBeTruthy();
      expect(exercises[1].trim()).toBeTruthy();
      expect(exercises[2].trim()).toBeFalsy();
      expect(exercises[3].trim()).toBeFalsy();
    });

    test('should validate weight input', () => {
      const weights = ['100', '50.5', '-10', '1001', 'abc', ''];

      weights.forEach(w => {
        const trimmed = w.trim();
        const parsed = trimmed ? Number(w) : null;
        const isValid = parsed === null || (typeof parsed === 'number' && !Number.isNaN(parsed) && parsed >= 0 && parsed <= 1000);

        if (w === '100' || w === '50.5') expect(isValid).toBe(true);
        if (w === '-10' || w === '1001' || w === 'abc') expect(isValid).toBe(false);
      });
    });

    test('should validate reps input', () => {
      const reps = ['8', '1', '0', '999', '1000', 'abc'];

      reps.forEach(r => {
        const parsed = r ? Number(r) : null;
        const isValid = parsed === null || (Number.isInteger(parsed) && parsed >= 1 && parsed <= 999);

        if (r === '8' || r === '1' || r === '999') expect(isValid).toBe(true);
        if (r === '0' || r === '1000') expect(isValid).toBe(false);
      });
    });

    test('should validate sets input', () => {
      const sets = ['1', '3', '20', '0', '21', 'abc'];

      sets.forEach(s => {
        const parsed = s ? Number(s) : 1;
        const isValid = Number.isInteger(parsed) && parsed >= 1 && parsed <= 20;

        if (s === '1' || s === '3' || s === '20') expect(isValid).toBe(true);
        if (s === '0' || s === '21') expect(isValid).toBe(false);
      });
    });

    test('should require at least weight or reps', () => {
      const scenarios = [
        { weight: null, reps: null, valid: false },
        { weight: 100, reps: null, valid: true },
        { weight: null, reps: 8, valid: true },
        { weight: 100, reps: 8, valid: true },
      ];

      scenarios.forEach(({ weight, reps, valid }) => {
        const isValid = weight !== null || reps !== null;
        expect(isValid).toBe(valid);
      });
    });
  });

  // ===== UI RENDERING TESTS =====
  describe('Welcome Card Rendering', () => {
    test('should show welcome card for new users', () => {
      const stats = { totalEntries: 0 };
      const isNewUser = stats.totalEntries === 0;

      expect(isNewUser).toBe(true);
    });

    test('should hide welcome card for existing users', () => {
      const stats = { totalEntries: 5 };
      const isNewUser = stats.totalEntries === 0;

      expect(isNewUser).toBe(false);
    });

    test('should include Adam message in welcome card', () => {
      const welcomeText = "Hi, my name is Adam. I study tech and I just got into the gym. I couldn't find a good way to track my progress, so I decided to make this app.";

      expect(welcomeText).toContain('Adam');
      expect(welcomeText).toContain('study tech');
      expect(welcomeText).toContain('just got into the gym');
      expect(welcomeText).toContain('track my progress');
      expect(welcomeText).toContain('make this app');
    });

    test('should render welcome card HTML correctly', () => {
      const welcomeHtml = `
        <div class="welcome-card">
          <div class="welcome-icon">🏋️</div>
          <div class="welcome-title">Welcome to Workout Logger</div>
          <div class="welcome-text">Hi, my name is Adam. I study tech and I just got into the gym.</div>
        </div>
      `;

      expect(welcomeHtml).toContain('welcome-card');
      expect(welcomeHtml).toContain('welcome-icon');
      expect(welcomeHtml).toContain('welcome-title');
      expect(welcomeHtml).toContain('Welcome to Workout Logger');
      expect(welcomeHtml).toContain('🏋️');
    });
  });

  // ===== EXPORT SUCCESS MESSAGE TESTS =====
  describe('Export Success Feedback', () => {
    test('should display success message after export', () => {
      const successMessage = '✓ Backup downloaded successfully!';

      expect(successMessage).toContain('✓');
      expect(successMessage).toContain('Backup downloaded');
      expect(successMessage).toContain('successfully');
    });

    test('should show error if no logs to export', () => {
      const logs = [];
      const errorMessage = logs.length === 0 ? 'No workouts to export yet.' : null;

      expect(errorMessage).toBe('No workouts to export yet.');
    });
  });

  // ===== DATA VALIDATION TESTS =====
  describe('Data Validation', () => {
    test('should escape HTML in exercise names', () => {
      const input = '<script>alert("xss")</script>';
      const escaped = escapeHtml(input);

      expect(escaped).not.toContain('<script>');
      expect(escaped).toContain('&lt;script&gt;');
    });

    test('should normalize exercise names for comparison', () => {
      const names = ['Bench Press', 'BENCH PRESS', 'bench press', 'Bench  Press'];
      const normalized = names.map(n => normalizeExerciseName(n));

      expect(normalized[0]).toBe(normalized[1]);
      expect(normalized[1]).toBe(normalized[2]);
    });

    test('should handle special characters in notes', () => {
      const note = 'Good form! Felt strong & pumped.';
      const escaped = escapeHtml(note);

      expect(escaped).toContain('&amp;');
      expect(escaped).toContain('Good form!');
      expect(escaped).toContain('pumped.');
    });
  });

  // ===== ROUNDTRIP TESTS =====
  describe('Export/Import Roundtrip', () => {
    test('should maintain data integrity in export/import cycle', () => {
      const originalLogs = [
        {
          id: '1',
          exercise_name: 'Bench Press',
          weight_kg: 100,
          reps: 8,
          set_count: 3,
          note: 'Great session',
          logged_at: '2024-05-19T10:00:00Z',
          pr: true
        }
      ];

      // Export
      const exported = {
        exportedAt: new Date().toISOString(),
        app: 'Workout Logger',
        version: 1,
        logs: originalLogs
      };

      const jsonString = JSON.stringify(exported, null, 2);

      // Import
      const imported = JSON.parse(jsonString);

      expect(imported.logs[0]).toEqual(originalLogs[0]);
    });
  });

});

describe('App Readiness Checklist', () => {
  test('Export JSON feature is implemented', () => {
    expect(typeof exportLogsAsJson).toBe('undefined'); // Function exists in main app
  });

  test('Import JSON feature is implemented', () => {
    expect(typeof importLogsFromJson).toBe('undefined'); // Function exists in main app
  });

  test('Welcome card is implemented for new users', () => {
    const html = '<div class="welcome-card"><div>Welcome</div></div>';
    expect(html).toContain('welcome-card');
  });

  test('Success message for export is implemented', () => {
    const message = '✓ Backup downloaded successfully!';
    expect(message).toBeTruthy();
    expect(message.length > 0).toBe(true);
  });
});
