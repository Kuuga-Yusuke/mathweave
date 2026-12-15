const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await b.newPage({viewport:{width:1270,height:896},deviceScaleFactor:1}),errors=[];
 p.setDefaultTimeout(3100);
 p.on('pageerror',e=>errors.push(e.stack));
 await p.addInitScript(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.copiedText=t}}})});
 await p.goto(pathToFileURL(path.join(__dirname,'../数境-LaTeX试绘卡.html')).href);
 await p.waitForTimeout(220);await p.screenshot({path:__dirname+'/cardview.png'});
 const q=s=>p.locator(s).first(),click=async s=>q(s).click();
 await click('.copy');assert.equal(await p.evaluate('window.copiedText'),'a\\sin(bx+c)+d');
 await click('.param');assert.equal(await p.evaluate('window.copiedText'),'2');
 await click('.zoom');assert.equal(await p.evaluate("document.querySelector('dialog img').naturalWidth>600"),true);
 await click('#close');
 await click('article input');await p.reload();assert.equal(await q('article input').isChecked(),true);
 await click('#left');assert.equal(await p.locator('article:visible').count(),15);
 await click('#left');await click('nav button[data-id="3"]');
 await q('#query').fill('球');assert.equal(await p.locator('article:visible').count(),2);
 await click('[data-id="-1"]');await p.evaluate(()=>Promise.all(Array.from(document.querySelectorAll('article img'),img=>{img.loading='eager';return img.decode()})));
 let result=await p.evaluate(async()=>{const buttons=Array.from(document.querySelectorAll('.copy,.param'));let failures=[];
 for(let b of buttons){await copy(b);let c=b.classList.contains('copy')?b.parentElement.querySelector('code'):b.querySelector('code');if(c.textContent!==window.copiedText)failures.push(c.textContent)}
 return {buttons:buttons.length,imgs:document.querySelectorAll('.zoom img').length,bad:failures}});
 console.log(result,errors);assert.equal(result.bad.length+errors.length,0);
 for(const width of [1270,820,390,320]){
   await p.setViewportSize({width,height:844});await p.waitForTimeout(60);
   const over=await p.evaluate(()=>Array.from(document.querySelectorAll('article,.entry,.params,body')).filter(el=>el.scrollWidth>el.clientWidth+3).map(el=>el.tagName+el.className));console.log(width,over.slice(0,8));assert.equal(over.length,0)
 }
 await p.setViewportSize({width:390,height:844});await click('[data-id="3"]');await p.screenshot({path:__dirname+'/cardphone.png'});
 await p.setViewportSize({width:1270,height:896});await click('[data-id="4"]');await p.screenshot({path:__dirname+'/cardcomplex.png'});
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
