'use strict';
const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const errors=[],network=[],p=await browser.newPage({offline:true,viewport:{width:1300,height:815}});
 p.setDefaultTimeout(6000);
 const url=pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href;
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^http/.test(r.url()))network.push(r.url())});
 const get=s=>p.evaluate(s),hit=act=>p.locator('[data-act="'+act+'"]:visible').first().click();
 await p.goto(url+'#checkmark');await p.waitForFunction('!!document.getElementById("tickInfo")');
 assert.equal(await get('Object.values(examples).flat().length'),130);
 for(let a of [.16,.87,1,1.3,4]){
   await p.evaluate(a=>inputNumber('p.a',a),a);
   for(let [key,n] of [['none',0],['left',1],['right',1],['two',2]]){
     await hit('tickLevel:'+key);
     const r=await get('redraw(); [S.p.a,S.p.k,cache.features.map(z=>z.x),compiled.curves[0].fn(0)]');
     assert.equal(r[0],a);assert.equal(r[2].length,n);assert.ok(!Number.isFinite(r[3]));
     for(let x of r[2])assert.ok(Math.abs(x+a/x-r[1])<1e-9)
   }
 }
 await hit('tickExam');assert.equal(await get('S.exam'),'h18l-21');
 await p.keyboard.press('End');assert.equal(await get('storyEnd()'),true);
 for(let [a,n] of [[1.5,0],[2,1],[3,2]]){
   await p.locator('#labSlider').fill(String(a));
   assert.equal(await get('checkRoots18(S.walkParam).length'),n)
 }
 await hit('exitExam');assert.deepEqual(await get('[checkmarkReady(),S.p.a,S.p.k]'),[true,4,4.5]);
 await hit('exams');await p.selectOption('#year','2025');await hit('quickTag:last');
 assert.equal(await p.locator('#bank button').count(),1);await hit('exam:h25-19');
 assert.equal(await get('S.walkPos'),0);await hit('walkNext');assert.equal(await get('S.walkPos'),1);
 await p.keyboard.press('ArrowLeft');assert.equal(await get('S.walkPos'),0);
 await hit('walkSpeed');await hit('walkSpeed');assert.equal(await get('walkSpeed'),2);
 await hit('walkRun');assert.equal(await get('walkActive'),true);await p.waitForFunction('S.walkPos===2',null,{timeout:10500});
 await hit('walkRun');assert.equal(await get('walkActive'),false);
 await hit('middle25');assert.equal(await get('S.walkPos'),4);
 await hit('walkAll');await p.locator('.walk-row').nth(6).click();
 assert.equal(await get('S.walkPos'),7);
 await p.locator('#labSlider').fill('1.4');
 assert.ok(Math.abs(await get('S.walkParam')-1.4)<.01);
 await p.keyboard.press('Tab');await p.keyboard.press('End');assert.equal(await get('storyEnd()'),true);
 assert.equal(await get('labValue(labFor(currentQuestion()))'),0);
 await hit('walkRun');await p.waitForFunction('walkActive&&S.walkPos===1');await hit('walkNext');assert.equal(await get('walkActive'),false);
 await hit('exams');await hit('atlas');await hit('atlasGo:26:18');assert.equal(await get('S.exam'),'h26-18');
 await hit('walk:8');assert.ok(Math.abs(await get('ellipse26(labFor(currentQuestion()).value).ratio')-3)<1e-10);
 await hit('walk:11');assert.ok(Math.abs(await get('ellipse26(labFor(currentQuestion()).value).tan')-4*Math.sqrt(3))<1e-10);
 await p.locator('#labSlider').fill('1.8');await p.waitForTimeout(430);await p.reload();
 assert.deepEqual(await get('[S.exam,S.walkPos,S.walkParam]'),['h26-18',11,1.8]);
 await hit('answer');await p.fill('#examDraft','m=\\sqrt{3}/2');await p.locator('.self-details summary').click();await hit('self:1');
 assert.ok(await get('progress[S.exam].self'));
 await hit('exams');await hit('bankClear');await hit('quickTag:pol');
 assert.equal(await p.locator('#bank button').count(),3);
 await hit('exam:h20l-22');await hit('exam:h20a-22（2）');await hit('walk:1');assert.equal(await get('walkOpen()'),true);
 await hit('walkExit');assert.equal(await get('walkOpen()'),false);
 await hit('exitExam');assert.equal(await get('checkmarkReady()'),true);
 assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
 console.log('OK: presets, filters, play/pause, stepping, outlines, lab, replay, restore, self review, legacy exploration');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
