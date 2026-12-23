# Send the app to Google Play from GitHub

Once set up: **Actions > Send to Google Play > Run workflow**. It runs the tests, builds the signed app and releases it to *Closed testing - Alpha*. It never touches production.

Before each release, raise `versionCode` and `versionName` in `android/app/build.gradle` and edit `store-assets/whats-new.txt`.

## Set-up (once)

1. **Google Cloud** (console.cloud.google.com): create a project, then turn on the **Google Play Android Developer API**.
2. **IAM & Admin > Service Accounts > Create service account.** Name it `play-upload`. Give it no roles. Open it, then **Keys > Add key > JSON**. A file downloads.
3. **Play Console > Users and permissions > Invite new users.** Paste the service account's email. Under **App permissions**, add Just Lift only, and tick viewing app information and releasing to testing tracks. Do not give it production or admin rights.
4. **GitHub > Settings > Secrets and variables > Actions > New repository secret**, three times:

| Name | Value |
|---|---|
| `PLAY_SERVICE_ACCOUNT_JSON` | everything in the downloaded .json file |
| `KEYSTORE_PROPERTIES` | everything in `android/keystore.properties` |
| `ANDROID_KEYSTORE_BASE64` | the signing key as text, see below |

To copy the signing key as text on Windows, with the path from `storeFile`:

```
powershell -Command "[Convert]::ToBase64String([IO.File]::ReadAllBytes('C:\path\to\your.keystore')) | Set-Clipboard"
```

5. Run the workflow with **Check the connection only**. When it is green, run it again with **Send to closed testers**.

Never put these three values in a chat, an email or the repository. Delete the .json file from your PC afterwards. If one leaks, delete the key in Google Cloud, or ask Google to reset the upload key.
