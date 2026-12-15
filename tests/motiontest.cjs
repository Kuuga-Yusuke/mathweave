const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('assert/strict'),path=require('path');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});let errors=[];
try{
 for(let width of [1370,390]){
  let p=await b.newPage({viewport:{width,height:855},hasTouch:width<760,isMobile:width<760,offline:true});
  p.on('pageerror',e=>{console.log(e.stack);errors.push(e.message)});p.setDefaultTimeout(4000);
  await p.goto(pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href);
  const ev=s=>p.evaluate(s),wait=t=>p.waitForTimeout(t||110),tag=() =>ev('[$("dragMath").classList.contains("shown"),$("dragMath").innerText,motionTag?.key,motionTag?.released,!!motionTag?.before]');
  await ev('document.fonts.ready');await ev('openModule("plot",0);changeTool("adjust",0)');await wait();
  let [x,y]=await ev('(()=>{const a=canvas.getBoundingClientRect();let x=-1.75;return [a.left+G.x(x),a.top+G.y(compiled.curves[0].fn(x))]})()');
  await p.mouse.move(x,y);await p.mouse.down();await wait(45);let a=await tag();await p.mouse.move(x+42,y+20,{steps:5});await wait(210);
  let d=await tag();console.log(width,x,y,a,d);await p.screenshot({path:__dirname+'/v3drag'+width+'.png'});await p.mouse.up();await wait(1520);
  assert.ok(d[0]&&d[1]!==a[1]&&d[4]);assert.equal((await tag())[0],false);
  await ev('changeTool("pan")');await wait();[x,y]=await ev('(()=>{const a=canvas.getBoundingClientRect();return [a.left+G.x(-1.4),a.top+G.y(compiled.curves[0].fn(-1.4))]})()');
  await p.mouse.click(x,y);await wait();assert.equal((await tag())[0],true);
  await p.mouse.move(x+40,y);await p.mouse.down();await p.mouse.move(x+70,y+25,{steps:3});await wait();assert.equal((await tag())[0],false);await p.mouse.up();
  let slider=p.locator('#controls [data-range]').first();await slider.scrollIntoViewIfNeeded();let rect=await slider.boundingBox();
  await p.mouse.move(rect.x+rect.width*.65,rect.y+rect.height*.5);await p.mouse.down();await wait(1430);assert.equal((await tag())[0],true);await p.mouse.up();await wait(1510);assert.equal((await tag())[0],false);
  await ev('prefs.dragFormula=false;inputNumber($$("[data-range]")[0].dataset.range,1.3)');await wait();assert.equal((await tag())[0],false);await p.close()
 }
 assert.deepEqual(errors,[]);console.log("motion OK")
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
