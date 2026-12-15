'use strict';
// One side of a punctured neighbourhood. v is a limit, s is the eventual sign
// on the *open* side. s = 0 means identically zero there; null means unknown.
// A function may be smooth even when its limit is unknown (e.g. sin(1/x)).
function lhLimits(at,dir){
 const {derivative,same,simplify,graph,rational,halfTurns}=lhAlgebra;
 const memo=new Map(),busy=new Set(),infinite=!finite(at.value);
 let budget=1600;
 const unknown=()=>({v:NaN,s:null}),bad=issue=>({...unknown(),issue});
 const domain=()=>bad('domain'),unsure=()=>bad('uncertain');
 const zero=()=>({v:0,k:0,s:0});
 const infinity=s=>({v:s*Infinity,s});
 const huge=a=>abs(a.v)===Infinity;
 // r represents c R^p (log R)^q, with R = |x| or 1/|x-a| tending to infinity.
 // Only combine known leading terms. Never infer a zero from near cancellation.
 const rate=(p,c,q=0)=>finite(p)&&finite(q)&&finite(c)&&c!==0?{p,c,q}:undefined;
 function leading(r){
  if(!r)return unknown();
  const {p,c,q}=r,order=p||q;
  if(!order)return constantValue(c);
  const s=Math.sign(c);
  return {...(order<0?{v:0,k:0,s}:infinity(s)),r}
 }
 function constantValue(k){
  if(k===0)return zero();
  const v=graph(k)(0);
  // e.g. exp(-1000) rounding to zero or an overflow is not a proof.
  if(!finite(v)||v===0)return unknown();
  return {v,s:Math.sign(v),k,r:rate(0,v)}
 }
 const finiteOp=(op,a,b)=>constantValue(simplify(op,a.k,b?.k));
 const bounded=a=>finite(a.v)||a.bounded;
 function wave(low,high){
  if(!finite(low+high))return unknown();
  const lo=Math.min(low,high),hi=Math.max(low,high);
  return {...unknown(),bounded:true,lo,hi,s:lo>0?1:hi<0?-1:null,zeros:lo<=0&&hi>=0}
 }
 function negate(a){
  if(a.lo!==undefined)return wave(-a.hi,-a.lo);
  if(a.issue)return a;
  return {...a,v:-a.v,s:a.s===null?null:-a.s,k:finite(a.v)?simplify('neg',a.k):undefined,r:a.r&&{...a.r,c:-a.r.c}}
 }
 function sum(a,b,sign,ta,tb){
  if(finite(a.v)&&finite(b.v)){
   const v=finiteOp(sign===1?'+':'-',a,b);
   if(v.v===0&&(dependsOn(ta,'x')||dependsOn(tb,'x'))){
    if(sign===-1&&same(ta,tb)||a.s===0&&b.s===0)return zero();
    if(a.s===0)return sign===1?b:negate(b);
    if(b.s===0)return a;
    if(a.v===0&&b.v===0){
     if(a.r&&b.r){
      const c=a.r.p-b.r.p||a.r.q-b.r.q;
      if(c)return c>0?a:sign===1?b:negate(b);
      if(a.s===sign*b.s)return leading(rate(a.r.p,a.r.c+sign*b.r.c,a.r.q))
     }
     if(a.s!==null&&a.s===sign*b.s)return {...v,s:a.s}
    }
    return {...v,s:null}
   }
   return v
  }
  if(sign===-1&&same(ta,tb))return zero();
  if(sign===-1)b=negate(b);
  if(huge(a)&&bounded(b))return a;
  if(huge(b)&&bounded(a))return b;
  if(huge(a)&&huge(b)){
   if(a.r&&b.r){
    const c=a.r.p-b.r.p||a.r.q-b.r.q;
    if(c)return c>0?a:b;
    if(a.s===b.s)return leading(rate(a.r.p,a.r.c+b.r.c,a.r.q))
   }
   if(a.s===b.s)return infinity(a.s)
  }
  if(a.lo!==undefined&&finite(b.v)&&!dependsOn(tb,'x'))return wave(a.lo+b.v,a.hi+b.v);
  if(b.lo!==undefined&&finite(a.v)&&!dependsOn(ta,'x'))return wave(b.lo+a.v,b.hi+a.v);
  return {...unknown(),bounded:bounded(a)&&bounded(b)}
 }
 function times(a,b,divide,ta,tb){
  if(divide){
   if(b.s===0||b.zeros)return domain();
   if(b.s===null)return unsure()
  }
  if(a.s===0||!divide&&b.s===0)return zero();
  if(divide&&same(ta,tb))return constantValue(1);
  if(finite(a.v)&&finite(b.v)&&a.v!==0&&b.v!==0)return finiteOp(divide?'/':'*',a,b);
  const s=a.s!==null&&b.s!==null?a.s*b.s:null;
  if(a.r&&b.r){
   const u=divide?-1:1;
   const r=rate(a.r.p+u*b.r.p,divide?a.r.c/b.r.c:a.r.c*b.r.c,a.r.q+u*b.r.q);
   if(r)return leading(r)
  }
  if(divide){
   if(huge(b)&&bounded(a)||a.v===0&&finite(b.v)&&b.v!==0)return {v:0,k:0,s};
   if(s&&(b.v===0&&(huge(a)||a.v)||huge(a)&&finite(b.v)))return infinity(s)
  }else{
   if(a.v===0&&bounded(b)||b.v===0&&bounded(a))return {v:0,k:0,s};
   if(s&&(huge(a)&&(huge(b)||b.v)||huge(b)&&a.v))return infinity(s);
   if(b.lo!==undefined&&finite(a.v)&&!dependsOn(ta,'x'))return wave(b.lo*a.v,b.hi*a.v)
  }
  if(a.lo!==undefined&&finite(b.v)&&b.v!==0&&!dependsOn(tb,'x')){
   const z=divide?1/b.v:b.v;return wave(a.lo*z,a.hi*z)
  }
  return {...unknown(),s}
 }
 // If h → 0 and h' has strict sign, monotonicity determines h's sign.
 // Use a finite budget so uncertain or rapidly growing trees stay interactive.
 function signOf(t,a){
  if(a.issue||a.s!==null||a.v!==0||busy.has(t)||busy.size>=7||budget<=0)return a;
  busy.add(t);
  const dt=derivative(t);
  if(dt!==null){
   const d=signOf(dt,visit(dt));
   if(!d.issue&&d.s!==null){
    a.s=d.s*(infinite?-dir:dir);
    if(!infinite&&finite(d.v)&&d.v)a.r=rate(-1,d.v*dir);
    // Integrate a known local leading term over a shrinking interval.
    else if(!infinite&&d.r?.p<0&&!d.r.q)a.r=rate(d.r.p-1,d.r.c*dir/(1-d.r.p))
   }
  }
  busy.delete(t);
  return a
 }
 function power(a,b,u,v,kind){
  if(dependsOn(v,'x')){
   if(a.s!==1)return a.s===null||a.s===0?unsure():domain();
   if(finite(a.v)&&a.v>0&&finite(b.v))return finiteOp('^',a,b);
   const log=['ln',u];
   const h=times(b,signOf(log,visit(log)),false,v,log);
   if(h.issue)return h;
   return exponential(h)
  }
  if(!finite(b.v))return unsure();
  const z=b.v,n=Number.isSafeInteger(z),q=rational(b.k);
  const odd=kind==='cbrt'||q&&q[1]%2===1&&isOp(v,'/')&&Number.isSafeInteger(v[1])&&Number.isSafeInteger(v[2])&&v[2]%2;
  if(z===0)return a.s===0?unsure():constantValue(1);
  if(a.s===null&&(!n&&!odd||z<0))return unsure();
  if(a.s===-1&&!n&&!odd)return domain();
  if(a.s===0)return z<0?domain():zero();
  const s=a.s===null?null:n&&z%2===0||odd&&q[0]%2===0?1:a.s;
  if(finite(a.v)&&a.v!==0)return kind==='^'?finiteOp('^',a,b):finiteOp(kind,a);
  if(a.r){
   const r=rate(a.r.p*z,s*abs(a.r.c)**z,a.r.q*z);
   if(r)return leading(r)
  }
  if(a.v===0||huge(a)){
   if(a.v===0?z>0:z<0)return {v:0,k:0,s};
   if(s)return infinity(s)
  }
  return {...unknown(),s,bounded:z>0&&bounded(a)}
 }
 function logOf(a){
  if(a.s===null)return unsure();
  if(a.s!==1)return domain();
  if(a.v===0||huge(a)){
   if(a.r?.p)return leading(rate(0,a.r.p,1));
   return infinity(a.v===0?-1:1)
  }
  if(finite(a.v))return finiteOp('ln',a);
  return unknown()
 }
 function exponential(a){
  if(huge(a))return a.s===1?infinity(1):{v:0,k:0,s:1};
  if(finite(a.v))return finiteOp('exp',a);
  return {...unknown(),s:1,bounded:bounded(a)}
 }

 function trig(op,a){
  if(huge(a))return wave(-1,1);
  if(!finite(a.v))return {...unknown(),bounded:true};
  const k=halfTurns(a.k);
  const v=finiteOp(op,a);
  if(k===undefined&&abs(a.v)>1&&abs(v.v)<=2*Number.EPSILON*abs(a.v))return unknown();
  if(v.v===0&&k!==undefined){
   const orientation=(k%4+4)%4;
   const m=op==='sin'?(orientation===0?1:-1):orientation===1?-1:1;
   if(a.v===0)return m===1?a:negate(a);
   return {...v,s:null}
  }
  return v
 }
 function evaluate(t){
  if(t==='x'){
   if(infinite)return leading(rate(1,dir));
   return at.value===0?leading(rate(-1,dir)):constantValue(at.tree)
  }
  if(!Array.isArray(t))return constantValue(t);
  const [op,u,v]=t;
  let a=visit(u),b=v===undefined?null:visit(v);
  if(a.issue||b?.issue)return a.issue?a:b;
  switch(op){
   case 'neg':return negate(a);
   case '+':case '-':return sum(a,b,op==='+'?1:-1,u,v);
   case '/':case '*':
    if(op==='/'&&a.v===0&&b.v===0)signOf(u,a);
    return times(a,op==='/'?signOf(v,b):b,op==='/',u,v);
   case 'sqrt':case 'cbrt':case '^':{
    const p=op==='sqrt'?['/',1,2]:op==='cbrt'?['/',1,3]:v;
    if(!b)b=constantValue(p);
    if(a.v===0||!Number.isInteger(b.v)||b.v<0||dependsOn(p,'x'))signOf(u,a);
    return power(a,b,u,p,op)
   }
   case 'ln':{
    if(a.v===1&&isOp(u,'+','-')){
     const diff=u[1]===1?visit(u[2]):u[2]===1&&u[0]==='+'?visit(u[1]):null;
     if(diff?.v===0)return u[0]==='-'?negate(diff):{...diff}
    }
    return logOf(signOf(u,a))
   }
   case 'exp':return exponential(a);
   case 'abs':case 'sign':{
    const {s}=signOf(u,a);
    if(s===null)return unsure();
    if(op==='sign')return constantValue(s);
    return s===-1?negate(a):a
   }
   case 'sin':case 'cos':return trig(op,a);
   case 'tan':case 'cot':case 'sec':case 'csc':{
    const sine=op==='cot'||op==='csc',d=[sine?'sin':'cos',u],n=op==='sec'||op==='csc'?1:[sine?'cos':'sin',u];
    return times(visit(n),signOf(d,visit(d)),true,n,d)
   }
   case 'sinh':case 'cosh':case 'tanh':
    if(huge(a))return op==='tanh'?constantValue(a.s):infinity(op==='cosh'?1:a.s);
    if(a.v===0&&op!=='cosh')return a;
    return finite(a.v)?finiteOp(op,a):unknown();
   case 'atan':
    if(huge(a))return constantValue(['/',a.s===1?'pi':['neg','pi'],2]);
    if(a.v===0)return a;
    return finite(a.v)?finiteOp(op,a):{...unknown(),bounded:true};
   case 'asin':case 'acos':{
    if(abs(a.v)>1)return domain();
    if(!finite(a.v))return unsure();
    if(abs(a.v)===1){
     const edge=['-',u,a.v],s=signOf(edge,visit(edge)).s;
     if(s===null)return unsure();
     if(s===a.v)return domain()
    }
    if(op==='asin'&&a.v===0)return a;
    return finiteOp(op,a)
   }
   default:return unsure()
  }
 }
 function visit(t){
  if(memo.has(t))return memo.get(t);
  if(--budget<0)return unsure();
  let a=evaluate(t);
  // A zero by substitution is different from the zero function.
  if(a.v===0&&a.s===0&&Array.isArray(t)&&dependsOn(t,'x')&&
     !(isOp(t,'-')&&same(t[1],t[2])))a={...a,s:null};
  memo.set(t,a);return a
 }
 return {limit:visit,sign:t=>signOf(t,visit(t))}
}
