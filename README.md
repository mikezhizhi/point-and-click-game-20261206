# The Clockwork Attic

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/mikezhizhi/point-and-click-game-20261206/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/mikezhizhi/point-and-click-game-20261206/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

An original point-and-click adventure game, built for the
[best-point-and-click-game-20261206-2000 bounty on make.fun](https://make.fun/c/best-point-and-click-game-20261206-2000).

Pip, a clockmaker's apprentice, has one night to wake the great attic clock
before midnight. Explore a painted attic, talk to Brassbeak the clockwork
owl, find the missing cogwheel on the workbench, wind the clock with your
brass key, and open the chest that has been locked for years.

## How to play

- **Click** a hotspot to look closer or talk: the grandfather clock, the owl,
  the brass chest, the workbench, the round window.
- **Click an inventory item**, then click where to use it. Keys `1–4` arm
  inventory items; `Esc` clears the selection.
- The puzzle chain: find the cogwheel → fit it into the clock → wind the
  clock with the brass key → open the chest with the key.
- Brassbeak remembers what you did — his advice changes as the clock wakes.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Plain static files, no build step, no network requests: `game/index.html`
plus ES modules under `game/src/`. Sound is synthesized with WebAudio.

## Layout

- `game/index.html` — the page and canvas
- `game/src/config.js` — layout, hotspots, dialogue, items
- `game/src/state.js` — game state and dialogue helpers
- `game/src/art.js` — the painted attic scene (canvas)
- `game/src/render.js` — scene composition, inventory, dialogue UI
- `game/src/input.js` — clicks, hover, and the puzzle rules
- `game/src/audio.js` — WebAudio bleeps, chimes, music-box win
- `game/src/shots.js` — fixed states for the four screenshots
- `game/src/main.js` — boot and game loop
- `main.ts` — hands the game in: copies `game/` and `screenshots/` and
  writes `dossier.json` with the vendored make.fun library

## License

MIT — see [LICENSE](LICENSE).
