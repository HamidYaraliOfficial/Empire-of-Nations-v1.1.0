import {open} from './ui-test.mjs';
const {pg, errs, close} = await open(851, 393);
const clear = async () => { for (let k = 0; k < 6; k++) { const b = await pg.$('#ev:not([hidden]) [data-a="evc"], #ev:not([hidden]) [data-a="evn"]'); if (!b) break; await b.click(); await pg.waitForTimeout(150); } };
await pg.click('[data-a="new"]'); await pg.click('[data-a="tosel"]'); await pg.fill('.sel .in', 'Japan'); await pg.waitForTimeout(300); await pg.click('.sel .lst .row'); await pg.click('.sel [data-a="pick"]'); await pg.waitForTimeout(1200);
for (let i = 0; i < 3; i++) { await pg.click('#endb'); await pg.waitForTimeout(1300); await clear(); }
const before = await pg.evaluate(() => document.querySelector('#stats .st b').textContent + '|' + document.querySelectorAll('#stats .st b')[1].textContent);
await pg.waitForTimeout(500);
// manual slot save
await pg.click('[data-a="open"][data-v="game"]'); await pg.click('.mi[data-v="save"]'); await pg.click('[data-a="save"][data-v="2"]'); await pg.waitForTimeout(400);
// simulate app kill: reload page (new JS context, same storage)
await pg.reload(); await pg.waitForFunction(() => window.__ready === true, null, {timeout: 40000}); await pg.waitForTimeout(600);
console.log('continue button present:', !!(await pg.$('[data-a="cont"]')));
await pg.click('[data-a="cont"]'); await pg.waitForTimeout(1500); await clear();
const after = await pg.evaluate(() => document.querySelector('#top .who b').textContent + '|' + document.querySelector('#stats .st b').textContent);
console.log('before', before, 'after continue', after);
// load slot 2 from main menu
await pg.click('[data-a="open"][data-v="game"]'); await pg.click('.mi[data-v="quit"]'); await pg.waitForTimeout(600); await pg.click('[data-a="loadm"]'); await pg.waitForTimeout(500);
console.log('slots with load button:', await pg.evaluate(() => document.querySelectorAll('#mbody [data-a="load"]').length));
await pg.click('#mbody [data-a="load"][data-v="2"]'); await pg.waitForTimeout(1500); await clear(); console.log('slot2 loaded date', await pg.evaluate(() => document.querySelector('#stats .st b').textContent));
await pg.click('#endb'); await pg.waitForTimeout(1500); console.log('turn after load ok', await pg.evaluate(() => document.querySelector('#stats .st b').textContent));
console.log('errs', errs); await close();
