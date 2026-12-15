'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const near=(x,y,tol=1e-6)=>assert.ok(Number.isFinite(x)&&Math.abs(x-y)<tol,x+' ≠ '+y);
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const errors=[];
 try{
  const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
  for(const width of [1366,390,320]){
   const mobile=width<740;
   const p=await browser.newPage({viewport:{width,height:mobile?844:896},isMobile:mobile,hasTouch:mobile,offline:true});
   p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
   p.setDefaultTimeout(6500);
   await p.goto(url);await p.evaluate('document.fonts.ready');
   const E=script=>p.evaluate(script),wait=()=>p.waitForTimeout(58);
   const open=async (id,tool='pick')=>{await E('openModule("plot",'+id+');S.inset=false;actions.tool("'+tool+'");notice("");redraw()');await wait()};
   const click=async act=>{await p.locator('[data-act="'+act+'"]:visible').first().click();await wait()};
   const screen=async (x,y,dx=0,dy=0)=>p.evaluate(([x,y,dx,dy])=>{const a=canvas.getBoundingClientRect();return [a.left+G.x(x)+dx,a.top+G.y(y)+dy]},[x,y,dx,dy]);
   const handle=async k=>p.evaluate(k=>{const h=handles.find(a=>a.key===k);if(!h)throw Error('Missing '+k);const r=canvas.getBoundingClientRect();return [r.left+h.px,r.top+h.py]},k);
   const drag=async (a,b,steps=6)=>{await p.mouse.move(...a);await p.mouse.down();await p.mouse.move(...b,{steps});await wait();await p.mouse.up();await wait()};
   const tap=async pt=>{if(mobile)await p.touchscreen.tap(...pt);else await p.mouse.click(...pt);await wait()};
   const pos=(x,y)=>screen(x,y,2,-1.2);
   if(width===320)await E('switchLanguage()');
   await open(18);
   await p.mouse.move(...await pos(2,0));await wait();
   assert.equal(await E('cache.locusRead?.kind'),'circleCenter');
   const before=await E('S.t');
   await tap(await pos(2,0));assert.equal(await E('currentLocPin()?.kind'),'circleCenter');near(await E('S.t'),before);
   await tap(await pos(2,2));near(await E('compiled.at(S.t).x'),2);near(await E('compiled.at(S.t).y'),2);
   await click('tool:tangent');await tap(await pos(0,0));near(await E('compiled.at(S.t).r'),0);
   assert.ok(await E('S.tangent && currentLocPin().kinds.has("tangent")'));
   await click('tool:adjust');await drag(await handle('locMove'),await pos(1,1));
   near(await E('S.poleX'),-1);near(await E('S.poleY'),1);
   assert.ok(await E('(()=>{const m=getLocusCartesian(),f=compileTree(m.tree,"xy").evalAt;return [0,.2,.5,1,2].every(t=>abs(f(compiled.at(t)))<1e-7)})()'));
   await drag(await handle('polarScale'),await pos(2,1));near(await E('compiled.at(0).x'),2);
   await click('undo');near(await E('compiled.at(0).x'),3);
   const saved=await E('JSON.stringify(pack().current)');
   await E('actions.polarParam();redraw()');assert.equal(await E('S.type'),'param2');
   near(await E('compiled.at(0).x'),3);near(await E('compiled.at(0).y'),1);
   assert.ok(saved.includes('poleY'));
   await open(9);await tap(await pos(0,0));
   assert.equal(await E('currentLocPin()?.kind'),'self');
   assert.ok(await E('currentLocPin().times.length===4'));
   await E('actions.locBranch(2);redraw()');near(await E('S.t'),5*Math.PI/4);
   await open(14);const focus=Math.sqrt(12);
   await tap(await pos(focus,0));assert.equal(await E('currentLocPin().kind'),'focus');
   assert.ok(await E('$("locPinSlot").textContent.includes("≈")'));
   await click('tool:adjust');await drag(await handle('locWidth'),await pos(3,0));near(await E('get(pairedAxes().a)'),3);
   await drag(await handle('locHeight'),await pos(0,1));near(await E('get(pairedAxes().b)'),1);
   await drag(await handle('locMove'),await pos(1,1));near(await E('compiled.at(0).x'),4);near(await E('compiled.at(0).y'),1);
   await drag(await handle('locMove'),await pos(0,0));near(await E('compiled.at(0).x'),3);near(await E('compiled.at(0).y'),0);
   await click('snapToggle');await drag(await handle('locMove'),await screen(1,1,3,3));assert.ok(await E('abs(compiled.at(0).x-4)>.01'));
   await click('snapToggle');await open(21,'adjust');const fixed=await E('compiled.at(S.t0)');
   await drag(await handle('paramFinish'),await pos(2,2));near(await E('compiled.at(S.t1).x'),2);near(await E('compiled.at(S.t1).y'),2);
   near(await E('compiled.at(S.t0).x'),fixed.x);near(await E('compiled.at(S.t0).y'),fixed.y);
   await open(24);await tap(await pos(1,-1));assert.equal(await E('currentLocPin().kind'),'circleCenter');
   assert.equal(await E('S.pick==null'),true);
   await tap(await pos(4,-1));near(await E('S.pick.x'),4);
   await click('tool:adjust');await drag(await handle('impCenter'),await pos(0,0));
   near(await E('S.tune.cx'),0);near(await E('S.tune.cy'),0);
   await drag(await handle('impA'),await pos(2,0));near(await E('S.tune.radius'),2);
   await click('tool:line');await tap(await pos(-3,2));await tap(await pos(3,2));
   assert.ok(await E('S.lines.length===1&&locusLandmarks().some(q=>q.kinds.has("tangent")&&q.kinds.has("cross")&&abs(q.y-2)<1e-6)'));
   await click('tool:adjust');await drag(await handle('impCenter'),await screen(.41,2,0,mobile?3:4));
   near(await E('S.tune.cy'),2);
   await E('validateProject(JSON.parse(JSON.stringify(pack())))');
   await open(16,'adjust');await drag(await handle('locMove'),await pos(1,0));
   near(await E('compiled.field(1,0)'),0,5e-5);
   await open(16);await tap(await pos(0,0));
   assert.equal(await E('currentLocPin()?.kind'),'self');
   await open(15);await click('locusList');
   assert.ok(await p.locator('.loc-list button').count()>=7);
   await click('locusLocate:0');assert.ok(await E('!!S.locPin'));
   await open(14,'adjust');await click('reference');
   await drag(await handle('locMove'),await pos(0,2));
   assert.equal(await E('locusLandmarks().filter(p=>p.reference).length'),2);
   await click('tool:pick');await tap(await pos(-Math.sqrt(12),1));
   assert.equal(await E('pointCanvas(currentLocPin())'),'(−2√3, 1)');
   await click('reference');assert.equal(await E('!!S.reference'),false);
   // Check the actual tap target: a handle may be visible behind a
   // translucent toolbar while all pointer events go to its buttons.
   const covered=await p.evaluate(()=>{
    const issues=[];
    for(let i=9;i<=26;i++){
     openModule('plot',i);actions.tool('adjust');notice('');redraw();
     const box=canvas.getBoundingClientRect();
     if(handles.length<2)issues.push([i,'missing']);
     for(const h of handles){
      const el=document.elementFromPoint(h.px+box.left,h.py+box.top);
      if(el!==canvas||h.px<9||h.px>W-9||h.py<9||h.py>H-9)issues.push([i,h.key,h.px,h.py,el?.tagName])
     }
    }
    return issues
   });
   assert.deepEqual(covered,[]);
   assert.deepEqual(errors,[]);
   console.log(width,'curve controls, point selection, lines, pole translation, snap toggle, undo and saved work OK');
   await p.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
