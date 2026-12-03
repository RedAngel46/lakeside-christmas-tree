import {chromium} from '/tmp/ml/pw/node_modules/playwright-core/index.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const base=process.argv[2]||'http://localhost:8773/';
const V=process.env.V||'161';
const browser=await chromium.launch({args:['--use-angle=metal','--ignore-gpu-blocklist']});const results=[];
async function check(name,fn){await fn();results.push(name);console.log('PASS',name)}
try{
 const ctx=await browser.newContext({viewport:{width:1440,height:900}});await ctx.route('**/rest/v1/**',r=>r.abort());await ctx.addInitScript(()=>addEventListener('load',()=>{auGate(false);AU.ready=true}));await ctx.route('**/version.json*',r=>r.fulfill({json:{v:V}}));const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(base+'?date=2026-12-28&time=13:00');await p.locator('#welcome158').waitFor();
 await check('Production build is v'+V+' with no test wallet banner',async()=>{assert.equal(await p.evaluate(()=>BUILD),V);assert.equal(await p.evaluate(()=>UI_PREVIEW),false);assert.equal(await p.locator('#previewBadge').count(),0)});
 await p.locator('#welcome158 .welcomeDone').click();
 await check('Standalone photo, three drawers and Your Christmas remain available',async()=>{assert.equal(await p.locator('#bar>.hudDrawer').count(),3);assert.equal(await p.locator('#bar>#snap').count(),1);await p.locator('#goals').click();assert.equal(await p.locator('#adv .door').count(),24);await p.locator('#gpX').click()});
 const progress=await p.evaluate(()=>{prog.got=SPEC.map(s=>s.id);prog.ch=CHL.slice(0,17).map(s=>s.id);who='Release test';saveNow();return {got:[...prog.got],ch:[...prog.ch]}});
 await p.reload();await p.waitForTimeout(1000);
 await check('Production reload preserves 36 Specials and all stored stars',async()=>{assert.deepEqual(await p.evaluate(()=>prog.got),progress.got);assert.deepEqual(await p.evaluate(()=>prog.ch),progress.ch);assert.equal(await p.locator('#welcome158').evaluate(e=>e.open),false)});
 await p.locator('#snap').click();await p.waitForFunction(()=>!!photoBlob&&document.getElementById('modal').style.display==='flex');
 await check('Production photo exports portrait, wide and optional stats',async()=>{await p.evaluate(()=>renderPhoto158());await p.locator('#photoFrame158').selectOption('wide');const withStats=await p.evaluate(async()=>{await renderPhoto158();await photo158.decode();return {w:photo158.naturalWidth,h:photo158.naturalHeight}});assert.ok(withStats.w>withStats.h);await p.locator('#photoStats158').uncheck();const height=await p.evaluate(async()=>{await renderPhoto158();await photo158.decode();return photo158.naturalHeight});assert.ok(height<withStats.h);const d=p.waitForEvent('download');await p.locator('#save').click();assert.equal((await d).suggestedFilename(),'lakeside-christmas-tree.png')});
 await p.keyboard.press('Escape');await p.locator('#lobB').click();await p.waitForTimeout(2600);
 await check('Production Visit & Share has bounded empty-state and no preview notice',async()=>{assert.match(await p.locator('#lob .lbL').innerText(),/No open lobbies right now/);assert.equal(await p.locator('#createInvite158').isVisible(),true);assert.equal(await p.locator('.previewOnline158').isVisible(),false)});
 await p.locator('#lbX').click();await p.setViewportSize({width:390,height:844});
 await check('Production phone Photo button is clickable and full-room export restores layout',async()=>{await p.locator('#snap').click();await p.waitForFunction(()=>document.getElementById('modal').style.display==='flex');await p.locator('#photoFrame158').selectOption('wide');const r=await p.evaluate(async()=>{await renderPhoto158();await photo158.decode();return {w:photo158.naturalWidth,h:photo158.naturalHeight,viewport:W}});assert.ok(r.w>r.h);assert.equal(r.viewport,390);await p.keyboard.press('Escape')});
 await p.setViewportSize({width:1280,height:760});await p.locator('#vgo').click();await p.waitForFunction(()=>V3.on&&S3);await p.waitForTimeout(1500);if(await p.locator('#lbX').isVisible())await p.locator('#lbX').click();
 await check('Production Old Town controls and five treat labels remain available',async()=>{assert.equal(await p.locator('#vTreats>span[title]').count(),5);await p.locator('#vSide summary').click();assert.equal(await p.locator('#vPhoto158').isVisible(),true);await p.locator('#vPhoto158').click();await p.waitForFunction(()=>document.getElementById('modal').style.display==='flex');assert.equal(await p.evaluate(()=>document.body.classList.contains('photoCapture158')),false)});
 await check('Production UI raises no JavaScript errors',async()=>assert.deepEqual(errors,[]));await ctx.close();
 const normal=await browser.newContext({userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'});await normal.route('**/rest/v1/**',r=>r.abort());await normal.route('**/version.json*',r=>r.fulfill({json:{v:V}}));const np=await normal.newPage();await np.goto(base);
 await check('Normal browsers retain the sign-in gate',async()=>{assert.equal(await np.evaluate(()=>AU.ready),false);assert.match(await np.locator('body').innerText(),/Sign in/)});await normal.close();
 const r={outcome:'passed',passed:results.length,failed:0,skipped:0,results};fs.writeFileSync('tools/release-validation.json',JSON.stringify(r,null,2)+'\n');console.log(JSON.stringify(r,null,2))
}catch(e){console.error(JSON.stringify({outcome:'failed',passed:results.length,failed:1,skipped:0,error:e.stack},null,2));process.exitCode=1}finally{await browser.close()}
