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
   function plot(analysis,...raw){
    gotoPlane('plot',{curves:raw.map((s,i)=>({raw:s,color:colors[i]})),analysis});
    redraw();return cache.features
   }
   function read(q,text){
    ok(q,'Missing '+text);
    const u=schoolNumbers.pair(q);
    ok(u,pointCanvas(q)+' did not produce '+text);
    near(schoolNumbers.value(u.x),q.x);near(schoolNumbers.value(u.y),q.y);
    ok(pointCanvas(q)===text,pointCanvas(q)+' ≠ '+text);
    ok(pointReading(q).includes('≈'),'Decimal missing')
   }
   const root=plot('root','x^2-2');
   read(root[0],'(−√2, 0)');read(root[1],'(√2, 0)');
   ok(document.querySelector('#readout .exact-pair small'),'Visible approximate pair missing');
   prefs.exact=false;redraw();ok(!schoolNumbers.pair(root[1])&&!document.querySelector('#readout .exact-pair'));
   prefs.exact=true;drag={moved:true};ok(!schoolNumbers.pair(root[1]));drag=null;
   read(plot('root','x^3-2*x').at(-1),'(√2, 0)');
   read(plot('root','(2*x-1)^2-3')[0],'((1−√3)/2, 0)');
   read(plot('root','(x-2)^2-12')[0],'(2−2√3, 0)');
   read(plot('root','x^2/3-x+1/3')[1],'((3+√5)/2, 0)');
   read(plot('root','3*x-1')[0],'(1/3, 0)');
   read(plot('root','x-sqrt(8)/2')[0],'(√2, 0)');
   read(plot('root','x^4-4')[0],'(−√2, 0)');
   read(plot('peak','x+2/x').find(q=>q.x>0),'(√2, 2√2)');
   read(plot('cross','x+1/x','3').find(q=>q.x<1),'((3−√5)/2, 3)');
   read(plot('cross','x^2','x+1').find(q=>q.x>0),'((1+√5)/2, (3+√5)/2)');
   for(const raw of ['x-1.4142135623730951','x-1.4142136','exp(x)-2','sin(x)-.5','x^5-2']){
    const result=plot('root',raw);ok(result.length>0,'No numerical roots '+raw);
    ok(result.every(q=>!schoolNumbers.pair(q)),'Invented an exact form '+raw)
   }
   plot('root','(x^2-2)/(x^2-2)');ok(!schoolNumbers.pair({x:Math.SQRT2,y:0}));
   plot('none','x^2-2');ok(!schoolNumbers.pair({x:1.414214,y:0}));
   open(14);
   read(locusLandmarks().find(q=>q.kind==='focus'&&q.x>0),'(2√3, 0)');
   for(const [k,s] of [[.25,'(2√2, √2)'],[1/6,'(2√3, 1)'],[.75,'(−2√2, √2)']]){
     actions.angleAt(k);redraw();const q=locAt(S.t);read(q,s);
     ok(document.querySelector('#livePoint .exact-pair annotation')?.textContent.includes('sqrt'))
   }
   S.t=Math.PI/4+1e-5;redraw();ok(!schoolNumbers.pair(locAt(S.t)));
   open(24);
   read(locusLandmarks().find(q=>q.x>1&&q.kind==='axisX'),'(1+2√2, 0)');
   open(25);
   read(locusLandmarks().find(q=>q.kind==='focus'&&q.x>0),'(√7, 0)');
   openModule('geo',0);S.h=S.k=S.c=0;S.m=.5;redraw();
   ok(cache.features.some(q=>schoolNumbers.pair(q)),'Geometry exact points missing');
   const old=pointCanvas(cache.features[0]);
   switchLanguage();redraw();ok(pointCanvas(cache.features[0])===old,'Language changed the math');
   return tests
  });
  await p.waitForTimeout(100);assert.deepEqual(errors,[]);console.log('exact17',count,'offline assertions OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
