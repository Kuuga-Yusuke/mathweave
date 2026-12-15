'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const errors=[],page=await browser.newPage({offline:true,viewport:{width:1360,height:870}});
  page.on('pageerror',e=>errors.push(e.stack));page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await page.goto(url+'#lhopital-custom');
  await page.waitForSelector('#lhNum',{timeout:7000});
  const count=await page.evaluate(()=>{
   let checks=0;
   const ok=(v,msg)=>{if(!v)throw Error(msg);checks++};
   const close=(a,b,eps=1e-12)=>a===b||finite(a)&&finite(b)&&abs(a-b)<eps*Math.max(1,abs(a),abs(b));
   const make=(lhNum,lhDen,lhAt='0',lhSide='both')=>lhStudy.build({lhNum,lhDen,lhAt,lhSide});
   const reject=(f,label)=>{let rejected=false;try{f()}catch{rejected=true}ok(rejected,label)};
   const verify=(a,b,t,steps,answer,side)=>{
    const study=make(a,b,t,side),label=a+' / '+b+' → '+t;
    for(let i=0;i<steps;i++){
     const row=study.step(i);
     ok(row.code==='ready'&&!row.cycle,label+' should allow step '+i+' ('+row.code+')');
     const next=study.step(i+1);
     ok(row.info.every(v=>v.form&&v.dg.s),label+' denominator derivative sign');
     ok(lhAlgebra.same(row.df,next.f)&&lhAlgebra.same(row.dg,next.g),label+' differentiate separately');
     ok(!K(lhEquation(study.at,next)).includes('katex-error'),label+' invalid formula')
    }
    const last=study.step(steps);
    ok(last.code==='direct'&&close(last.result.v,answer),label+' after '+steps+' steps '+last.code+' '+last.result?.v+' vs '+answer);
    reject(()=>study.step(steps+1),label+' continued after direct evaluation')
   };
   for(const test of [
    ['sin x','x','0',1,1],['1-cos(x)','x²','0',2,.5],['x-sin x','x³','0',3,1/6],
    ['exp(x)-1-x','x^2','0',2,.5],['e^x-1','sin(x)','0',1,1],['sin(2*x)','sin(3*x)','0',1,2/3],
    ['sin(x)^2','x^2','0',2,1],['sin(x^2)','1-cos(x)','0',2,2],['1-cos(x)','x*sin(x)','0',2,.5],
    ['x^2','exp(x)-1-x','0',2,2],['tan(x)-x','x^3','0',3,1/3],
    ['atan(x)','x','0',1,1],['arcsin(x)','x','0',1,1],['cosh(x)-1','x^2','0',2,.5],
    ['\\ln(1+x)-x','x^2','0',2,-.5],['ln(x)','x-1','1',1,1],['log_2(x)','x-1','1',1,1/Math.log(2)],
    ['2^x-1','x','0',1,Math.log(2)],['sqrt(1+x)-1','x','0',1,.5],['\\sqrt{x}-1','x-1','1',1,.5],
    ['(sqrt(x)-1)^2','(x-1)^2','1',2,.25],['x^2-4','x+2','-2',1,-4],
    ['x^2-2','x-√2','√2',1,2*Math.sqrt(2)],['x^(1/3)','x','0',1,Infinity],
    ['cos x','x-π/2','π/2',1,-1],['sin(πx)','x-1','1',1,-PI],
    ['sin(x)-1/2','x-π/6','π/6',1,Math.sqrt(3)/2],['tan(x)-1','x-pi/4','pi/4',1,2],
    ['cos x-\\frac{\\sqrt{2}}{2}','x-π/4','π/4',1,-1/Math.sqrt(2)],
    ['tan(sqrt(x^2))','1','pi/2+',0,-Infinity],
    ['cos(x)-0.5','x-pi/3','pi/3',1,-Math.sqrt(3)/2],
    ['x^2','exp(x)','+∞',2,0],['ln(x)','x','\\infty',1,0],['x^2+1','x^2-1','-inf',2,1],
    ['x^3','x^2','-∞',2,-Infinity],['x^3','x^2','inf',2,Infinity],
    ['(1+1/x)^x','1','infinity',0,Math.E],['exp(x)','x','-∞',0,0],
    ['sin(x)','x','+∞',0,0],['1','x^2','0',0,Infinity],['0','x^9','0',9,0],
    ['|x|','x','0-',1,-1],['|x|','x','0⁺',1,1],['sqrt(x)','x','0',1,Infinity,'right'],
    ['x','x^2','0^-',1,-Infinity],['x','x^2','0^{+}',1,Infinity],
    ['x+1','x+3','1',0,.5],['x','1','0',0,0],['x','x+1e-13','0',0,0],
    ['0.1+0.2-0.3+x','x','0',1,1],['sin x','x','1e-13',0,1]
   ])verify(...test);
   for(let i=1;i<=12;i++){
    const p='(x-2)^'+i;
    verify(p,p,'2',i,1);
    verify(p,p,'-infinity',i,1);
    verify('x^'+i,'x^'+i,'0',i,1)
   }
   for(const [a,b,t,n,code] of [
    ['sqrt(x)','x','0',0,'domain'],['ln(x)','x','0-',0,'domain'],['1/0','x','0',0,'domain'],
    ['0','0','0',0,'denominator'],['x','0*x','0',0,'denominator'],['x','x-x','0',0,'denominator'],
    ['x','x+sin(x)','inf',0,'stationary'],['x','x+sin(2*x)','inf',0,'stationary'],
    ['x','sin(x)','inf',0,'denominator'],['tan(x)','x','inf',0,'domain'],
    ['x','x+x^2*sin(1/x)','0',0,'unsureSlope'],['floor(x)','x','0',0,'unknown'],
    ['x+sin(x)','x','inf',1,'oscillation'],['x','2*x+sin(x)','inf',1,'oscillation'],
    ['abs(x)','x','0',1,'split'],['x','abs(x)','0',1,'split'],['1','x','0',0,'split'],
    ['sqrt(x^2)','x','0',1,'split'],['x^2','x*abs(x)','0',2,'split'],['x','x^2','0',1,'split'],
    ['x+1e-13','x','0',0,'split'],['x*sin(1/x)','x','0',1,'other']
   ]){
    const study=make(a,b,t),r=study.step(n);
    ok(r.code===code&&!r.result,a+' / '+b+' expected '+code+' got '+r.code);
    reject(()=>study.step(n+1),'blocked case advanced');
    if(code==='split')ok(r.info[0].q.v!==r.info[1].q.v,'different directed limits')
   }
   for(const [a,b,first,period] of [
    ['exp(x)','exp(x)',0,1],['exp(x)-exp(-x)','exp(x)+exp(-x)',0,2],
    ['e^x+1','e^x',1,1],['cosh(x)','sinh(x)',0,2],['2^x','2^x',0,1],
    ['exp(x)-exp(-x)+1','exp(x)+exp(-x)',1,2]
   ]){
    const study=make(a,b,'+∞');
    for(let i=0;i<first+period;i++)ok(!study.step(i).cycle,'premature cycle '+a);
    const r=study.step(first+period);
    ok(r.cycle?.first===first&&r.cycle.period===period&&!r.result,'cycle signature '+a);
    if(r.cycle.exact)ok(study.step(1000001).cycle.period===period,'bounded cycle replay');
    else ok(study.step(3).cycle.period===period,'shortest proportional period')
   }
   // Distinct expressions can be numerically identical at the current sample.
   const poly=make('x^2','x^2','0');
   ok(!poly.step(1).cycle&&poly.step(2).result.v===1,'variable factors cancelled too soon');
   const unbounded=make('exp(x)','exp(2x)','∞');
   for(let i=0;i<6;i++)ok(!unbounded.step(i).cycle,'proportional but different quotients');
   for(const h of [-.01,-1e-6,-1e-10,1e-10,1e-6,.01]){
    for(const [f,g,value] of [
     ['exp(x)-1-x','x^2',.5+h/6+h*h/24+h**3/120+h**4/720],
     ['1-cos(x)','x^2',.5-h*h/24+h**4/720],['cos(x)-1','x^2',-.5+h*h/24-h**4/720],
     ['sqrt(1+x)-1','x',1/(Math.sqrt(1+h)+1)],['tan(x)-x','x^3',1/3+h*h*2/15+h**4*17/315],
     ['ln(1+x)-x','x^2',abs(h)>.001?(Math.log1p(h)-h)/h**2:-.5+h/3-h*h/4],['x-sin(x)','x^3',1/6-h*h/120+h**4/5040]
    ]){
     const r=make(f,g).step(0);ok(close(lhAtSample(r,h,0).q,value,1e-10),'cancellation '+f+' at '+h);
     ok(Number.isNaN(lhAtSample(r,0,0).q),'hole replaced by limit')
    }
   }

   const large=make('exp(x)-exp(-x)','exp(x)+exp(-x)','∞');
   for(const x of [850,1000,1e5,1e7]){
    for(let i=0;i<3;i++)ok(lhAtSample(large.step(i),x,Infinity).q===1,'overflow at '+x);
    ok(lhAtSample(make('x^2','exp(x)','∞').step(0),x,Infinity).q===0,'scaled quotient')
   }
   const bad=['','x+','x^','(x','a+x','<svg>','\\href{url}{evil}','1e-400','1e400','x+'.repeat(160)+'1','sin('.repeat(29)+'x'+')'.repeat(29)];
   for(const raw of bad)reject(()=>make(raw,'x'),'unsafe or invalid numerator '+raw);
   for(const t of ['x','1/0','sqrt(-1)','1e8','','1/','∞+x'])reject(()=>make('x','x',t),'invalid target '+t);
   const s=pack().current;
   for(const patch of [{lh:'loop'},{raw:'123'},{lhNum:'a'},{lhDen:'x+'},{lhAt:'x'},
    {lhCount:3},{lhCount:-1},{lhCount:1.1},{lhCount:1e7},{lhX:1e8},{lhParts:0},{lhSide:'invalid'},
    {lhSide:'left',lhX:1},{tool:'erase'},{lhAt:null},{lhNum:['x']},{lhDen:'<img>'}]){
    reject(()=>validateProject({version:1,current:{...s,...patch}}),'bad project '+JSON.stringify(patch))
   }
   // A finite difference checks the individual derivative trees independently
   // of the directed-limit logic. No samples are used by the eligibility check.
   for(const raw of ['sin(x^2)','e^(-x)','cos(pi*x)','1/x^2','x^(1/3)','sqrt(x)+ln(x)','sin(x)/x',
    'x^x','2^x','tan(x)','cot(x)','sec(x)','csc(x)','asin(x)','acos(x)','atan(x)','cosh(x)','tanh(x)','abs(x-.5)','cbrt(x)']){
    const t=lhAlgebra.parse(raw),f=lhAlgebra.graph(t),df=lhAlgebra.graph(lhAlgebra.derivative(t));
    for(const x of [.175,.33,.6,.81]){
     const h=1e-6;
     ok(close(df(x),(f(x+h)-f(x-h))/(2*h),1e-7),'wrong derivative '+raw+' at '+x)
    }
   }
   return checks
  });
  assert.deepEqual(errors,[]);
  console.log('Custom limits, individual derivatives, domains, cycles, holes and imports:',count,'checks passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
