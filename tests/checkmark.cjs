'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url'),path=require('node:path');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true}),errors=[];
 try{
  const url=pathToFileURL(path.resolve(process.argv[2]||__dirname+'/../dist/index.html')).href;
  for(const width of [1366,320]){
   const touch=width<500;
   const page=await browser.newPage({offline:true,viewport:{width,height:870},hasTouch:touch,isMobile:touch});
   page.setDefaultTimeout(10000);
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
   await page.goto(url+(touch?'#en/checkmark':'#checkmark'));
   await page.waitForSelector('#tickInfo',{state:'attached'});
   const run=code=>page.evaluate(code);
   const click=async selector=>{
    const el=page.locator(selector).first();
    if(touch)await el.tap();else await el.click()
   };
   const eye=()=>click('[data-act="eye:1"]'),toggle=k=>click('[data-check="'+k+'"]');
   // Observe the actual labels and guide lines sent to the canvas.
   const capture=async()=>{
    const result=await page.evaluate(()=>{
     const prev={straight,segment,graphDot};
     const points=[],asym=[],projections=[];
     try{
      graphDot=(x,y,c,label,...rest)=>{points.push([x,y,label]);prev.graphDot(x,y,c,label,...rest)};
      straight=(k,b,c,...rest)=>{if(c==='#91a4bf')asym.push([k,b]);prev.straight(k,b,c,...rest)};
      segment=(...a)=>{if(a[4]===colors[2]&&a[6]?.join()==='5,4')projections.push(a);prev.segment(...a)};
      hover=null;redraw();
      return {points,asym,projections,info:$('tickInfo')?.innerText,features:cache.features.map(p=>p.x),
       switches:[...document.querySelectorAll('.tick-options input')].map(el=>el.checked),
       overflow:$('controls').scrollWidth-$('controls').clientWidth}
     }finally{straight=prev.straight;segment=prev.segment;graphDot=prev.graphDot}
    });
    assert.deepEqual(result.projections,[]);assert.ok(result.overflow<=1);return result
   };
   const turns=[[1,2,'M  (1, 2)'],[-1,-2,'N  (−1, −2)']];
   const names=[[1,2,'M'],[-1,-2,'N']];
   let r=await capture();
   assert.deepEqual(r.switches,[false,true]);assert.deepEqual(r.features,[]);
   assert.deepEqual(r.points,turns);assert.deepEqual(r.asym,[]);
   await click('[data-act="tickLevel:right"]');
   assert.equal(await run('!S.curves[1].hidden&&S.p.k===2'),true);
   await run('actions.undo()');
   assert.equal(await run('S.curves[1].hidden&&S.p.k===2.5'),true);
   await toggle('tickAsymptote');await eye();r=await capture();
   assert.deepEqual(r.switches,[true,true]);assert.deepEqual(r.features,[.5,2]);
   assert.deepEqual(r.points.slice(-2),turns);assert.deepEqual(r.asym,[[1,0]]);
   assert.equal(await run('!!(S.rulers?.horizontal||S.rulers?.vertical)'),false);
   await eye();r=await capture();
   assert.deepEqual(r.features,[]);assert.deepEqual(r.points,turns);assert.deepEqual(r.asym,[[1,0]]);
   assert.doesNotMatch(r.info,/Δ|交点|intersection/);
   await toggle('tickAsymptote');r=await capture();
   assert.deepEqual(r.asym,[]);assert.deepEqual(r.points,turns);
   await toggle('tickCoords');r=await capture();
   assert.deepEqual(r.asym,[]);assert.deepEqual(r.points,names);assert.equal(r.info,'');
   await run('actions.undo()');assert.deepEqual((await capture()).points,turns);
   await run('actions.redo()');assert.deepEqual((await capture()).points,names);
   await toggle('tickAsymptote');r=await capture();
   assert.deepEqual(r.asym,[[1,0]]);assert.deepEqual(r.points,names);
   await run('S=validateProject(JSON.parse(JSON.stringify(pack())));render()');
   assert.deepEqual((await capture()).switches,[true,false]);
   await eye();r=await capture();
   assert.deepEqual(r.features,[.5,2]);assert.deepEqual(r.points.slice(-2),names);
   await toggle('tickCoords');
   for(const [key,x] of [['left',-1],['right',1]]){
    await run('actions.tickLevel("'+key+'")');r=await capture();
    assert.deepEqual(r.features,[x]);assert.equal(r.points.length,2);
    await eye();assert.deepEqual((await capture()).points,turns);
    await eye();await run('actions.featureEye()');assert.deepEqual((await capture()).points,turns);
    await run('actions.featureEye()')
   }
   await eye();await click('#eq0');
   await page.waitForFunction('S.tool==="adjust"&&handles.some(h=>h.key==="moveFn")');
   assert.notEqual(await run('Math.abs(handles.find(h=>h.key==="moveFn").x)'),1);
   assert.deepEqual((await capture()).points,turns);
   await run('actions.tool("pan");actions.feature("peak")');r=await capture();
   assert.deepEqual(r.points.sort((a,b)=>b[0]-a[0]),turns);
   await toggle('tickCoords');r=await capture();
   assert.deepEqual(r.points.sort((a,b)=>b[0]-a[0]),names);
   const readout=await page.locator('#readout .points button').allTextContents();
   assert.deepEqual(readout,touch?['NLocal maximum','MLocal minimum']:['N极大值','M极小值']);
   await click('[data-act="locate:1"]');
   assert.equal(await run('Math.abs(S.view.x-1)+Math.abs(S.view.y-2)<1e-5'),true);
   assert.deepEqual((await capture()).points.sort((a,b)=>b[0]-a[0]),names);
   await run('actions.home()');
   await toggle('tickCoords');await run('actions.feature("cross");rulerChange({horizontal:true,vertical:true,x:1,y:2})');
   r=await capture();assert.deepEqual(r.points,turns);
   assert.equal(await run('cache.rulerGrips.length'),2);
   await run('rulerChange({horizontal:false,vertical:false});actions.eye(0)');r=await capture();
   assert.deepEqual(r.asym,[]);assert.deepEqual(r.points,[]);assert.deepEqual(r.switches,[]);
   await run('actions.eye(0);actions.del(1)');assert.deepEqual((await capture()).points,turns);
   await run('Object.assign(S.curves[0].tune,{gain:2,dx:1,dy:-1});render()');r=await capture();
   assert.deepEqual(r.asym,[[2,-3]]);assert.deepEqual(r.points.map(p=>p.slice(0,2)),[[2,3],[0,-5]]);
   assert.equal(await run('compiled.curves[0].fn(2)===3&&compiled.curves[0].fn(0)===-5'),true);
   await run('S.p.a=-1;redraw()');assert.deepEqual((await capture()).points,[]);
   await run('S.p.a=0;redraw()');r=await capture();assert.deepEqual(r.asym,[]);
   assert.deepEqual(r.points.map(p=>p.slice(0,2)),[[1,-1]]);
   await run('openModule("plot",0)');assert.deepEqual((await capture()).switches,[]);
   await page.close()
  }
  assert.deepEqual(errors,[]);console.log('Checkmark overlays, tangent labels, visibility, rulers and saved settings passed on desktop and touch.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
