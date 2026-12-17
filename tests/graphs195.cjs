'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true}),errors=[];
 try{
  const url=pathToFileURL(path.resolve(process.argv[2]||__dirname+'/../dist/index.html')).href;
  const p=await browser.newPage({viewport:{width:1366,height:866},offline:true});
  p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  p.setDefaultTimeout(9000);
  const E=code=>p.evaluate(code);
  const frame=()=>E('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))');
  const click=async act=>{await p.locator('[data-act="'+act+'"]').first().click();await frame()};
  await p.goto(url);await E('document.fonts.ready');
  const counts=await p.evaluate(()=>{
   let folded=0;
   for(const [i,e] of examples.plot.entries()){
    openModule('plot',i);
    if(S.type==='plot'){
     if(!S.curves.length||S.curves[0].hidden||S.curves.slice(1).some(c=>!c.hidden))throw Error(e.name);
     if(S.analysis==='cross'&&cache.features.length)throw Error('Hidden intersection '+e.name);
     if(S.curves.length>1)folded++;
    }else if(S.type!=='implicit'&&(S.projection||S.direction||S.inset||S.tangent))throw Error('Extra lines '+e.name);
    if(S.lines.length||!document.querySelector('#tools [data-act="labelsToggle"]'))throw Error('Toolbar '+e.name);
   }
   return [examples.plot.length,folded]
  });
  assert.ok(counts[0]>=34&&counts[1]>=14);
  await E('openModule("plot",4)');
  assert.deepEqual(await E('S.curves.map(c=>!!c.hidden)'),[false,true,true]);
  await click('eye:1');await click('eye:2');
  assert.equal(await E('compiled.curves.filter(o=>!o.c.hidden).length'),3);
  await E('S=validateProject(JSON.parse(JSON.stringify(pack())));render()');
  assert.equal(await E('compiled.curves.filter(o=>!o.c.hidden).length'),3);
  await click('reload');assert.equal(await E('compiled.curves.filter(o=>!o.c.hidden).length'),1);
  await click('undo');assert.equal(await E('compiled.curves.filter(o=>!o.c.hidden).length'),3);
  await E('openModule("plot",4)');
  const pos=(x,y)=>p.evaluate(([x,y])=>{const r=canvas.getBoundingClientRect();return [r.x+G.x(x)+3,r.y+G.y(y)-2]},[x,y]);
  // Read text actually placed in the canvas, not just the candidate list.
  await p.evaluate(()=>{
   window.captureLabels=[];const original=chip;
   chip=(...a)=>{const placed=original(...a);if(placed)window.captureLabels.push(a[2]);return placed};
  });
  const hoverAt=async(x,y)=>{
   await p.mouse.move(...await pos(x,y));await frame();
   return E('window.captureLabels=[];redraw();[window.captureLabels,cache.plotRead?.x,cache.plotRead?.y]')
  };
  const reading=await hoverAt(0,1);
  assert.deepEqual(reading.slice(1),[0,1]);
  assert.ok(reading[0].some(txt=>txt.includes('纵截距')&&txt.includes('(0, 1)')),JSON.stringify(reading));
  assert.equal(await E('plotSnap({x:0,y:1,alt:true},"hover",false,false)'),null);
  assert.equal(await E('plotSnap({x:.3,y:1},"hover",false,false)'),null);
  await click('tool:point');await p.mouse.click(...await pos(0,1));await frame();
  assert.deepEqual(await E('[S.marks[0].x,S.marks[0].y]'),[0,1]);
  await click('undo');await click('tool:pan');
  await click('eye:0');assert.equal(await E('plotSnap({x:0,y:1},"hover",false,false)'),null);
  await click('eye:0');await click('snapToggle');assert.equal(await E('plotSnap({x:0,y:1},"hover",false,false)'),null);
  await click('snapToggle');
  await E('openModule("plot",28)');
  assert.ok((await hoverAt(0,1.5))[0].some(t=>t.includes('纵截距')&&t.includes('(0, 1.5)')));
  await E('openModule("plot",checkmarkIndex)');
  const pole=await hoverAt(0,0);
  assert.ok(pole[0].some(t=>t.includes('间断')&&t.includes('x = 0')&&!t.includes('(0, 0)')));
  assert.equal(await E('compiled.curves[0].fn.landmarks(G.left,G.right).some(q=>q.kinds.has("yaxis"))'),false);
  await E('S.p.a=2;redraw()');
  const min=await hoverAt(Math.SQRT2,2*Math.SQRT2);
  assert.ok(min[0].some(t=>t.includes('极小')&&t.includes('√2')&&t.includes('2√2')),JSON.stringify(min));
  await E('openModule("plot",1)');
  assert.ok((await hoverAt(2,0))[0].some(t=>t.includes('零点')&&t.includes('(2, 0)')));
  await E('openModule("plot",4)');
  await click('labelsToggle');assert.equal(await E('prefs.labels'),false);
  assert.deepEqual((await hoverAt(0,1))[0],[]);
  await click('settings');assert.equal(await p.locator('[data-check="pref.labels"]').count(),0);
  await p.keyboard.press('Escape');await click('language');
  const comparison=p.locator('[data-act="eye:1"]');
  assert.equal(await comparison.getAttribute('aria-label'),'Show curve');
  await click('eye:1');assert.equal(await comparison.getAttribute('aria-label'),'Hide curve');
  await click('eye:1');
  const labels=p.getByRole('button',{name:'Graph labels',exact:true});
  assert.equal(await labels.getAttribute('aria-pressed'),'false');
  await labels.press('Space');await frame();
  assert.equal(await labels.getAttribute('aria-pressed'),'true');
  assert.ok((await hoverAt(0,1))[0].some(t=>t.includes('y-intercept')&&t.includes('(0, 1)')));
  // Verify coordinates actually painted by Analyse, without hovering or snapping.
  const analyse=async key=>{await click('analysis');await click('feature:'+key)};
  const labelsOnCanvas=()=>E('hover=null;captureLabels=[];redraw();captureLabels.filter(t=>/^[A-Z]  /.test(t))');
  await analyse('yaxis');
  assert.deepEqual(await labelsOnCanvas(),['A  (0, 1)']);
  await click('labelsToggle');assert.deepEqual(await labelsOnCanvas(),[]);
  await click('labelsToggle');await analyse('none');assert.deepEqual(await labelsOnCanvas(),[]);
  await E('openModule("plot",1)');await click('eye:1');await analyse('cross');
  assert.deepEqual(await labelsOnCanvas(),['A  (1, 1)']);
  for(const width of [1366,390,320]){
   await p.setViewportSize({width,height:844});await frame();
   await E('openModule("plot",0);S.p.b=2;redraw()');await frame();
   for(const key of ['root','peak']){
    await analyse(key);
    const expected=await E('cache.features.map(p=>p.name+"  "+pointCanvas(p,4))');
    assert.ok(expected.length>6);
    assert.deepEqual(await labelsOnCanvas(),expected,width+' '+key);
   }
  }
  for(const w of [320,390,768,1081,1401,1440]){
   await p.setViewportSize({width:w,height:840});await frame();
   const problems=await p.evaluate(()=>{
    const issues=[];
    for(const lang of [true,false]){
     if(english!==lang)switchLanguage();
     for(const type of ['plot','param2','implicit','polar']){
      openModule('plot',examples.plot.findIndex(e=>e.type===type));redraw();
      const bar=$('tools').querySelector('.toolbar');
      const labels=bar.querySelector('[data-act="labelsToggle"]'),snap=bar.querySelector('[data-act="snapToggle"]');
      if(!labels||!snap||bar.scrollWidth>bar.clientWidth+2||snap.getBoundingClientRect().right>bar.getBoundingClientRect().right+1)
       issues.push([innerWidth,type,lang,bar.scrollWidth,bar.clientWidth])
     }
    }
    return issues
   });
   assert.deepEqual(problems,[])
  }
  assert.deepEqual(errors,[]);
  console.log('Main-curve defaults, y-intercepts, hover text, exact coordinates, label shortcut and narrow toolbars passed.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
