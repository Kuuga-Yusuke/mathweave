'use strict';
const {chromium}=require('playwright-core'),{pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true}),errors=[],network=[];
try{
 const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
 for(const [width,height] of [[1370,855],[390,844],[320,742]]){
  const mobile=width<760,p=await b.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,offline:true});
  p.on('pageerror',e=>{errors.push(e.stack);console.log(e.stack)});p.on('request',r=>{if(/^http/.test(r.url()))network.push(r.url())});
  p.setDefaultTimeout(4500);await p.goto(url);await p.evaluate(()=>document.fonts.ready);
  const E=s=>p.evaluate(s),wait=ms=>p.waitForTimeout(ms||63);
  const btn=a=>p.locator('[data-act="'+a+'"]:visible').first(),hit=async a=>{await btn(a).click();await wait()};
  const toggle=async k=>{await p.locator('label:has([data-check="'+k+'"])').first().click();await wait()};
  const run=async s=>{await E(s+';redraw()');await wait()};
  const at=(x,y,dx=0,dy=0)=>E('(()=>{let r=canvas.getBoundingClientRect();return [r.left+G.x('+x+')+('+dx+'),r.top+G.y('+y+')+('+dy+')]})()');
  const clickAt=async pt=>{if(mobile)await p.touchscreen.tap(...pt);else await p.mouse.click(...pt);await wait()};
  const scrub=async(a,b,n=8)=>{await p.mouse.move(...a);await p.mouse.down();await p.mouse.move(...b,{steps:n});await p.mouse.up();await wait()};
  const snapshot=()=>E('(()=>{const {view,yaw,pitch,offX,offY,scale,figureView,...rest}=S;return JSON.stringify(rest)})()');
  const now=()=>E('S.view'),original=()=>E('({...{x:0,y:0,z:1},...examples[S.mod][S.index].data.view})');
  const assertNear=(v,t,desc)=>assert.ok(Math.abs(v-t)<1e-6,desc+' '+v+' vs '+t);
  if(width===320)await E('switchLanguage()');
  await run('openModule("plot",pieceIndex)');
  await hit('tool:point');
  const drift=mobile?10:6;
  await clickAt(await at(-1,1,drift));assert.deepEqual(await E('S.marks'),[{x:-1,y:1}]);
  assert.ok(await E('extra.snap.point.kinds.has("jump")&&!$("snapBadge").hidden'));
  await clickAt(await at(-1,0,2));assert.equal(await E('S.marks.length'),1);
  await scrub(await at(-1,1),await at(1,3,4));
  assert.deepEqual(await E('S.marks'),[{x:1,y:3}]);
  await run('inputNumber("p.a",-.5);S.lines.push({kind:"line",vertical:false,k:1,c:2,color:colors[3]});render()');
  const draft=await snapshot(),orig=await original();
  await run('S.view.x+=2;S.view.y-=2;fitView(1.6)');
  assert.notDeepEqual(await now(),orig);await hit('home');assert.deepEqual(await now(),orig);assert.equal(await snapshot(),draft);
  await run('fitView(1.8)');await p.keyboard.press('0');await wait();assert.deepEqual(await now(),orig);assert.equal(await snapshot(),draft);
  await hit('reload');assert.deepEqual(await E('[S.p.a,S.lines.length,S.marks.length]'),[-1,0,0]);
  await hit('undo');assert.equal(await snapshot(),draft);
  await run('openModule("plot",checkmarkIndex);actions.tool("point")');
  await clickAt(await at(1,2,4));assertNear(await E('S.marks[0].x'),1,'extremum x');
  await scrub(await at(1,2),await at(-1,-2,-4));assertNear(await E('S.marks[0].x'),-1,'negative extremum');
  await hit('snapToggle');assert.equal(await E('snapEnabled()'),false);
  await clickAt(await at(1,2,7));assert.ok(Math.abs(await E('S.marks.at(-1).x')-1)>.01);
  await hit('snapToggle');
  await run('openModule("calc",17)');
  assertNear(await E('cache.signedArea'),2,'signed integral');
  await scrub(await at(2,0),await at(0,0,5));assert.equal(await E('S.hi'),0);
  assertNear(await E('cache.signedArea'),-2,'signed area at jump');
  await scrub(await at(0,0),await at(0,0,25));assert.ok(await E('S.hi>0'));
  await run('S.hi=2;S.lo=-2;S.view.z=1.45');
  await clickAt(await at(0,0,drift));assert.equal(await E('S.hi'),0);
  if(!mobile){
   await run('S.hi=2;S.lo=-2');
   await p.keyboard.down('Alt');await clickAt(await at(0,0,5));await p.keyboard.up('Alt');assert.ok(await E('S.hi>0&&!extra.snap'));
  }
  await run('S.hi=S.lo=0');await scrub(await at(0,0),await at(1,0));
  assert.ok(await E('S.hi>.9&&S.lo===0'));
  await run('openModule("calc",0)');
  const hold=await E('S.h');await toggle('secant');
  assert.ok(await E('S.secant===false&&!handles.some(h=>h.key==="h")&&!document.querySelector("[data-range=h]")&&S.h==='+hold));
  await toggle('deriv');assert.ok(await E('S.deriv&&!S.secant'));
  await toggle('secant');assert.ok(await E('handles.some(h=>h.key==="h")&&S.h==='+hold));
  await run('S.h=.65;S.x0=.7;S.view.z=.95');
  await scrub(await at(.7,.245),await at(0,0,4));assert.equal(await E('S.x0'),0);
  await run('S.x0=-1;S.h=2');
  await scrub(await at(1,.5),await at(0,0,4));assertNear(await E('S.x0+S.h'),0,'Q');
  await run('openModule("calc",16);S.x0=1');
  await clickAt(await at(0,0,drift));assert.ok(await E('S.x0===0&&!finite(cache.rates.m)&&extra.snap.point.kinds.has("corner")'));
  const x0=p.locator('[data-num=x0]').first();await x0.fill('.002');await x0.press('Enter');await wait();
  assertNear(await E('S.x0'),.002,'typed values bypass magnet');
  await run('openModule("calc",7);S.raw="1/x";delete S.tune;S.x0=-1;render()');
  await clickAt(await at(0,0,-5));assert.equal(await E('S.x0'),0);assert.ok(await E('extra.snap.point.kinds.has("pole")'));
  await run('openModule("calc",9)');
  const n=await E('S.n'),box=p.locator('#orderValue');
  assert.equal(await E('!!document.querySelector("[data-range=n]")'),false);
  await hit('changeOrder:1');assert.equal(await E('S.n'),n+1);
  await box.press('ArrowDown');assert.equal(await E('S.n'),n);
  await box.fill('10');await box.press('Enter');assert.ok(await btn('changeOrder:1').isDisabled());assert.equal(await E('S.n'),10);
  await box.fill('11');await box.press('Enter');assert.equal(await E('S.n'),10);
  await box.fill('0');await box.press('Enter');assert.ok(await btn('changeOrder:-1').isDisabled());
  await hit('changeOrder:1');assert.equal(await E('cache.taylor.length'),2);
  await run('loadExam("h26-18");actions.walk(11);S.walkParam=1.8;progress[S.exam]={flag:true,draft:"solution"};progressSave();S.figureView={x:76,y:-23,z:1.7}');
  let keep=await snapshot();await hit('home');assert.equal(await snapshot(),keep);
  assert.deepEqual(await E('S.figureView'),{x:0,y:0,z:1});
  await hit('zoom:1');await p.keyboard.press('0');await wait();
  assert.deepEqual(await E('[S.figureView,S.walkPos,S.walkParam]'),[{x:0,y:0,z:1},11,1.8]);
  await hit('reload');assert.deepEqual(await E('[S.walkPos,S.exam,progress[S.exam]]'),[0,'h26-18',{flag:true,draft:'solution'}]);
  await hit('undo');assert.deepEqual(await E('[S.walkPos,S.walkParam]'),[11,1.8]);
  await run('loadExam("h26-11");actions.trial(2);actions.figure();S.figureView={x:46,y:-23,z:1.7}');
  keep=await snapshot();await hit('home');assert.equal(await snapshot(),keep);assert.deepEqual(await E('S.figureView'),{x:0,y:0,z:1});
  await run('openModule("plot",0);openFormulaCard(0)');keep=await snapshot();
  await run('S.view.z=4.8;S.view.y=1.2;S.marks.push({x:1,y:4});render()');
  await hit('home');assert.equal(await E('S.marks.length'),1);await hit('reload');assert.equal(await snapshot(),keep);
  await run('openModule("space",examples.space.length-1)');
  const camera=()=>E('[S.yaw,S.pitch,S.scale,S.offX,S.offY]');
  const first=await camera();await hit('view:top');await run('S.offX=44;S.offY=-23;S.scale=1.18');
  const current=await camera();await hit('surfaceStyle:lines');await hit('seg:density:high');
  assert.deepEqual(await camera(),current);await hit('home');
  assert.deepEqual(await camera(),first);assert.deepEqual(await E('[S.surfaceStyle,S.density]'),['lines','high']);
  await hit('reload');assert.deepEqual(await E('[S.surfaceStyle,S.density]'),['both','normal']);
  await hit('undo');assert.deepEqual(await E('[S.surfaceStyle,S.density]'),['lines','high']);
  assert.ok(await E('validateProject(pack()).density==="high"'));
  if(!mobile){await hit('fold');assert.ok(await btn('reload').isVisible());await hit('reload')}
  await p.reload();await p.waitForTimeout(175);assert.equal(await E('S.mod'),'space');
  assert.deepEqual(errors,[]);console.log('Controls, snap, drag, independent view and full reset, undo, reload',width,'OK');await p.close()
 }
 assert.deepEqual(network,[]);assert.deepEqual(errors,[])
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
