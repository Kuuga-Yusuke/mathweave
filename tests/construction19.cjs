'use strict';
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const tab=await browser.newPage({offline:true,viewport:{width:1370,height:895}}),bugs=[];
  tab.on('pageerror',e=>bugs.push(e.stack));tab.on('request',r=>{if(/^https?:/.test(r.url()))bugs.push(r.url())});
  await tab.goto(url);await tab.evaluate(()=>document.fonts.ready);
  const count=await tab.evaluate(()=>{
   let count=0;
   const ok=(b,message)=>{if(!b)throw Error(message);count++};
   const near=(a,b,tol=2e-8)=>ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),a+' differs from '+b);
   const fails=f=>{let threw=false;try{f()}catch{threw=true}ok(threw,'Expected invalid construction to fail')};
   const exportable=()=>validateProject(JSON.parse(JSON.stringify(pack())));
   const reject=change=>{const d=structuredClone(S);change(d.board);fails(()=>validateProject({version:1,current:d}))};
   const covers=(l,p)=>near(l.vertical?p.x:p.y,l.vertical?l.c:l.k*p.x+l.c,1e-6);
   const checkLink=n=>{
    const {parts,curve,line,point}=n.info;
    for(const a of parts){
     near(curve.conic.field(a.to.x,a.to.y),0,1e-6);
     covers(line.line,a.to);covers(a.line,a.to);covers(a.line,point.fixed)
    }
   };
   openModule('geo',0);
   const b=S.board;
   ok(b.names&&b.special&&!b.coords&&!b.chordLabels&&!b.vertices&&!b.angleLabels,'quiet initial labels');
   const last=structuredClone(S);
   gbAddDefault('ellipse');redraw();
   const quick=gbCurrent(),f=quick.conic.fs[1],start={...f,px:G.x(f.x),py:G.y(f.y)};
   const focus=gbDown(start);focus.start=start;
   gbChangeGeometry(quick,focus,{x:3.02,y:2.4,px:G.x(3.02),py:G.y(2.4)});
   near(quick.conic.fs[1].x,3);near(quick.conic.fs[1].y,0);
   gbChangeGeometry(quick,focus,{x:3.02,y:-1,px:G.x(3.02),py:G.y(-1),alt:true});
   near(quick.conic.fs[1].x,3.02);
   S=structuredClone(last);render();
   delete last.board.tags;delete last.board.names;delete last.board.vertices;
   S=validateProject({version:1,current:last});render();
   ok(S.board.names&&!S.board.vertices&&!!S.board.tags,'legacy board upgrade');
   reject(b=>b.tags.p_1_center={name:'<img>'});
   reject(b=>b.tags.p_1_center={name:'A',dx:2});
   reject(b=>b.tags.p_1_center={name:'A',dx:2,dy:1e9});
   for(const angle of [0,90,21,-54]){
    for(const [kind,e] of [['ellipse',.25],['ellipse',.8],['hyperbola',1.25],['hyperbola',2.4]]){
     const h=.75,k=-1.5,a=3,b=a*Math.sqrt(abs(1-e*e));
     const v=gbPack(kind,'eccAxes',{h,k,a,e,angle});
     near(v.b,b);
     const n=gbFromData(v),o=n.conic;
     near(locDist(...o.fs),2*a*e);
     for(const form of ['eccAxes','eccFoci','eccLine']){
      const args=gbArgs(n,form),data=gbPack(kind,form,args),c=gbFromData(data).conic;
      near(data.h,h);near(data.k,k);near(data.a,a);near(data.b,b);
      for(const t of [-.8,.3,1]){
       const p=o.hyp?o.toWorld(a*Math.cosh(t),b*Math.sinh(t)):o.toWorld(a*Math.cos(t),b*Math.sin(t));
       near(c.field(p.x,p.y),0);
       if(form==='eccLine'){
        const l=gbABC(args.A,args.B,args.C),d=locDist(lineFoot(p,normalLine(l)),p);
        near(locDist(gbPoint(args,1),p),e*d)
       }
      }
     }
    }
   }
   for(const e of [-1,0,1,1.4])fails(()=>gbPack('ellipse','eccAxes',{h:0,k:0,a:2,e,angle:0}));
   for(const e of [-1,.99,1])fails(()=>gbPack('hyperbola','eccFoci',{x1:-1,y1:0,x2:1,y2:0,e}));
   fails(()=>gbPack('ellipse','eccFoci',{x1:0,y1:0,x2:0,y2:0,e:.5}));
   fails(()=>gbPack('ellipse','eccLine',{x1:0,y1:0,A:0,B:1,C:0,e:.5}));
   gbClear();gbInsert(gbPack('ellipse','eccLine',{x1:1,y1:0,A:1,B:0,C:1,e:.5}));render();
   for(const [e,k] of [[.5,'ellipse'],[1,'parabola'],[1.5,'hyperbola'],[1,'parabola'],[.75,'ellipse']]){
    gbCurrent().item.args.e=e;redraw();const o=gbCurrent().conic;
    ok(o.type===k,'focus–directrix classification');exportable();
    for(const t of [-1,.4,1.5]){
     const p=o.par?o.toWorld(o.a*t*t,2*o.a*t):o.hyp?o.toWorld(o.a*Math.cosh(t),o.b*Math.sinh(t)):o.toWorld(o.a*Math.cos(t),o.b*Math.sin(t));
     near(Math.hypot(p.x-1,p.y),e*abs(p.x+1))
    }
   }
   // Direct and point-defined shapes share one coordinate editor.
   function change(key,x,y){
    const rec=gbEditRecord(key);ok(rec,'editable '+key);
    const out=gbPreparePointMove(rec,{x,y});
    if(out.apply)out.apply();else gbReplace(rec.owner,out.data,true);
    render();exportable()
   }
   gbClear();gbAddDefault('circle');change('p_3_center',2,-1);change('p_3_vertex1',6,-1);
   near(gbCurrent().conic.a,4);
   gbClear();gbAddDefault('parabola');change('p_3_vertex0',-2,1);change('p_3_focus0',1,1);
   near(gbCurrent().conic.a,3);near(gbCurrent().conic.h,-2);near(gbCurrent().conic.k,1);
   for(const type of ['ellipse','hyperbola']){
    for(const angle of [0,90]){
     gbClear();const v=gbDefault(type);v.angle=angle;gbInsert(v);render();
     const o=gbCurrent().conic,e=gbCurrent().data.ecc;
     const a=gbEditRecord('p_3_focus1'),spec=gbEditSpec(a);
     ok(spec.editX===(angle===0),'correct rail');
     const p=angle?{x:0,y:3}:{x:3,y:0};
     change(a.key,p.x,p.y);
     const updated=gbCurrent().conic;
     near(locDist(updated.fs[1],p),0);near(locDist(updated.fs[0],{x:-p.x,y:-p.y}),0);
     near(updated.t,o.t);near(gbCurrent().data.ecc,e);
     fails(()=>gbPreparePointMove(gbEditRecord(a.key),{x:0,y:0}))
    }
   }
   gbClear();gbInsert(gbPack('circle','triple',{x1:3,y1:0,x2:0,y2:3,x3:-3,y3:0}));render();
   change('p_3_center',1,2);
   near(gbCurrent().item.args.x1,4);near(gbCurrent().item.args.y2,5);
   gbClear();gbInsert(gbDefault('circle'));gbInsert(gbLineData({k:0,c:1,vertical:false}));render();
   gbAddPoint('P',{x:5,y:0});
   const connect=$('gbLinkPoint').querySelector('[data-act="gbJoinFixed:5"]');
   ok(!!connect,'a new point immediately offers the two connectors');connect.click();
   const n=gbNode(6);ok(n.info.parts.length===2&&cache.gb.aux.length===2,'two live lines');checkLink(n);
   for(const c of [1.2,2.9999,3,4,0,-3,-2]){
    gbNode(4).item.c=c;redraw();
    ok(n.info.parts.length===(abs(c)>3?0:abs(c)===3?1:2),'correct contact count at '+c);
    if(c===0)ok(cache.gb.aux.length===1,'collinear connectors only draw once');
    checkLink(n)
   }
   gbFixedChanges(gbNode(5),{x:4,y:2})();redraw();checkLink(n);
   gbEye(5);ok(!cache.gb.points.some(p=>p.kinds.includes('fixed'))&&cache.gb.aux.length===2,'hidden point still drives lines');
   gbEye(4);ok(!cache.gb.nodes.includes(gbNode(4))&&cache.gb.aux.length===2,'hiding the secant keeps both live connectors');checkLink(gbNode(6));
   gbEye(4);ok(cache.gb.aux.length===2,'restored secant');
   actions.gbSegments(6);ok(cache.gb.aux.every(q=>q.clip?.length===2),'two segments');
   S.board.measure={ids:[gbPartId(6,0),-2],other:false};redraw();ok(!!gbAngle(),'auxiliary line in protractor');
   exportable();reject(b=>b.items[3].lineId=6);reject(b=>b.items[3].pointId=3);
   gbDelete(4);ok(!gbItem(6)&&!S.board.measure&&gbItem(5),'delete only dependent joins');exportable();
   actions.undo();ok(gbItem(6)&&!!gbAngle(),'one undo restores the complete construction');
   gbClear();gbAddPoint('P',{x:1,y:2});actions.gbLineFrom(3);gbClick({x:2,y:1,px:G.x(2),py:G.y(1)});redraw();
   gbEye(3);
   for(const m of [-3,-1,0,.75,4]){
    changeControl(gbNode(4).prefix+'m',m);redraw();
    covers(gbNode(4).line,{x:1,y:2});near(gbNode(4).line.k,m);exportable()
   }
   changeControl(gbNode(4).prefix+'vertical',true);redraw();near(gbNode(4).line.c,1);exportable();
   gbClear();gbAddPoint('P',{x:-2,y:1});gbAddPoint('Q',{x:2,y:1});
   actions.gbLineFrom(3);gbClick({x:2,y:1,px:G.x(2),py:G.y(1)});redraw();
   ok(gbCurrent().item.pins.join() ==='3,4','line pinned to both points');
   change('p_3_fixed',2,-3);ok(gbNode(5).line.vertical,'move to vertical line');
   fails(()=>gbFixedChanges(gbNode(3),{x:2,y:1}));
   reject(b=>b.items[2].pins[0]=4);gbDelete(3);exportable();ok(gbNode(5).item.pins[1]===4,'deleting fixed point preserves line');
   loadExam('h18l-19');gbCase18();
   const secant=gbNode(4);
   for(const a of [0,.0001,5,17,30,45,63.4349488229,75,89,89.999,90,90.001,105,135,175,179.9999,180]){
    secant.item.args.angle=a;redraw();const group=gbCaseNode(),info=group.info;
    ok(info.parts.length===2,'focal chord has two ends');checkLink(group);
    const [A,B]=info.hits;
    covers(info.line.line,{x:1,y:0});
    near(info.parts[0].line.k+info.parts[1].line.k,0);
    const {delta}=gbJoinAngles(info);near(abs(delta[0]),abs(delta[1]));
    ok(A.y>=B.y-1e-9,'A stays on the upper arc');
    if(a===90){near(A.x,1);near(A.y,Math.SQRT1_2);near(B.y,-Math.SQRT1_2)}
   }
   exportable();
   gbCaseAngle(135);S.view={x:7,y:-2,z:.5};resetView();redraw();
   near(S.view.x,.29);near(S.view.z,2.95);near(gbRuler().line.k,-1);
   restoreOrigin();near(gbRuler().line.k,2);ok(!!gbCaseNode(),'reset keeps focal chord');
   actions.undo();near(gbRuler().line.k,-1);
   gbBack18();ok(S.exam==='h18l-19','back to problem');
   exitExam();openModule('geo',0);gbClear();gbAddDefault('circle');gbCircle(3);
   for(const mode of Object.keys(gbLessonTitles)){
    gbLessonMode(mode);
    const key=gbLabKey(mode==='tangent'?'T':'A');
    gbEditName(key);$('gbPointName').value='X′';gbSaveName();redraw();
    ok(cache.gbNotes.some(n=>n.key===key&&n.text==='X′'),'renamed in '+mode);
    ok($('gbProof').textContent.includes('X′')&&!document.querySelector('.katex-error'),'proof matches '+mode);
    exportable()
   }
   return count
  });
  assert.deepEqual(bugs,[]);console.log('Conic constructions, dependencies and focal chord — '+count+' checks passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
