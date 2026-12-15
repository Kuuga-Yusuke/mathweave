'use strict';
const {chromium}=require('playwright-core'),{pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true}),errors=[],external=[];
 const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
 try{
 for(const [width,height] of [[1300,830],[360,780]]){
  const touch=width<700,p=await b.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,offline:true});
  p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(r.url().startsWith('http'))external.push(r.url())});
  await p.goto(url);await p.evaluate(()=>document.fonts.ready);
  const E=s=>p.evaluate(s);
  if(!touch){
   const info=await p.evaluate(()=>{
    const check=(a,...msg)=>{if(!a)throw Error(msg.join(' '))};
    const cell=zs=>heightSegments(zs.map((z,i)=>[+(i===1||i===2),+(i>=2),z]),0);
    const cross=cell([1,-1,1,-1]);check(cross.length===4&&cross.every(([,b])=>b[0]===.5&&b[1]===.5),'saddle');
    check(cell([0,0,1,0]).length===2,'two edges');check(!cell([0,0,0,0]).length,'flat');
    check(cell([0,0,1,-1]).length===2,'edge and crossing');
    check(cell([2,-1,2,-1]).length===2&&cell([-1,2,-1,2]).length===2,'alternating');
    check(!cell([5,1,3,2]).length,'outside');
    const stamps=[];
    for(const [i,e] of examples.space.entries()){
     if(!['surface','param'].includes(e.type))continue;
     openModule('space',i);S.surfaceStyle='both';S.density='normal';render();redraw();
     const m=cache.model,ct=m.contours;
     check(!!ct&&!m.invalid,'invalid preset',i);
     const bands=ct.bands,ns=[];
     for(const level of bands){
      check(finite(level.z)&&level.z>=m.min&&level.z<=m.max,'range',i);
      for(const {a,b,z,xy} of level.edges){
       check(a[2]===z&&b[2]===z&&z===level.z&&xy.flat().every(finite),'coordinate',i,z)
      }
      ns.push(level.edges.length)
     }
     const size=ns.reduce((a,b)=>a+b,0);check(size>12,'empty curves',i);
     S.pitch=.5;S.yaw=-1.1;redraw();check(cache.model===m&&m.contours===ct,'reuse',i);
     S.surfaceStyle='lines';redraw();check(m.contours===ct,'geometry survives style changes',i);
     for(const d of ['low','normal','high']){
      S.density=d;redraw();check(m.contours.density===d,'density',i)
     }
     stamps.push([e.name,size])
    }
    for(const raw of ['x^2-y^2','x*y','2','2*x+y','4exp(-x^2/5-y^2/2)']){
     openModule('space',examples.space.length-1);S.raw=raw;delete S.tune;S.surfaceStyle='lines';S.density='normal';render();actions.view('top');redraw();
     const ct=cache.model.contours;
     if(raw==='2'){
      check(ct.constant&&!ct.levels.length&&ct.bands[0].edges.length===4*72,'constant plane');
      check($('levelNote').innerText.includes('z = 2'),'flat caption')
     }else{
      check(!ct.constant&&ct.levels.length>3,'levels',raw);
      if(raw==='x*y'){
       const arms=ct.bands.find(b=>b.z===0).edges;
       check(arms.every(({a,b})=>a[0]===0&&b[0]===0||a[1]===0&&b[1]===0),'xy axes')
      }
      if(raw==='2*x+y'){
       for(const {edges} of ct.bands)for(const {a,b,z} of edges)check([a,b].every(([x,y])=>abs(2*x+y-z)<1e-10),'height',z)
      }
     }
     S.slice=true;S.height=0;redraw();check(S.slice&&cache.model.contours===ct,'slice overlay',raw)
    }
    return stamps
   });
   console.log('Surface geometry',JSON.stringify(info));assert.ok(info.length>=8)
  }
  await E('openModule("space",examples.space.length-1);actions.view("top");redraw()');
  const click=async act=>{await p.locator('[data-act="'+act+'"]:visible').first().click({timeout:3000});await p.waitForTimeout(100)};
  const count=()=>E('cache.model.contours.levels.length');
  const paints=()=>p.evaluate(()=>{
    const buf=g.getImageData(0,0,canvas.width,canvas.height).data;let vivid=0,white=0,blue=0;
    for(let i=0;i<buf.length;i+=4){
     const a=buf[i],b=buf[i+1],c=buf[i+2];
     if(Math.max(a,b,c)-Math.min(a,b,c)>65)vivid++;
     if(a>=242&&b>=242&&c>=242)white++;
     if(a<=56&&b<99&&c>=141)blue++
    }
    return {vivid,white,blue}
  });
  const both=await paints();await click('surfaceStyle:color');const color=await paints();
  assert.ok(!await E('!!$("levelNote")'));
  await click('surfaceStyle:lines');const lines=await paints();
  assert.ok(color.vivid>lines.vivid*1.6&&both.vivid>lines.vivid*1.6,JSON.stringify([color,lines,both]));
  const normal=await count();await click('seg:density:low');const low=await count();await click('seg:density:high');const high=await count();
  assert.ok(low<normal&&normal<high);await click('seg:density:normal');
  for(const mode of ['lines','both']){
   if(mode==='both')await click('surfaceStyle:both');
   const start=await paints();
   assert.ok(await E('cache.model.contours.bands.every(b=>levelInk(b.z,cache.model,contourMode())===(contourMode()==="both"?"#ffffff":"#29559b"))'));
   const target=await p.evaluate(()=>{
    const bands=cache.model.contours.bands,band=bands[Math.floor(bands.length/2)];
    const near=band.edges.filter(e=>e.xy[0][0]<W*.5&&e.xy[0][1]<H*.54&&e.xy[0][1]>H*.27);
    const e=near[Math.floor(near.length/2)],pt=interp3(...e.xy,.5),r=canvas.getBoundingClientRect();
    return [pt[0]+r.left,pt[1]+r.top,e.z]
   });
   if(touch)await p.touchscreen.tap(target[0],target[1]);else await p.mouse.click(target[0],target[1]);
   await p.waitForTimeout(120);
   assert.equal(await E('extra.pickedHeight'),target[2],JSON.stringify({width,target,mode}));
   assert.ok(await E('$("levelNote").textContent.includes("z = "+pretty(extra.pickedHeight,7))'));
   const highlight=await paints();
   const k=mode==='both'?'white':'blue';
   assert.ok(highlight[k]>start[k]+20,JSON.stringify({mode,width,start,highlight}));
   await E('S.yaw=.2;S.pitch=.72;redraw()');assert.equal(await E('extra.pickedHeight'),target[2]);
   await click('home');assert.equal(await E('extra.pickedHeight'),target[2]);await click('view:top')
  }
  console.log('Density, pixel coverage and tap height OK',width,low,normal,high);await p.close()
 }
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
