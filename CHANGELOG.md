# Changelog

## 1.1.0 - 2026-12
### Fixed
- **Saving:** *Continue* and *Load Game* from the main menu threw an error right after the app was launched (missing HUD element). Fixed and covered by `tests/persist-test.mjs` (play, save, kill app, Continue).
- Saves moved from localStorage to **IndexedDB** (large quota, checksum) with localStorage fallback; autosave **every turn** (two alternating slots) plus a synchronous emergency copy when the app goes to the background; *Continue* opens the newest save by timestamp; hotseat state (`cur`) is saved.
### Added
- 4 era scenarios on modern borders: **1914, 1939, 1962, 2100** (stylised alliances, technology caps/bonus, economy scale).
- **Missions** (3 active, rewards: money / influence / stability), **covert operations** (steal technology, incite unrest, sabotage), **Hall of Fame**.
- 9 events (23 total), 10 achievements (20 total), *Survival* victory = 50 years from the scenario start.
- *How to Play* guide + first-run quick tour.
- Creator promo with LinkedIn and Instagram buttons (main menu, game menu, settings, credits, game over, one-time soft prompts at turns 20 and 90). Links open via a whitelisted native bridge (`EONNative.openUrl`).
- Icons in the top bar and menus, animated sea shimmer, compact main menu for small screens.
### Changed
- AI budget recovery (cuts research/security spending, clears build queues when deeply in debt); tension in era scenarios makes rival blocs more war-prone.

## 1.0.0
First release: world map (180 countries, 838 procedural provinces), 12 layers, monthly economy and trade, 50 technologies, armies/battles/sieges/peace deals, diplomacy, AI (8 personalities, 4 difficulties), events, achievements, statistics, 3 scenarios + simple editor, hotseat, fa/en with RTL, offline Android WebView shell.
