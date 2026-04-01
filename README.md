# GhostSpecies AR

An augmented reality mobile app that places life-size 3D models of extinct animals into the real world around you. Point your camera at any flat surface, tap to place, and watch a Woolly Mammoth, Dodo, or Saber-Tooth Cat materialise in your environment — then learn the story of how each species was lost.

---

## Screenshots

> Add screenshots here after first build

---

## Features

- **True AR placement** — 3D models anchored to real-world surfaces via ARCore
- **20 extinct species** — from the Dodo (1681) to the Western Black Rhino (2011)
- **GPS-aware** — reverse geocodes your location and surfaces historically relevant species
- **Species info cards** — extinction date, cause, scientific name, and conservation links
- **Sightings journal** — tracks every species you've discovered with timestamps
- **Challenge system** — First Contact → Five Shadows → Memorial Complete
- **Live extinction counter** — real-time counter on the splash screen based on 150 species lost per day

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native 0.73 |
| AR Engine | ViroReact + ARCore |
| Location | React Native Geolocation + Nominatim reverse geocoding |
| 3D Models | GLB format via Android asset pipeline |
| Navigation | Custom screen state (no external router) |

---

## Prerequisites

- Node.js 18+
- Android Studio with NDK installed
- Android device with ARCore support ([check your device](https://developers.google.com/ar/devices))
- USB debugging enabled on device

---

## Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/GhostSpeciesAR.git
cd GhostSpeciesAR

# 2. Install dependencies
npm install
npm install @viro-community/react-viro
npm install @react-native-community/geolocation

# 3. Add 3D model files (see Models section below)

# 4. Connect your Android device via USB

# 5. Build and run
npx react-native run-android
```

---

## 3D Models

Download each model from Sketchfab in **GLB format**, rename as shown, and place in:

```
android/app/src/main/assets/models/
```

| Filename | Model |
|---|---|
| `mammoth.glb` | [JWA Mammoth](https://skfb.ly/prts6) |
| `dodo.glb` | [Dodo \[ Extinct Bird \]](https://skfb.ly/6xFuB) |
| `thylacine.glb` | [Thylacine Sculpt](https://skfb.ly/6TARO) |
| `sabertooth.glb` | [Saber-toothed Cat](https://skfb.ly/pBuxB) |
| `pigeon.glb` | [Passenger Pigeon](https://skfb.ly/prPAR) |
| `great_auk.glb` | [Geirfugl – Great Auk](https://skfb.ly/6Y6TW) |
| `irish_elk.glb` | [Elk – Wild Mesh](https://skfb.ly/pwQBB) |
| `quagga.glb` | [Quagga](https://skfb.ly/pzTLO) |
| `rhino.glb` | [Black Rhinoceros](https://skfb.ly/pzJsT) |
| `toad.glb` | [Realistic Frog](https://skfb.ly/oOFwS) |

---

## Project Structure

```
src/
├── App.jsx                  # Root screen router
├── components/
│   ├── ARScene.jsx          # ViroReact AR scene — 3D model placement
│   ├── ARView.jsx           # Main camera screen + scan controls
│   ├── InfoCard.jsx         # Species detail bottom sheet
│   ├── Splash.jsx           # Opening screen with live counter
│   └── Journal.jsx          # Sightings log + challenges
├── data/
│   └── species.json         # All species data, model scales, colors
└── hooks/
    ├── useLocation.js       # GPS + reverse geocoding + species sorting
    └── useSound.js          # Animal sound playback
```

---

## How AR Placement Works

1. Press **SCAN** — app picks a species weighted by historical proximity to your GPS location
2. Point camera at a flat surface — ARCore detects horizontal planes
3. Tap the highlighted surface — 3D model spawns and floats with a gentle animation
4. Tap **LEARN ITS STORY** — species info card slides up with extinction details and a conservation link

---

## 3D Model Credits

**"JWA Mammoth"** by Tim — [skfb.ly/prts6](https://skfb.ly/prts6)
Licensed under [CC Attribution 4.0](http://creativecommons.org/licenses/by/4.0/)

**"Dodo [ Extinct Bird ]"** by BlueMesh — [skfb.ly/6xFuB](https://skfb.ly/6xFuB)
Licensed under [CC Attribution 4.0](http://creativecommons.org/licenses/by/4.0/)

**"Thylacine Sculpt"** by cherishloveart — [skfb.ly/6TARO](https://skfb.ly/6TARO)
Licensed under [CC Attribution-NonCommercial-ShareAlike 4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/)

**"Saber-toothed Cat [ai]"** by dinoguy263allo — [skfb.ly/pBuxB](https://skfb.ly/pBuxB)
Licensed under [CC Attribution 4.0](http://creativecommons.org/licenses/by/4.0/)

**"Passenger Pigeon"** by The Watt Institution — [skfb.ly/prPAR](https://skfb.ly/prPAR)
Licensed under [CC Attribution 4.0](http://creativecommons.org/licenses/by/4.0/)

**"Geirfugl – Great Auk"** by Náttúrufræðistofnun — [skfb.ly/6Y6TW](https://skfb.ly/6Y6TW)
Licensed under [CC Attribution 4.0](http://creativecommons.org/licenses/by/4.0/)

**"Elk – Wild Mesh"** by WildMesh 3D — [skfb.ly/pwQBB](https://skfb.ly/pwQBB)
Licensed under [CC Attribution 4.0](http://creativecommons.org/licenses/by/4.0/)

**"Quagga"** by Raven-Woods — [skfb.ly/pzTLO](https://skfb.ly/pzTLO)
Licensed under [CC Attribution 4.0](http://creativecommons.org/licenses/by/4.0/)

**"Black Rhinoceros"** by planeta-elefante — [skfb.ly/pzJsT](https://skfb.ly/pzJsT)
Licensed under [CC Attribution 4.0](http://creativecommons.org/licenses/by/4.0/)

**"Realistic Frog"** by maksroberthut — [skfb.ly/oOFwS](https://skfb.ly/oOFwS)
Licensed under [CC Attribution 4.0](http://creativecommons.org/licenses/by/4.0/)

---

## Contributing

Pull requests are welcome. For major changes, open an issue first.

---

## License

MIT — see [LICENSE](LICENSE)

> Species data sourced from IUCN Red List, GBIF, and paleontological records.
> Conservation links direct to WWF, IUCN, Audubon Society, and relevant NGOs.
