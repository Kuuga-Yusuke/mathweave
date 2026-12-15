'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  const ctx=await b.newContext({viewport:{width:1440,height:900},offline:true}),errors=[],http=[];
  ctx.on('request',r=>{if(/^https?:/.test(r.url()))http.push(r.url())});ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
  const p=await ctx.newPage();p.setDefaultTimeout(6000);
  const f=n=>pathToFileURL(path.join(__dirname,'../',n+'.html')).href;
  await p.goto(f('数境-LaTeX试绘卡'));
  const links=await p.locator('a.jump').count();assert.equal(links,76);
  const [lab]=await Promise.all([ctx.waitForEvent('page',{timeout:7000}),p.locator('a.jump[href$="/60"]').click()]);
  await lab.waitForURL(url=>url.protocol==='file:'&&url.pathname.endsWith('.html'),{waitUntil:'load',timeout:14000});await lab.waitForFunction('typeof S!=="undefined"&&S.card===59&&S.type==="param2"',null,{timeout:5500});
  await lab.evaluate(()=>document.fonts.ready);
  assert.equal(await lab.evaluate('!!pairedAxes()'),true);assert.ok(await lab.evaluate('abs(S.ecc-Math.sqrt(.75))<1e-7'));
  await lab.locator('[data-act=coordSteps]').click();assert.equal(await lab.locator('#modal .katex-error').count(),0);
  await lab.locator('[data-act=convertImplicit]').click();await lab.waitForTimeout(300);assert.equal(await lab.evaluate('compiled.model.conic.type'),'ellipse');
  await lab.locator('[data-act="plotTab:plot"]').click();
  await lab.locator('[data-act=new]').first().click();await lab.fill('#formula-entry','\\\\rho=4\\\\cos\\\\theta'.replaceAll('\\\\','\\'));await lab.locator('[data-act=commit]').click();
  await lab.locator('[data-act="angleAt:0.5"]').click();await lab.waitForTimeout(440);await lab.reload();await lab.waitForTimeout(100);
  assert.equal(await lab.evaluate('S.type'),'polar');assert.ok(await lab.evaluate('abs(S.t-PI/2)<1e-8'));
  await lab.locator('[data-act="plotTab:param2"]').click();assert.equal(await lab.evaluate('S.card'),59);
  await lab.locator('[data-act="plotTab:polar"]').click();assert.ok(await lab.evaluate('abs(S.t-PI/2)<1e-8'));
  await lab.locator('[data-act="coordinateExams"]').click();await lab.locator('#bank [data-act="exam:h20l-22"]').click();await lab.locator('[data-act="exam:h20a-22（2）"]').click();
  await lab.locator('[data-act="trial:1"]').click();await lab.waitForTimeout(100);assert.ok(await lab.evaluate('abs(compiled.at(S.t).x-1/4)<1e-8'));
  await lab.locator('[data-act="solution"]').click();assert.equal(await lab.locator('#modal .katex-error').count(),0);assert.equal(await lab.locator('#modal a.source').count(),1);
  console.log('OFFLINE direct links, formula input, saved modes, e, polar and historical task',links,'requests',http,'errors',errors);
  assert.deepEqual(http,[]);assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
