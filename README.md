# DON'T LET THEM IN

A mobile-friendly lift survival game. Check every visitor before letting them enter.

## Play the preview

GitHub Pages remains the live browser preview:

https://danishgisam61-cmyk.github.io/Dont-Let-Them-In/

The preview stays available while the Android wrapper is prepared, so gameplay can keep being updated from the same `index.html`.

## Android app preparation

The repository now includes a Capacitor Android wrapper setup:

- `capacitor.config.json` — Android app identity and web bundle settings.
- `manifest.webmanifest` and `sw.js` — installable/offline-capable web app shell.
- `assets/app-icon.svg` — app icon artwork.
- `assets/splash-screen.svg` — splash screen artwork.
- `scripts/prepare-web.mjs` — prepares the web bundle and Android artwork.
- `.github/workflows/android-apk.yml` — builds a debug APK on GitHub Actions.

### Get the APK

Open the repository's **Actions** tab, select **Build Android APK**, and run **Run workflow**. When the job finishes, download the `dont-let-them-in-debug-apk` artifact from the run summary.

This is a debug APK for testing, not a signed Play Store release. The Android project is generated during the workflow; the web source and GitHub Pages preview remain the main editable project.

## Local build

Requires Node.js 20, Java 21, Android SDK and Android build tools:

```bash
npm install
npm run build:web
npx capacitor-assets generate --android
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

APK output: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Updating the game

Edit `index.html` for gameplay and interface updates. The Pages preview deploys automatically from `main`; the Android APK workflow also runs when relevant app files change.
