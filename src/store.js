// Persistence: IndexedDB (large, atomic) with checksum, localStorage fallback + synchronous emergency copy.
// Small "meta" records live in localStorage so the menus can list saves instantly.
export const SLOTS = ['auto', 'auto2', 'quick', '1', '2', '3', 'backup', 'emerg'];
export const LISTED = ['auto', 'auto2', 'quick', '1', '2', '3', 'backup'];
const ls = {get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, del: k => { try { localStorage.removeItem(k); } catch (e) {} }};
let dbp = null;
const hash = s => { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i += 7) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return (h ^ s.length) >>> 0; };
function db() { if (dbp) return dbp; dbp = new Promise(res => { try { if (!window.indexedDB) return res(null); const rq = indexedDB.open('eon_saves', 1); rq.onupgradeneeded = () => { rq.result.createObjectStore('s'); }; rq.onsuccess = () => res(rq.result); rq.onerror = () => res(null); rq.onblocked = () => res(null); } catch (e) { res(null); } }); return dbp; }
async function idbPut(slot, text) { const d = await db(); if (!d) return false; return new Promise(res => { try { const tx = d.transaction('s', 'readwrite'); tx.objectStore('s').put({d: text, sum: hash(text), ts: Date.now()}, slot); tx.oncomplete = () => res(true); tx.onerror = tx.onabort = () => res(false); } catch (e) { res(false); } }); }
async function idbGet(slot) { const d = await db(); if (!d) return null; return new Promise(res => { try { const rq = d.transaction('s').objectStore('s').get(slot); rq.onsuccess = () => res(rq.result || null); rq.onerror = () => res(null); } catch (e) { res(null); } }); }
async function idbDel(slot) { const d = await db(); if (!d) return; return new Promise(res => { try { const tx = d.transaction('s', 'readwrite'); tx.objectStore('s').delete(slot); tx.oncomplete = tx.onerror = () => res(); } catch (e) { res(); } }); }
export const metaOf = slot => { try { return JSON.parse(ls.get('eon_meta_' + slot) || 'null'); } catch (e) { return null; } };
export async function saveSlot(slot, text, meta) {
  let ok = await idbPut(slot, text);
  if (ok) ls.del('eon_save_' + slot); else ok = ls.set('eon_save_' + slot, text);
  if (!ok) return false; meta.ts = Date.now(); meta.sz = text.length; ls.set('eon_meta_' + slot, JSON.stringify(meta)); return true; }
// synchronous copy for pagehide/kill situations (async IndexedDB may not finish)
export function saveEmergency(text, meta) { if (ls.set('eon_save_emerg', text)) { meta.ts = Date.now(); meta.sz = text.length; ls.set('eon_meta_emerg', JSON.stringify(meta)); return true; } return false; }
export async function loadSlot(slot) {
  const r = await idbGet(slot); if (r && r.d && r.sum === hash(r.d)) return r.d; const l = ls.get('eon_save_' + slot); return l || null; }
export async function delSlot(slot) { await idbDel(slot); ls.del('eon_save_' + slot); ls.del('eon_meta_' + slot); }
export function newest() { let best = null; for (const s of SLOTS) { const m = metaOf(s); if (m && (!best || (m.ts || 0) > (best.m.ts || 0))) best = {slot: s, m}; } return best; }
export const hasAnySave = () => !!newest();
export async function migrateOld() { for (const s of ['auto', 'quick', '1', '2', '3']) { const m = metaOf(s); if (m && !m.ts) { m.ts = 1; ls.set('eon_meta_' + s, JSON.stringify(m)); } } }
