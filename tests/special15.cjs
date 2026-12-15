'use strict';
const {chromium}=require('playwright-core'),{pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true}),errors=[],external=[];
 const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
 try{
 const p=await b.newPage({viewport:{width:1366,height:820},offline:true});
 p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(r.url().startsWith('http'))external.push(r.url())});
 await p.goto(url);
 const result=await p.evaluate(()=>{
 let fails=[],count=0;
 function check(a,...msg){count++;if(!a)fails.push(msg)}
 const near=(a,b,d=1e-7)=>finite(a)&&abs(a-b)<=d*Math.max(1,abs(b));
 const samples=[
 ['-x, x<0\nx^2, 0≤x<2\n3, x≥2',[2,1,0,1,3]],
 ['x<0: -x; x=0: 1; x>0: x+2',[2,1,1,3,4]],
 ['f(x)=\\begin{cases}x^2 & x\\leq 0 \\\\ x+1, & x>0 \\end{cases}',[4,1,0,2,3]],
 ['f(x)=\\left\\{\\begin{array}{ll}x^2,& x<0\\\\ -x,& x\\geq 0\\end{array}\\right.',[4,1,0,-1,-2]],
 ['piecewise(x<0,-x,x<2,x^2,1)',[2,1,0,1,1]],
 ['piecewise(x^2,x<0,1)',[4,1,1,1,1]],
 ['-x, x∈(-∞,0);x+1,x∈[0,2)',[2,1,1,2,null]],
 ['if(0<x<2,x,3)',[3,3,3,1,3]],
 ['-x, x<0; x^2,x>0',[2,1,null,1,4]],
 ['max(2,x)',[2,2,2,2,2]],
 ['if(x<0,-1,1)',[-1,-1,1,1,1]],
 ['-x, x<0;x^2, 否则',[2,1,0,1,4]],
 ['x²，-1≤x≤1；3，其他',[3,1,0,1,3]],
 ['x^2, x>=0 && x<1;1,else',[1,1,0,1,1]],
 ['x^2, x!=0;1,x=0',[4,1,1,1,4]],
 ['sqrt(-x), x<0; sqrt(x), x>=0',[Math.SQRT2,1,0,1,Math.SQRT2]],
 ['x∈[-2,2]:x²;其他:1',[4,1,0,1,4]],
 ['x<0?-x:x^2',[2,1,0,1,4]],
 ['{x<0:-x,0<=x<2:x^2,x>=2:3}',[2,1,0,1,3]],
 ['\\left\\{x<0:-x,x\\ge 0:x^2\\right\\}',[2,1,0,1,4]],
 ['1,x<=0;2,x>=0',[1,1,1,2,2]],
 ['min(2,x),x<1;max(x,3),否则',[-2,-1,0,3,3]],
 ['y=2,x=0',[null,null,2,null,null]],
 ['1,x!=1;5,x=1',[1,1,1,5,1]]
 ];
 for(const [s,vs] of samples){
  try{
   let m=compile(s,'x'),back=compile(m.tex,'x');
   for(const fn of [m,back])vs.forEach((v,i)=>{
    const actual=fn.evalAt({x:i-2});check(v===null?Number.isNaN(actual):near(actual,v),s,i,v,actual)
   })
  }catch(e){check(false,s,e.message)}
 }
 for(const s of ['piecewise(x)','x,else;1,x>0','x, x<;1,x>=0','x,x<0;1','1,x>=;2,otherwise','x,0<=x<;0,else','x^2, x<0; 3, y>0',Array(13).fill('2,x<1').join(';')]){
  let ok=false;try{compile(s,'x')}catch{ok=true}check(ok,'must reject',s)
 }
 const build=s=>{const a=parseMath(s);return describeCurve(realNode(a),a)};
 for(const [s,x,types,y] of [
  ['x^2-1',-1,['zero'],0],['x^2-1',0,['low','lowest'],-1],['(x-.62)^2',.62,['zero','low'],0],
  ['abs(x-.3)',.3,['zero','corner','low'],0],['x^(1/3)',0,['corner','zero'],0],
  ['sin(x)',Math.PI/2,['high','highest'],1],['cos(x)',Math.PI,['low','lowest'],-1],
  ['x^3/4-2x',Math.sqrt(8/3),['low'],-4*Math.sqrt(8/3)/3],
  ['x+1/x',-1,['high'],-2],['x+1/x',1,['low'],2],['x+1/x',0,['pole'],null],
  ['1/x',0,['pole'],null],['tan(x)',Math.PI/2,['pole'],null],['ln(x)',0,['pole'],null],
  ['sqrt(x+1)',-1,['end','zero','lowest'],0],['sqrt(4-x^2)',2,['end','lowest'],0],
  ['sin(x)/x',0,['hole'],null],['(x^2-1)/(x-1)',1,['hole'],null],['x^2,x<1;3,x=1;-x,x>1',1,['jump','high'],3],
  ['sign(x)',0,['jump','zero'],0],['floor(x)',-1,['jump'],-1],['if(x<0,-1,1)',0,['jump'],1],
  ['-x,x<0;x^2,x>=0',0,['corner','low','zero'],0],['x^2,x<=0;x^3,x>0',0,['join'],0],
  ['x+1,x!=1;-1,x=1',1,['hole','low'],-1],['x,x<=2',2,['end','high','highest'],2],
  ['max(-2*x,x-1)',1/3,['corner','low'],-2/3],['sin(2x)',Math.PI/4,['high','highest'],1]
 ]){
   let f=build(s),hits=f.landmarks(-4,4),mark=hits.find(t=>near(x,t.x));
   check(mark&&types.every(k=>mark.kinds.has(k))&&(y===null?!finite(mark.y):near(y,mark.y)),s,x,types,hits.map(t=>[t.x,t.y,[...t.kinds]]));
   check(hits===f.landmarks(-4,4),s,'cache')
 }
 for(const [s,n] of [['1/x',0],['if(x<0,-1,1)',0],['x,x<0;1,x>=0',0],['x,x<0; x,x>0',0],['1, x!=.3;0,x=.3',1],['tan(x)',3],['abs(x^2-1)',2]]){
   const f=build(s),r=verifiedRoots(f,-4,4,970,f.edges(-4,4));check(r.length===n,s,'zero count',r,n)
 }
 for(const [s,a,b,v,ar] of [
  ['x,x<0;x+1,x>=0',-2,2,2,6],['x,x<=0;x+1,x>0',2,-2,-2,6],['if(x<0,-1,1)',-1,2,1,3],
  ['x^2,x<0;7,x=0;x^2,x>0',-1,1,2/3,2/3],['(x^2-1)/(x-1)',-1,2,4.5,4.5],
  ['sin(x)/x',-1,1,1.892166140734366,1.892166140734366],['sqrt(4-x^2)',-2,2,2*PI,2*PI],
  ['1, x<0;2,x>0',-1,1,3,3],['1, x<0;2,x>1',-1,2,null,null],['1/x',-1,1,null,null],
  ['tan(x)',1,2,null,null],['sqrt(x)',-1,1,null,null],['x^2,x<2',-1,2,3,3],
  ['x^2, x<1;99,x=1;2,x>1',1,3,4,4],['1/x,x!=0; 4,x=0',-1,1,null,null]
 ]){
   let f=build(s),val=integrateCurve(f,a,b),absVal=integrateCurve(f,a,b,true);
   check(v===null?Number.isNaN(val)&&Number.isNaN(absVal):near(val,v,2e-6)&&near(absVal,ar,2e-6),s,'integral',a,b,v,val,ar,absVal)
 }
 const alt=build('x^2,x<=0;x^3,x>0');
 check(near(slope(alt,0),0),'mismatched curvature');
 for(const s of ['abs(x)','x^(1/3)','-x,x<0;x^2,x>=0','1/x','sin(x)/x','if(x<0,-1,1)','sqrt(x)'])check(!finite(slope(build(s),0)),s,'undefined slope');
 for(const [s,x,n,coeff] of [
  ['sin(x)',0,5,[0,1,0,-1/6,0,1/120]],['exp(x)',0,3,[1,1,.5,1/6]],
  ['x^2,x<=0;x^3,x>0',0,1,[0,0]],['x^2,x<=0;x^3,x>0',0,2,[]],['-x,x<0;x^2,x>=0',0,1,[]],
  ['-x,x<0;x^2,x>=0',2,3,[4,4,1,0]],['-x,x<0;x^2,x>=0',-1,2,[1,-1,0]],
  ['x+1,x!=1;2,x=1',1,3,[2,1,0,0]],['x+1,x!=1;3,x=1',1,1,[]],
  ['x^2, x>0',0,0,[]],['abs(x)',0,0,[0]]
 ]){
  const f=build(s),c=taylorCoefficients(f,f.sourceAst,x,n);
  check(coeff.length===c.length&&coeff.every((n,i)=>near(n,c[i])),s,'Taylor',x,n,coeff,c)
 }
 // Exercise all 44 preset / order combinations against independent exact coefficients.
 for(const i of [9,10,11,12]){
  openModule('calc',i);
  for(let n=0;n<=10;n++){
   inputNumber('n',n);redraw();
   const c=cache.taylor;let fact=1;
   check(c.length===n+1,'order',S.raw,n,c);
   for(let j=0;j<=n;j++){
    if(j)fact*=j;
    const exact=i===9?[0,1,0,-1][j%4]/fact:i===10?1/fact:i===11?(j?(-1)**(j-1)/j:0):1;
    check(near(c[j],exact,1e-13),S.raw,j,c[j],exact)
   }
  }
 }
 for(const [raw,x,v] of [
  ['sqrt(1+x)',0,[1,.5,-.125,1/16,-5/128]],
  ['sin(x)^2+cos(x)^2',.72,[1,0,0,0,0,0]],
  ['ln(x)',2,[Math.log(2),.5,-.125,1/24,-1/64]],
  ['(1+x)^x',0,[1,0,1,-.5,5/6]],
  ['log(x,2)',1,[0,1/Math.LN2,-.5/Math.LN2,1/(3*Math.LN2)]],
  ['exp(x^2)',0,[1,0,1,0,.5,0,1/6]],
  ['atan(x)',0,[0,1,0,-1/3,0,1/5]],
  ['tan(x)',0,[0,1,0,1/3,0,2/15]],
  ['1/(1+x^2)',0,[1,0,-1,0,1,0,-1]],
  ['(x-1)^3',1,[0,0,0,1,0]],
  ['exp(x),x<0;1,x=0;exp(x),x>0',0,[1,1,.5,1/6,1/24]]
 ]){
  const f=build(raw),c=taylorCoefficients(f,f.sourceAst,x,10);
  check(c.length===11&&v.every((a,i)=>near(a,c[i],1e-12)),'composed series',raw,x,v,c)
 }
 openModule('plot',pieceIndex);inputNumber('curves.0.tune.dx',1.5);inputNumber('curves.0.tune.gain',1.5);inputNumber('curves.0.tune.dy',-.25);redraw();
 let o=compiled.curves[0],tx=compile(o.tex,'xa');
 for(const x of [-2,0,.5,1,2.5,3])check(near(o.fn(x),tx.evalAt({x,a:-1})),'round trip',o.tex,x);
 inputNumber('p.a',0);redraw();o=compiled.curves[0];
 check(o.fn.landmarks(G.left,G.right).some(v=>near(v.x,1.5)&&v.kinds.has('jump')),'parameter refresh');
 check(validateProject(pack()).index===pieceIndex,'project');
 for(const s of ['abs(x)','-x,x<0;x^2,x>=0','x^2,x<=0;x^3,x>0','(x^2-1)/(x-1)']){
  openModule('calc',0);S.deriv=true;S.raw=s;delete S.tune;render();redraw();
  let e=compiled.df.edges(-3,3)[0];
  check(s.startsWith('x^2')?!e?.split:s.startsWith('(')?e?.kind==='hole':e?.kind==='jump'&&e.open.length===2,s,'derivative endpoint',e)
 }
 openModule('calc',16);redraw();
 check($('readout').innerText.includes('左右导数不同'),'one-sided derivatives');
 for(const w of [9,10,11,12]){
  openModule('calc',w);inputNumber('n',10);redraw();
  const el=document.querySelector('.series-terms');
  check(el&&el.scrollWidth<=el.clientWidth+1&&!el.querySelector('.katex-error'),'Taylor formula wrapping',w)
 }
 return {count,fails}
 });
 console.log(JSON.stringify(result));assert.deepEqual(result.fails,[]);
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
