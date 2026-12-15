'use strict';
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const tab=await browser.newPage({viewport:{width:1350,height:860},offline:true});
  const bugs=[];
  tab.on('pageerror',e=>bugs.push(e.stack));tab.on('request',r=>{if(/^https?:/.test(r.url()))bugs.push(r.url())});
  await tab.goto(url);
  const boards=['circle-family','chord','angles','labels'].map(k=>require('../boards/'+k+'.json'));
  const saved=await tab.evaluate(list=>list.map(v=>{
   S=validateProject(v);render(true);
   return [gbCurrent()?.symbolic?.name||null,gbPairFor(gbShape(),gbRuler())?.length??null,gbAngle()?.angle??null]
  }),boards);
  assert.deepEqual(saved.slice(0,3),[['a',null,null],[null,8,null],[null,null,45]]);
  const [parameter,chordLength,angle]=saved[3];
  assert.ok(parameter===null&&Math.abs(chordLength-3*Math.sqrt(3))<1e-10&&angle===90);
  const total=await tab.evaluate(()=>{
   let count=0;
   function ok(test,message){if(!test)throw Error(message);count++}
   function near(a,b,s='numeric comparison',tol=2e-7){ok(Number.isFinite(a)&&Math.abs(a-b)<=tol,s+' '+a+' ≠ '+b)}
   function rejects(test){let error;try{test()}catch(e){error=e}ok(!!error,'invalid data accepted')}
   const points=(a,b,s)=>{near(a.x,b.x,s+' x');near(a.y,b.y,s+' y')};
   const checkProject=()=>validateProject({version:1,current:structuredClone(S)});
   const read=raw=>gbConvertEquation(raw);
   function board(...formulas){
    openModule('geo',0);gbClear();
    for(const s of formulas)gbInsert(typeof s==='string'?read(s):s);
    render();checkProject();return compiled.gb
   }
   for(const raw of ['x²+y²+2ax−4ay−10a=0','C：x^2+y^2+2*a*x-4*a*y-10*a=0','x^{2}+y^{2}+2ax-4ay-10a=0']){
    const [n]=board(raw);
    ok(n.symbolic?.domain.includes('a<-2')&&n.symbolic.domain.includes('a>0'),'open intervals');
    for(const a of [-6,-3,-2,-1,-.1,0,.1,1,4]){
     changeControl(n.prefix+'p.a',a);redraw();
     near(n.circleInfo.r2,5*a*(a+2));
     if(a<-2||a>0){
      near(n.conic.a**2,5*a*a+10*a);near(n.conic.h,-a);near(n.conic.k,2*a);
      ok(cache.gb.nodes.length===1,'missing circle')
     }else{
      ok(!n.conic&&cache.gb.nodes.length===0,'false curve on empty locus');
      if(a===-2||a===0)points(n.single,{x:-a,y:2*a},'degenerate point');
      else ok(!n.single,'no real points expected')
     }
    }
    checkProject()
   }
   const cases=[
    ['2x-3y+4=0','line','lineABC'],['y-2=3(x-1)','line','pointSlope'],
    ['x/3+y/2=1','line','intercepts'],['x=3','line'],['x²+y²+Dx+Ey+F=0','circle','circleDEF'],
    ['(x-2)^2+(y+1)^2=9','circle'],['x^2+y^2+2x-4y-10=0','circle','circleDEF'],
    ['\\frac{(x-1)^2}{9}+\\frac{y^2}{4}=1','ellipse'],['4x²+3xy+5y²=16','ellipse'],
    ['(y+2)^2/16-x²/4=1','hyperbola'],['(x-3)^2=-4(y+1)','parabola'],
    ['x^2+xy+y^2-8=0','ellipse','general'],['x^4+y^4=1','implicit']
   ];
   for(const [s,kind,form] of cases){
    const n=read(s);
    ok(n.kind===kind&&(!form||n.form===form),'wrong classification '+s);
    if(n.kind!=='implicit'){
     const {tree}=gbParse(s);
     if(tree){
      const fn=compileTree(tree,'xy').evalAt,{line:l,conic:o}=gbFromData(n);
      for(const t of [-1,-.35,0,.8,1]){
       const p=l?gbLineFrame(l).at(t):o.par?o.toWorld(o.a*t*t,2*o.a*t):o.hyp?o.toWorld(o.a*Math.cosh(t),o.b*Math.sinh(t)):o.toWorld(o.a*Math.cos(t),o.b*Math.sin(t));
       near(fn(p),0,s+' original equation')
      }
     }
    }
   }
   for(const s of ['','x=','x=1=2','a+b','x<y','window.alert(1)','x^2+y^2=2;3'])rejects(()=>gbParse(s));
   for(const [kind,form,v] of [
    ['circle','radius',{h:0,k:0,a:0}],['circle','circleDEF',{D:0,E:0,F:1}],
    ['circle','triple',{x1:1,y1:2,x2:2,y2:4,x3:3,y3:6}],
    ['line','through',{x1:1,y1:1,x2:1,y2:1}],['line','lineABC',{A:0,B:0,C:1}],
    ['parabola','directrix',{x1:1,y1:1,A:2,B:1,C:-3}],
    ['ellipse','foci',{x1:-3,y1:0,x2:3,y2:0,length:4}],
    ['hyperbola','foci',{x1:-3,y1:0,x2:3,y2:0,length:9}],
    ['ellipse','five',{x1:-2,y1:5,x2:2,y2:5,x3:0,y3:5,x4:0,y4:6,x5:0,y5:7}]
   ])rejects(()=>gbPack(kind,form,v));
   const c=gbPack('circle','triple',{x1:4,y1:-2,x2:-2,y2:-2,x3:1,y3:1});
   near(c.h,1);near(c.k,-2);near(c.a,3);
   for(const kind of gbInputKinds){
    const v=gbDefault(kind);
    if(kind!=='line')Object.assign(v,{h:1.25,k:-.35,angle:kind==='circle'?0:37});
    const n=gbFromData(v);
    for(const form of gbForms(kind)){
     if(form==='vertical'||form==='horizontal'){
      const line=gbFromData(gbPack(kind,form,gbArgs(n,form))).line;
      ok(line.vertical===(form==='vertical')&&line.k===0,form+' direction');near(line.c,n.line.c);continue
     }
     const data=gbPack(kind,form,gbArgs(n,form)),m=gbFromData(data);
     ok(data.kind===kind,form+' changed type to '+data.kind);
     if(m.line){near(m.line.k,n.line.k);near(m.line.c,n.line.c);continue}
     for(const curve of gbCurveSamples(n.conic)){
      for(const p of curve.pts.filter((_,i)=>i%80===0))near(m.conic.field(p.x,p.y),0,kind+' through '+form)
     }
     board(data);checkProject()
    }
   }
   const throughOrigin=gbFive({x1:0,y1:0,x2:2,y2:2,x3:4,y3:0,x4:2,y4:-2,x5:3.2,y5:1.6});
   ok(throughOrigin.kind==='circle','a five-point circle through the origin');near(throughOrigin.a,2);
   const o=(h,k,r)=>gbConic('circle',h,k,r,r);
   for(const [a,b,num,touch] of [[o(0,0,3),o(4,0,3),2,false],[o(0,0,1),o(2,0,1),1,true],
    [o(0,0,3),o(2,0,1),1,true],[o(0,0,2),o(0,0,2),0],[o(0,0,1),o(0,0,2),0],
    [gbConic('ellipse',1,-1,4,2,20),gbConic('ellipse',1,-1,4,2,110),4,false],
    [gbConic('parabola',0,0,1,1,90),gbConic('parabola',0,2,1,1,-90),2,false],
    [gbConic('hyperbola',0,0,2,1,23),o(0,0,4),4,false]]){
    const hits=gbConicPair(a,b);ok(hits.length===num,'conic intersections '+a.type+'/'+b.type+' '+JSON.stringify(hits));
    for(const p of hits){near(a.field(p.x,p.y),0);near(b.field(p.x,p.y),0);ok(p.tangent===touch,'tangent classification')}
   }
   const [u,w]=board('x^2+y^2=9','(x-4)^2+y^2=9');
   const cross=gbPairFor(u,w).hits;ok(cross.length===2,'two circles');
   for(const q of cross){near(q.x,2);near(q.y*q.y,5);ok(!!schoolNumbers.pair(q),'exact radicals for circles')}
   const [circle,line,axis]=board('x²+y²=25','y=3','x=6');
   const pair=gbPairFor(circle,line);
   near(pair.length,8);points(pair.mid,{x:0,y:3},'midpoint');
   points(pair.arcs[0],{x:0,y:5},'minor arc');points(pair.arcs[1],{x:0,y:-5},'major arc');
   near(pair.arcs[0].length+pair.arcs[1].length,10*PI);
   for(const arc of pair.arcs)ok(gbInspect({...arc,x:arc.x+3/G.u}).kinds.includes('arcMidpoint'),'snap arc');
   ok(cache.gb.cross.length===3,'line-line crossing');
   line.item.clipTo=circle.id;redraw();ok(cache.gb.cross.length===2,'clipped intersections');
   ok(gbClipped(line,{x:5,y:3})&&!gbClipped(line,{x:3,y:3}),'chord clipping');
   checkProject();
   // Inspect the text actually painted, including every combination of
   // the four independent visibility switches. Hidden results still snap.
   const [disc,secant]=board('x²+y²=9','y=1.5');
   S.board.measure={ids:[secant.id,-2],other:false};
   S.tool='pan';
   const labels=[['coords',/^[AB] \(/,2],['special',/^O \(/,1],['chordLabels',/^弦长 /,1],['angleLabels',/°$/,1]];
   const drawText=g.fillText,painted=[];
   try{
    g.fillText=function(s,...args){painted.push(String(s));return drawText.call(g,s,...args)};
    for(let mask=0;mask<16;mask++){
     labels.forEach(([key],i)=>{S.board[key]=!!(mask&(1<<i))});
     painted.length=0;redraw();
     for(const [key,pattern,num] of labels){
      const seen=painted.filter(t=>pattern.test(t)).length;
      ok(seen===(S.board[key]?num:0),'canvas labels '+key+' at mask '+mask+' saw '+seen);
     }
     const crossing=cache.gb.cross[0];
     ok(cache.gb.cross.length===2&&gbInspect(crossing)?.snapped,'hidden coordinate must still snap');
     near(gbPairFor(disc,secant).length,3*Math.sqrt(3));near(gbAngle().angle,90)
    }
   }finally{g.fillText=drawText}
   const length=(curve,line)=>{
    const [c,l]=board(curve,line);
    return schoolNumbers.chord(gbPairFor(c,l))
   };
   ok(length('x²+y²=9','y=1.5')==='3√3','exact horizontal chord');
   ok(document.querySelector('.gb-chord strong')?.textContent.includes('3√3')&&
      document.getElementById('readout').textContent.includes('3√3 ≈'),'exact reading and approximation');
   prefs.exact=false;redraw();
   ok(!schoolNumbers.chord(gbPairFor(gbShape(),gbRuler()))&&!document.querySelector('.gb-chord strong').textContent.includes('√'),'decimal only');
   prefs.exact=true;redraw();
   ok(length('x²+y²=9','x=-1.5')==='3√3','exact vertical chord');
   ok(length('x²+y²=9','y=x+1')==='√34','exact oblique chord');
   ok(length('x²/25+y²/9=1','y=1')==='20√2/3','exact ellipse chord');
   ok(!length('x²+y²=9','y=1.50000000002'),'nearby decimal must not acquire a radical');
   const [e,f]=board('x²/25+y²/9=1','y=1');
   ok(!gbPairFor(e,f).arcs,'ellipse has no circle-only mid-arcs');
   const [j,k]=board('y=-x','x=2');
   S.board.measure={ids:[j.id,k.id],other:false};redraw();near(gbAngle().angle,45);near(gbInclination(j),135);
   for(const id of [-1,-2]){S.board.measure.ids=[j.id,id];near(gbAngle().angle,45);S.board.measure.other=true;near(gbAngle().angle,135);S.board.measure.other=false}
   S.board.measure.ids=[k.id,-1];near(gbAngle().angle,90);S.board.measure.ids=[k.id,-2];near(gbAngle().angle,0);
   checkProject();
   const state=board('x²+y²=9','y=1');
   const before=JSON.stringify(S);gbCircle(state[0].id);
   for(const mode of Object.keys(gbLessonTitles)){
    gbLessonMode(mode);checkProject();
    for(const p of [-154,-62,36,137]){
     Object.assign(S.board.lesson,{a:160,b:20,p});redraw();
     const d=cache.lesson,{O,A,B,P}=d;
     if(mode==='bisect'){near(locDist(A,d.M),locDist(B,d.M));near(locDist(A,d.D),locDist(B,d.D));near(locDist(A,d.E),locDist(B,d.E))}
     if(mode==='diameter')near(d.theta,PI/2);
     if(mode==='angle')near(2*d.theta,abs(d.intercepted));
     if(mode==='equal')near(locDist(A,B),locDist(d.C,d.D));
     if(mode==='outside'){near(locDist(A,P),locDist(B,P));near((P.x-A.x)*(O.x-A.x)+(P.y-A.y)*(O.y-A.y),0)}
     if(mode==='tangent')ok(gbCut(d.o,gbTangentAt(d)).tangent,'radius normal')
    }
   }
   gbEndLesson();ok(JSON.stringify(S)===before,'return to unmodified board');
   const [root]=board('y=sqrt(x-1)','x=2');ok(cache.gb.points.some(p=>p.kinds.includes('edge')&&abs(p.x-1)<1e-6),'root endpoint');ok(cache.gb.cross.some(p=>abs(p.y-1)<1e-6),'implicit intersection');
   const [heart]=board('(x^2+y^2-1)^3=x^2*y^3','x=0');
   ok(cache.gb.points.some(p=>p.kinds.includes('singular')),'singular point');
   for(const mut of [s=>s.board.items[0].color='red',s=>s.board.items[1].id=s.board.items[0].id,
     s=>s.board.measure={ids:[-4],other:false},s=>s.board.lesson={mode:'unknown'},s=>s.board.items[0].raw='bad()']){
    const v=structuredClone(S);mut(v);rejects(()=>validateProject({version:1,current:v}))
   }
   return count
  });
  assert.deepEqual(bugs,[]);console.log('Geometry board — '+total+' offline mathematical and project assertions passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
