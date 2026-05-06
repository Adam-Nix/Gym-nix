# Competitive Strategy — Gym-nix Play Store Release

## Positioning

**"The no-nonsense, no-cloud workout logger."**

Everything on your phone. No account. No ads. No surprises.

---

## Competitor Landscape (2026)

| App | Strengths | User Pain Points |
|-----|-----------|-----------------|
| **JEFIT** | Large exercise database (1,300+), analytics | Randomised weights/reps bug (weights reset randomly); broken cloud sync; paywalled features; cluttered UI |
| **Strong** | Fast set-logging, clean UX | No cardio support; limited free tier |
| **Hevy** | Free essentials, social features, 1RM calc | Cloud-dependent; social features are noise for solo lifters |
| **FitBod** | AI-adaptive workouts, 900+ exercise library | Requires subscription; cloud-only; overkill for simple logging |
| **MyFitnessPal** | Nutrition + fitness combined | Feature bloat; aggressive upsells; privacy concerns; slow |
| **FitNotes** | Fully offline, free, clean | Android-only; no active development; no export/import |

---

## Where Gym-nix Wins

### 1. Fully offline, always
Every competitor except FitNotes requires a working internet connection for core features. JEFIT users have suffered broken sync that corrupted workout history. Gym-nix never touches the network — your data is literally only on your device.

**Play Store copy angle:** *"Works on the gym floor with no signal. Always."*

### 2. No account. Open and log.
Competitors (JEFIT, Hevy, FitBod, MyFitnessPal) gate the app behind account creation. First-run friction kills retention. Gym-nix opens straight to the log screen.

**Play Store copy angle:** *"No sign-up. No email. Just open and start logging."*

### 3. No ads, no paywalls, no subscriptions
JEFIT and third-party gym apps run ads that interrupt workout flow. Subscription tiers lock out progress charts or export. Gym-nix has none of this.

**Play Store copy angle:** *"Free forever. Every feature included. No IAP."*

### 4. You own your data — export and import locally
FitNotes has no export at all. Hevy exports only on the paid tier. Gym-nix lets you export the full workout history as a plain JSON file you can open in any text editor, email to yourself, or store in Files/Google Drive manually. Import is the reverse — no proprietary cloud required.

**Play Store copy angle:** *"Export your entire history as a readable file. Your data, your rules."*

### 5. No randomisation bugs
JEFIT's April 2026 update randomised users' stored weights and reps — a catastrophic trust failure. Gym-nix stores every entry exactly as you typed it, in a local SQLite database with WAL journaling. Nothing gets silently overwritten.

**Play Store copy angle:** *"Your numbers stay exactly as you entered them. Always."*

### 6. Fast logging — under 3 taps per set
- Tap exercise (searchable list, recent suggestions shown)
- Enter weight, reps, sets
- Tap Save

No AI-generated suggestions to dismiss, no "rate this workout" prompts, no social feed to scroll past.

---

## Recommended Play Store Listing

### Short description (80 chars)
`Log workouts fast. Offline only. No cloud, no ads, no account needed.`

### Full description (key paragraphs)

**Simple. Fast. Private.**
Gym-nix is a workout logger that gets out of your way. Open the app, pick an exercise, log your sets, done. Everything stays on your phone — no internet required, ever.

**No account required**
Most fitness apps make you create an account before you can log a single rep. Gym-nix doesn't. Open it and start logging immediately.

**Your data, your phone**
Workout history is stored in a local database on your device. Nothing is sent to any server. Export your full history as a plain JSON file at any time and import it back whenever you need — perfect for switching phones or keeping a personal backup.

**No ads. No subscriptions. No IAP.**
Every feature is included and free. No paywalls, no "Pro" tier, no ads interrupting your rest timer.

**Built for the gym floor**
- Fast exercise search with recent suggestions
- Bulk import from text notes
- Clean dark theme that's easy to read under gym lighting
- Merge similar exercise names to keep history clean

---

## Differentiation Checklist for Future Features

These features would deepen the moat against competitors:

- [ ] **Rest timer** — auto-start after each logged set (Strong's killer feature)
- [ ] **1RM calculator** — show estimated 1-rep max from logged sets
- [ ] **Progress charts** — weight over time per exercise (basic chart, on-device)
- [ ] **Bodyweight support** — log exercises without weight (pull-ups, push-ups)
- [ ] **Custom workout templates** — save and reuse a routine quickly
- [ ] **CSV export** — alongside JSON, for users who want to open in Excel/Sheets

---

## Google Play Store Compliance Checklist

Before submission:

- [ ] Complete the **Health Apps Declaration Form** in Play Console
- [ ] Write and link a **Privacy Policy** (required even for offline apps)
  - State: no data collected, no data shared, no server-side storage
- [ ] Audit `AndroidManifest.xml` permissions — only `READ_EXTERNAL_STORAGE` / `WRITE_EXTERNAL_STORAGE` (for file export) should be declared; remove any unused permissions
- [ ] Verify the app targets Android 14+ (API 34) per Google's 2026 requirements
- [ ] Test on Android 12, 13, 14 with the scoped storage model for file export
- [ ] Add a content rating in Play Console (this app is suitable for all ages)
- [ ] Confirm the app does **not** use Android Health Connect API (avoids additional review requirements)
