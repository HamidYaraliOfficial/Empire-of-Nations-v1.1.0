// Works both inside the delivery package (Source/ next to Keystore/, APK/, Logo/) and in a fresh git clone (everything under the repo root).
import fs from 'fs';
const pick = (a, b) => fs.existsSync(a) ? a : b;
export const LOGO = pick('Logo', '../Logo');
export const KS = process.env.KEYSTORE_DIR || pick('../Keystore', 'Keystore');
export const OUT = process.env.OUT_DIR || pick('../APK', 'dist');
export const SHOTS = pick('../Screenshots', 'docs/screenshots');
