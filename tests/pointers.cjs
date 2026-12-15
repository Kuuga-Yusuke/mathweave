const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('assert/strict'),path=require('path');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});let errors=[];
try{
 for(let width of [1370,390,320]){
  const mobile=width<760,p=await b.newPage({viewport:{width,height:855},hasTouch:mobile,isMobile:mobile,offline:true});
  p.on('pageerror',e=>{console.log(e.stack);errors.push(e.message)});p.setDefaultTimeout(4500);
  await p.goto(pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href);
  const ev=s=>p.evaluate(s),wait=t=>p.waitForTimeout(t||105),act=s=>p.locator('[data-act="'+s+'"]').first().click(),toggle=k=>p.locator('label:has([data-check="'+k+'"])').first().click();
  await ev('document.fonts.ready');if(mobile)await ev('switchLanguage()');
  await ev('openModule("geo",0)');await wait();const line=await ev('[S.m,S.c,S.vertical]');await toggle('showLine');await wait();
  assert.equal(await ev('S.showLine'),false);assert.ok(await ev('!handles.some(h=>h.key.startsWith("line"))'));
  await act("geoVisibility");await wait();assert.ok(await ev('S.showLine'));assert.deepEqual(await ev('[S.m,S.c,S.vertical]'),line);
  await ev('openModule("calc",examples.calc.findIndex(e=>e.data.areaMode==="ftc"))');await wait();
  const pt=expr=>ev('(()=>{const b=canvas.getBoundingClientRect(),[x,y]='+expr+';return [x+b.left,y+b.top]})()');
  const scrub=async(a,b)=>{await p.mouse.move(...a);await p.mouse.down();await p.mouse.move(...b,{steps:7});await p.mouse.up();await wait()};
  const at=(x,y=.25)=>pt('((a)=>[a.L+(a.R-a.L)*'+x+',a.top+(a.bottom-a.top)*'+y+'])(cache.accumX)');
  await p.mouse.click(...await at(.25));await wait();assert.ok(Math.abs(await ev('S.travel')-25)<.5);
  await scrub(await at(.25,.75),await at(.75,.75));assert.ok(Math.abs(await ev('S.travel')-75)<.5);
  await act("reverseAB");await wait();assert.ok(await ev('S.hi===0&&S.lo>6'));
  await p.mouse.click(...await at(.70));await wait();assert.ok(Math.abs(await ev('S.travel')-30)<.5);
  let band=await ev('S.showBand');await toggle('showBand');await wait();assert.notEqual(await ev('S.showBand'),band);
  await act("whyNewton");await wait();await act("newtonThin");await wait();assert.ok(await ev('S.showBand&&S.bandWidth<=2.5'));
  await ev('openModule("space",wedgeExample)');await wait();
  const cut=x=>pt('((a)=>[a.x0+(a.x1-a.x0)*'+x+',a.top+a.h*.6])(cache.cutBox)');
  const yaw=await ev("S.yaw");await scrub(await cut(.14),await cut(.65));assert.ok(Math.abs(await ev('S.cut')-65)<.65);assert.equal(await ev("S.yaw"),yaw);
  await scrub(await pt('[W*.45,H*.36]'),await pt('[W*.65,H*.42]'));assert.notEqual(await ev('S.yaw'),yaw);
  await ev("actions.fieldCase('sheet')");await wait();let initial=await ev('S.cut');await p.mouse.click(...await pt("cache.sheetPen[Math.floor(cache.sheetPen.length*.15)].pt"));await wait();assert.notEqual(await ev('S.cut'),initial);
  await ev('openModule("plot",0);loadExam("g25-14")');await wait();
  const q=await ev('S.exam');await act('figure');await act('figurePage:1');await wait();
  await ev("fitView(1.2)");await wait();const v=await ev("S.figureView");
  await act('workDemo');await wait();
  const value=4/3-2*Math.sin(1);assert.ok(Math.abs(await ev("cache.field.total")-value)<1e-8);
  assert.equal(await ev('S.exam'),q);assert.equal(await ev('validateProject(pack()).workSource.figurePage'),1);
  await p.mouse.click(...await pt('cache.pathPen[144]'));await wait();assert.ok(Math.abs(await ev("S.cut")-30)<1);
  await act('flipOrientation');await wait();assert.ok(Math.abs(await ev('cache.field.total')+value)<1e-8);
  await ev("switchLanguage()");await wait(420);await p.reload();await wait(245);
  assert.equal(await ev("S.exam"),q);assert.equal(await ev('S.type'),'pathInt');await act('workBack');await wait();
  assert.deepEqual(await ev('S.figureView'),v);assert.equal(await ev('S.figurePage'),1);await act('leaveFigure');await wait();assert.equal(await ev('S.mod'),'calc');
  await act('workDemo');await wait();await ev("actions.undo()");await wait();assert.equal(await ev('S.mod'),'calc');
  await ev('actions.redo()');await wait();assert.equal(await ev('S.type'),'pathInt');await act('exitExam');await wait();assert.equal(await ev('S.mod'),'plot');
  console.log('geo, calculus, slice, field, exam links',width,'OK');await p.close()
 }
 assert.deepEqual(errors,[])
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
