const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),assert=require('assert/strict'),path=require('path');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});let errors=[];
try{
 for(let width of [1370,390,320]){
  const mobile=width<760,p=await b.newPage({viewport:{width,height:830},hasTouch:mobile,isMobile:mobile,offline:true});
  p.on('pageerror',e=>{console.log(e.stack);errors.push(e.message)});p.setDefaultTimeout(5500);
  await p.goto(pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href);
  const ev=s=>p.evaluate(s),wait=t=>p.waitForTimeout(t||90),select=async(m,k)=>{await ev('openModule("'+m+'",examples.'+m+'.findIndex(e=>e.type==="'+k+'"))');await wait()};
  const pt=expr=>ev('(()=>{const b=canvas.getBoundingClientRect(),[x,y]='+expr+';return [x+b.left,y+b.top]})()');
  let count=0;
  async function tag(k,exp,sub){
   await wait();
   let o=await ev('(()=>{let t=$("dragMath"),r=t.getBoundingClientRect(),f=canvas.getBoundingClientRect(),p=motionTag?.p;return [t.classList.contains("shown"),t.querySelector("annotation")?.textContent,t.querySelector(".drag-sub")?.textContent,!!t.querySelector(".katex-error"),r.left>=f.left&&r.right<=f.right&&r.top>=f.top&&r.bottom<=f.bottom,!!(p&&f.left+p.px>r.left&&f.left+p.px<r.right&&f.top+p.py>r.top&&f.top+p.py<r.bottom),t.scrollHeight<=t.clientHeight+2,Array.from(t.querySelectorAll(".drag-tex,.drag-sub")).every(el=>el.scrollWidth<=el.clientWidth+3)]})()');
   try{
     assert.ok(o[0]);assert.ok(exp.test(o[1]));if(sub)assert.ok(sub.test(o[2]));
     assert.ok(!o[3]&&o[4]&&!o[5]&&o[6]&&o[7]);if(await ev('english'))assert.doesNotMatch(o[2]||'',/[一-龥]/);
     let blocked=await ev('(()=>{const r=$("dragMath").getBoundingClientRect(),a=canvas.getBoundingClientRect(),top=r.top-a.top,bottom=r.bottom-a.top;const list=["tools","corner","topright","float"].filter(k=>{const e=$(k),q=e.getBoundingClientRect();return e.children.length&&q.width*q.height&&r.left<q.right&&r.right>q.left&&r.top<q.bottom&&r.bottom>q.top});if(S.mod==="signal"&&bottom>cache.chart.top&&top<cache.chart.t)list.push("spectrum header");return list})()');
     assert.deepEqual(blocked,[])
   }catch(e){console.log('unexpected tag',width,k,o);throw e}
   count++;
   if(width===390&&['diff','flux','fourier','complex','sheet','curl','laplace'].includes(k))await p.screenshot({path:__dirname+'/v3bubble-'+k+(await ev('english')?'en':'zh')+'.png'})
  }
  await ev('document.fonts.ready');
  for(let en=0;en<=1;en++){
    if(en)await ev('switchLanguage()');
    for(let kind of ['series','fourier','laplace']){
       await select('signal',kind);
       let q=await pt('[(cache.chart.l+cache.chart.r)/2,(cache.chart.t+cache.chart.b)/2]');
       await p.mouse.move(...q);await p.mouse.down();await p.mouse.move(q[0]+53,q[1]+9,{steps:5});
       let reg={series:/^A_/,fourier:/widehat/,laplace:/F_T/}[kind];
       await tag(kind,reg,kind==='laplace'?/s =/:/Hz/);await p.mouse.up();
       if(kind!=='series'){
          for(let m of ['real','imag','phase']){
             await ev('S.mode="'+m+'";render()');await wait();await p.mouse.click(...q);await tag(m,reg)
          }
       }
       await p.mouse.click(...await pt('[W/2,H*.24]'));await tag('input',/^f\(t\)=/)
    }
    await select('complex','domain');const handle=k=>pt('((a)=>[a.px,a.py])(handles.find(v=>v.key==="'+k+'"))');
    let [x,y]=await handle('z');await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-18,y+15,{steps:3});await tag('complex',/^w=/,/→/);await p.mouse.up();
    if(width===320){
      // Reproduce a wider fallback font without requiring a particular OS.
      const style=await p.addStyleTag({content:'#dragMath .drag-sub{font-size:13px;letter-spacing:.35px}'});
      [x,y]=await handle('z');await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+10,y+21,{steps:3});await tag('wide-complex',/^w=/,/→/);
      assert.ok(await ev('(()=>{let e=$("dragMath").querySelector(".drag-sub");return e.scrollHeight<=e.clientHeight+1&&e.textContent.includes("w =")})()'));
      await p.mouse.up();await style.evaluate(e=>e.remove())
    }
    await select('calc','diff');[x,y]=await handle('h');await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-27,y+11,{steps:4});await tag('diff',/^f\(x\)=/,en?/Secant.*Tangent/:/割线斜率.*切线斜率/);await p.mouse.up();
    await select('calc','area');[x,y]=await handle('lo');await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+32,y+4,{steps:3});await tag('area',/^f\(x\)=/,/∫/);await p.mouse.up();
    await select('space','surface');await p.mouse.click(...await pt('cache.model.samples.find(a=>a.screen&&Math.abs(a.screen[0]-W/2)<76&&Math.abs(a.screen[1]-H/2)<76).screen'));await tag('surface',/^z=/);
    for(let key of ['curl','wire','sheet','flux']){
      await ev('actions.fieldCase("'+key+'")');await wait();
      await p.mouse.click(...await pt('lineStudy()?cache.pathPen[154]:cache.sheetPen[Math.floor(cache.sheetPen.length*.38)].pt'));await tag(key,key==='curl'?/dW/:key==='flux'?/Phi/:/rho/,/≈|undefined|未定义/)
    }
  }
  console.log('transient readouts',width,count,'OK');await p.close()
 }
 assert.deepEqual(errors,[])
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
