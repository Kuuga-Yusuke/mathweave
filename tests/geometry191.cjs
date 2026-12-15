'use strict';
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const tab=await browser.newPage({offline:true,viewport:{width:1400,height:920}});
  const errors=[];
  tab.on('pageerror',e=>errors.push(e.stack));
  tab.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await tab.goto(url);await tab.evaluate(()=>document.fonts.ready);
  const boards=['focal-chord','linked-secants','bound-intersections','ellipse-definition','hyperbola-triangle']
   .map(name=>require('../boards/'+name+'.json'));
  const total=await tab.evaluate(boards=>{
   let count=0;
   const ok=(x,msg)=>{if(!x)throw Error(msg);count++};
   const near=(a,b,t=2e-7)=>ok(Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b)),a+' differs from '+b);
   const on=(l,p)=>near(l.vertical?p.x:p.y,l.vertical?l.c:l.k*p.x+l.c);
   const reload=()=>{S=validateProject(JSON.parse(JSON.stringify(pack())));render()};
   const reject=change=>{
    const v=structuredClone(S);change(v.board.items);
    let rejected=false;try{validateProject({version:1,current:v})}catch{rejected=true}
    ok(rejected,'Malformed construction was accepted')
   };
   openModule('geo',0);
   const board=(...items)=>{
    gbClear();S.view={x:0,y:0,z:1};
    for(const v of items)gbInsert(typeof v==='string'?gbConvertEquation(v):v);
    render();return gbCurrent()
   };
   const mouse=q=>({...q,px:G.x(q.x),py:G.y(q.y)});
   // Translate the original defining points as a set. A free resize must
   // round trip through those same inputs, including the directrix.
   for(const kind of ['ellipse','circle','hyperbola','parabola'])for(const f of gbForms(kind)){
    const args=gbMethodArgs(null,kind,f),data=gbPack(kind,f,args);
    if(!data.form)continue;
    const n=board(data),o=n.conic,base={x:o.h,y:o.k};
    const d={key:'center',base,origin:base,start:base,initial:o,targets:gbTargets(n.id)};
    for(const [dx,dy] of [[.6,2],[-2.5,1.15],[2,1]]){
     gbChangeGeometry(n,d,{x:o.h+dx,y:o.k+dy,alt:true});redraw();
     near(n.conic.h,o.h+dx);near(n.conic.k,o.k+dy);near(n.conic.a,o.a);
     for(let i=1;Object.hasOwn(args,'x'+i);i++){
      near(n.item.args['x'+i],args['x'+i]+dx);near(n.item.args['y'+i],args['y'+i]+dy)
     }
    }
    gbAdjustMode('free');reload();const free=gbCurrent();
    ok(!free.item.form&&free.item.construction.form===f,'free mode '+f);
    ok(handles.some(h=>h.key==='center'),'free centre '+f);
    if(f==='triple')reject(items=>items[0].construction.args.x1='no');
    free.data.a*=1.15;redraw();const expected=free.conic;
    gbAdjustMode('given');reload();const back=gbCurrent();
    ok(back.item.form===f,'restore '+f);
    for(const path of gbCurveSamples(expected))for(let i=0;i<path.pts.length;i+=250){
     const p=path.pts[i];near(back.conic.field(p.x,p.y),0)
    }
   }
   for(const k of ['ellipse','hyperbola','parabola']){
    board(gbDefault(k));S.view={x:3,y:-2,z:1};gbAddDefault(k);
    near(gbCurrent().conic.h,0);near(gbCurrent().conic.k,0)
   }
   for(const f of gbForms('parabola')){
    const original=board(gbPack('parabola',f,gbMethodArgs(null,'parabola',f))).conic;
    const p=original.toWorld(1/original.a,2);
    for(const mode of ['opening','x','y']){
     gbReflect(mode);const o=gbCurrent().conic;
     near(o.field(mode==='x'?p.x:-p.x,mode==='y'?p.y:-p.y),0);
     gbReflect(mode);near(gbCurrent().conic.field(p.x,p.y),0)
    }
   }
   board('(y+3)^2=8(x-2)');gbReflect('opening');near(gbCurrent().conic.h,2);near(gbCurrent().conic.fs[0].x,0);
   gbReflect('x');near(gbCurrent().conic.k,3);gbReflect('y');near(gbCurrent().conic.h,-2);
   for(const k of ['circle','ellipse','hyperbola','parabola']){
    board({...gbDefault(k),h:.6,k:-1.2,angle:33});
    for(const mode of ['definition','distance','axes'])gbDemoToggle(mode);
    reject(items=>items[0].demo.branch=0);reload();
    const n=gbCurrent(),v=n.item,d=v.demo;
    for(const t of n.conic.closed?[0,30,90,175,250,360]:[-1.9,-1,0,1,1.9]){
     for(const sign of n.conic.hyp?[-1,1]:[1]){
      d.t=t;d.branch=sign;redraw();
      const r=n.relation,o=n.conic;
      near(o.field(r.P.x,r.P.y),0);near(r.value,r.constant);
      if(o.par){
       const H=o.local(r.targets[1]);near(H.x,-o.a);near(H.y,o.local(r.P).y);
       near(locDist(o.fs[0],r.P),locDist(r.P,r.targets[1]))
      }
      if(o.hyp||o.type==='ellipse'){
       near(locDist(...o.fs),2*r.c);near(r.constant,2*r.a);
       ok(o.hyp?r.c>r.a:r.c<r.a,'inequality between focal distance and axis length')
      }
     }
    }
    gbMoveProbe(n,{},mouse({x:-2.5,y:1.5}));redraw();near(n.relation.value,n.relation.constant);
    ok(!!$('gbRelation').innerText,'visible textbook definition');reload()
   }
   board({...gbDefault('ellipse'),a:3,b:5});gbDemoToggle('definition');gbDemoToggle('axes');gbDemoToggle('distance');
   const tall=gbCurrent().relation;
   near(tall.value,10);near(tall.c,4);near(tall.first.y,5);near(tall.second.x,3);
   board({...gbDefault('ellipse'),a:3,b:3});gbDemoToggle('definition');gbDemoToggle('distance');
   near(gbCurrent().relation.value,6);
   board(gbPack('ellipse','eccLine',{x1:1,y1:0,A:1,B:0,C:1,e:.6}));
   gbDemoToggle('definition');
   for(const [e,kind] of [[1,'parabola'],[1.5,'hyperbola'],[.6,'ellipse']]){
    changeControl(gbItemPath(gbCurrent().item)+'args.e',e);redraw();
    const n=gbCurrent(),slot=$('gbDemoTools');
    ok(n.conic.type===kind&&slot.dataset.curve===kind,'live family change');
    ok(!!slot.querySelector('.gb-reflect')===(e===1),'mirror only parabolas');
    near(n.relation.value,n.relation.constant);
    near(n.item.demo.t,e<1?52:.8);
    ok(slot.querySelector('.number-rail'),'new moving-point stepper');reload()
   }
   for(const f of ['horizontal','vertical']){
    const n=board(gbPack('line',f,{c:1})),start=mouse(gbIntercept(n));
    const d=gbDown(start);ok(d.key==='gbIntercept','intercept handle');d.start=start;
    const vert=f==='vertical';
    gbDrag(d,mouse(vert?{x:-2.025,y:3.1}:{x:3.1,y:-2.025}));redraw();near(n.line.c,-2);
    ok(vert===n.line.vertical&&n.line.k===0,'translate without turning');
    gbDrag(d,{...mouse({x:1.038,y:1.038}),alt:true});redraw();near(n.line.c,1.038);reload()
   }
   const l=board(gbPack('line','through',{x1:-2,y1:-1,x2:2,y2:2}));
   for(const [x,y,method] of [[2.02,-1.02,'horizontal'],[-1.98,2.44,'vertical'],[2.58,1.59,'through']]){
    const start=mouse(l.item.ends[1]),d=gbDown(start);d.start=start;
    gbDrag(d,mouse({x,y}));redraw();ok(gbMethod(l)===method&&$('gbForm').value===method,'matched orientation '+method);
    l.item.ends.forEach(p=>on(l.line,p))
   }
   const first=mouse(l.item.ends[0]),turn=gbDown(first);turn.start=first;
   gbDrag(turn,mouse({x:-1.31,y:-2.47}));redraw();
   near(l.item.args.x2,2.58);near(l.item.args.y2,1.59);
   near(l.item.args.x1,-1.31);near(l.item.args.y1,-2.47);
   reload();

   // A circle moving across an ellipse drives the common chord. No stale
   // line survives a tangency. Restoring the roots must restore the line.
   const ellipse=gbDefault('ellipse'),circle={...gbDefault('circle'),h:4.1953,k:3.6037};
   board(ellipse,circle);
   gbTool('draw');const roots=cache.gb.cross.slice();
   for(const q of roots)gbClick(mouse(q));
   ok(gbCurrent().item.binding?.length===2,'drawing through two intersections auto-binds');
   reject(items=>items[2].binding[0].a=5);
   reject(items=>items[2].binding[0].b=33);
   reject(items=>items[2].binding[1]={...items[2].binding[0]});
   reload();
   for(let j=0;j<=60;j++){
    const c=gbNode(4);c.item.h=4.1953+4*Math.sin(j*PI/30);
    redraw();const pair=gbPairFor(gbNode(3),c),n=gbNode(5);
    if(pair.hits.length===2){
     ok(!n.paused&&cache.gb.nodes.includes(n),'moving line is visible');
     pair.hits.forEach(p=>on(n.line,p))
    }else if(pair.hits.length<2)ok(n.paused&&!cache.gb.nodes.includes(n),'line pauses')
   }
   gbEye(4);ok(!gbNode(5).paused,'hidden circle still drives line');
   gbEye(4);gbUnbind(5);
   const before={...gbNode(5).line};gbNode(4).item.h=3.7;redraw();
   near(gbNode(5).line.k,before.k);near(gbNode(5).line.c,before.c);
   gbBindStart(5);
   if(extra.gbBind)for(const p of gbPairFor(gbNode(3),gbNode(4)).hits)gbBindClick(mouse(p));
   ok(gbNode(5).item.binding,'existing line can be bound');reload();
   gbDelete(4);ok(!gbNode(5).item.binding,'source removal detaches');reload();
   board('x^2+y^2=9','(x-4)^2+y^2=9','x=2');
   gbBindStart(5);ok(gbCurrent().item.binding,'already coincident line binds in one action');
   changeControl(gbNode(4).prefix+'h',6);redraw();ok(gbNode(5).paused,'tangency');reload();
   changeControl(gbNode(4).prefix+'h',2);redraw();near(gbNode(5).line.c,1);
   ok(gbNode(5).line.vertical&&!gbNode(5).paused,'restored after tangent');
   // Four intersections shrink to two. Never replace missing endpoints
   // with the two remaining roots on the opposite side of the ellipse.
   board(gbDefault('ellipse'),{...gbDefault('circle'),a:3.5});
   const right=cache.gb.cross.filter(p=>p.x>0);
   gbTool('draw');for(const p of right)gbClick(mouse(p));
   ok(gbNode(5)?.item.binding&&gbNode(5).line.c>0,'choose the right-hand chord');
   reject(items=>{items[2].binding[0].roots[0].x='x'});
   for(const h of [.2,.4,.5,.6,.9,.7,.45,.3,0]){
    changeControl(gbNode(4).prefix+'h',h);redraw();
    const n=gbNode(5);
    ok(h>=.5?n.paused:!n.paused&&n.line.c>0,'track selected roots '+h);
    if(h===.9)reload()
   }
   // Two distinct parent pairs and a subsequent dependent construction.
   board('x=1','y=2','x=-2','y=-3','y=x');
   gbBindStart(7);gbBindClick(mouse({x:1,y:2}));gbBindClick(mouse({x:-2,y:-3}));
   ok(gbNode(7).item.binding,'two unrelated intersection pairs');
   gbInsert(gbConvertEquation('x=0'));gbInsert(gbLineData({k:0,c:-.5}));render();
   gbBindStart(9);gbBindClick(mouse({x:0,y:1/3}));gbBindClick(mouse({x:-2,y:2}));
   ok(gbInputIds(gbNode(9).item).includes(7),'new line uses an already bound parent');
   changeControl(gbNode(4).prefix+'c',2.5);redraw();
   on(gbNode(7).line,{x:1,y:2.5});on(gbNode(9).line,{x:0,y:2/3});on(gbNode(9).line,{x:-2,y:2.5});
   near(gbNode(9).line.c,2/3);
   reject(items=>{items[4].binding[0].a=9});reload();
   board(gbDefault('hyperbola'),gbLineData({k:.2,c:.25}));gbJoinSetup(3,4);actions.gbJoinPick();
   gbClick(mouse({x:4.012,y:2.02}));near(gbNode(5).fixed.x,4);near(gbNode(5).fixed.y,2);
   ok(cache.gb.aux.length===2,'graph point connected');
   gbSelect(6);$('gbInspector').querySelector('[data-link-equations]').click();redraw();
   const labels=()=>cache.gbNotes.filter(t=>t.key.startsWith('eq_')).length;
   ok(labels()===2,'only two linked equations');
   gbSetLinkMode(6,'triangle');reload();
   ok(!cache.gb.nodes.includes(gbNode(3))&&gbNode(4).clip?.length===2&&cache.gb.aux.every(p=>p.clip?.length===2),'three sides only');
   gbEye(3);ok(cache.gb.nodes.includes(gbNode(3)),'independent hyperbola');gbEye(4);
   ok(cache.gb.aux.length===2&&cache.gb.nodes.length===1,'independent secant');
   gbPartEye(6,1);ok(cache.gb.aux.length===1&&labels()===1,'one side');gbPartEye(6,1);
   gbEye(6);ok(!cache.gb.aux.length&&labels()===0,'hide both links');gbEye(6);gbEye(4);
   gbSetLinkMode(6,'lines');ok(!gbNode(4).clip&&cache.gb.aux.every(p=>!p.clip),'restore extensions');
   gbEye(3);gbEye(4);gbEye(5);changeControl(gbNode(4).prefix+'m',.32);redraw();
   ok(cache.gb.nodes.length===0&&cache.gb.aux.length===2,'all sources hidden');
   for(const a of cache.gb.aux){
    on(a.line,a.from);on(a.line,a.to);on(gbNode(4).line,a.to);
    near(gbNode(3).conic.field(a.to.x,a.to.y),0)
   }
   reject(items=>items[3].hideB=3);reload();
   for(const [i,board] of boards.entries()){
    S=validateProject(board);render();reload();
    if(i<2)ok(cache.gb.aux.length===2,'saved secant lesson');
    if(i===2){
     const n=gbCurrent();ok(n.item.binding&&!n.paused,'saved common chord');
     for(const q of gbPairFor(gbNode(3),gbNode(4)).hits)on(n.line,q);
     gbJoinSetup(3,5);actions.gbJoinPick();gbClick(mouse({x:1,y:4}));
     ok(S.tool==='pan'&&cache.gb.aux.length===2,'a bound secant can drive two linked lines');
     for(const h of [3.4,10,3.2]){
      changeControl(gbNode(4).prefix+'h',h);redraw();
      ok(cache.gb.aux.length===(h===10?0:2),'dependent connectors pause and resume');
      for(const part of cache.gb.aux){
       on(gbNode(5).line,part.to);on(part.line,{x:1,y:4});
       near(gbNode(3).conic.field(part.to.x,part.to.y),0);
       near(gbNode(4).conic.field(part.to.x,part.to.y),0)
      }
     }
     reload()
    }
    if(i===3)near(gbCurrent().relation.value,8);
    if(i===4)ok(gbCurrent().item.triangle&&cache.gb.aux.length===2&&labels()===2,'saved triangle')
   }
   const malformed=structuredClone(S);
   malformed.boardOrigin={...S,boardOrigin:S};
   let nested=false;
   try{validateProject({version:1,current:malformed})}catch{nested=true}
   ok(nested,'nested board origins are rejected');
   return count
  },boards);
  assert.deepEqual(errors,[]);console.log('Free adjustment, definitions, intersections and independent visibility',total,'checks passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
