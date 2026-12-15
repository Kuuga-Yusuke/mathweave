'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true}),errors=[];
 try{
  const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
  const p=await browser.newPage({viewport:{width:1310,height:855},offline:true});
  p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await p.goto(url);await p.evaluate('document.fonts.ready');
  const count=await p.evaluate(()=>{
   let tests=0;
   function ok(v,msg){tests++;if(!v)throw Error(msg||('Failed assertion '+tests))}
   const near=(x,y,tol=1e-6)=>ok(Number.isFinite(x)&&Math.abs(x-y)<tol,x+' ≠ '+y);
   const open=i=>{openModule('plot',i);S.inset=false;redraw()};
   const pos=(x,y,px=0,py=0)=>({x:x+px/G.u,y:y-py/G.u,px:G.x(x)+px,py:G.y(y)+py});
   const hits=()=>locusLandmarks().filter(q=>q.reference);
   for(let i=9;i<=26;i++){
    open(i);actions.reference();redraw();const r=referenceData();
    ok(!hits().length,'Coincident curves should produce no isolated intersections');
    for(let j=0;j<12;j++){
     const t=S.t0+(S.t1-S.t0)*(j+.621)/12;
     if(S.type==='implicit')near(r.field(j/4,.2),compiled.field(j/4,.2));
     else if(locFinite(compiled.at(t)))near(locDist(r.at(t),compiled.at(t)),0)
    }
    validateProject(JSON.parse(JSON.stringify(pack())));
    actions.reference();redraw();ok(!S.reference&&!cache.ref)
   }
   for(const [i,field,base,dx,touch,cross,s] of [
     [14,'tuneY.dy',0,2,4,[Math.sqrt(12),1],'(2√3, 1)'],
     [18,'poleX',0,2,4,[3,Math.sqrt(3)],'(3, √3)'],
     [24,'tune.cx',1,-2,-6,[0,Math.sqrt(8)-1],'(0, −1+2√2)']]){
    open(i);actions.reference();const snapshot=JSON.stringify(S.reference);
    changeControl(field,base+dx);redraw();
    const list=hits(),q=list.find(p=>locDist(p,{x:cross[0],y:cross[1]})<1e-6);
    ok(list.length===2&&q,'Two intersections missing for '+i);
    ok(pointCanvas(q)===s,pointCanvas(q)+' ≠ '+s);
    const snapped=locusSnap(pos(...cross,2,2));ok(snapped.reference&&snapped.kinds.has('cross'));
    pinLocus(snapped);redraw();
    ok(currentLocPin()?.reference&&$('locPinSlot').textContent.includes('≈'));
    ok(JSON.stringify(S.reference)===snapshot);
    S=validateProject(JSON.parse(JSON.stringify(pack())));render();
    ok(hits().length===2&&currentLocPin()?.reference,'Lost the saved reference');
    changeControl(field,base+touch);redraw();
    const points=hits();ok(points.length===1&&points[0].kinds.has('tangent'),'One tangent expected '+i+' got '+points.length);
    changeControl(field,base+touch*1.02);redraw();ok(!hits().length,'Separated curves');
    changeControl(field,base);redraw();ok(!hits().length,'Coincident curves after returning');
    actions.reference();redraw();ok(!S.reference);
    actions.undo();redraw();ok(!!S.reference,'Undo reference removal');
    actions.redo();redraw();ok(!S.reference,'Redo reference removal')
   }
   open(16);actions.reference();changeControl('tune.dx',2);redraw();
   ok(hits().length>=4,'Nonconic crossings');
   for(const q of hits()){
    near(compiled.field(q.x,q.y),0);near(referenceData().field(q.x,q.y),0)
   }
   open(14);actions.reference();S.tuneY.dy=2;S.t0=PI;S.t1=PI*1.5;S.t=S.t0;redraw();
   ok(hits().length===1&&hits()[0].x<0,'Respect trimmed interval');
   const v=pack();
   for(const bad of [{type:'polar'},{X:'z^2'},{Y:1},{p:{a:'3'}},{t1:-1}]){
    const copy=structuredClone(v);Object.assign(copy.current.reference,bad);
    let accepted=false;try{validateProject(copy);accepted=true}catch{}
    ok(!accepted,'Bad reference '+JSON.stringify(bad))
   }
   return tests
  });
  await p.waitForTimeout(100);assert.deepEqual(errors,[]);console.log('reference17',count,'offline assertions OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
