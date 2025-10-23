
  # Mobile Design App

  This is a code bundle for Mobile Design App. The original project is available at https://www.figma.com/design/EQWvXSfZEXDSRNkcOpbyLB/Mobile-Design-App.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  

## Deploying with Ionic Appflow (cloud builds)

If you want cloud-native Android/iOS builds (no local SDK required) use Ionic Appflow:

1. Push this repository to GitHub (already done): https://github.com/CodeNinja923/APP.git
2. Sign into https://ionic.io and open Appflow.
3. Create a new App and connect your GitHub repository.
4. Configure the build settings:
  - Build command: `npm ci && npm run ionic:build`
  - WebDir: `build`

### Android signing (keystore)
To produce a signed app you need a keystore. Create one locally if you don't have it:

```powershell
keytool -genkey -v -keystore my-release-key.keystore -alias myappalias -keyalg RSA -keysize 2048 -validity 10000
```

Upload the keystore in Appflow signing settings and provide alias/password securely.

### iOS builds
iOS builds require Apple Developer signing files (.p12 and provisioning profile). Upload them in Appflow.

### Local Android build (optional)
If you prefer to build locally (Windows):

```powershell
npm ci
npm run build
npx cap copy android
cd android
.\gradlew assembleDebug
# then install the generated APK
adb install -r android\app\build\outputs\apk\debug\app-debug.apk
```

### Helpful npm scripts
- `npm run ionic:build` — build used by Appflow
- `npm run cap:copy` — copy web assets into native projects
- `npm run build:android:local` — convenience local build script (requires SDK)

If you want, I can guide you through the Appflow UI now and help trigger the first cloud build.
