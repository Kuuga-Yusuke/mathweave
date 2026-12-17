'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  const errors=[],p=await b.newPage({offline:true,viewport:{width:1390,height:889}});
  p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await p.goto(pathToFileURL(path.resolve(process.argv[2]||__dirname+'/../dist/index.html')).href);
  const count=await p.evaluate(()=>{
   let checks=0;
   function ok(v,msg){if(!v)throw Error(msg||('Ruler check '+checks));checks++}
   const near=(v,x,t=1e-7)=>ok(finite(v)&&abs(x-v)<=t,'Expected '+x+', got '+v);
   function math(...raw){
    S=fromExample('plot',0);S.analysis='none';S.curves=raw.map((raw,i)=>({raw,color:colors[i]}));render()
   }
   function hits(a,v,list){
    const row=rulerIntersections(a,v),points=row.points;
    ok(points.length===list.length,[S.type,S.curves?.[0]?.raw,a,v,JSON.stringify(points),JSON.stringify(list)].join(' '));
    points.forEach((q,i)=>{near(q[a],v);near(q[a==='x'?'y':'x'],list[i])});
    return row
   }
   function snap(a,want,offset,word,touch=false){
    const start=S.rulers[a],d={key:'ruler',ruler:a,value:start,start:{[a]:start},stops:rulerStops(a)};
    const move=(px,alt=false)=>dragRuler(d,{x:0,y:0,[a]:want+px/G.u,px:150,py:120,touch,alt});
    move(offset);
    near(S.rulers[a],want);ok(d.held&&d.held.label.includes(word),[word,d.held?.label,S.type,S.curves?.[0].raw,d.stops.map(s=>s.value+' '+s.label)]);
    near(extra.snap.point.value,want);ok($('snapBadge').textContent.includes(a+' = '));
    move(offset,true);near(S.rulers[a],want+offset/G.u);ok(!extra.snap);
    prefs.snap=false;move(offset);near(S.rulers[a],want+offset/G.u);ok(!extra.snap);prefs.snap=true;
    move(offset);clearSnap()
   }
   const root=Math.sqrt(2),pi=Math.PI;
   math('log(x+2,2)-1');
   ok(pages.plot.caption()==='f(x) = log₂(x + 2) − 1','readable logarithm base');
   for(const [expr,a,want,label,other] of [
    ['(x-.7)^2+1.3','x',.7,'最小',[1.3]],
    ['(x-.7)^4+1.3','y',1.3,'最小',[.7]],
    ['x^3-3x','y',2,'极大',[-1,2]],
    ['x^3-3x','x',1,'极小',[-2]],
    ['x^2-2','x',root,'零点',[0]],
    ['x^2-2','y',0,'零点',[-root,root]],
    ['sqrt(4-x^2)','y',2,'最大',[0]],
    ['sqrt(4-x^2)','x',-2,'边界',[0]],
    ['sin(2x)','x',pi/4,'最大',[1]],
    ['abs(x-.3)','x',.3,'不可导',[0]],
    ['1/(x-1.2)','x',1.2,'间断',[]],
    ['tan(x)','x',pi/2,'间断',[]],
    ['sin(x)/x','x',0,'间断',[]],
    ['sin(x)/x','y',1,'空心',[]],
    ['(x^2-1)/(x-1)','x',1,'间断',[]],
    ['(x^2-1)/(x-1)','y',2,'空心',[]],
    ['x^2,x<1;3,x=1;-x,x>1','x',1,'跳跃',[3]],
    ['x^2,x<1;3,x=1;-x,x>1','y',-1,'空心',[]],
    ['x,x<.5;x+2,x>=.5','y',.5,'空心',[]],
    ['x,x<.5;x+2,x>=.5','y',2.5,'跳跃',[.5]],
    ['x,x<=2','x',2,'边界',[2]]
   ]){
    math(expr);
    rulerChange({horizontal:a==='y',vertical:a==='x'});redraw();
    for(const [zoom,touch] of [[.78,false],[1,true],[1.4,false]]){
     S.view.z=zoom;redraw();
     snap(a,want,touch?6:3,label,touch);
     hits(a,S.rulers[a],other)
    }
   }
   math('1/x');
   const pole=hits('x',0,[]).gaps[0];
   ok(pole?.name==='f'&&pole.open.length===0);
   math('x+1,x!=1;-1,x=1');
   const desc=pages.plot.caption();
   ok(desc.includes('x ≠ 1')&&desc.includes('x = 1')&&!desc.includes('\\'),'readable PNG caption');
   const hole=hits('x',1,[-1]);
   near(hole.gaps[0].open[0],2);hits('y',2,[]);
   ok(rulerResults(hole,true).includes('空心点')&&!rulerResults(hole,false).includes('空心点'));
   math('1,x<0;2,x>=0');
   for(const y of [1,2]){
    const row=hits('y',y,[]);ok(row.overlap.includes('f'));
    ok(!rulerResults(row,true).includes('0 个交点'))
   }
   hits('y',1.5,[]);hits('x',0,[2]);
   math('x^2','2','x+1');
   S.rulers={x:1,y:2,horizontal:true,vertical:true,labels:true};redraw();
   const cut=hits('y',2,[-root,1,root]);ok(cut.overlap.join('')==='g');
   ok(pointCanvas(cut.points[0]).includes('√2'),'ruler exact surd');
   const intersect=hits('x',1,[1,2]);ok(intersect.points[1].names.join('')==='gh','same point for two curves');
   ok(!cache.features.length&&!S.lines.length);
   ok(rulerStops('x').some(p=>abs(p.value-root)<1e-8&&p.label==='交点'),'intersection while analysis is off');
   ok(!cache.features.length&&S.analysis==='none','measuring must not switch analysis');
   const prev=cache.rulerReadings.x;S.rulers.y=1;redraw();
   ok(cache.rulerReadings.x===prev&&cache.rulerReadings.y.value===1);
   S.curves[1].hidden=true;S.curves[2].hidden=true;render();
   ok(pages.plot.caption()==='f(x) = x²','only visible curves in the PNG caption');
   hits('y',2,[-root,root]);hits('x',1,[1]);
   ok(!rulerStops('y').some(v=>v.value===2));
   S.lines=[{kind:'line',vertical:true,k:0,c:3,color:colors[3]},{kind:'tangent',i:0,x:1,color:colors[2]}];render();
   ok(rulerStops('x').some(p=>p.value===1&&p.label==='切点'));
   hits('x',2,[3,4]);hits('y',1,[-1,1,3]);ok(hits('x',3,[5]).overlap.length===1);
   math('x+1/x','k');S.p.k=2.5;render();
   hits('y',2,[1]);hits('y',2.5,[.5,2]);hits('x',0,[2.5]);
   for(const i of [0,1]){
    S.selected=i;S.tool='adjust';redraw();
    ok(closest({x:2,y:2.5},15).i===i,'give the selected curve priority at a crossing')
   }
   S.rulers={x:0,y:2.5,horizontal:true,vertical:true,labels:true};redraw();
   snap('x',.5,3,'交点');
   S.rulers.y=13/6;redraw();snap('x',1.5,3,'标尺交点');
   snap('x',3,3,'整数');S.rulers.x=2;redraw();
   const d={value:2,start:{x:2},ruler:'x',stops:[]};
   const shift=px=>dragRuler(d,{x:3+px/G.u,y:0,px:50,py:60});
   shift(4);near(S.rulers.x,3);shift(8);near(S.rulers.x,3);shift(13);ok(!d.held);clearSnap();
   const project=JSON.parse(JSON.stringify(pack()));
   ok(JSON.stringify(validateProject(project).rulers)===JSON.stringify(S.rulers));
   for(const bad of [null,[],{},'oops',{...S.rulers,x:'0'},{...S.rulers,y:1e8},{...S.rulers,labels:1},{...S.rulers,vertical:'on'}]){
    let fail=false;try{validateProject({version:1,current:{...project.current,rulers:bad}})}catch{fail=true}
    ok(fail,'bad ruler data')
   }
   delete project.current.rulers;ok(!validateProject(project).rulers,'legacy project');
   function locusExample(type,raw){
    const i=examples.plot.findIndex(e=>e.type===type);S=fromExample('plot',i);S.inset=false;
    Object.assign(S,raw,{rulers:{x:1,y:1,vertical:true,horizontal:true,labels:true}});render()
   }
   locusExample('param2',{X:'4cos(t)',Y:'2sin(t)'});
   ok(!pages.plot.caption().includes('\\')&&pages.plot.caption().includes('4cos(t)'));
   hits('x',0,[-2,2]);hits('y',1,[-Math.sqrt(12),Math.sqrt(12)]);hits('y',2,[0]);
   ok(rulerStops('x').some(p=>abs(p.value-4)<1e-7));
   S.reference=captureReference();S.X='2cos(t)';S.Y='sin(t)';delete S.tuneX;delete S.tuneY;render();
   hits('y',0,[-4,-2,2,4]);hits('x',0,[-2,-1,1,2]);
   locusExample('param2',{X:'cos(t)',Y:'sin(t)',t0:0,t1:pi,t:.5});
   hits('y',0,[-1,1]);
   S.trace=true;S.t=0;redraw();hits('y',0,[1]);hits('x',0,[]);
   locusExample('param2',{X:'4cos(t)',Y:'2sin(t)'});
   S.trace=true;S.t=pi/2;redraw();hits('x',2,[Math.sqrt(3)]);hits('x',-2,[]);
   locusExample('polar',{raw:'2',poleX:.75,poleY:-.5});
   hits('x',.75,[-2.5,1.5]);hits('y',-.5,[-1.25,2.75]);
   S.t1=pi/2;S.mirror=true;render();hits('y',-1.5,[.75-Math.sqrt(3)]);
   locusExample('implicit',{raw:'x^2+y^2-4'});
   hits('x',1,[-Math.sqrt(3),Math.sqrt(3)]);hits('y',2,[0]);
   S.level=5;redraw();hits('x',0,[-3,3]);hits('y',-3,[0]);
   for(const a of rulerAxes)ok(rulerStops(a).some(p=>abs(p.value-3)<1e-6));
   return checks
  });
  assert.deepEqual(errors,[]);console.log('Ruler levels, snapping, discontinuities, tangencies, shared points, persistence and four modes:',count,'checks passed')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
