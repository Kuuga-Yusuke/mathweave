'use strict';
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const width of [1370,390,320]){
  const mobile=width<700;
  const page=await browser.newPage({viewport:{width,height:mobile?862:888},offline:true,hasTouch:mobile,isMobile:mobile});
  const errors=[];page.setDefaultTimeout(6000);
  page.on('pageerror',e=>errors.push(e.stack));page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await page.goto(url);await page.evaluate(()=>document.fonts.ready);
  const read=s=>page.evaluate(s);
  const settle=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
  const run=async s=>{await read(s+';redraw()');await settle()};
  const el=s=>page.locator(s+':visible').first();
  const use=async act=>{await el('[data-act="'+act+'"]')[mobile?'tap':'click']();await settle()};
  const fill=async(s,x)=>el(s).fill(String(x));
  const edit=async(s,x)=>{await fill(s,x);await el(s).press('Enter');await settle()};
  const set=async(s,x)=>{await el(s).selectOption(String(x));await settle()};
  const check=async(s,m)=>{assert.ok(await read(s),m+' ('+width+')');assert.deepEqual(errors,[])};
  const xy=s=>read('(()=>{const r=canvas.getBoundingClientRect(),q='+s+';return [r.left+G.x(q.x),r.top+G.y(q.y)]})()');
  const pt=(x,y)=>xy('{x:'+x+',y:'+y+'}');
  const label=k=>page.evaluate(k=>{
   const n=cache.gbNotes.find(a=>a.key===k),r=canvas.getBoundingClientRect();
   if(!n)throw Error('Missing label '+k+' in '+cache.gbNotes.map(q=>q.key));
   return [r.left+n.left+n.width/2,r.top+n.top+n.height/2]
  },k);
  const pick=async a=>{if(mobile)await page.touchscreen.tap(...a);else await page.mouse.click(...a);await settle()};
  const twice=async a=>{
   if(mobile){await page.touchscreen.tap(...a);await page.touchscreen.tap(...a)}
   else await page.mouse.dblclick(...a);
   await settle()
  };
  const drag=async(a,b)=>{
   await page.mouse.move(...a);await page.mouse.down();await page.mouse.move(...b,{steps:9});
   await settle();await page.mouse.up();await settle()
  };
  const fits=async()=>{
   const problems=await page.evaluate(()=>[...document.querySelectorAll('.gb-panel,.gb-join-values,.gb-case,.gb-case-choices,.gb-case-choices button,.gb-edit-note,.gb-point-dialog,.gb-coord-dialog,.gb-shelf button,.gb-tuple,.gb-tuple>div,.gb-kinds button,.gb-methods button,.dialog-foot,.gb-labels,.gb-labels button,.gb-jumps button,.gb-small,#gbCaseReport,.gb-note-set,.gb-head,.gb-case .between,.gb-chord .between')]
    .filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+3).map(e=>[e.className,e.dataset.act,e.scrollWidth-e.clientWidth]));
   assert.deepEqual(problems,[],'Overflow at '+width+' '+JSON.stringify(problems));
   await check('!document.querySelector(".katex-error")','Valid formula')
  };
  if(width===320)await read('switchLanguage()');
  await run('openModule("geo",0);gbClear()');
  await use('seg:type:ellipse');await fits();
  await drag(await xy('gbCurrent().conic.fs[1]'),await pt(3.02,1.65));
  await check('Math.abs(gbCurrent().conic.fs[1].x-3)<1e-7&&gbCurrent().conic.fs[1].y===0','horizontal focus snaps at integer');
  await twice(await xy('gbCurrent().conic.fs[1]'));
  await check('modal.open&&modal.querySelector("[data-gb-value=y1]")?.readOnly','horizontal edit constrains y');
  await fits();await edit('[data-gb-value=x1]','√8');
  await check('Math.abs(gbCurrent().conic.fs[0].x+Math.sqrt(8))<1e-8','symmetric companion focus');
  await set('#gbOrientation',90);
  await drag(await xy('gbCurrent().conic.fs[1]'),await pt(2.5,2.02));
  await check('Math.abs(gbCurrent().conic.fs[1].y-2)<1e-7&&Math.abs(gbCurrent().conic.fs[1].x)<1e-7','vertical ellipse');
  await use('gbClear');await use('seg:type:hyperbola');
  await drag(await xy('gbCurrent().conic.fs[0]'),await pt(-3.02,-1.6));
  await check('Math.abs(gbCurrent().conic.fs[0].x+3)<1e-7&&gbCurrent().conic.t===0','hyperbola integer focus');
  await set('#gbOrientation',90);await twice(await xy('gbCurrent().conic.fs[0]'));
  await check('modal.open&&modal.querySelector("[data-gb-value=x1]")?.readOnly','vertical focus edit');
  await edit('[data-gb-value=y1]','-2');await check('Math.abs(gbCurrent().conic.fs[1].y-2)<1e-7','vertical hyperbola');
  await use('gbClear');await use('seg:type:circle');await twice(await pt(0,0));
  await check('!!modal.querySelector(".gb-coord-dialog")','edit centre');
  await fill('[data-gb-value=x1]','1/2');await edit('[data-gb-value=y1]','-1');
  await check('gbCurrent().conic.h===.5&&gbCurrent().conic.k===-1','centre moved');
  await use('gbLabel:vertices');
  await check('cache.gbNotes.some(n=>n.key.startsWith("p_3_vertex")&&n.text.includes("("))','vertex coordinates visible');
  await use('gbLabel:vertices');
  await use('gbQuick');await use('gbQuick:ellipse');await use('gbQuick:ellipse:eccFoci');await fits();
  await check('modal.querySelectorAll(".gb-tuple").length===2','coordinate pairs for two foci');
  await fill('[data-gb-value=e]','1');await check('modal.querySelector("[data-act=gbAddNow]").disabled','invalid e');
  await edit('[data-gb-value=e]','3/5');await check('Math.abs(gbCurrent().conic.a-5)<1e-8','eccentricity accepted');
  await run('gbClear();S.view={x:0,y:0,z:1};render()');
  await use('gbNewPoint');await fits();await fill('#gbFixedName','P');
  await read(`(()=>{const ev=new Event("paste",{bubbles:true,cancelable:true});ev.clipboardData={getData:()=>"P（1/2，√2）"};modal.querySelector("[data-gb-value=x1]").dispatchEvent(ev)})()`);
  await use('gbSaveFixed');
  await check('Math.abs(gbCurrent().fixed.y-Math.SQRT2)<1e-9&&gbCurrent().fixed.x===.5','paste both coordinates');
  await use('gbQuick');await use('gbQuick:line');await use('gbQuick:line:through');await set('.gb-copy-point',3);
  await check('modal.querySelector("[data-gb-value=x1]").value==="0.5"','copy existing point');
  await use('close');await use('gbLineFrom:3');await pick(await pt(3,-1));
  await check('gbRuler().item.pins[0]===3&&gbRuler().item.ends[0].x===.5','line from fixed point');
  await use('gbEye:3');await check('cache.gb.nodes.some(n=>n.id===4)&&!cache.gbNotes.some(v=>v.key==="p_3_fixed")','hidden point leaves line intact');
  await use('gbEye:3');await use('gbPick:3');await use('gbSetPoint:p_3_fixed');await edit('[data-gb-value=y1]','1');
  await check('Math.abs(.5*gbRuler().line.k+gbRuler().line.c-1)<1e-9','line follows point');
  await use('gbNewPoint');await use('gbPlotPoint');await pick(await pt(-2.01,1.01));
  await check('gbCurrent().fixed.x===-2&&gbCurrent().fixed.y===1','plot by tapping');
  await run('gbClear();gbInsert(gbDefault("circle"));gbInsert(gbLineData({k:0,c:1}));S.tool="pan";render()');
  const key='p_3_4_cross0';
  await pick(await label(key));await fits();await fill('#gbPointName','P');
  await page.keyboard.press('Delete');await check('S.board.items.length===2&&modal.open','Delete ignored during text entry');
  await edit('#gbPointName','P');await check('cache.gb.cross[0].name==="P"','custom name');
  const a=await label(key);
  await drag(a,[a[0]+54,a[1]+54]);
  await check('Number.isFinite(S.board.tags.p_3_4_cross0.dx)','manual label offset');
  await use('gbLabel:coords');await check('cache.gbNotes.some(n=>n.text.startsWith("P ("))','coordinates and label');
  await use('gbLabel:coords');await check('cache.gbNotes.some(n=>n.text==="P")','name alone');
  await use('gbLabel:names');await check('!cache.gbNotes.some(n=>n.key==="p_3_4_cross0")','hide names');
  await use('gbLabel:names');await run('gbNode(4).item.c=.75;persist()');
  await check('cache.gbNotes.find(n=>n.key==="p_3_4_cross0").manual','attachment survives motion');
  await page.waitForTimeout(380);await page.reload();await settle();
  await check('cache.gbNotes.some(n=>n.manual&&n.text==="P")','name and offset after reload');
  await use('gbNames');await use('gbAutoLabel');await check('S.board.tags.p_3_4_cross0.name==="P"&&!S.board.tags.p_3_4_cross0.dx','position reset preserves name');
  await use('gbJoinSetup:3:4');await fits();await fill('#gbFixedName','M');
  await fill('[data-gb-value=x1]','4');await edit('[data-gb-value=y1]','0');
  await check('cache.gb.aux.length===2&&gbCurrent().id===4','connect from dialog');
  await edit('[data-num="board.items.1.m"]','0.6');await check('cache.gb.aux.every(a=>Math.abs(a.to.y-.6*a.to.x-.75)<1e-6)','slope edit keeps both contacts');
  await use('gbEye:5');await check('cache.gb.aux.length===2','hidden source still drives both connectors');
  await run('gbClear();gbInsert(gbDefault("ellipse"));gbInsert(gbLineData({k:0,c:1}));render()');
  await use('gbNewPoint');await fill('[data-gb-value=x1]','4');await edit('[data-gb-value=y1]','2');
  await use('gbJoinFixed:5');await check('cache.gb.aux.length===2&&!modal.open','one-tap link after placing the point');
  await run('gbClear();gbAddDefault("circle");S.view={x:0,y:0,z:1};render()');
  await use('tool:draw');await drag(await pt(-2,-1),await pt(2,-1));
  const saved=await read('JSON.stringify(gbRuler().item)');
  await use('tool:tangent');await pick(await pt(3,0));
  assert.equal(await read('JSON.stringify(gbNode(4).item)'),saved,'tangent preserves line');
  await check('S.board.items.length===3&&gbNode(5).line.vertical','new tangent');
  await drag(await pt(3,0),await pt(0,3));
  await check('S.board.items.length===3&&Math.abs(gbNode(5).line.c-3)<1e-6','moving tangent never removes secant');
  await use('tool:pan');await pick(await pt(1,-1));await page.keyboard.press('Delete');await settle();
  await check('!gbNode(4)&&gbNode(5)&&gbNode(3)','Delete only selected line');
  await use('undo');assert.equal(await read('JSON.stringify(gbNode(4).item)'),saved);
  await run('loadExam("h18l-19")');await use('gbCase18');await fits();
  await drag(await xy('gbCaseNode().info.hits[0]'),await pt(-.4,1));
  await check('gbCaseNode().info.hits[0].x<0&&Math.abs(gbRuler().line.k+gbRuler().line.c)<1e-7','focal chord rotates on drag');
  await use('gbCaseAngle:90');await check('gbRuler().line.vertical&&gbCaseNode().info.parts.length===2','vertical chord');
  await edit('#gbCaseSlope','-1/2');await check('Math.abs(gbRuler().line.k+.5)<1e-8','direct slope edit');
  await use('gbLabel:angleLabels');await check('cache.gbNotes.some(n=>n.key.endsWith("_case0"))','angle annotations');
  await use('gbBack18');await check('S.exam==="h18l-19"','return to question');
  await page.close();console.log('Point editing, labels, links and tangent gestures',width,'OK')
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
