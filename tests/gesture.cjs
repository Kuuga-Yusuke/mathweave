'use strict';
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const file=process.argv[2]||__dirname+'/../dist/index.html';
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  const errors=[],requests=[];let checked=0;
  try{
  for(const [width,height] of [[1460,886],[390,844],[320,692]]){
    const phone=width<700;
    const p=await browser.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,deviceScaleFactor:1});
    p.setDefaultTimeout(4200);
    p.on('pageerror',e=>errors.push(e.stack));
    p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
    const E=s=>p.evaluate(s),wait=(ms=85)=>p.waitForTimeout(ms),click=async k=>{await p.locator('[data-act="'+k+'"]').first().click();await wait()};
    async function ok(s,name){checked++;assert.ok(await E(s),name+' '+s+' '+width)}
    async function move(key,dx,dy){
      let [x,y]=await E('(()=>{const h=handles.find(p=>p.key==="'+key+'"),r=canvas.getBoundingClientRect();if(!h)throw Error("no handle '+key+' "+handles.map(h=>h.key));return [r.left+h.px,r.top+h.py]})()');
      await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx,y+dy,{steps:7});await p.mouse.up();await wait(100)
    }
    async function load(i,raw=''){
      await p.evaluate(({i,raw})=>{
        if(i>=0)openFormulaCard(i);else{S=curves([raw]);render(true)}
        if(S.type==='plot')changeTool('adjust');else if(S.type==='implicit')actions.tool('adjust')
      },{i,raw});await wait(110)
    }
    await p.goto(pathToFileURL(file).href);await wait(110);
    await click('new');await click('keys:3');await click('template:2');await click('commit');
    await ok("S.selected===2&&compiled.curves[2].model.kind==='wave'",'template');
    await click('angleList:curves.2.tune.phase');await click('angleSet:curves.2.tune.phase:0.5');
    await ok('abs(compiled.curves[2].fn(0)-2)<1e-9&&compiled.curves[2].model.numTex.includes("pi")','exact phase');
    await click('ghost:2');
    await ok('S.curves[2].ghost&&abs(compiled.curves[2].reference(0)-Math.sqrt(3))<1e-9','baseline');
    await load(-1,'x^2-2x+1');await move('opening',0,22);
    await ok('abs(compiled.curves[0].fn(1))<1e-7&&S.curves[0].tune.coef2<1','vertex held');
    await click('undo');await ok('S.curves[0].tune.coef2===1','opening undo');
    await load(-1,'2^x');await move('expBase',0,-18);await ok('S.curves[0].tune.base>2&&S.view.y===0','exponential base');
    await move('expAmp',0,-20);await ok('S.curves[0].tune.amp>1','exponential scale');
    await load(56);await move('logBase',-11,0);await ok('S.curves[0].tune.base<.5&&S.curves[0].tune.base>0','logarithm base');
    await move('logEdge',18,0);await ok('S.curves[0].tune.dx>0','log domain');
    await load(11);await move('impA',-18,0);await ok('S.tune.radius<2&&S.tune.radius>0','circle radius');
    await move('impCenter',18,-14);await ok('S.tune.cx>1&&S.tune.cy> -1','move circle');
    await click('modelLock');await ok("S.frozen&&S.tool==='pan'&&!handles.some(p=>p.key.startsWith('imp'))",'frozen circle');
    await click('modelLock');await click('tool:adjust');await click('zoom:1');
    await ok("S.view.z>1&&handles.some(p=>p.key==='impA')",'zoom circle');
    await load(59);await ok("!!pairedAxes()&&!!document.querySelector('[data-num=\"ecc\"]')",'joint ellipse controls');
    await E("inputNumber('ecc',.6)");await wait();
    await ok('abs(compiled.at(PI/2).y-3.2)<1e-9','joint ellipse eccentricity');
    await click('modelSelect:Y');await ok('S.component&&S.part==="Y"','component selection');
    await E("inputNumber('tuneY.phase',PI/2)");await wait();
    await ok('!pairedAxes()&&getLocusCartesian().name==="线段"','phase degeneration');
    await p.close();console.log('Control points',width,checked)
  }
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
