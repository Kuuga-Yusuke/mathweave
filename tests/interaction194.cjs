'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const near=(a,b,t=1e-6)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<t,a+' != '+b);
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true}),errors=[];
 try{
  const url=pathToFileURL(path.resolve(process.argv[2]||__dirname+'/../dist/index.html')).href;
  for(const width of [1380,390,320]){
   const touch=width<760;
   const p=await browser.newPage({viewport:{width,height:touch?844:866},isMobile:touch,hasTouch:touch,offline:true});
   p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
   p.setDefaultTimeout(7000);
   const E=s=>p.evaluate(s),frame=()=>E('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))');
   const click=async sel=>{const el=p.locator(sel).first();if(touch)await el.tap();else await el.click();await frame()};
   const act=k=>click('[data-act="'+k+'"]'),press=async k=>{await p.keyboard.press(k);await frame()};
   const check=async expr=>assert.ok(await E(expr),width+' '+expr);
   const pos=(x,y)=>p.evaluate(([x,y])=>{const r=canvas.getBoundingClientRect();return [r.left+G.x(x),r.top+G.y(y)]},[x,y]);
   const point=key=>p.evaluate(key=>{
    const r=canvas.getBoundingClientRect(),b=cache.rulerGrips.find(v=>v.axis===key);
    if(b)return [r.left+b.x+b.w/2,r.top+b.y+b.h/2];
    const h=handles.find(v=>v.key===key);
    if(!h)throw Error('No handle for '+key);return [r.left+h.px,r.top+h.py]
   },key);
   const cdp=touch?await p.context().newCDPSession(p):null;
   const finger=(type,pt)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:pt?[{x:pt[0],y:pt[1],id:0}]:[]});
   const start=async (a,b)=>{
    if(touch){
     await finger('Start',a);
     for(let k=1;k<=5;k++)await finger('Move',a.map((v,i)=>v+(b[i]-v)*k/5))
    }else{await p.mouse.move(...a);await p.mouse.down();await p.mouse.move(...b,{steps:5})}
    await frame()
   };
   // Let the touch come to rest. Chromium otherwise treats the next tap as
   // the end of a fling and dispatches pointerup without a click.
   const release=async()=>{if(touch){await p.waitForTimeout(155);await finger('End');await p.waitForTimeout(265)}else await p.mouse.up();await frame()};
   const move=async (key,axis,value,delta=2)=>{
    const a=await point(key),to=await pos(value,value);
    const b=axis==='x'?[to[0]+delta,a[1]-12]:[a[0]+12,to[1]+delta];
    await start(a,b)
   };
   const change=async (axis,value)=>{
    const el=p.locator('#ruler-'+axis);await el.fill(value);await el.press('Enter');await frame()
   };
   await p.goto(url);await E('document.fonts.ready');
   await E('openModule("plot",checkmarkIndex)');
   if(width===320)await E('switchLanguage()');
   await frame();
   await check('S.curves[1].hidden&&!S.tickAsymptote');
   await act('eye:1');
   const initial=await E('JSON.stringify([S.p,S.view,S.curves,undos.length])');
   await click('#eq1');
   await check('!modal.open&&S.selected===1&&S.tool==="adjust"&&$("eq1").closest(".adjusting")&&$("eq1").getAttribute("aria-pressed")==="true"');
   await check('!!$("plotParams").querySelector("[data-num=\\"p.k\\"]")&&handles.some(h=>h.key==="intercept")');
   await click('#eq0');
   await check('S.selected===0&&S.tool==="adjust"&&!modal.open&&handles.some(h=>h.key==="moveFn")');
   await check('!!$("plotParams").querySelector("[data-num=\\"p.a\\"]")&&$("scroll").scrollTop<2');
   assert.equal(await E('JSON.stringify([S.p,S.view,S.curves,undos.length])'),initial);
   await click('.curve-card[data-act="selectCurve:1"] .swatch');
   await move('intercept','y',1);await release();
   near(await E('S.p.k'),1);
   await check('S.p.a===1&&S.curves[1].tune.dy===0&&S.view.x===0&&checkmarkReady()');
   await act('undo');near(await E('S.p.k'),2.5);
   await act('edit:curves.0.raw');await check('modal.open&&editSpec.key==="curves.0.raw"');
   await press('Escape');await check('!modal.open');
   await act('eye:0');await check('S.selected===1&&S.curves[0].hidden');
   await click('#eq0');await check('S.selected===0&&S.tool==="pan"&&S.curves[0].hidden&&!handles.length');
   await act('eye:0');await act('lock:0');await click('#eq0');
   await check('S.selected===0&&S.curves[0].locked&&!handles.length&&S.tool==="pan"');
   await act('lock:0');await act('curve:1');await check('!popup.hidden&&S.selected===0');
   await click('#eq1');await check('popup.hidden&&S.selected===1&&S.tool==="adjust"');
   if(!touch){
    const rect=await p.locator('[data-act="selectCurve:0"]').boundingBox();
    await p.mouse.click(rect.x+5,rect.y+6);await frame();await check('S.selected===0&&!modal.open');
    await p.locator('#eq1').focus();await press('Space');await check('S.selected===1&&document.activeElement.id==="eq1"');
    await p.locator('#eq0').focus();await press('Enter');await check('S.selected===0&&document.activeElement.id==="eq0"&&!modal.open');
    await act('tool:line');await p.mouse.click(...await pos(-2,1));await frame();await check('!!extra.lineStart');
    await click('#eq1');await check('!extra.lineStart&&S.tool==="adjust"&&S.selected===1');
    await p.mouse.click(...await pos(-3,1));await press('Escape');
    await check('S.tool==="pan"&&document.activeElement===canvas&&getComputedStyle(canvas).outlineStyle==="none"');
    await press('ArrowRight');await check('S.view.x>0&&getComputedStyle(canvas).outlineStyle!=="none"');
    await E('help()');await press('Escape');await check('!modal.open&&document.activeElement===canvas&&getComputedStyle(canvas).outlineStyle==="none"');
    await E('openModule("geo",0);canvas.focus()');await press('Escape');
    await check('getComputedStyle(canvas).outlineStyle==="none"');await press('Tab');await press('Shift+Tab');
    await check('document.activeElement===canvas&&getComputedStyle(canvas).outlineStyle!=="none"');

    // Drag a sin(bx) to sin((π/3)x). Only actual edits should retain substitutions.
    await E('openModule("plot",0)');await frame();
    const formula=()=>p.locator('#eq0 annotation').textContent(),symbolic=await formula();
    await click('#eq0');await press('Escape');assert.equal(await formula(),symbolic);
    await click('#eq0');await move('amp','y',1,0);await release();
    await move('freq','x',3,0);await release();
    near(await E('S.p.a'),1);near(await E('S.p.b'),Math.PI/3);
    const adjusted=await formula();
    assert.match(adjusted,/\\pi/);assert.equal(adjusted,'f(x)='+await E('compiled.curves[0].model.numTex'));
    await press('Escape');await check('S.tool==="pan"');assert.equal(await formula(),adjusted);
    await act('eye:1');await click('#eq1');assert.equal(await formula(),adjusted);
    await act('eye:0');assert.equal(await formula(),adjusted);
    await act('eye:0');await click('#eq0');await act('tool:pan');
    await E('S=validateProject(JSON.parse(JSON.stringify(pack())));render()');await frame();
    assert.equal(await formula(),adjusted);
    await act('resetParams');assert.equal(await formula(),symbolic)
   }
   await E('openModule("plot",checkmarkIndex);S.p.a=2;redraw()');await frame();
   await act('eye:1');
   await act('rulers');
   await check('$("rulerMenu").querySelector("[data-act=rulerReset]").disabled');
   const flip=key=>click('[data-ruler-switch="'+key+'"]');
   await flip('horizontal');await flip('vertical');
   await check('!$("rulerMenu").querySelector("[data-act=rulerReset]").disabled');
   await check('S.rulers.labels&&S.rulers.horizontal&&S.rulers.vertical&&cache.rulerGrips.length===2');
   await check('!popup.hidden&&popup.anchor.isConnected&&popup.scrollWidth<=popup.clientWidth+1');
   await change('x','-sqrt(2)');near(await E('S.rulers.x'),-Math.SQRT2);
   await change('y','1/2');near(await E('S.rulers.y'),.5);
   await click('#rulerMenu .ruler-row:first-child [data-number-step="1"]');near(await E('S.rulers.y'),1);
   await flip('labels');await check('!S.rulers.labels&&!document.querySelector(".ruler-points")');
   await flip('labels');await act('rulerClose');
   const before=await E('JSON.stringify([S.curves,S.lines,S.marks,S.view,S.p])');
   const n=await E('undos.length');
   await move('y','y',Math.sqrt(8));
   await check('drag?.ruler==="y"&&!!drag.held&&!$("snapBadge").hidden');
   await release();near(await E('S.rulers.y'),Math.sqrt(8));near(await E('cache.rulerReadings.y.points[0].x'),Math.SQRT2);
   assert.equal(await E('undos.length'),n+1);
   await move('x','x',Math.SQRT2);await release();
   near(await E('S.rulers.x'),Math.SQRT2);
   assert.equal(await E('JSON.stringify([S.curves,S.lines,S.marks,S.view,S.p])'),before);
   await act('undo');near(await E('S.rulers.x'),-Math.SQRT2);
   await act('redo');near(await E('S.rulers.x'),Math.SQRT2);
   await click('#eq1');await move('x','x',0);
   await check('drag?.ruler==="x"&&S.rulers.x===0&&S.selected===1&&S.tool==="adjust"&&cache.rulerReadings.x.points.length===1');
   await check('cache.rulerReadings.x.points[0].names.join("")==="g"');
   if(!touch){await press('Escape');await release();await check('getComputedStyle(canvas).outlineStyle==="none"')}
   else{await finger('Cancel');await frame()}
   near(await E('S.rulers.x'),Math.SQRT2);
   await act('tool:pan');
   const a=await pos(-2,Math.sqrt(8)),to=await pos(-2.5,-Math.sqrt(8));
   await start(a,to);await release();near(await E('S.rulers.y'),-Math.sqrt(8));
   await act('snapToggle');await move('x','x',0,4);await release();
   await check('abs(S.rulers.x*G.u)>2');await act('snapToggle');
   await act('rulers');await change('y','100');
   await check('!cache.rulerReadings.y.view&&cache.rulerGrips.length===1');
   await act('rulerReset');await check('cache.rulerGrips.length===2');await act('rulers');await check('popup.hidden');
   await act('rulers');await flip('vertical');await act('rulerClose');
   await check('!S.rulers.vertical&&S.rulers.horizontal&&cache.rulerGrips.length===1');
   await E('actions.home()');await frame();await check('S.rulers.horizontal');
   const saved=await E('JSON.stringify(S.rulers)');await p.reload();await frame();
   assert.equal(await E('JSON.stringify(S.rulers)'),saved);
   await act('reload');await check('!S.rulers');await act('undo');await check('S.rulers.horizontal');
   for(const type of ['polar','param2','implicit']){
    await E('openModule("plot",examples.plot.findIndex(q=>q.type==="'+type+'"));S.inset=false;rulerChange({x:-2,y:1,vertical:true,horizontal:true});redraw()');await frame();
    const old=await E('JSON.stringify([S.view,S.t,S.pick,S.lines,S.tune,S.p])');
    await move('x','x',0);await release();near(await E('S.rulers.x'),0);
    assert.equal(await E('JSON.stringify([S.view,S.t,S.pick,S.lines,S.tune,S.p])'),old);
    await check('cache.rulerReadings.x.points.length>0&&document.querySelector(".toolbar").scrollWidth<=document.querySelector(".toolbar").clientWidth+2');
    if(width===320)await check('!han.test($("readout").innerText)')
   }
   console.log('Expression selection, graph focus, both rulers, drag, cancellation, undo and reload passed at',width);
   await p.close()
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
