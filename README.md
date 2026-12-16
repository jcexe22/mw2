# SHIFTLINE

A solo 4v4 arcade light-tag match in Transfer Hall 08. Join Harbor or Forge and race the clock against a computer-controlled squad. All characters, equipment and locations are fictional.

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
| Tab / Esc | Scores / pause |

Open **Loadouts** to edit three saved kits. The eight device classes have different pulse strengths, ranges and charge capacities. Each tag earns 100 XP. A completed match earns 250 XP, or 400 XP for a win. Challenges add another 200 XP each. Progress stays in the current browser profile and can be lost when site data is cleared.

### Project

The source is in `game/`. TypeScript runs a fixed-step match simulation, Three.js renders the hall and animated figures, and Web Audio spatializes the effects. The build generates the ambient noise bed and grain texture. Scene meshes, surface maps, equipment and characters are generated from the original source at runtime. The browser loads its resources from this site. Third-party license texts are available in Settings.

This independent game has no affiliation with a commercial franchise.
