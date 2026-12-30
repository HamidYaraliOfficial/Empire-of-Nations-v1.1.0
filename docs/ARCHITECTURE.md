# Architecture
- `src/core.js` - simulation (no DOM): state `S`, world loading, economy (`econ`), monthly `processTurn`, armies/pathfinding/battles/sieges, diplomacy and peace, events, missions, covert ops, victory/achievements, `serialize/deserialize`.
- `src/ai.js` - AI hooks (`hooks.ai`, `hooks.aiPeace`): budget, research, construction, recruiting, diplomacy, war decisions, army orders, peace.
- `src/data.js` - data-driven definitions (resources, terrain, governments, policies, units, techs, buildings, events, achievements, scenarios, blocs).
- `src/store.js` - persistence (IndexedDB + checksum, localStorage fallback, emergency copy, meta index).
- `src/map.js` - canvas renderer (raster province map 2400x1200, 12 layers, camera, labels, armies, input, procedural flags).
- `src/ui.js`, `views.js`, `uistate.js` - screens, HUD, modals, actions, icons, social promo, tour.
- `src/audio.js` - synthesised music/effects. `src/i18n.js`, `src/fa.js` - localisation (English phrases are keys).
- `scripts/` - data generation (`build-data.mjs`), logo/icons, bundle, keystore, offline APK build, screenshots.
- `android/` - Java WebView shell + Gradle project. Content is served from `assets/www` via `https://appassets.androidplatform.net/`.
Design rules: simulation is independent from rendering; AI reads simulation data directly; new content is added in `data.js`.
Data: Natural Earth geometry (world-atlas); provinces are deterministic k-means subdivisions (not official admin borders).
