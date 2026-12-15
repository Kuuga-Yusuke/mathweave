'use strict';
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  for(const width of [1380,390,320]){
   const phone=width<700,page=await browser.newPage({offline:true,viewport:{width,height:phone?865:935},hasTouch:phone,isMobile:phone});
   const errors=[];page.setDefaultTimeout(8000);
   page.on('pageerror',e=>errors.push(e.stack));page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
   await page.goto(url);await page.evaluate(()=>document.fonts.ready);
   const read=s=>page.evaluate(s),frame=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const run=async s=>{await read(s+';redraw()');await frame()};
   const el=s=>page.locator(s+':visible').first();
   const click=async selector=>{await el(selector)[phone?'tap':'click']();await frame()};
   const use=a=>click('[data-act="'+a+'"]');
   const fill=async(selector,text,key='Enter')=>{await el(selector).fill(text);await el(selector).press(key);await frame()};
   const check=async(test,label)=>{assert.deepEqual(errors,[]);assert.ok(await read(test),label+' at '+width)};
   const at=pos=>read('(()=>{let p='+pos+',r=canvas.getBoundingClientRect();return [r.left+G.x(p.x),r.top+G.y(p.y)]})()');
   const xy=(x,y)=>at('{x:'+x+',y:'+y+'}');
   const pick=async p=>{if(phone)await page.touchscreen.tap(...p);else await page.mouse.click(...p);await frame()};
   const session=phone?await page.context().newCDPSession(page):null;
   const drag=async(a,b)=>{
    if(phone){
     const touch=(type,pt)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:pt?[{x:pt[0],y:pt[1],id:1}]:[]});
     await touch('touchStart',a);
     // Pace the synthetic finger. An unpaced burst is interpreted as
     // a fling, whose next tap is consumed by the browser to stop it.
     for(let i=1;i<=7;i++){
      await touch('touchMove',a.map((x,j)=>x+(b[j]-x)*i/7));
      await page.waitForTimeout(16)
     }
     await frame();await touch('touchEnd');await page.waitForTimeout(370)
    }else{
     await page.mouse.move(...a);await page.mouse.down();await page.mouse.move(...b,{steps:8});await frame();await page.mouse.up()
    }
    await frame()
   };
   const fits=async()=>{
    const broken=await page.evaluate(()=>{
     const nodes=document.querySelectorAll('#controls,#scroll,#tools,.toolbar,.lh-panel,.lh-actions,.lh-equation,.lh-number,.gb-bound,.gb-bound-point,.gb-head,.gb-inline,.gb-pinned,.gb-bind-action,.lh-panel button');
     return [...nodes].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+3).map(e=>[e.className,e.scrollWidth-e.clientWidth])
    });
    assert.deepEqual(broken,[],'overflow at '+width+' '+JSON.stringify(broken));
    await check('!document.querySelector(".katex-error")','KaTeX')
   };
   if(width===320)await read('switchLanguage()');
   const init='openModule("geo",0);gbClear();gbInsert(gbDefault("circle"));gbInsert(gbLineData({k:.5,c:1.5}));gbAddPoint("P",{x:2,y:-2});S.view={x:0,y:0,z:.87};render()';
   await run(init);await use('tool:draw');
   await pick(await xy(2.03,-1.98));await pick(await xy(-2.98,.03));
   await check('gbItem(6)?.binding?.[0].slot==="fixed"&&gbItem(6).binding[1].index===0','fixed and intersection by two taps');await fits();
   const before=await read('gbNode(6).line.k');
   await drag(await xy(2,-2),await xy(3.02,-1.02));
   await check('gbNode(5).fixed.x===3&&gbNode(5).fixed.y===-1&&Math.abs(gbNode(6).line.k-('+before+'))>.05','drag fixed point');
   await use('gbPick:4');
   await fill('[data-num="board.items.1.m"]','0');
   await check('Math.abs(gbNode(6).boundPoints[1].y-1.5)<1e-8','intersection follows edited slope');
   await use('gbPick:6');await use('gbUnbind:6');
   await check('!gbItem(6).binding','detach');
   await use('gbBind:6');await check('!!gbItem(6).binding','reattach');
   await use('gbBind:6:again');await pick(await xy(0,0));await pick(await xy(3,-1));
   await check('gbItem(6).binding.map(r=>r.slot).join()==="center,fixed"','repick centre and P');
   await use('undo');await check('gbItem(6).binding[1].index===0','undo repick');await fits();
   await run(init);await use('tool:draw');
   await drag(await xy(2,-2),await at('gbPairFor(gbNode(3),gbNode(4)).mid'));
   await check('gbItem(6)?.binding?.[1].slot==="mid"','drag to chord midpoint');
   await fits();await use('gbUnbind:6');
   await run('gbClear();gbInsert(gbDefault("ellipse"));gbAddPoint("T",{x:-1,y:2});S.view={x:0,y:0,z:.85};render()');
   await use('gbLineFrom:4');await pick(await xy(1.4,-2));
   await check('gbItem(5).pins[0]===4&&!gbItem(5).binding','first pin remains adjustable');
   await use('gbBind:5');await pick(await at('gbNode(3).conic.fs[1]'));
   await check('gbItem(5).binding?.[1].slot==="focus1"','bind second point to focus');
   await fits();await use('gbBind:5:again');
   await pick(await xy(-4,0));await pick(await xy(0,3));
   await check('gbItem(5).binding.map(q=>q.slot).join()==="vertex0,vertex3"','bind two vertices');await fits();
   await run('gbClear();gbInsert(gbDefault("circle"));gbInsert(gbLineData({k:0,c:0}));gbAddPoint("P",{x:3,y:2});S.view={x:0,y:0,z:1};render()');
   await use('gbLineFrom:5');await pick(await xy(0,0));
   await check('gbItem(6)?.binding?.[1].slot==="center"','default centre');await fits();
   await el('[data-bind-end="1"]').selectOption('p_3_4_mid');await frame();
   await check('gbItem(6).binding[1].slot==="mid"','choose coincident midpoint');
   await use('gbPick:4');await fill('[data-num="board.items.1.c"]','1');
   await check('Math.abs(gbNode(6).line.c-1)<1e-7','midpoint and centre separate');
   if(!phone){
    await run(init);await use('tool:draw');
    await pick(await xy(2,-2));await page.keyboard.down('Alt');await pick(await xy(-3,0));await page.keyboard.up('Alt');
    await check('!gbItem(6).binding&&gbItem(6).pins[0]===5','Alt bypass');
    await use('gbBind:6');await pick(await xy(0,0));await use('gbBind:6:again');
    await page.keyboard.press('Escape');await frame();
    await check('!extra.gbBind&&gbItem(6).binding[1].slot==="center"','escape while picking')
   }
   await run('openModule("calc",0)');await use('lhOpen:sine');await fits();
   await drag(await at('{x:S.lhX,y:Math.sin(S.lhX)}'),await xy(-1.2,0));
   await check('Math.abs(S.lhX+1.2)<.05','drag Q to the other side');
   await use('lhFocus');await use('lhStep:flip');
   await check('S.lhX>0&&handles[0].px>5&&handles[0].px<W-5&&handles[0].py>60&&handles[0].py<H-10','zoomed point stays on screen');
   await use('lhParallel');await use('lhSwitch');await fits();
   await pick(await xy(.01,1));await check('S.lhX===0&&Number.isNaN(cache.lh.a)&&cache.lh.b===1','snap to the open point');
   await fill('[data-num="lhX"]','pi/2');await check('Math.abs(S.lhX-Math.PI/2)<1e-8','exact input');await fits();
   await use('lhOpen:loop');await use('lhStep:next');await fits();
   await check('cache.lh.odd','first differentiation');
   await use('lhStep:next');await check('!cache.lh.odd&&S.lhCount===2','back to original');await fits();
   await use('lhExit');await fits();await drag(await at('{x:S.lhX,y:cache.lh.b}'),await xy(4.01,1));
   await check('S.lhX===4&&S.lhExit&&cache.lh.b-cache.lh.a<.002','drag right to squeeze');
   await use('lhExit');await use('lhAuto:loop');await page.waitForFunction('S.lhCount>=4');
   await use('lhAuto:loop');await check('!anim','stop the loop');
   await fits();assert.deepEqual(errors,[]);await page.close();console.log('Drawing and reselecting bound points, dragging two limits',width,'OK')
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
