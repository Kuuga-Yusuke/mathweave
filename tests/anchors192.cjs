'use strict';
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const tab=await browser.newPage({offline:true,viewport:{width:1380,height:880}});
  const errors=[];
  tab.on('pageerror',e=>errors.push(e.stack));
  tab.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await tab.goto(url);await tab.evaluate(()=>document.fonts.ready);
  const total=await tab.evaluate(example=>{
   let count=0;
   const ok=(v,why)=>{if(!v)throw Error(why);count++};
   const near=(a,b)=>ok(abs(a-b)<1e-7*Math.max(1,abs(a),abs(b)),a+' vs '+b);
   const same=(p,q)=>{near(p.x,q.x);near(p.y,q.y)};
   const on=(n,p)=>{
    ok(!n.paused,'expected live line '+n.id);
    const l=n.line;near(l.vertical?p.x:p.y,l.vertical?l.c:l.k*p.x+l.c)
   };
   const reload=()=>{S=validateProject(JSON.parse(JSON.stringify(pack())));render()};
   const reject=fn=>{
    const v=structuredClone(S);fn(v.board.items);
    let bad=false;try{validateProject({version:1,current:v})}catch{bad=true}
    ok(bad,'invalid source accepted')
   };
   const xy=p=>({...p,px:G.x(p.x),py:G.y(p.y)});
   const board=(...items)=>{
    gbClear();S.view={x:0,y:0,z:1};
    items.forEach(v=>gbInsert(v));render()
   };
   const draw=(p,q,alt=false)=>{
    gbTool('draw');gbClick(xy(p));gbClick({...xy(q),alt});redraw();
    return gbCurrent()
   };
   const pair=(i=3,j=4)=>gbPairFor(gbNode(i),gbNode(j));
   const move=(id,x,y)=>{gbFixedChanges(gbNode(id),{x,y})();redraw()};
   const fix=(x=4.4,y=-2.2)=>{gbAddPoint('P',{x,y});redraw();return gbCurrent()};
   openModule('geo',0);
   // The two independent constructions in the classroom file share a moving secant.
   S=validateProject(example);render();
   ok(gbNode(6).item.binding[0].slot==='fixed'&&gbNode(7).item.binding[1].slot==='mid','classroom roles');
   for(const k of [.5,.2,0,-.6,-1.3,-2,.3,.5]){
    gbNode(4).data.m=k;redraw();
    const {hits,mid}=pair();
    const A=gbNode(6).boundPoints[1];
    ok(hits.some(q=>locDist(q,A)<1e-7),'A stays on the moving chord');
    on(gbNode(6),gbNode(5).fixed);on(gbNode(6),A);
    on(gbNode(7),{x:0,y:0});on(gbNode(7),mid);
    if(k)near(k*gbNode(7).line.k,-1);else ok(gbNode(7).line.vertical,'vertical diameter');
    near(locDist(hits[0],mid),locDist(hits[1],mid));
    reload()
   }
   gbNode(4).data.c=0;redraw();
   ok(gbNode(7).paused&&!gbNode(6).paused,'O=M pauses only OM');
   reload();ok(gbNode(7).paused,'coincident points survive export');
   gbNode(4).data.c=1.5;redraw();ok(!gbNode(7).paused,'midpoint returns');
   reject(v=>v[3].binding[1].a=6);
   reject(v=>v[3].binding[0].a=3);
   reject(v=>v[3].binding[1].slot='mid');
   reject(v=>v[4].binding[0].slot='madeUp');
   reject(v=>v[4].binding[1].b=58);
   reject(v=>v[4].binding[1].b=5);
   reject(v=>v[4].binding[1]={...v[4].binding[0]});
   reject(v=>{v[3].binding[1]={a:7,slot:'xAxis'};v[4].binding[1]={a:6,slot:'yAxis'}});
   // Start from a fixed point and use the second intersection. Test a real
   // tangency, disappearance, export while paused and recovery on the same side.
   board(gbDefault('circle'),gbLineData({k:0,c:1}));
   fix();actions.gbLineFrom(5);gbClick(xy(pair().hits[1]));redraw();
   ok(gbItem(6).binding[1].index===1,'fixed to right intersection');
   gbNode(4).data.c=3;redraw();on(gbNode(6),{x:0,y:3});
   gbNode(4).data.c=4;redraw();ok(gbNode(6).paused,'secant missed');
   reload();ok(gbNode(6).paused&&!cache.gb.nodes.includes(gbNode(6)),'hidden while missing');
   gbNode(4).data.c=1;redraw();on(gbNode(6),pair().hits[1]);
   move(5,1,2);on(gbNode(6),{x:1,y:2});
   move(5,pair().hits[1].x,1);ok(gbNode(6).paused,'fixed coincident with crossing');
   move(5,3,-1);on(gbNode(6),{x:3,y:-1});
   for(const id of [3,4,5])gbItem(id).hidden=true;
   gbNode(4).data.c=0;redraw();ok(gbNode(6).line.vertical,'hidden parents still drive PA');
   reload();near(gbNode(6).line.c,3);
   gbUnbind(6);move(5,4,1);gbNode(4).data.c=1;redraw();
   ok(gbNode(6).line.vertical&&!gbItem(6).binding,'detach preserves the last vertical line');
   near(gbNode(6).line.c,3);reload();
   // Both endpoint orders and all marks used on conics.
   for(const kind of ['ellipse','circle','hyperbola','parabola']){
    const shape={...gbDefault(kind),h:.8,k:-.55};
    board({...shape});
    const marks=gbNode(3).marks.map(m=>m.slot);
    for(const slot of marks){
     board({...shape});const P=fix(-5,3.7).fixed;
     const mark=()=>gbNode(3).marks.find(m=>m.slot===slot).p;
     const order=/0$/.test(slot)?0:1;
     const line=order?draw(P,mark()):draw(mark(),P);
     ok(line.item.binding?.[order].slot===slot,kind+' '+slot+' did not snap');
     Object.assign(gbNode(3).data,{h:-1.2,k:.77,a:shape.a+.33,angle:.25});redraw();
     on(line,mark());on(line,P);
     gbItem(3).hidden=true;reload();
     same(gbNode(5).boundPoints[order],mark());
     gbDelete(3);ok(!gbItem(5).binding,'deleted source releases line');reload()
    }
   }
   board(gbDefault('circle'));
   const a=fix(3,2).fixed;gbAddPoint('T',{x:-3,y:1});redraw();
   draw(a,gbNode(5).fixed);
   ok(gbItem(6).pins.every(Boolean),'keep original two-pin behaviour');
   gbBindStart(6,true);ok(extra.gbBind&&!extra.gbBind.first,'repick both fixed pins');
   gbBindClick(xy({x:0,y:0}));gbBindClick(xy(a));redraw();
   ok(gbItem(6).binding[0].slot==='center'&&!gbItem(6).pins,'repick from a two-pin line');reload();
   // Distinct vertices of the same ellipse are distinct roles.
   board(gbDefault('ellipse'));
   draw({x:-4,y:0},{x:0,y:3});reload();
   ok(gbItem(4).binding.map(r=>r.slot).join()==='vertex0,vertex3','two vertices');
   Object.assign(gbNode(3).data,{a:5,b:2,h:.7,k:.9});redraw();
   on(gbNode(4),{x:-4.3,y:.9});on(gbNode(4),{x:.7,y:2.9});
   // A moving point defining the locus keeps driving a hidden construction.
   board(gbDefault('ellipse'));gbDemoToggle('definition');
   draw(gbNode(3).conic.fs[0],gbNode(3).relation.P);
   ok(gbItem(4).binding[1].slot==='probe','definition probe');
   for(const t of [0,45,135,220,350]){
    gbItem(3).demo.t=t;redraw();on(gbNode(4),gbNode(3).relation.P);on(gbNode(4),gbNode(3).conic.fs[0])
   }
   // Chord, minor arc and major arc midpoints keep the original chord identity.
   for(const slot of ['mid','arc0','arc1']){
    board(gbLineData({k:.45,c:1.7}),gbDefault('circle'));const P=fix().fixed;
    const q=()=>slot==='mid'?pair().mid:pair().arcs[+slot[3]];
    const n=draw(q(),P);ok(n.item.binding?.[0].slot===slot,slot+' did not bind');
    for(const k of [.8,-.45,-1.2]){
     gbNode(3).data.m=k;redraw();on(n,P);on(n,q())
    }
    gbNode(3).data.c=12;redraw();ok(n.paused,'missing chord');
    reload();gbNode(3).data.c=1;redraw();on(gbNode(6),q())
   }

   // The same on-screen coordinate can play different geometric roles.
   board(gbDefault('circle'),gbLineData({k:0,c:0}));fix(4,3);
   draw(gbNode(5).fixed,{x:0,y:0});
   ok(gbItem(6).binding[1].slot==='center','follow the visible centre first');
   const selector=document.querySelector('[data-bind-end="1"]');
   ok(selector&&selector.innerText.includes('O')&&selector.innerText.includes('M'),'distinct source names');
   selector.value='p_3_4_mid';selector.dispatchEvent(new Event('change',{bubbles:true}));
   gbNode(4).data.c=1;redraw();near(gbNode(6).line.k,.5);near(gbNode(6).line.c,1);
   reload();
   // A bound line's intercept may in turn drive another line. Never allow a cycle.
   const y=gbSingleSource(gbNode(6),'yAxis');
   gbNode(4).data.m=.9;redraw();
   const intercept=gbSingleSource(gbNode(6),'yAxis');
   ok(locDist(y,intercept)>1e-6,'moving intercept');
   gbAddPoint('T',{x:-2,y:-3});redraw();const F=gbNode(7).fixed;
   draw(intercept,F);
   ok(gbItem(8).binding?.[0].a===6&&gbItem(8).binding[0].slot==='yAxis','chained intercept');
   ok(!gbBindingChoices(4).some(t=>[6,8].includes(t.ref.a)||[6,8].includes(t.ref.b)),'no descendant sources');
   gbNode(4).data.m=-.8;redraw();on(gbNode(8),gbSingleSource(gbNode(6),'yAxis'));
   gbNode(4).data.c=9;redraw();ok(gbNode(6).paused&&gbNode(8).paused,'pause cascades');
   gbNode(4).data.c=1;redraw();on(gbNode(8),gbSingleSource(gbNode(6),'yAxis'));reload();
   for(const mode of ['alt','off','free']){
    board(gbDefault('ellipse'));const P=fix().fixed;
    prefs.snap=mode!=='off';
    const q=mode==='free'?{x:1,y:2}:gbNode(3).conic.fs[1];
    const line=draw(P,q,mode==='alt');
    ok(!line.item.binding,mode+' must not auto-bind');
    prefs.snap=true
   }
   return count
  },require('../boards/mixed-points.json'));
  assert.deepEqual(errors,[]);console.log('Mixed point sources, tangencies, chained motion and round trips',total,'checks passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
