const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});try{
 const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,offline:true}),errors=[],net=[];
 ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.stack)));ctx.on('request',r=>{if(/^https?:/.test(r.url()))net.push(r.url())});
 const p=await ctx.newPage();p.setDefaultTimeout(4500);
 await p.goto(pathToFileURL(path.join(__dirname,'../数境-LaTeX试绘卡.html')).href);
 const ev=s=>p.evaluate(s);await p.locator('article input').first().click();await p.locator('#locale').click();
 await p.locator('[data-id="-1"]').click();assert.equal(await ev('document.documentElement.lang'),'en');
 await ev('Promise.all(Array.from(document.querySelectorAll("article img"),img=>{img.loading="eager";return img.decode()}))');
 assert.equal(await ev('inputs[0].checked'),true);let bad=await ev('labs.flatMap((card,i)=>{let t=card.innerText;return /[\\u4e00-\\u9fff]|^undefined$/m.test(t)?[i+1,t.slice(0,100)]:[]})');console.log('missed',bad);assert.deepEqual(bad,[]);
 for(let width of [1390,768,390,320]){
  await p.setViewportSize({width,height:844});await p.waitForTimeout(80);
  const over=await ev('all("article,.entry,.params,body,.top").filter(el=>el.scrollWidth>el.clientWidth+3).map(el=>el.className+":"+(el.scrollWidth-el.clientWidth))');console.log('width',width,over.slice(0,5));assert.equal(over.length,0)
 }
 await p.setViewportSize({width:390,height:844});await p.locator('#query').fill('螺线');assert.equal(await ev('labs.filter(c=>!c.hidden).length'),1);
 await p.locator('#locale').click();assert.equal(await ev('labs.filter(c=>!c.hidden).length'),1);await p.locator('#locale').click();
 await p.locator('#query').fill('A helix');await p.screenshot({path:__dirname+'/v3enSheet390.png'});
 let [lab]=await Promise.all([ctx.waitForEvent('page',{timeout:5500}),p.locator('.jump[href$="/73"]').click()]);
 await lab.waitForURL(url=>url.protocol==='file:'&&url.pathname.endsWith('.html'),{waitUntil:'load',timeout:14000});await lab.waitForFunction('typeof S!=="undefined"&&S.card===72&&english&&S.type==="pathInt"',null,{timeout:5000});assert.ok(Math.abs(await lab.evaluate('fieldData().total')-Math.hypot(Math.PI*2,2))<.0001);
 await p.reload();assert.ok(await ev('inputs[0].checked&&en'));console.log('English cards and orientation',errors,net);assert.deepEqual(errors,[]);assert.deepEqual(net,[])
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
