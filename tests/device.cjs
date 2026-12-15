
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict'),url=require('node:url').pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href;
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
p.setDefaultTimeout(4500);let errors=[],requests=[];
p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(r.url().startsWith('http'))requests.push(r.url())});
const e=s=>p.evaluate(s),q=k=>p.locator('[data-act="'+k+'"]').first(),click=k=>q(k).tap();
await p.goto(url);await p.waitForTimeout(150);
await click('new');await p.locator('#formula-entry').fill('x^2+y^2=9');
await click('commit');await p.waitForTimeout(120);
assert.equal(await e('S.type'),'implicit');assert.ok(await e('cache.segments.length>60'));
await click('tool:tangent');await p.touchscreen.tap(290,290);
assert.ok(await e('Math.abs(compiled.field(S.pick.x,S.pick.y))<1e-6'));
await click('plotModes');await click('seg:type:polar');
assert.equal(await e('S.type'),'polar');await click('play:t');await p.waitForTimeout(510);await click('play:t');assert.ok(await e('S.t>1'));
await click('plotModes');await click('seg:type:param2');
await click('tool:tangent');await p.touchscreen.tap(190,258);await p.waitForTimeout(90);assert.ok(await e('S.tangent'));
await click('plotModes');await click('seg:type:plot');
await q('edit:curves.0.raw').tap();await p.locator('#formula-entry').fill('sin(x)');await click('commit');await click('tool:adjust');
assert.ok(await e("handles.some(h=>h.key==='freq')&&handles.some(h=>h.key==='amp')"));
await click('exams');await click('filter:g');await click('exam:g24-17');await click('trial:0');await p.waitForTimeout(250);assert.ok(await e('S.swap&&S.pitch===Math.PI/2'));
await click('answer');await p.locator('#attempt').fill('sqrt(2)+ln(1+sqrt(2))-2');await click('grade');await p.waitForTimeout(120);assert.ok(await e('progress[S.exam].correct'));
await click('close');await click('exitExam');
await p.locator('#switcher').tap();await p.locator('#modal [data-act="switch:space"]').tap();await p.locator('#controls [data-check=tangentPlane]').tap();
await p.touchscreen.tap(192,295);await p.waitForTimeout(140);
assert.ok(await e("document.querySelector('#readout').innerText.includes('偏导数')"));
await p.locator('#switcher').tap();await p.locator('#modal [data-act="switch:signal"]').tap();
await click('seg:type:laplace');await p.waitForTimeout(180);await p.screenshot({path:__dirname+'/msig.png'});
console.log('Phone interaction, LaTeX implicit, polar, parametric, sine auto, grading, 3D tangent plane, Laplace OK. Network requests',requests,'errors',errors);
assert.ok(!requests.length&&!errors.length);
}catch(e){console.error(e);process.exitCode=1}finally{await b.close()}})()
