# Workout Logger Pro

A simple, fully offline workout logger for Android. No accounts, no cloud, no ads.

## Project structure

```
.
├── WorkoutLogger/          # Expo app source
│   ├── App.js              # Main app (single-file)
│   ├── app.json            # Expo config (Play Store metadata)
│   ├── eas.json            # EAS build profiles
│   ├── package.json        # Dependencies
│   ├── babel.config.js
│   ├── index.js            # Entry point
│   └── assets/             # Icons, splash (you provide)
├── scripts/
│   ├── security-tests.js   # Validation/security regression suite
│   └── perf-test.js        # Performance benchmarks
├── PRIVACY_POLICY.md       # Required for Play Store listing
└── COMPETITIVE_STRATEGY.md # Positioning and roadmap notes
```

## Local development

1. Install Node 18+ and the Expo CLI: `npm install -g eas-cli`
2. Inside `WorkoutLogger/`:
   ```bash
   npm install
   npm start
   ```
3. Scan the QR code with Expo Go (Android) to run on your phone.

## Running the test scripts

From the repo root:

```bash
node scripts/security-tests.js   # 63 validation tests, no deps required
```

For the performance suite, install dev dependency once:

```bash
cd WorkoutLogger && npm install --save-dev better-sqlite3
node scripts/perf-test.js
```

## Building a Play Store release

You will need:

1. A Google Play Developer account ($25 one-time fee)
2. An Expo account (free): `eas login`
3. App icon and splash images placed in `WorkoutLogger/assets/`:
   - `icon.png` — 1024×1024 PNG
   - `adaptive-icon.png` — 1024×1024 PNG (foreground)
   - `splash.png` — 1242×2436 PNG
   - `favicon.png` — 48×48 PNG (web only, optional)

### First-time EAS setup

```bash
cd WorkoutLogger
eas build:configure       # links the project to your EAS account
```

### Producing an Android App Bundle for Play Store

```bash
eas build -p android --profile production
```

The output is a signed `.aab` file you upload to the Play Console.

### Submitting to Play Console

```bash
eas submit -p android --latest
```

Or upload the `.aab` manually via the Play Console UI.

## Play Store listing checklist

- [ ] App icon (512×512) and feature graphic (1024×500) prepared
- [ ] Short description (≤80 chars) and full description ready (see `COMPETITIVE_STRATEGY.md`)
- [ ] Screenshots: at least 2 phone screenshots
- [ ] Privacy policy hosted at a public URL (see `PRIVACY_POLICY.md`)
- [ ] Health Apps Declaration form completed in Play Console
- [ ] Content rating questionnaire completed
- [ ] Target API level meets current Play requirements (currently API 34+)
- [ ] No undeclared permissions in `AndroidManifest.xml`

## Architecture notes

- **Storage:** local SQLite via `expo-sqlite` with WAL journaling. No remote sync.
- **No network:** the app makes zero HTTP requests.
- **Backup format:** plain JSON, schema version 1. See `BACKUP_SCHEMA_VERSION` in `App.js`.
- **Validation bounds:** weight 0–1000 kg, reps 1–999, sets 1–20, note ≤500 chars, bulk paste ≤50 000 chars.

## Versioning

Bump both fields together for each release:

- `app.json` → `expo.version` (the user-visible version, e.g. `1.0.1`)
- `app.json` → `expo.android.versionCode` (the Play Store internal integer, must always increase)
