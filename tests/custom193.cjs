'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  for(const width of [1380,390,320]){
   const phone=width<700,p=await browser.newPage({offline:true,viewport:{width,height:phone?845:925},isMobile:phone,hasTouch:phone});
   p.setDefaultTimeout(9000);
   const errors=[];
   p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
   const read=s=>p.evaluate(s);
   const frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const check=async(s,msg)=>{assert.deepEqual(errors,[]);assert.ok(await read(s),msg+' at '+width)};
   const el=s=>p.locator(s+':visible').first();
   async function use(act,root=''){
    await el(root+' [data-act="'+act+'"]')[phone?'tap':'click']();
    await frame()
   }
   const fill=async(id,text,submit=true)=>{
    const input=el('#'+id);
    await input.fill(text);
    if(submit)await input.press('Enter');
    await frame()
   };
   const go=async route=>{await p.goto(url+'#'+route);await p.waitForSelector('#lhFormula');await p.evaluate(()=>document.fonts.ready);await frame()};
   await go('lhopital');
   await use('lhOpen:custom');
   await check('inLH()&&S.lh==="custom"&&S.lhCount===0&&cache.lh.row.code==="ready"','first problem');
   const original=await read('canvas.toDataURL().length');
   await use('lhStep:next','#tools');
   await check('S.lhCount===1&&cache.lh.row.code==="ready"&&handles.length===2&&cache.lh.previous>0','first derivatives');
   assert.notEqual(await read('canvas.toDataURL().length'),original);
   await use('lhStep:next','#tools');
   await check('S.lhCount===2&&cache.lh.row.result.v===.5&&$$(`[data-act="lhStep:next"]`).every(e=>e.disabled)','finite result');
   await use('undo');await check('S.lhCount===1','undo step');
   await use('redo');await check('S.lhCount===2','redo step');
   await use('lhStep:back','#controls');
   await check('S.lhCount===1','step back');
   await use('lhStep:origin');await check('!S.lhCount','back to original');
   await use('lhParts','#tools');await check('S.lhParts&&handles.length===2&&cache.lh.g===S.lhX**2','separate curves');
   await use('lhParts','#tools');
   const positions=await read(`(()=>{
    const r=canvas.getBoundingClientRect(),h=handles.find(a=>a.key==='lhX');
    return [[r.left+h.px,r.top+h.py],[r.left+G.x(.4),r.top+G.y(.53)]]
   })()`);
   const [a,b]=positions;
   if(phone){
    const session=await p.context().newCDPSession(p);
    const touch=(type,pt)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:pt?[{x:pt[0],y:pt[1],id:1}]:[]});
    await touch('touchStart',a);
    for(let i=1;i<=8;i++){
     await touch('touchMove',a.map((x,j)=>x+(b[j]-x)*i/8));await p.waitForTimeout(17)
    }
    await frame();await touch('touchEnd');await p.waitForTimeout(370)
   }else{
    await p.mouse.move(...a);await p.mouse.down();await p.mouse.move(...b,{steps:9});await p.mouse.up()
   }
   await frame();await check('abs(S.lhX-.4)<.035&&abs(S.lhX-cache.lh.x)<1e-10','drag sample');
   const x=await read('S.lhX');
   await use('lhStep:closer');await use('lhStep:flip');
   await check('abs(S.lhX+'+x+'/2)<1e-10','halve and reflect');
   await use('lhPresets');await use('lhPreset:7');
   await use('lhStep:next','#tools');await use('lhStep:next','#tools');
   await check('S.lhCount===2&&cache.lh.row.cycle.period===2&&$("lhFormula").innerText.includes("循环")','cycle notice');
   await use('lhStep:next','#tools');await check('S.lhCount===3&&cache.lh.row.cycle.period===2','continue in loop');
   if(!phone){
    await use('lhJump:2','#lhTrail');
    await check('S.lhCount===2','click an earlier expression')
   }
   await use('lhOpen:sine');await check('S.lh==="sine"&&!!$("lhValues")','guided slopes');
   await use('lhOpen:loop');await check('S.lh==="loop"&&S.lhCount===0','guided loop');
   await use('lhOpen:custom');await check('S.lh==="custom"&&S.lhCount>=2&&S.lhAt==="+∞"','retained problem');
   await el('#lhSide').selectOption('right');await frame();
   await fill('lhNum','sqrt(x)');await fill('lhDen','x');
   await check('S.lhAt==="0"&&S.lhSide==="right"&&S.lhCount===0&&cache.lh.row.code==="ready"','right side');
   await use('lhStep:next','#tools');await check('cache.lh.row.result.v===Infinity','infinite result');
   await el('#lhSide').selectOption('both');await frame();
   await check('S.lhCount===0&&cache.lh.row.code==="domain"','reset and domain');
   await fill('lhNum','abs(x)',false);
   await p.waitForFunction('S.lhNum==="abs(x)"&&!extra.lhPending');
   await use('lhStep:next','#tools');await check('cache.lh.row.code==="split"&&$("lhFormula").innerText.includes("左极限")','opposite limits');
   if(phone){
    await use('lhDetails','#lhTrail');
    await check('$("lhFormula").getBoundingClientRect().bottom<=innerHeight+2','jump to split explanation')
   }
   await fill('lhAt','π/2');await fill('lhDen','x-pi/2');await fill('lhNum','cos(x)');
   await use('lhCheck');await use('lhStep:next','#tools');
   await check('cache.lh.row.result.v===-1&&S.lhCount===1&&S.lhAt==="π/2"','pi target');
   await use('zoom:1');await use('home');
   await check('S.view.x===PI/2&&S.view.z===1&&S.lhCount===1','reset view only');
   await fill('lhNum','sin(');
   await check('!$("lhError").hidden&&$("lhNum").getAttribute("aria-invalid")==="true"&&S.lhNum==="cos(x)"&&S.lhCount===1','recoverable parse error');
   await fill('lhNum','<svg onload=bad()>');
   await check('extra.lhInvalid&&$$(".lc-inputs svg[onload]").length===0','input stays text');
   await fill('lhNum','cos(x)');await check('$("lhError").hidden&&!extra.lhInvalid','error cleared');
   await use('language');await check('english&&S.lhAt==="π/2"&&!han.test($("scroll").innerText+$("tools").innerText+$("bottom").innerText)','English');
   await use('lhPresets');await check('!han.test(modal.querySelector(`.body`).innerText)','translated choices');await use('lhPreset:1');
   await use('lhStep:next','#tools');await use('lhStep:next','#tools');
   await p.waitForFunction('JSON.parse(localStorage.getItem(storeKey)).current.lhCount===2');
   await p.reload();await p.waitForSelector('#lhFormula');
   await check('english&&S.lhCount===2&&S.lhDen==="x^3"&&cache.lh.row.code==="ready"','reload and replay');
   await use('lhStep:next','#tools');await check('abs(cache.lh.row.result.v-1/6)<1e-12','third derivative');
   if(!phone){
    await use('export');
    const pending=p.waitForEvent('download');await use('project');
    const file=await pending,data=JSON.parse(fs.readFileSync(await file.path(),'utf8'));
    assert.equal(data.current.lhCount,3);assert.equal(data.current.lhNum,'x-sin(x)');
    await use('reload');
    await p.locator('#openFile').setInputFiles({name:'limit.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
    await p.waitForFunction('S.lhCount===3&&S.lhNum==="x-sin(x)"');
    await check('cache.lh.row.code==="direct"','reloaded project');
    await fill('lhNum','x^2-10000');await fill('lhDen','x-100');await fill('lhAt','100');
    await check('S.view.x===100&&abs(S.view.y-cache.lh.q)<1e-7&&handles.some(h=>h.py>0&&h.py<H)','auto frame a large ordinate');
    await use('lhStep:next','#tools');await check('cache.lh.row.result.v===200','far from origin');
    await use('lhPresets');await use('lhPreset:7');await use('lhParts','#tools');
    await check('handles.length===2&&handles.every(h=>h.py>=70&&h.py<H)','fit numerator and denominator');
    await use('lhParts','#tools');
    await el('[data-num=lhX]').fill('1000');await el('[data-num=lhX]').press('Enter');await frame();
    await check('cache.lh.q===1&&S.lhX===1000&&Number.isFinite(handles[0].py)','large exponential ratio')
   }
   await go('en/lhopital-custom');await check('english&&S.lh==="custom"','English link');
   await p.evaluate(()=>{
    for(let i=0;i<lhPresets.length;i++){
     actions.lhPreset(i);
     for(let j=0;j<4;j++){
      const r=cache.lh.row;
      if(han.test($('scroll').innerText+$('bottom').innerText+$('tools').innerText))throw Error('untranslated lesson '+i);
      if($$('.katex-error').length)throw Error('invalid formula '+i);
      for(const el of [$('scroll'),$('controls'),$('tools'),$('readout'),$('lhActions')])
       if(el.scrollWidth>el.clientWidth+3)throw Error('overflow '+i+' '+el.id);
      if(r.code!=='ready')break;
      actions.lhStep('next')
     }
    }
   });
   await use('lhOpen:diff');await check('!inLH()&&!!cache.rates&&!$("lhTrail")','ordinary derivative');
   assert.deepEqual(errors,[]);await p.close();
   console.log('Custom limit input, steps, graph, dragging, presets, recovery, language and persistence at',width,'passed')
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
