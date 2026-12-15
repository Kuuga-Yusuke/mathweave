'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const errors=[];
  const page=await browser.newPage({offline:true,viewport:{width:1320,height:880}});
  page.setDefaultTimeout(8000);
  page.on('pageerror',e=>errors.push(e.stack));page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  const read=s=>page.evaluate(s);
  const click=async a=>{await page.locator('[data-act="'+a+'"]:visible').first().click();await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))};
  await page.goto(url+'#lhopital');await page.waitForSelector('#lhValues');
  assert.equal(await read('S.lh'),'sine');
  const checked=await page.evaluate(()=>{
   let n=0;
   const ok=(v,msg)=>{if(!v)throw Error(msg);n++};
   const near=(a,b,tol=2e-12)=>ok(abs(a-b)<tol*Math.max(1,abs(b)),a+' vs '+b);
   const roundtrip=()=>{S=validateProject(JSON.parse(JSON.stringify(pack())));render()};
   const reject=patch=>{
    const current={...S,...patch};
    let bad=false;try{validateProject({version:1,current})}catch{bad=true}
    ok(bad,'invalid state accepted')
   };
   for(const h of [-3,-2.9,-1.5,-.5,-.001,-1e-7,-1e-10,0,1e-10,1e-6,.03125,.7,PI/2,2.5,3]){
    inputNumber('lhX',h);redraw();const {x,a,b,xi}=cache.lh;
    near(x,h);near(b,Math.cos(x));
    if(!h)ok(!finite(a)&&xi===null&&$('lhValues').innerText.includes('无定义'),'undefined at zero');
    else{
     near(a,Math.sin(h)/h);near(Math.cos(xi),a);
     ok(h*xi>0&&abs(xi)<abs(h),'mean-value point between O and Q');
     ok(b<=a+1e-14&&a<=1,'sine quotient bounds');
     near(lhSinc(-x),a)
    }
    actions.lhParallel();redraw();actions.lhSwitch();redraw();
    ok(handles.length===(h?2:1),'both ratio points or single defined value');
    roundtrip();near(cache.lh.x,h);actions.lhSwitch();redraw()
   }
   reject({lhX:4});reject({lhProof:'invalid'});reject({lh:'loop'});reject({raw:'7'});
   actions.lhOpen('loop');
   for(const x of [.2,.35,.72,1,Math.sqrt(2),2,4,5.4,7,8]){
    inputNumber('lhX',x);redraw();const {a,b}=cache.lh;
    const p=Math.exp(x),q=Math.exp(-x);
    near(a,(p-q)/(p+q));near(b,(p+q)/(p-q));near(a*b,1);
    ok(a<1&&b>1,'strictly opposite sides of the limit');
    for(let i=1;i<=6;i++){
     actions.lhStep('next');redraw();near(S.lhX,x);
     ok(cache.lh.odd===!!(i%2),'derivative parity');
     near(cache.lh.odd?b:a,i%2?1/a:a);
     ok($('lhFormula').querySelector('annotation').textContent==='\\displaystyle '+lhExpression(true,!!(i%2)),'active expression')
    }
    actions.lhExit();redraw();roundtrip();
    const u=Math.exp(-2*x);
    near(a,(1-u)/(1+u));near(b,(1+u)/(1-u));
    ok(S.lhExit&&!anim&&$('lhFormula').innerText.includes('同除'),'solved project');
    actions.lhExit()
   }
   reject({lhX:0});reject({lhX:9});reject({lhCount:-1});reject({lhCount:1.5});reject({lhExit:null});
   let rangeError=false;try{inputNumber('lhX',0)}catch{rangeError=true}ok(rangeError,'zero rejected for loop');
   return n
  });
  await click('reload');
  assert.deepEqual(await read('[S.lhCount,S.lhExit]'),[0,false]);
  await click('lhStep:next');assert.equal(await read('S.lhCount'),1);
  await click('lhStep:next');assert.equal(await read('S.lhCount'),2);
  await click('lhAuto:loop');await page.waitForFunction('S.lhCount>=4');
  await click('lhAuto:loop');assert.equal(await read('anim'),null);
  const steps=await read('S.lhCount');
  await click('undo');assert.equal(await read('S.lhCount'),2);
  await click('redo');assert.equal(await read('S.lhCount'),steps);
  await click('lhAuto:loop');await click('lhExit');
  assert.equal(await read('!anim&&S.lhExit'),true);
  await click('lhAuto:right');await page.waitForFunction('!anim&&S.lhX===8');
  assert.equal(await read('cache.lh.b-1<3e-7'),true);
  await click('lhOpen:sine');await click('lhStep:flip');await click('lhStep:half');
  assert.equal(await read('S.lhX'),-.9);
  await click('lhParallel');await click('lhFocus');
  assert.ok(await read('S.lhProof&&S.view.z>1'));await click('home');
  assert.ok(await read('S.lhProof&&S.view.z===1&&S.lhX===-.9'));
  await click('lhSwitch');await click('lhAuto:zero');
  await page.waitForFunction('!anim&&S.lhX===0&&Number.isNaN(cache.lh.a)');
  assert.equal(await read('cache.lh.b'),1);
  await click('lhStep:flip');assert.equal(await read('S.lhX'),.9);
  await click('lhAuto:zero');await click('seg:type:diff');
  assert.ok(await read('!inLH()&&!anim&&cache.rates&&!!document.querySelector("[data-num=x0]")'));
  await click('lhOpen:loop');await click('lhAuto:loop');await click('lhOpen:sine');
  assert.equal(await read('!anim&&S.lh==="sine"'),true);
  await page.goto(url+'#en/lhopital-loop');
  await page.waitForFunction('english&&S.lh==="loop"');
  await click('lhStep:next');await click('lhExit');
  assert.equal(await read('S.lhCount===1&&S.lhExit'),true);
  await page.waitForFunction('JSON.parse(localStorage.getItem(storeKey)).current.lhExit');
  await page.reload();await page.waitForSelector('#lhValues');
  assert.ok(await read('S.lhCount===1&&S.lhExit&&!anim&&english'));
  assert.ok(!(await read('han.test($("scroll").innerText+$("tools").innerText)')));
  assert.deepEqual(errors,[]);console.log('Two limits, hole, parallel tangents, repeated differentiation, controls and restore',checked,'numeric/state checks passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
