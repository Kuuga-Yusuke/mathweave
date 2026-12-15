'use strict';
// Persist only the problem and the step number. On load, replay the checked
// transitions instead of trusting an imported verdict, function or derivative.
const lhStudy=(()=>{
 const {parse,tex,graph,derivative,fingerprint,same}=lhAlgebra;
 const sides=['both','left','right'],maxSteps=32;
 const numeric=v=>!Number.isNaN(v);
 function target(raw,side){
  if(typeof raw!=='string'||raw.length>100||!sides.includes(side))throw Error('target');
  let s=raw.trim().replace(/[−–—⁻]/g,'-').replace(/⁺/g,'+').replace(/^\s*(?:x\s*(?:→|->|\\to))\s*/i,'');
  if(/^[+-]?\s*(?:∞|\\?infty|inf(?:inity)?|oo|无穷(?:大)?)$/i.test(s)){
   const d=s.startsWith('-')?-1:1;
   return {value:d*Infinity,raw:d>0?'+∞':'−∞',side:'both',dirs:[d],tex:(d>0?'+':'-')+'\\infty'}
  }
  const suffix=s.match(/(?:\^\s*)?\{?\s*([+-])\s*\}?$/);
  if(suffix){side=suffix[1]==='+'?'right':'left';s=s.slice(0,suffix.index).trim()}
  const t=parse(s,true),v=lhLimits({value:0,tree:0},1).limit(t);
  if(v.issue||!finite(v.v))throw Error('target');
  if(abs(v.v)>1e6)throw Error('magnitude');
  const dirs=side==='both'?[-1,1]:[side==='left'?-1:1];
  return {value:v.v,tree:v.k,raw:s,side,dirs,tex:side==='both'?tex(t):'{'+tex(t)+'}^{'+(side==='left'?'-':'+')+'}'}
 }
 function pair(f,g){
  return {f,g,F:graph(f),G:graph(g),scaled:lhAlgebra.scaledQuotient(f,g),tex:'\\frac{'+tex(f)+'}{'+tex(g)+'}'}
 }
 function classify(at,d,row){
  const {f,g}=row,h=lhLimits(at,d);
  const a=h.limit(f),b=h.sign(g);
  const base={d,a,b,form:a.v===0&&b.v===0?'zero':
   abs(a.v)===Infinity&&abs(b.v)===Infinity?'infinite':null};
  function end(code,extra={}){return {...base,code,...extra}}
  if(a.issue||b.issue)return end([a.issue,b.issue].includes('domain')?'domain':'unknown');
  if(b.s===0||b.zeros)return end('denominator');
  if(!base.form){
   const q=h.limit(['/',f,g]);
   if(numeric(q.v)&&!q.issue)return end('direct',{q});
   if(a.lo!==undefined||b.lo!==undefined||q.lo!==undefined)return end('oscillation');
   if(numeric(a.v)&&numeric(b.v)||finite(a.v)&&a.v!==0||finite(b.v)&&b.v!==0)return end('other');
   return end('unknown')
  }
  if(!Object.hasOwn(row,'df')){row.df=derivative(f);row.dg=derivative(g)}
  if(row.df===null||row.dg===null)return end('complex');
  const dg=h.sign(row.dg);
  if(dg.issue||h.limit(row.df).issue)return end('unknown',{dg});
  if(dg.s===0||dg.zeros)return end('stationary',{dg});
  if(dg.s===null||b.s===null)return end('unsureSlope',{dg});
  return end('ready',{dg,q:h.limit(['/',f,g])})
 }
 function inspect(row,at,n){
  const info=row.info=at.dirs.map(d=>classify(at,d,row));
  const reason=['domain','denominator','stationary','unsureSlope','unknown','complex','oscillation','other']
   .map(code=>info.find(a=>a.code===code)).find(Boolean);
  row.code=reason?.code||'mixed';
  if(info.every(a=>a.code==='ready'))row.code=n<maxSteps?'ready':'cap';
  if(info.every(a=>a.code==='direct')){
   const q=info[0].q;
   if(info.every(a=>a.q.v===q.v&&(!finite(q.v)||same(q.k,a.q.k)))){
    row.code='direct';row.result=q
   }else if(info.some(a=>a.q.v!==q.v))row.code='split';
   else row.code='unknown'
  }
  return row
 }
 function endpoint(tree,at){
  if(!finite(at.value))return NaN;
  const v=lhLimits({value:0,tree:0},1).limit(swapSymbols(tree,{x:at.tree}));
  return finite(v.v)&&!v.issue?v.v:NaN
 }
 function build(form){
  const field=(key,fn)=>{
   try{return fn()}catch(e){throw Object.assign(Error(e.message),{field:key})}
  };
  const at=field('lhAt',()=>target(form.lhAt,form.lhSide));
  const f=field('lhNum',()=>parse(form.lhNum)),g=field('lhDen',()=>parse(form.lhDen));
  const rows=[],seen=new Map();
  // A genuine repeated pair permits stepping indefinitely with bounded memory.
  // Proportional pairs also trigger a hint, but retain their actual coefficients.
  let repeat=null;
  function step(n){
   if(!Number.isSafeInteger(n)||n<0)throw Error('step');
   while(rows.length<=n&&!repeat){
    const i=rows.length,prev=rows[i-1];
    if(i&&prev.code!=='ready')throw Error('blocked');
    const row=pair(i?prev.df:f,i?prev.dg:g);
    row.f0=endpoint(row.f,at);row.g0=endpoint(row.g,at);
    inspect(row,at,i);
    if(row.code==='ready'||row.code==='cap'){
     const sig=fingerprint(row.f,row.g),first=seen.get(sig);
     if(first!==undefined){
      const other=rows[first],exact=same(row.f,other.f)&&same(row.g,other.g);
      row.cycle={first,period:i-first,exact};
      if(exact){repeat=row.cycle;row.code='ready'}else seen.set(sig,i)
     }else seen.set(sig,i)
    }
    rows.push(row)
   }
   if(n<rows.length)return rows[n];
   const {first,period}=repeat;
   return {...rows[first+(n-first)%period],cycle:repeat}
  }
  step(0);
  return {at,step}
 }
 return {build,target,maxSteps}
})();
