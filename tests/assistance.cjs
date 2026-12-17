const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('assert/strict'),path=require('path');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});let errors=[];
try{
 for(let width of [1370,390,320]){
  const mobile=width<760,p=await b.newPage({viewport:{width,height:855},hasTouch:mobile,isMobile:mobile,offline:true});
  p.on('pageerror',e=>{console.log(e.stack);errors.push(e.message)});p.setDefaultTimeout(4500);
  await p.goto(pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href);
  const ev=s=>p.evaluate(s),wait=t=>p.waitForTimeout(t||90),tag=() =>ev('[$("dragMath").classList.contains("shown"),$("dragMath").querySelector("annotation")?.textContent,motionTag?.key,motionTag?.released,!!motionTag?.before,$("dragMath").querySelector(".drag-sub")?.innerText]');
  await ev('document.fonts.ready');if(mobile)await ev('switchLanguage()');
  await ev('openModule("plot",0);changeTool("adjust",0);saveUndo();actions.undo()');await wait();
  const pt=(x,y)=>ev('(()=>{const a=canvas.getBoundingClientRect();let x='+x+';return [a.left+G.x(x),a.top+G.y('+(y??'compiled.curves[0].fn(x)')+')]})()');
  let [x,y]=await pt(-1.75),state=()=>ev('JSON.stringify([S,undos,redos])'),before=await state();
  await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+38,y+11,{steps:5});await wait();assert.notEqual(await state(),before);
  assert.ok((await tag())[5]?.includes('Δx'));
  await p.keyboard.press('Escape');await p.mouse.up();await wait();assert.equal(await state(),before);assert.equal((await tag())[0],false);
  const cases=[[false,true],[true,false],[false,false]];
  for(let [a,b] of cases){
    await ev('prefs.dragFormula='+a+';prefs.dragPreview='+b);
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-20,y-18,{steps:3});await wait();
    let d=await tag();assert.equal(d[0],a);assert.equal(d[4],b);
    await p.keyboard.press('Escape');await p.mouse.up();await wait();assert.equal(await state(),before)
  }
  await ev('prefs.dragFormula=true;prefs.dragPreview=true');
  if(mobile){
   const cdp=await p.context().newCDPSession(p);
   const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:points.map(([x,y],id)=>({x,y,id}))});
   const cp=()=>ev('JSON.stringify([S.curves,undos,redos])');
   let initial=await cp(),z0=await ev('S.view.z');
   await touch('Start',[[x,y]]);await touch('Move',[[x+20,y-20]]);await wait();assert.notEqual(await cp(),initial);
   await touch('Start',[[x+20,y-20],[x+86,y-44]]);await wait();assert.equal(await cp(),initial);assert.equal((await tag())[0],false);
   await touch('Move',[[x-10,y-20],[x+100,y-44]]);await touch('End',[]);await wait();
   assert.ok((await ev('S.view.z'))>z0);assert.equal(await cp(),initial);
   await ev('resetView()');await wait();
   [x,y]=await pt(-1.75);await touch('Start',[[x,y]]);await touch('Move',[[x-24,y+20]]);await wait();assert.ok((await tag())[0]);await touch('Cancel',[]);await wait();assert.equal(await cp(),initial)
  }
  for(let [mode,signX,signY,expected] of [['x',44,-16,'x'],['y',44,-16,'y'],['free',-7,-32,'y'],['free',45,6,'x']]){
    await p.locator('[data-act="seg:dragAxis:'+mode+'"]').click();await wait();
    if(mode==='free')await p.keyboard.down('Shift');
    [x,y]=await pt(-1.75);
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+signX,y+signY,{steps:5});await wait();
    const [cons,mx,my]=await ev('[drag.constraint,drag.moveX,drag.moveY]');
    assert.equal(cons,expected);
    const l=await tag();
    if(expected==='x'){assert.equal(my,0);assert.ok(mx>0&&l[5].includes('x → x −'))}
    else{assert.equal(mx,0);assert.ok(my>0&&l[5].includes('f(x) +'))}
    if(mobile)assert.doesNotMatch(l[5],/[一-龥]/);
    await p.mouse.up();await wait();assert.equal((await tag())[5],l[5]);
    if(mode==='free')await p.keyboard.up('Shift');
    await ev('actions.undo()');await wait()
  }
  await ev('changeTool("pan")');await wait();
  assert.equal(await ev('S.curves[1].hidden'),true);
  await p.locator('[data-act="eye:1"]').click();await wait();
  assert.equal(await ev('S.curves[1].hidden'),false);
  await ev('actions.selectCurve("1")');await wait();
  assert.ok((await tag())[0]&&(await tag())[3]);
  await ev('changeTool("tangent")');await wait();await p.mouse.click(...await pt(1.02));await wait();
  let t=await tag();assert.equal(t[2],'tan:0');assert.ok(t[3]&&t[5].includes('T')&&t[1].includes('y='));
  await ev('changeTool("line")');await wait();
  await p.mouse.click(...await pt(-1.23,-1));await p.mouse.click(...await pt(-1.23,1.2));await wait();
  let l=await tag();assert.ok(l[1].startsWith('x=')&&l[3]);assert.equal(await ev('S.lines.length'),2);
  await ev('actions.selectLine("0")');await wait();assert.equal((await tag())[1],t[1]);
  await ev('openModule("geo",0);S.tool="tangent";render()');await wait();await p.mouse.click(...await pt(2,1));await wait();assert.equal((await tag())[2],"geoLine");
  await ev('openModule("plot",0);changeTool("adjust",0);S.curves[0].raw="sin(3x)+0.05x^3+1.2834cos(2x)+0.25sin(3.4x)+0.1sin(4x)";render();actions.selectCurve(0)');await wait();
  const fit=await ev('(()=>{let t=$("dragMath"),e=t.querySelector(".drag-tex");return [t.clientWidth,t.clientHeight,t.scrollHeight,e.clientWidth,e.scrollWidth]})()');
  console.log('drag assistance',width,fit);assert.ok(fit[1]+3>=fit[2]&&fit[3]+3>=fit[4]);
  await p.close()
 }
 assert.deepEqual(errors,[]);console.log("assistance OK")
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
