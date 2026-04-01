# GhostSpecies AR — Complete Setup Guide

## Step 1 — Initialize React Native project

```bash
npx react-native init GhostSpeciesAR
cd GhostSpeciesAR
```

## Step 2 — Copy all files from this zip

Replace the auto-generated files with everything in this zip.
The folder structure should look like:

```
GhostSpeciesAR/
├── index.js
├── app.json
├── package.json
├── babel.config.js
├── metro.config.js
├── android/
│   ├── build.gradle           ← replace
│   └── app/
│       ├── build.gradle       ← replace
│       └── src/main/
│           ├── AndroidManifest.xml  ← replace
│           └── assets/
│               └── models/    ← drop .glb files here
└── src/
    ├── App.jsx
    ├── components/
    │   ├── ARScene.jsx
    │   ├── ARView.jsx
    │   ├── InfoCard.jsx
    │   ├── Splash.jsx
    │   └── Journal.jsx
    ├── data/
    │   └── species.json
    └── hooks/
        ├── useLocation.js
        └── useSound.js
```

## Step 3 — Install dependencies

```bash
npm install
npm install @viro-community/react-viro
npm install @react-native-community/geolocation
```

## Step 4 — Link ViroReact to Android

In android/settings.gradle add:
```
include ':@viro-community_react-viro'
project(':@viro-community_react-viro').projectDir = new File(rootProject.projectDir, '../node_modules/@viro-community/react-viro/android')
```

## Step 5 — Download 3D models

See MODELS_NEEDED.md for exact filenames and where to get them.
Drop all .glb files into:
  android/app/src/main/assets/models/

## Step 6 — Connect your Android phone

- Enable Developer Options on your phone
  (Settings → About Phone → tap Build Number 7 times)
- Enable USB Debugging
- Connect via USB cable
- Run: adb devices   (should show your device)

## Step 7 — Build and run

```bash
npx react-native run-android
```

First build takes 5–10 minutes. Subsequent builds are faster.

## Step 8 — Test AR

- Press SCAN in the app
- Point camera at a flat surface (floor, table, desk)
- Tap the highlighted surface
- 3D animal appears and floats

## Troubleshooting

**Build fails: "SDK location not found"**
```bash
cd android && echo "sdk.dir=$HOME/Android/Sdk" > local.properties
```

**ViroReact not found**
```bash
cd android && ./gradlew clean
cd .. && npx react-native run-android
```

**ARCore not supported on device**
Check your device at: developers.google.com/ar/devices
Most Android phones from 2018+ support ARCore.

**Model doesn't appear**
- Check the filename matches exactly (case sensitive)
- Make sure it's .glb format not .gltf
- Try a smaller model (under 10MB works best)

**Metro bundler port conflict**
```bash
npx react-native start --port 8082
```
Then in another terminal:
```bash
npx react-native run-android --port 8082
```
