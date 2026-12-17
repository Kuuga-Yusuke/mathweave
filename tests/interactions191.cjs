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
    const bad=await page.evaluate(()=>[...document.querySelectorAll('.gb-head,.gb-inline,.gb-inline-line,.gb-item,.gb-mode,.gb-reflect,.gb-definition,.gb-panel,.gb-fields,.gb-tuple>div,.gb-demo-tools,.gb-slope,.gb-link-modes,.gb-link-eyes,.gb-join-dialog,.gb-link-formula,.slide-top,.number-step,.gb-methods button,.dialog-foot')]
     .filter(x=>x.offsetWidth&&x.scrollWidth>x.clientWidth+3).map(x=>[x.className,x.dataset.act,x.scrollWidth-x.clientWidth]));
    assert.deepEqual(bad,[],'Overflow at '+width+' '+JSON.stringify(bad));
    await check('!document.querySelector(".katex-error")','formula rendering')
   };
   if(width===320)await read('switchLanguage()');
   await run('openModule("geo",0);gbClear()');
   await use('gbQuick');await use('gbQuick:ellipse');await use('gbQuick:ellipse:eccFoci');await fits();
   await use('gbAddNow');await drag(await xy(0,0),await xy(1.01,1.03));
   await check('gbCurrent().conic.h===1&&gbCurrent().conic.k===1&&gbCurrent().item.args.x1===-2','move both foci with centre');
   await use('gbAdjustMode:free');await fits();
   await check('!gbCurrent().item.form&&gbCurrent().item.construction?.form==="eccFoci"','activate free focus mode');
   await drag(await at('gbCurrent().conic.fs[1]'),await xy(3.01,1.56));
   await check('Math.abs(gbCurrent().conic.fs[1].x-3)<1e-6&&gbCurrent().conic.fs[1].y===1','move focus on axis');
   await use('gbAdjustMode:given');
   await check('gbCurrent().item.form==="eccFoci"&&Math.abs(gbCurrent().item.args.x2-3)<1e-7','return to original inputs');
   await run('gbClear();S.view={x:0,y:0,z:1};render()');await use('gbQuick');await use('gbQuick:circle:triple');await use('gbAddNow');
   await drag(await xy(0,0),await xy(-1.02,.98));await check('gbCurrent().item.args.x1===2&&gbCurrent().item.args.y1===1','translate a three-point circle');
   await use('gbAdjustMode:free');await drag(await xy(2,1),await xy(1.01,1.01));
   await check('gbCurrent().data.a===2','direct radius');await use('gbAdjustMode:given');
   await check('gbCurrent().item.form==="triple"&&Math.abs(gbCurrent().data.a-2)<1e-6','original three points after free edit');
   await run('gbClear();S.view={x:2,y:1,z:1};render()');await use('seg:type:parabola');await fits();
   await check('gbCurrent().conic.h===0&&gbCurrent().conic.k===0','quick parabola at origin');
   await click('#gbLive');await fill('#gbEquationInput','y=');
   await check('gbCurrent().conic.a===1&&$("gbEquationInput").getAttribute("aria-invalid")==="true"','invalid draft is nondestructive');
   await fill('#gbEquationInput','y²=8(x-1)');
   await check('gbCurrent().conic.h===1&&gbCurrent().conic.a===2','inline standard form');
   await use('gbReflect:opening');await check('gbCurrent().conic.fs[0].x===-1','reverse about vertex');
   await use('seg:type:line');await click('#gbEq4');await fill('#gbEquationInput','y=-1.3x-4.2');
   await check('gbCurrent().line.k===-1.3&&gbCurrent().line.c===-4.2','edit straight line in object list');
   await click('#gbEq4');await fill('#gbEquationInput','x=0','Escape');
   await check('!gbCurrent().line.vertical&&!$("gbEquationInput")','cancel draft');
   const val='[data-num="board.items.1.c"]';
   await click(val+' + .number-rail [data-number-step="1"]');await check('gbCurrent().line.c===-4','step from negative decimal');
   await fill(val,'3.6','ArrowDown');await check('gbCurrent().line.c===3','step down to adjacent integer');
   await fill(val,'√2');await check('Math.abs(gbCurrent().line.c-Math.SQRT2)<1e-8','keep expression parser');
   await fits();


   for(const f of ['horizontal','vertical']){
    const v=f==='vertical';
    await run('gbClear();S.view={x:0,y:0,z:1};render()');await use('gbQuick');await use('gbQuick:line');await use('gbQuick:line:'+f);
    await fill('[data-gb-value=c]','1');
    await drag(await xy(v?1:0,v?0:1),await xy(v?-1.99:.42,v?.42:-1.99));
    await check('gbCurrent().line.c===-2&&gbCurrent().line.vertical==='+v,'intercept drag '+f);await fits()
   }
   await run('gbClear();gbInsert(gbDefault("ellipse"));gbInsert({...gbDefault("circle"),h:4.1953,k:3.6037});S.view={x:1.6,y:1.6,z:.85};render()');
   await use('tool:draw');
   for(const i of [0,1])await pick(await at('cache.gb.cross['+i+']'));
   await check('gbCurrent().item.binding?.length===2','draw through two intersections');
   const k=await read('gbCurrent().line.k');
   await drag(await xy(4.1953,3.6037),await xy(3.01,2.99));
   await check('Math.abs(gbNode(5).line.k-('+k+'))>.02&&gbNode(5).item.ends.every(q=>Math.abs(gbNode(4).conic.field(q.x,q.y))<1e-6)','moving circle updates bound line');
   await use('gbPick:5');await fits();await use('gbUnbind:5');await use('gbBind:5');
   await check('!!gbNode(5).item.binding','rebind already coincident line');
   if(!phone){
    await pick(await at('gbPairFor(gbNode(3),gbNode(4)).mid||{x:(gbNode(5).item.ends[0].x+gbNode(5).item.ends[1].x)/2,y:(gbNode(5).item.ends[0].y+gbNode(5).item.ends[1].y)/2}'));
    await page.keyboard.press('Delete');await frame();
    await check('!gbNode(5)&&getComputedStyle(canvas).outlineStyle==="none"','no Delete outline');
    await page.keyboard.press('ArrowRight');await check('document.activeElement===canvas&&getComputedStyle(canvas).outlineStyle!=="none"','keyboard navigation restored');
    await use('undo');await check('gbNode(5)?.item.binding','undo bound line deletion')
   }
   await run('gbClear();gbInsert(gbDefault("hyperbola"));gbInsert(gbLineData({k:.2,c:.25}));S.view={x:0,y:0,z:1};render()');
   await use('gbJoinSetup:3:4');await fits();await use('gbJoinPick');await pick(await xy(4.015,1.98));
   await check('gbNode(5).fixed.x===4&&gbNode(5).fixed.y===2&&cache.gb.aux.length===2','graph point snap');
   await use('gbPick:6');await use('gbLinkMode:6:triangle');
   await click('[data-link-equations="6"]');await fits();
   await check('cache.gb.aux.every(v=>v.clip?.length===2)&&gbNode(4).clip?.length===2&&cache.gbNotes.filter(t=>t.key.startsWith("eq_j")).length===2','triangle and both equations');
   await use('gbPartEye:6:0');await check('cache.gb.aux.length===1&&cache.gb.aux[0].index===1','hide one side');
   await use('gbPartEye:6:0');await use('gbEye:4');await check('cache.gb.aux.length===2&&cache.gb.nodes.length===0','hide secant independently');
   await run('gbClear();gbAddDefault("ellipse");S.view={x:0,y:0,z:.9};render()');
   await use('gbDemo:definition');await use('gbDemo:distance');await use('gbDemo:axes');await fits();
   await drag(await at('gbCurrent().relation.P'),await xy(-2,2));
   await check('gbCurrent().relation.P.x<0&&Math.abs(gbCurrent().relation.value-8)<1e-7','drag definition point');
   const start=await read('gbCurrent().item.demo.t');
   await use('play:board.items.0.demo.t');
   await page.waitForFunction(initial=>anim&&Math.abs(gbCurrent().item.demo.t-initial)>.5,start);
   await use('play:board.items.0.demo.t');
   await check('!anim&&Math.abs(gbCurrent().relation.value-8)<1e-7','play the definition');
   await run('S=validateProject(JSON.parse(JSON.stringify(pack())));render()');
   await check('!!gbCurrent().item.demo.definition','saved definition restored');
   // A classroom file is its own starting point. Reset and camera-only
   // restore have different meanings even after a language change or reload.
   const load=async board=>{
    await page.locator('#openFile').setInputFiles({name:'board.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(board))});
    await page.waitForFunction('!!S.boardOrigin&&!!gbCurrent()?.item.triangle');await frame()
   };
   await load(require('../boards/hyperbola-triangle.json'));
   await use('gbPartEye:6:1');
   await run('S.view.x=4;S.view.z=.8');
   await use('home');
   await check('S.view.x===0&&S.view.z===1.16&&cache.gb.aux.length===1','home preserves edits on the loaded board');
   await run('S.view.x=-3;persist()');
   if(!phone){
    await page.evaluate(()=>localStorage.setItem(storeKey,JSON.stringify(pack())));
    await page.reload();await page.evaluate(()=>document.fonts.ready);await frame();
    await check('S.view.x===-3&&cache.gb.aux.length===1','restore session with board origin')
   }
   await use('reload');
   await check('S.view.x===0&&gbCurrent().item.triangle&&cache.gb.aux.length===2','reset imported board');
   await use('undo');await check('S.view.x===-3&&cache.gb.aux.length===1','undo imported reset');
   if(!phone){
    const [download]=await Promise.all([page.waitForEvent('download'),read('actions.project()')]);
    const exported=JSON.parse(require('node:fs').readFileSync(await download.path(),'utf8'));
    assert.ok(!('boardOrigin' in exported.current)&&exported.current.view.x===-3,'only the current diagram is exported');
    await run('openModule("plot",0)');
    await load(exported);await use('gbPartEye:6:1');await use('reload');
    await check('S.view.x===-3&&cache.gb.aux.length===1','reopened file sets a new starting point')
   }
   console.log('Geometry editing, arrows, snapping, bound line, triangle, definition and project restore',width,'OK');
   await page.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
