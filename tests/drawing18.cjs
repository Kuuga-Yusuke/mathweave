'use strict';
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const width of [1360,390,320]){
  const mobile=width<700,english=width===320;
  const tab=await browser.newPage({viewport:{width,height:mobile?852:870},offline:true,hasTouch:mobile,isMobile:mobile});
  const bugs=[];
  tab.setDefaultTimeout(6000);
  tab.on('pageerror',e=>bugs.push(e.stack));tab.on('request',r=>{if(/^https?:/.test(r.url()))bugs.push(r.url())});
  await tab.goto(url);
  const E=s=>tab.evaluate(s),settle=()=>tab.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
  const run=async s=>{await E(s+';redraw()');await settle()};
  const el=s=>tab.locator(s+':visible').first();
  const click=async s=>{await el(s)[mobile?'tap':'click']();await settle()};
  const use=s=>click('[data-act="'+s+'"]');
  const set=async(s,v)=>{await el(s).fill(String(v));await el(s).press('Enter');await settle()};
  const select=async(s,v)=>{await el(s).selectOption(String(v));await settle()};
  const pt=(x,y,dx=0,dy=0)=>E('(()=>{const r=canvas.getBoundingClientRect();return [r.x+G.x('+x+')+('+dx+'),r.y+G.y('+y+')+('+dy+')]})()');
  const pick=async p=>{if(mobile)await tab.touchscreen.tap(...p);else await tab.mouse.click(...p);await settle()};
  const drag=async(a,b)=>{await tab.mouse.move(...a);await tab.mouse.down();await tab.mouse.move(...b,{steps:8});await settle();await tab.mouse.up();await settle()};
  const check=async(s,why)=>assert.ok(await E(s),why+' at '+width);
  async function fits(){
   await check('!document.querySelector(".katex-error")','KaTeX error');
   const bad=await tab.evaluate(()=>[...document.querySelectorAll('#tools,.toolbar,#controls,#readout,.gb-quick,.gb-kinds button,.gb-methods button,#bottom,.gb-labels,.gb-labels button,.gb-shelf button,.gb-style,.gb-head,.gb-lessons button,.gb-pair')].filter(e=>e.offsetWidth&&e.scrollWidth-e.clientWidth>3).map(e=>[e.className,e.dataset.act,e.scrollWidth-e.clientWidth]));
   assert.deepEqual(bad,[],'layout at '+width+' '+JSON.stringify(bad))
  }
  await tab.evaluate(()=>document.fonts.ready);
  if(english)await E('switchLanguage()');
  await run('openModule("geo",0)');
  await fits();
  const start=await E('JSON.stringify(S.board)');
  await use('gbEditor');
  await el('#formula-entry').fill('x²+y²+2ax−4ay−10a=0');
  await check('!document.querySelector("[data-act=commit]").disabled&&!!document.querySelector("#preview .gb-preview")','family preview');
  await use('gbSolo');await fits();
  await check('S.board.items.length===1&&gbCurrent().symbolic?.name==="a"','draw alone');
  await use('gbBound:-2');
  await check('gbCurrent().single?.x===2&&gbCurrent().single?.y===-4','endpoint');
  await set('[data-num$=".p.a"]','-1');
  await check('!!gbCurrent().problem&&!gbCurrent().single&&!gbCurrent().conic','empty circle');
  await set('[data-num$=".p.a"]','1');
  await select('#gbForm','circleDEF');await check('gbCurrent().item.args.F===-10','circle general coefficients');
  await select('#gbForm','radius');await check('Math.abs(gbCurrent().data.a**2-15)<1e-7','equivalent radius');
  await select('#gbForm','source');await check('gbCurrent().model.letters[0]==="a"','family restored');
  await use('gbEditor');await use('recents');await use('recall:0');
  await check('document.querySelector("#formula-entry").value.includes("2ax")','history recall');await use('close');
  await use('gbEditor:3');await el('#formula-entry').fill('x²+y²+2ax−4ay−10a=0');
  await click('#modal [data-act="language"]');
  await check('editSpec.gbId===3&&document.querySelector("#formula-entry").value.includes("2ax")','translated edit retains target');
  await click('#modal [data-act="language"]');await use('commit');
  await check('S.board.items.length===1','edit does not duplicate');
  await use('gbQuick');await use('gbQuick:circle:triple');
  for(const [key,val] of Object.entries({x1:3,y1:0,x2:0,y2:0,x3:-3,y3:0}))await el('[data-gb-value="'+key+'"]').fill(''+val);
  await check('document.querySelector("[data-act=gbAddNow]").disabled','collinearity warning');
  await el('[data-gb-value=y2]').fill('√9');await fits();await use('gbAddNow');
  await check('S.board.items.length===2&&Math.abs(gbCurrent().conic.a-3)<1e-8','three-point circle');
  await use('gbClear');await use('undo');await check('S.board.items.length===2','clear then undo');
  await run('openModule("geo",0)');
  assert.equal(await E('JSON.stringify(S.board)'),start);
  await use('gbEditor');
  await el('#formula-entry').fill('x^2+y^2=9\ny=1\nx=2');await use('gbSolo');await fits();
  await check('S.board.items.length===3&&cache.gb.cross.length===5','multiple equations');
  await use('gbPick:4');await use('gbClip:3');
  await check('gbRuler().clip.length===2&&gbClipped(gbRuler(),{x:4,y:1})','segment only');
  for(const [k,y] of [['mid',1],[0,3],[1,-3]]){
   await use('gbLocate:'+k);
   await check('Math.abs(S.view.y-('+y+'))<1e-7&&Math.abs(S.view.x)<1e-7&&S.view.z===1','locate midpoint '+k)
  }
  await use('home');await use('gbClip:0');
  await use('gbMeasure');await fits();await check('gbAngle().angle===90','two lines');
  await select('[data-gb-angle="1"]','-2');await check('gbAngle().angle===90','line and y-axis');
  await select('[data-gb-angle="1"]','-1');await check('gbAngle().angle===0','horizontal parallel to x-axis');
  await use('gbReMeasure');
  await pick(await pt(-2,1));await pick(await pt(0,2.25));
  await check('gbAngle()?.angle===90&&S.board.measure.ids.includes(-2)','measure axis by tapping');
  const before=await E('JSON.stringify(cache.gb.cross)');
  const buttons=['coords','special','chordLabels','angleLabels'];
  for(const k of buttons){
   const state=await E('S.board');
   await use('gbLabel:'+k);
   const next=await E('S.board');
   for(const j of buttons)assert.equal(next[j],j===k?!state[j]:state[j])
  }
  assert.equal(await E('JSON.stringify(cache.gb.cross)'),before);
  await check('gbAngle().angle===90&&gbPairFor(gbShape(),gbRuler()).length>0','labels do not remove data');
  for(const k of buttons)await use('gbLabel:'+k);
  await use('gbMeasure');await use('gbStyle');await fits();
  await use('gbColor:#9956ea');await use('gbDash:dotted');
  await tab.locator('#gbWeight').press('ArrowRight');await settle();
  await click('[data-gb-display=equations]');await click('[data-gb-display=centers]');
  await check('!S.board.centers','disable centre coordinates');await click('[data-gb-display=centers]');
  await check('gbCurrent().item.dash==="dotted"&&gbCurrent().item.color==="#9956ea"&&gbCurrent().item.width>2.6&&S.board.equations&&S.board.centers','drawing adjustments');
  await use('gbStyle');
  await use('gbCircle:3');await fits();
  await check('Math.abs(cache.lesson.M.y-1)<1e-7','lesson uses current secant');
  await use('gbMode:diameter');
  await check('Math.abs(cache.lesson.theta-PI/2)<1e-7','right angle on a diameter');
  await use('gbMode:angle');await fits();
  await use('gbMode:outside');await use('gbEnd');await check('S.board.items.length===3&&S.board.equations','lesson returns');
  await use('gbClear');await use('tool:draw');await pick(await pt(-2,-1));await pick(await pt(2,1));
  await check('S.board.items.length===1&&Math.abs(gbRuler().line.k-.5)<1e-7','two tap line');
  await use('tool:draw');await drag(await pt(-2,2),await pt(2,-2));
  await check('S.board.items.length===2&&Math.abs(gbRuler().line.k+1)<1e-7','drag line');
  await use('gbMeasure');await check('Math.abs(gbAngle().angle-71.565051)<1e-5','non-right angle');
  await use('gbSupplement');await check('Math.abs(gbAngle().angle-108.434949)<1e-5','adjacent angle');
  await use('gbMeasure');await use('seg:type:circle');await use('seg:type:ellipse');
  await check('S.board.items.length===4&&gbCurrent().conic.type==="ellipse"','add conics');
  await use('tool:pan');await pick(await pt(0,3));
  await check('gbCurrent().conic?.type==="circle"','click to edit');
  await select('#gbForm','diameter');await check('handles.some(h=>h.key==="gbGiven1")','construction handles');
  await use('gbEye:5');await check('!cache.gb.nodes.some(n=>n.id===5)','hide single shape');await use('gbEye:5');
  await run('openModule("plot",examples.plot.findIndex(t=>t.type==="implicit"));S.level=1;render()');
  const probe=await E('compiled.field(1,2)');await use('gbImport');
  await check('S.board.items.length===5&&!!gbCurrent().conic','import implicit plot into board');
  assert.equal(await E('Math.sign(gbCurrent().conic.field(1,2))'),Math.sign(probe));
  await use('gbPlot');await check('S.type==="implicit"','back to implicit plot');
  await run('openModule("geo");gbClear();gbInsert(gbDefault("circle"));gbInsert(gbLineData({k:0,c:1}));render()');
  await use('tool:draw');
  const snap=await E('(()=>{const d={targets:gbTargets(null),key:"test"};return [geoRadius({})*.3,geoRadius({})*.7,0].map((px,i)=>{const q={x:1.74,y:1+px/G.u,alt:i===2};gbPlace(d,q,q);const v=d.read?.edge===true;d.read=null;return v})})()');
  assert.deepEqual(snap,[true,false,false]);
  await pick(await pt(-1,2));await tab.keyboard.press('Escape');await check('!extra.gbStart&&S.tool==="pan"','cancel draft');
  await run('S.board.foci=true;gbSelect(3);persist()');
  await tab.reload();await settle();
  await check('S.mod==="geo"&&S.board.foci&&gbCurrent().conic.circ','reload');
  await fits();assert.deepEqual(bugs,[]);
  console.log('Geometry gestures, formulas, labels, protractor, transfer and reload',width,'OK');
  await tab.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
