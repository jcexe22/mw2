# SHIFTLINE

A solo 4v4 arcade light-tag match in Transfer Hall 08. Join Harbor or Forge and race the clock against a computer-controlled squad. The main menu uses an original illustration. Team selection, gear previews and matches use real-time 3D rendering. All characters, equipment and locations are fictional.

### Play

Open [SHIFTLINE on GitHub Pages](https://jcexe22.github.io/mw2/) in a WebGL 2 desktop browser. Choose **Play**, choose a difficulty, then **Start match**. A mouse and keyboard work best. There’s no account, game server or download required.

| Input | Action |
| --- | --- |
| W A S D | Move |
| Shift / Space / C | Sprint / jump / crouch |
| Mouse / arrow keys | Look |
| Left / right mouse | Pulse / focus |
| R / F | Recharge / switch device |
| Q | Throw selected utility |
| Tab / Esc or P | Scores / pause |

Open **Loadouts** to edit three saved kits. The eight device classes have different pulse strengths, ranges and charge capacities. Each tag earns 100 XP. A completed match earns 250 XP, or 400 XP for a win. Challenges add another 200 XP each. Progress stays in the current browser profile and can be lost when site data is cleared.

### South Quay, 2004

Transfer Hall 08 has a working depot theme. Look for the loading-bay forklifts, overhead crane cab, rotating extractors, folded freight panels, waxed canvas and dated dispatch signs. The optical devices use enamel casings and moving battery needles. The map footprint, local profile key, team rules, gear stats and controls are preserved.

**Settings → Display** adjusts render scale relative to the selected preset, texture filtering, shadows, freight detail, frame cap, sun shafts and reflections. Low disables the reflection probe and dust. **Sound & motion** has separate hall ambience and camera motion sliders. Mouse turning stays direct at every motion setting. The frame counter includes a rolling 1% low once 100 samples are available.

### How to verify a build

From `game/` on a development machine with Node 24, use `npm ci`, `npm run build`, `node tools/sim-test.mjs` and `npm test` with Playwright Chromium installed. Serve the output under a subdirectory to check relative asset URLs. For the branch-based site, publish `game/dist/index.html` and its versioned `assets/` in the repository root together. Players only need the Pages link.

The build checks SHA-256 hashes of the site's local scans, makes a deck lighting texture from the collision footprints in `src/env/cargo.ts`, verifies the GLB structure and checks the production entry point. The four GLB objects are generated offline by `blender -b --factory-startup -t 3 --python-exit-code 1 -P tools/depot.py` with Blender 4.3. The GLB is checked in, so the normal build needs no Blender installation.

To inspect an active match during development, read `window.shiftline()`. Its performance field includes frame interval metrics and main-thread time. WebGL GPU timings require the frame counter and the browser timer extension. Null indicates unavailable data. Timing counts up to 480 recent frames. The 1% low is 1000 divided by the mean of the slowest 1% of frame intervals in milliseconds, rounded up to a whole sample count. Memory statistics include the JavaScript heap where available and Three.js object counts. They do not measure VRAM.

### Project

The source is in `game/`. TypeScript runs a fixed-step match simulation, Three.js renders the hall and animated figures, and Web Audio spatializes the effects. The build generates the ambient noise bed and grain texture. The hall uses batched architecture and a quantized Blender mesh pack. Photographic surface detail and lighting data load during startup. Camera and runner positions interpolate between 90 Hz updates. Both selected devices are prepared before play. The build verifies each source texture against the SHA-256 digest in `game/tools/materials.json`. The browser loads its resources from this site. Third-party license texts are available in Settings.

The production entry point and its versioned assets are checked into the repository root for branch-based GitHub Pages. The [build and browser workflow](.github/workflows/verify.yml) also creates a deployable Pages artifact from the TypeScript source. It runs on source changes. Its separate deployment job is available for manual runs when Pages is configured to use Actions.

### Art credits

The hall uses [Worn Concrete Floor](https://polyhaven.com/a/concrete_floor_worn_001), [Concrete Wall 007](https://polyhaven.com/a/concrete_wall_007), [Weathered Brown Planks](https://polyhaven.com/a/weathered_brown_planks) and [Rusty Metal 04](https://polyhaven.com/a/rusty_metal_04) under [Poly Haven’s CC0 license](https://polyhaven.com/license). The illustrated menu background was made with OpenAI image generation. No footage, sound recordings, logos or game assets were extracted from the reference clip.

This independent game has no affiliation with a commercial franchise.
