<div align="center">

<img src="docs/icon.png" width="120" alt="Empire of Nations icon">

# Empire of Nations · امپراتوری ملت‌ها

**Build Your Nation. Command Your Army. Shape the World.**

Offline turn-based grand strategy for Android — 180 countries, 838 provinces, economy, trade, technology, armies, diplomacy, AI, missions. Persian (RTL) + English. No ads, no permissions.

`v1.1.0` · Android 7.0+ · WebView shell · MIT

[**Follow the creator on LinkedIn**](https://ir.linkedin.com/in/hamidyaraliofficial) · [**Instagram**](https://www.instagram.com/hamidyaraliofficial/)

</div>

| | |
|---|---|
| ![](docs/screenshots/en_01_main_menu.jpg) | ![](docs/screenshots/en_04_world_political.jpg) |
| ![](docs/screenshots/en_09_war_military_map.jpg) | ![](docs/screenshots/en_12_missions.jpg) |
| ![](docs/screenshots/fa_06_diplomacy.jpg) | ![](docs/screenshots/fa_10_terrain_map.jpg) |

## Features
- Interactive world map: 180 countries, 838 procedural provinces, 12 layers (political, terrain, population, economy, military, diplomacy, resources, infrastructure, stability, supply, trade, technology), pinch/double-tap zoom.
- Monthly economy, world trade with 11 resources and dynamic prices, tariffs/embargoes, 8 economic policies, 16 buildings, 50 technologies (10 branches).
- Armies (infantry, artillery, armor, air, fleet), pathfinding, battles with terrain/forts/morale/supply, sieges, occupation, peace deals (white peace, annexation, vassalage, reparations).
- Diplomacy (relations, alliances, pacts, trade, access, aid, embargo, calls to arms, unions) and covert operations.
- AI for every country: 8 personalities, 4 difficulty levels.
- 7 scenarios: Modern World 2025, Fractured World, Equal Powers, and stylised **1914 / 1939 / 1962 / 2100** (era alliances and technology on *modern* borders), plus a simple scenario editor.
- Missions with rewards, 23 events, 20 achievements, Hall of Fame, statistics and charts, hotseat multiplayer (2–4), sandbox / world conquest / challenge modes.
- Autosave every turn (IndexedDB), manual slots, quick save, backup, *Continue* on the main menu.
- Persian with full RTL + English; three graphics tiers (Low / High / Ultra, auto-detected).

## Run in a browser (development)
```bash
npm ci
npm run bundle                 # esbuild -> assets/www/js/game.js (target chrome61)
python3 -m http.server -d assets/www 8080   # open http://localhost:8080
```

## Build the Android APK
Offline path (what the release was built with): JDK 11+, `aapt`, `zipalign`, `apksigner`, `dx`, and an `android.jar` (Ubuntu: `apt install openjdk-21-jdk-headless aapt apksigner zipalign dalvik-exchange libandroid-23-java`).
```bash
npm ci
npm run keystore               # creates ./Keystore (JKS, RSA 4096) - keep it secret and backed up!
npm run apk                    # -> ./dist/empire-of-nations-<version>-release.apk (v1+v2+v3 signed; refuses debug certs)
```
GitHub Actions: `.github/workflows/android-release.yml` (secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`). Android Studio/Gradle project: `android/` (AGP 8.7.3, Gradle 8.9). *The Actions workflow and the Gradle project were written but never executed by the author's tooling; the offline path was.*

Other scripts: `npm run data` (regenerate world data, deterministic), `npm run logo`, `npm run screenshots`, `npm run test:sim`, `npm run test:ui` (needs `npm i -D playwright`).

## Honest status & limitations
- Android 7.0+ only (a WebView-based build cannot run on Android 4).
- Provinces are generated subdivisions, not official administrative borders; country statistics are approximate; era scenarios use modern borders.
- Air/naval war and supply are simplified; only Persian and English; no online multiplayer yet.
- Not yet verified on a physical phone by the author's tooling (see `docs/` and `CHANGELOG.md`) — please report issues.

## Author
**Hamid Yarali (حمید یارعلی)** — if you enjoy the game, follow and send feedback:
[LinkedIn](https://ir.linkedin.com/in/hamidyaraliofficial) · [Instagram](https://www.instagram.com/hamidyaraliofficial/)

---

## فارسی
**امپراتوری ملت‌ها** یک بازی استراتژی نوبتی آفلاین برای اندروید است: نقشهٔ جهان با ۱۸۰ کشور و ۸۳۸ استان، اقتصاد و تجارت، درخت فناوری، ارتش و جنگ، دیپلماسی، هوش مصنوعی، مأموریت‌ها و هفت سناریو. فارسی (راست‌به‌چپ) و انگلیسی؛ بدون تبلیغ و بدون مجوز.

- **اجرا در مرورگر:** `npm ci && npm run bundle` سپس `python3 -m http.server -d assets/www 8080`
- **ساخت APK:** `npm run keystore` سپس `npm run apk` (خروجی در `dist/`). پوشهٔ `Keystore/` محرمانه است؛ از آن چند نسخهٔ پشتیبان نگه دارید.
- **محدودیت‌ها:** فقط اندروید ۷ به بالا؛ استان‌ها تولیدشده‌اند نه رسمی؛ سناریوهای دوره‌ای روی مرزهای امروزی‌اند.
- **سازنده:** حمید یارعلی — اگر بازی را دوست داشتید دنبالم کنید و نظرتان را بنویسید: [لینکدین](https://ir.linkedin.com/in/hamidyaraliofficial) · [اینستاگرام](https://www.instagram.com/hamidyaraliofficial/)
