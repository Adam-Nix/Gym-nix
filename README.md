# Just Lift

A simple, fully offline workout logger for Android. No accounts, no cloud, no ads.
It is a plain HTML/CSS/JS app wrapped for Android with [Capacitor](https://capacitorjs.com).

## Project structure

```
WorkoutLogger/     The app: index.html, styles.css, web-app.js
android/           Android project (its assets/public folder is a copy of WorkoutLogger)
scripts/tests.js   Validation tests for the core logic
store-assets/      Play Store text, feature graphic and screenshots
PRIVACY_POLICY.md  Points to the published privacy policy
```

## Development

Needs Node 22+, JDK 21 and Android Studio (or the Android SDK, platform 36).

```bash
npm install
npm test
npx serve WorkoutLogger   # try the app in a browser
```

After changing anything in `WorkoutLogger/`, copy it into the Android project:

```bash
npm run sync
```

## Play Store release

1. Raise `versionCode` (must be higher than any build already uploaded) and
   `versionName` in `android/app/build.gradle`.
2. Run `npm run sync`.
3. Make sure `android/keystore.properties` exists. It is not in git:

   ```properties
   storeFile=C:/path/to/your-upload-key.jks
   storePassword=...
   keyAlias=...
   keyPassword=...
   ```

4. Build with `gradlew bundleRelease` inside `android/`.
5. Upload `android/app/build/outputs/bundle/release/app-release.aab` in Play Console.

**Back up the keystore and its passwords.** Updates must be signed with the same upload key.
