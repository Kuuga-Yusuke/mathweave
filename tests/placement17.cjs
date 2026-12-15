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
   open(14);
   const snap=(p,op={},base={x:0,y:0})=>snapPosition(p,base,p,'moveFn',op);
   for(const scale of [.52,1,4.5]){
    S.view.z=scale;redraw();clearSnap();
    let q=snap(pos(0,0,4,-4));ok(q.kind==='origin');near(q.x,0);near(q.y,0);
    q=snap(pos(1.48,0,0,5));ok(q.kind==='axisX');near(q.y,0);
    q=snap(pos(0,1.46,5,0));ok(q.kind==='axisY');near(q.x,0);
    const d=Math.min(G.u*.12,3);
    q=snap(pos(-2,1,d,d));near(q.x,-2);near(q.y,1);ok(q.kind==='integerXY');
    q=snap(pos(-2,1,d*1.51,d*1.51));near(q.x,-2);near(q.y,1);
    q=snap(pos(-2,1,10,10));ok(q.x!==-2&&q.y!==1);
    q=snap({...pos(2,2,1,1),alt:true});ok(!q.planar&&q.x!==2);
    const line={k:1,c:.2},touch=pos(.44,.64,2,2);
    q=snap(touch,{lines:[line]});near(q.y-q.x,.2);ok(q.kind==='guide');
    q=snap(pos(.41,.6,0,-1),{lines:[line,{k:-1,c:1}]});near(q.x,.4);near(q.y,.6);ok(q.kind==='guideCross');
    q=snap(pos(.58,1.48,1,0),{lines:[{vertical:true,c:.58}]});near(q.x,.58);
    q=snap(pos(.88,1.08,1,0),{lines:[line],axis:'x'},{x:.42,y:1.08});near(q.x,.88);near(q.y,1.08);
    q=snap(pos(2,4,1,1),{axis:[3,6]});near(q.x,2);near(q.y,4);
    q=snap(pos(-.42,.7,2,-2),{points:[{x:-.42,y:.7,kind:'focus'}]});near(q.x,-.42);near(q.y,.7)
   }
   prefs.snap=false;ok(!snap(pos(0,0,1,-1)).planar);prefs.snap=true;
   S.view.z=.04;redraw();clearSnap();ok(!snap(pos(13,12,.1,.1)).planar,'Dense grid should not stick');
   function move(key,x,y,dx=1,dy=-2,extra={}){
    const start=handles.find(h=>h.key===key);ok(start,'Missing '+key);
    const d=pages.plot.down(start);ok(d?.key===key,'Wrong handle at '+key+' '+d?.key);
    d.start=d.prev=start;d.moved=true;drag=d;
    const p={...pos(x,y,dx,dy),...extra};pages.plot.drag(d,p);drag=null;redraw();
    return d
   }
   gotoPlane('plot',{curves:[{raw:'x-1',color:colors[0]},{raw:'x^2',color:colors[1]}]});
   S.selected=0;actions.tool('adjust');redraw();
   move('slope',2,3,0,-3);near(compiled.curves[0].fn(2),3);ok(extraSnap()==='guideTangent');
   move('slope',2,3,0,-3,{alt:true});ok(abs(compiled.curves[0].fn(2)-3)>.01);
   function extraSnap(){return extra.snap?.point.kind}
   gotoPlane('plot',{curves:[{raw:'x^2+1',color:colors[0]},{raw:'x+.2',color:colors[1]}]});
   S.selected=0;actions.tool('adjust');redraw();
   move('moveFn',.45,.65,2,1);ok(extraSnap()==='guide');
   near(compiled.curves[0].fn(.45+.5/G.u),.65+.5/G.u,1e-4);
   gotoPlane('implicit',{raw:'x-1',level:0});actions.tool('adjust');redraw();
   const fixed=move('impLine1',2,1).fixed;
   near(compiled.field(2,1),0);near(compiled.field(fixed.x,fixed.y),0);
   ok(normalizedConicTex(compiled.model).includes('y'),'Show the changed slope for an initially vertical line');
   open(24);S.lines=[{kind:'line',vertical:false,k:0,c:2,color:colors[3],ends:[{x:-3,y:2},{x:3,y:2}]}];
   S.tune.cx=S.tune.cy=0;S.tune.radius=2;
   actions.tool('line');redraw();
   const d=move('guide:0:1',3,2,0,-4);ok(d.targets.length===2,'Two tangents through exterior point');
   near(S.lines[0].k,0);near(S.lines[0].c,2);near(S.lines[0].ends[1].x,3);
   ok(extraSnap()==='guideTangent');
   const stored=JSON.parse(JSON.stringify(pack()));validateProject(stored);
   stored.current.lines[0].ends[1].y=8;
   let accepted=false;try{validateProject(stored);accepted=true}catch{}
   ok(!accepted,'Off-line control point should not import');
   open(18);const center=locusLandmarks().find(q=>q.kind==='circleCenter');
   ok(!center.onCurve&&!center.times.length);ok(!locusSnap(pos(2,0),{onlyCurve:true}));
   near(locusTimeStop(PI/2+.005,250,{},'t'),PI/2);
   near(locusTimeStop(PI/2+.005,250,{alt:true},'t'),PI/2+.005);
   S.poleX=S.poleY=1;S.tune.dx=PI/5;redraw();
   const pole=locusLandmarks().find(q=>q.kinds.has('polePoint'));
   ok(pole.onCurve&&pole.times.length===2);
   for(const q of pole.times)near(compiled.at(q.t).r,0);
   gotoPlane('implicit',{raw:'y-abs(x)',level:0});redraw();
   const corner=locusLandmarks().find(q=>q.kinds.has('corner'));
   ok(corner&&!corner.kinds.has('tangent')&&!locTangent(corner),'No false tangent at |x|');
   gotoPlane('implicit',{raw:'y-abs(x)^2',level:0});redraw();
   ok(!locusLandmarks().some(q=>q.kinds.has('corner')),'Squaring a kink may make it differentiable');
   open(14);S.t0=0;S.t1=PI/3;S.t=.1;redraw();
   ok(!locusLandmarks().some(p=>p.kind==='vertex'&&p.x<0),'Untraced vertex');
   ok(locusLandmarks().some(p=>p.kinds.has('finish')&&abs(p.x-2)<1e-6));
   open(17);ok(!locusLandmarks().some(p=>p.kind==='self'));
   for(const [x,y] of [[0,1],[0,-1],[1,0],[-1,0]]){
    const pts=locusLandmarks().filter(p=>locDist({x,y},p)<.001);ok(pts.length===1);
    near(pts[0].x,x);near(pts[0].y,y)
   }
   for(const [raw,kind,x,y] of [['y-sqrt(x-1)-2','edge',1,2],['y-abs(x+2)','corner',-2,0],['y-sqrt(4-x^2)','edge',2,0],['x^2-y^2','self',0,0]]){
    gotoPlane('implicit',{raw,level:0});redraw();
    ok(locusLandmarks().some(p=>p.kind===kind&&locDist({x,y},p)<1e-5),raw)
   }
   return tests
  });
  await p.waitForTimeout(100);assert.deepEqual(errors,[]);console.log('placement17',count,'offline assertions OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
