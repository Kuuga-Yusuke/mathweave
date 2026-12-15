'use strict';
const {chromium}=require('playwright-core'),path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const errors=[];
 try{
 for(const width of [1366,390,320]){
  const touch=width<700,height=touch?812:850;
  const p=await browser.newPage({viewport:{width,height},offline:true,hasTouch:touch,isMobile:touch});
  p.setDefaultTimeout(6000);p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await p.goto(url);await p.evaluate(()=>document.fonts.ready);
  const E=s=>p.evaluate(s),run=async s=>{await E(s+';redraw()');await p.waitForTimeout(55)};
  const hit=async act=>{await p.locator('[data-act="'+act+'"]:visible').first().click();await p.waitForTimeout(80)};
  const pt=(x,y,dx=0,dy=0)=>E('(()=>{const r=canvas.getBoundingClientRect();return [r.x+G.x('+x+')+('+dx+'),r.y+G.y('+y+')+('+dy+')]})()');
  const move=async (point)=>{await p.mouse.move(...point);await p.waitForTimeout(65)};
  const dragBetween=async(a,b)=>{await p.mouse.move(...a);await p.mouse.down();await p.mouse.move(...b,{steps:9});await p.waitForTimeout(40);await p.mouse.up();await p.waitForTimeout(65)};
  const drift=touch?7:4;
  const error=(n,v)=>assert.ok(Math.abs(n-v)<1e-6,n+' ≠ '+v);
  if(width===320)await run('switchLanguage()');
  await run('openModule("calc",0);S.x0=.7;S.h=1.1;updateRanges()');
  const origin=await pt(.7,.245,drift);
  await dragBetween(await pt(1.8,1.62),origin);
  assert.deepEqual(await E('[S.x0,S.h,cache.rates.m,Number.isNaN(cache.rates.sec),!!handles.find(h=>h.key==="h"),Number(document.querySelector("[data-num=h]").value)]'),[.7,0,.7,true,true,0]);
  assert.ok(await E('!!document.querySelector(".meet-note")&&extra.snap.point.kinds.has("contact")'));
  await dragBetween(await pt(.7,.245),await pt(-.85,.36125));assert.ok(await E('S.h<-1.45&&S.x0===.7'));
  await hit('secantToggle');assert.deepEqual(await E('[S.secant,handles.some(h=>h.key==="h"),!!document.querySelector("[data-range=h]")]'),[false,false,false]);
  await hit('secantToggle');assert.ok(await E('S.h<0&&S.secant'));
  await run('S.x0=.7;S.h=1.2;updateRanges()');
  await dragBetween(await pt(1.4,1.155),origin);
  assert.deepEqual(await E('[S.x0,S.h]'),[.7,0]);
  await hit('undo');error(await E('S.h'),1.2);
  await run('S.h=.5;S.x0=.035;updateRanges()');
  const endpoint=await E('snappedControl("h",.01,{})');
  error(endpoint,.01);
  await dragBetween(await pt(.535,.535*.535/2),await pt(.035,.0006125,-2));
  assert.deepEqual(await E('[S.x0,S.h]'),[.035,0]);
  if(!touch){
   await p.keyboard.down('Alt');await dragBetween(await pt(.035,.0006125),await pt(.035,.0006125,6));await p.keyboard.up('Alt');
   assert.ok(await E('S.h>.04&&S.x0===.035'));
   await run('S.x0=.7;S.h=1;updateRanges()');
   const slider=p.locator('[data-range=h]'),r=await slider.boundingBox();
   await p.mouse.click(r.x+r.width/2+1,r.y+r.height/2);await p.waitForTimeout(100);
   assert.equal(await E('S.h'),0)
  }
  await run('openModule("geo",0);S.h=.5;S.k=-.25;S.m=0;S.c=.7;render()');
  const before=await E('[JSON.stringify(S),undos.length]');
  const see=async(x,y,role,dx=drift,dy=1)=>{
    const pos=await pt(x,y,dx,dy);await move(pos);
    const v=await E('cache.geoRead');
    assert.ok(v?.snapped&&v.kinds.includes(role),JSON.stringify({width,x,y,role,v}));error(v.x,x);error(v.y,y)
  };
  await see(.5-Math.sqrt(9.75),-.25,'focus');
  await see(.5,-.25,'center');await see(.5,2.25,'vertex');
  const A=await E('conic().xy[0]');await see(A.x,A.y,'intersection');
  await see(.5,.7,'midpoint');assert.deepEqual(await E('[JSON.stringify(S),undos.length]'),before);
  await move(await pt(.5+4*Math.cos(.83),-.25+2.5*Math.sin(.83)));
  assert.ok(await E('cache.geoRead?.kind==="curve"&&!cache.geoRead.snapped'));
  await move(await pt(-1.15,.7));assert.equal(await E('cache.geoRead?.kind'),'line');
  await hit('geoVisibility');await move(await pt(A.x,A.y));assert.notEqual(await E('cache.geoRead?.kind'),'intersection');
  await see(.5,-.25,'center');
  await hit('snapToggle');await move(await pt(.5,-.25,2));assert.ok(!await E('cache.geoRead?.snapped'));
  await hit('snapToggle');await hit('geoVisibility');await hit('tool:tangent');
  await move(await pt(4.5,-.25,-drift));await p.mouse.click(...await pt(4.5,-.25,-drift));await p.waitForTimeout(100);
  assert.deepEqual(await E('[S.vertical,S.c,conic().kind]'),[true,4.5,'相切']);
  await hit('tool:pan');await see(4.5,-.25,'tangent',-drift);
  await run('openModule("geo",9);S.h=-.45;S.k=.15;S.m=.32;S.c=-1;render()');
  await see(-.45,.15,'center');
  if(touch){
   await p.touchscreen.tap(...await pt(-.45,.15,3));await p.waitForTimeout(80);assert.equal(await E('cache.geoRead?.kind'),'center')
  }else{
   await p.keyboard.down('Alt');await move(await pt(-.45,.15,-3));assert.ok(!await E('cache.geoRead?.snapped'));await p.keyboard.up('Alt')
  }
  await run('openModule("geo",6);S.h=-1;S.k=.35;S.vertical=false;S.m=0;S.c=1.5;render()');
  await see(-1,.35,'vertex');await see(0,.35,'focus');
  assert.ok(await E('conic().xy.length===1&&conic().kind!=="相切"&&!geometryPoints(conic()).some(q=>q.kind==="tangent")'));
  await run('openModule("geo",3);S.m=0;S.c=.6;render()');
  await see(Math.hypot(2.5,1.6),0,'focus');await see(-2.5,0,'vertex');
  const h=await E('cache.linePts[0]');await dragBetween(await pt(h.x,h.y),await pt(-Math.hypot(2.5,1.6),0,2));
  assert.ok(await E('abs(S.c-S.m*Math.hypot(2.5,1.6))<1e-7'));
  await run('openModule("geo",9);S.vertical=false;S.m=0;S.c=1;S.view.z=.78;render()');
  const data=await E('(()=>{const d=geoHandleDrag(0);return [d.moving,d.fixed,d.tangencies]})()');
  assert.ok(data[2].length===2);
  const t=data[2].sort((a,b)=>Math.abs(a.y)-Math.abs(b.y))[0];
  const tx=(t.x-data[1].x)*1.18+data[1].x,ty=(t.y-data[1].y)*1.18+data[1].y;
  await dragBetween(await pt(data[0].x,data[0].y),await pt(tx,ty,2,-1));
  assert.equal(await E('conic().kind'),'相切');
  await run('loadExam("h26-11");actions.trial(2);if(drawingOverlay())actions.figure();redraw()');
  if(await E('S.threeCircles&&!drawingOverlay()')){
    assert.equal(await E('geometryPoints(conic()).filter(p=>p.kinds.includes("center")).length'),3);
    assert.equal(await E('geometryPoints(conic()).filter(p=>p.kinds.includes("contact")).length'),3)
  }
  await run('openModule("geo",0)');
  assert.ok(await E('document.querySelector(".toolbar").scrollWidth<=document.querySelector(".toolbar").clientWidth+2'));
  assert.deepEqual(errors,[]);console.log('Secants, hover, line handles, conic tangencies, hidden states, bypass and viewports',width,'OK');await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
