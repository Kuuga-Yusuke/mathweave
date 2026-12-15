'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const approx=(a,b,t=1e-7)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<t,a+' ≠ '+b);
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true}),errors=[];
 try{
  const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
  for(const width of [1366,390,320]){
   const mobile=width<700;
   const p=await browser.newPage({viewport:{width,height:mobile?788:900},isMobile:mobile,hasTouch:mobile,offline:true});
   p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
   p.setDefaultTimeout(7500);await p.goto(url);await p.evaluate('document.fonts.ready');
   const E=code=>p.evaluate(code),wait=()=>p.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))');
   const click=async act=>{const el=p.locator('[data-act="'+act+'"]:visible').first();if(mobile)await el.tap();else await el.click();await wait()};
   const open=async i=>{await E('openModule("complex",'+i+');redraw()');await wait()};
   const pull=async (a,b,button='left')=>{await p.mouse.move(...a);await p.mouse.down({button});await p.mouse.move(...b,{steps:7});await p.mouse.up({button});await wait()};
   if(width===320)await E('switchLanguage()');
   await open(0);
   assert.equal(await E('S.lift'),0);
   const marker=await E('[S.re,S.im]'),box=await p.locator('canvas:visible').first().boundingBox();
   const x=box.x+box.width*.38,y=box.y+box.height/2;
   if(!mobile){
    await pull([x,y+130],[x,y-135],'middle');
    assert.equal(await E('S.lift'),100);
    await pull([x,y],[x,y+95],'middle');assert.ok(await E('S.lift>40&&S.lift<70'));
    await click('undo');assert.equal(await E('S.lift'),100);
    await p.mouse.move(x,y);await p.mouse.down({button:'middle'});await p.mouse.move(x,y+70);
    await p.keyboard.press('Escape');await p.mouse.up({button:'middle'});await wait();
    assert.equal(await E('S.lift'),100);
    await pull([x,y-120],[x,y+155],'middle');assert.equal(await E('S.lift'),0)
   }
   await click('complexLift');assert.equal(await E('S.lift'),100);assert.deepEqual(await E('[S.re,S.im]'),marker);
   const check=await E(`(()=>{
    const {model,projection,raster}=cache.liftScene;
    let samples=0,linear=true,visible=0,roundtrip=true;
    for(const a of model.samples){
     if(abs(a[0]**2+a[1]**2-a[2]*model.ceiling/model.max)>1e-6)linear=false;
     if(samples++%10)continue;
     const [u,v,d]=a.screen,p=projection.unproject(u,v,d);
     if(Math.hypot(p.x-a[0],p.y-a[1])>1e-7)roundtrip=false
    }
    for(const z of raster.depth)if(finite(z))visible++;
    return [samples,linear,roundtrip,visible/raster.depth.length,model.clipped]
   })()`);
   assert.ok(check[0]>1800&&check[1]&&check[2]&&check[3]>.07&&!check[4],String(check));
   const old=await E('S.liftYaw');await pull([x,y],[x+35,y+20]);assert.notEqual(await E('S.liftYaw'),old);
   assert.deepEqual(await E('[S.re,S.im]'),marker);
   await click('tool:liftPan');await pull([x,y],[x+24,y+8]);approx(await E('S.liftX'),24,.5);
   await click('zoom:1');assert.ok(await E('S.liftZoom>1'));await click('home');
   assert.deepEqual(await E('[S.lift,S.liftX,S.liftZoom,S.liftYaw]'),[100,0,1,old]);
   await click('tool:pick');
   const pos=await E(`(()=>{
    const rect=canvas.getBoundingClientRect(),{projection,model}=cache.liftScene;
    for(let j=0;j<40;j++)for(let i=0;i<36;i++){
     const u=Math.round(rect.left+W*(.28+.012*i)),v=Math.round(rect.top+H*(.34+.009*j));
     const px=u-rect.left,py=v-rect.top;
     const q=liftAt({px,py});if(!q||handleAt(px,py))continue;
     if(Math.hypot(q.x-S.re,q.y-S.im)<.7)continue;
     const h=compiled.z(q.x,q.y).abs()*model.max/model.ceiling;
     const s=projection.project(q.x,q.y,h);
     if(Math.hypot(s[0]-px,s[1]-py)<1.2)return [u,v,q.x,q.y]
    }
   })()`);
   assert.ok(pos);if(mobile)await p.touchscreen.tap(pos[0],pos[1]);else await p.mouse.click(pos[0],pos[1]);await wait();
   approx(await E('S.re'),pos[2],.04);approx(await E('S.im'),pos[3],.04);
   const z=await E('[S.re,S.im]');await click('complexLift');assert.equal(await E('S.lift'),0);
   assert.deepEqual(await E('[S.re,S.im]'),z);
   const range=p.locator('[data-range="lift"]');await range.focus();await range.press('Home');await range.press('ArrowRight');await wait();
   assert.equal(await E('S.lift'),1);await range.press('End');await wait();assert.equal(await E('S.lift'),100);
   await E('persist()');await p.waitForTimeout(460);await p.reload();await wait();
   assert.ok(await E('liftReady()&&cache.liftScene?.model.faces.length>0'));
   assert.deepEqual(await E('[S.re,S.im]'),z);
   for(let i=1;i<=5;i++){
    await open(i);await click('complexLift');
    assert.ok(await E('cache.liftScene?.model.faces.length>800'));
    assert.ok(await E('cache.liftScene.model.samples.every(p=>p.screen.every(finite))'));
    assert.ok(await E('!["tools","controls","readout"].some(id=>$(id).scrollWidth>$(id).clientWidth+3)'));
    assert.equal(await E('validateProject(pack()).lift'),100);
    if(i===1){
     assert.ok(await E('cache.liftModel.clipped && cache.liftModel.missing>0'));
     assert.ok(await E('cache.liftModel.faces.every(f=>f.pts.every(a=>a[0]||a[1]))'));
     await E('S.re=S.im=0;redraw()');assert.ok(await E('!compiled.z(0,0)||!finite(compiled.z(0,0).abs())'));
     await E('S.re=.00001;redraw()');approx(await E('compiled.z(S.re,0).abs()'),100000,.0001)
    }
   }
   assert.ok(await E('(()=>{const v=pack();v.current.lift=101;try{validateProject(v);return false}catch{return true}})()'));
   assert.deepEqual(errors,[]);console.log(width,'complex lift, mesh, depth picking, camera, controls, clipping and save/reload OK');
   await p.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
