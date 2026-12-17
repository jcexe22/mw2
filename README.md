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

### Project

The source is in `game/`. TypeScript runs a fixed-step match simulation, Three.js renders the hall and animated figures, and Web Audio spatializes the effects. The build generates the ambient noise bed and grain texture. Scene meshes, equipment, characters and base textures are generated in the browser. Photographic surface detail streams in after the base scene loads. The build verifies each source texture against the SHA-256 digest in `game/tools/materials.json`. The browser loads its resources from this site. Third-party license texts are available in Settings.

The production entry point and its versioned assets are checked into the repository root for branch-based GitHub Pages. The [build and browser workflow](.github/workflows/verify.yml) also creates a deployable Pages artifact from the TypeScript source. It runs on source changes. Its separate deployment job is available for manual runs when Pages is configured to use Actions.

### Art credits

The hall uses [Worn Concrete Floor](https://polyhaven.com/a/concrete_floor_worn_001), [Concrete Wall 007](https://polyhaven.com/a/concrete_wall_007), [Weathered Brown Planks](https://polyhaven.com/a/weathered_brown_planks) and [Rusty Metal 04](https://polyhaven.com/a/rusty_metal_04) under [Poly Haven’s CC0 license](https://polyhaven.com/license). The illustrated menu background was made with OpenAI image generation. No footage, sound recordings, logos or game assets were extracted from the reference clip.

This independent game has no affiliation with a commercial franchise.
