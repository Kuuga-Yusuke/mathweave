'use strict';
// Expressions stay in the same parser tree as the rest of MathWeave. No code from
// a project is executed. Keep the original domain when checking a new problem.
const lhAlgebra=(()=>{
 const key=JSON.stringify,same=(a,b)=>a===b||key(a)===key(b);
 const integer=Number.isSafeInteger;
 const small=t=>key(t).length<=1550;
 const num=(v,level=0)=>{
  const s=String(v).replace(/e\+?(-?\d+)/,'\\cdot10^{$1}');
  return level>=4&&v<0?'('+s+')':s
 };
 const tex=t=>toTex(t,{},0,num);
 function parse(raw,target=false){
  if(typeof raw!=='string'||raw.length>240||!raw.trim()||/[<>&"'`;:=]/.test(raw))
   throw Error('syntax');
  // Reject over/underflow in literals before the parser can turn them into 0 or ∞.
  for(const [s] of unwrapTex(raw).matchAll(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/g)){
   if(!finite(+s)||(+s===0&&/[1-9]/.test(s.split('e')[0]))||abs(+s)>1e100||
      s.split('e')[0].replace(/^0+|[.]/g,'').length>15)throw Error('number')
  }
  const tree=parseMath(raw);
  let budget=100;
  function normal(t,d=0){
   if(--budget<0||d>24)throw Error('size');
   if(!Array.isArray(t)){
    if(typeof t==='string'&&t!=='pi'&&t!=='e'&&(target||t!=='x'))throw Error('variable');
    return t
   }
   let [op,u,v]=t;
   if(t.length>3||isOp(t,'cases','if','and','fact','arg','re','im','conj'))throw Error('unsupported');
   const a=normal(u,d+1),b=v===undefined?undefined:normal(v,d+1);
   if(op==='pow')op='^';
   if(op==='log')op='ln';
   if(op==='logbase'||op==='lg')return ['/', ['ln',a],['ln',op==='lg'?10:b]];
   if(op==='neg')return negTerm(a);
   if(op==='^'&&a==='e')return ['exp',b];
   if(op==='root'&&b===2)return ['sqrt',a];
   if(op==='root'&&b===3)return ['cbrt',a];
   return b===undefined?[op,a]:[op,a,b]
  }
  const out=normal(tree);
  compileTree(out,target?'':'x');
  return out
 }
 // Small exact rationals cover constants in powers, targets and special angles.
 function frac(n,d=1){
  if(!integer(n)||!integer(d)||!d)return;
  let x=abs(n),y=abs(d);while(y){const t=x%y;x=y;y=t}
  n=n/x*Math.sign(d);d=abs(d)/x;
  return !n?0:d===1?n:['/',n,d]
 }
 function rational(a){
  if(integer(a))return [a,1];
  if(isOp(a,'/')&&integer(a[1])&&integer(a[2])&&a[2])return [a[1],a[2]];
  if(typeof a==='number'&&finite(a)){
   const [s,e=0]=String(a).split('e'),n=Number(s.replace('.','')),d=10**((s.split('.')[1]||'').length-e);
   if(integer(n)&&integer(d)&&d)return [n,d]
  }
 }
 function arithmetic(op,a,b){
  const u=rational(a),v=rational(b);if(!u||!v)return;
  const [x,y]=u,[z,w]=v;
  if(op==='*')return frac(x*z,y*w);
  if(op==='/')return frac(x*w,y*z);
  if(op==='+'||op==='-'){
   if(integer(x*w)&&integer(y*z))return frac(x*w+(op==='+'?1:-1)*y*z,y*w)
  }
  if(op==='^'&&w===1&&abs(z)<=32)return z>=0?frac(x**z,y**z):frac(y**-z,x**-z)
 }
 const neg=a=>isOp(a,'/')&&integer(a[1])&&integer(a[2])?['/',-a[1],a[2]]:negTerm(a);
 const signedNeg=a=>isMinus(a)||isOp(a,'/')&&integer(a[1])&&a[1]<0&&integer(a[2])&&a[2]>0;
 function product(a,b){
  if(a===0||b===0)return 0;
  if(a===1)return b;if(b===1)return a;
  if(signedNeg(a))return neg(product(neg(a),b));
  if(signedNeg(b))return neg(product(a,neg(b)));
  if(rational(b)&&!rational(a))return product(b,a);
  if(rational(a)&&isOp(b,'*')){
   const n=arithmetic('*',a,b[1]);if(n!==undefined)return product(n,b[2])
  }
  if(isOp(b,'/')&&same(a,b[2]))return b[1];
  if(isOp(a,'/')&&same(b,a[2]))return a[1];
  if(same(a,b))return ['^',a,2];
  if(isOp(a,'*')&&rational(a[1]))return product(a[1],product(a[2],b));
  return ['*',a,b]
 }
 function simplify(op,a,b){
  const k=arithmetic(op,a,b);if(k!==undefined)return k;
  switch(op){
   case 'neg':return neg(a);
   case '+':case '-':{
    if(b===0)return a;
    if(a===0)return op==='+'?b:neg(b);
    if(signedNeg(b))return simplify(op==='+'?'-':'+',a,neg(b));
    if(same(a,b))return op==='+'?product(2,a):0;
    if(op==='+'&&signedNeg(a))return ['-',b,neg(a)];
    break
   }
   case '*':return product(a,b);
   case '/':
    if(b===1)return a;
    if(b===-1)return neg(a);
    if(signedNeg(b))return simplify('/',neg(a),neg(b));
    if(signedNeg(a))return neg(simplify('/',neg(a),b));
    if(a===0&&b!==0)return 0;
    if(same(a,b)&&b!==0)return 1;
    if(isOp(a,'*')&&same(a[2],b))return a[1];
    if(isOp(b,'*')&&same(a,b[2]))return ['/',1,b[1]];
    if(isOp(a,'*')&&isOp(b,'*')&&same(a[1],b[1])&&rational(a[1]))return simplify('/',a[2],b[2]);
    break;
   case '^':
    if(b===0||a===1)return 1;
    if(b===1)return a;
    if(b===2&&isOp(a,'sqrt'))return a[1];
    if(b===2&&isOp(a,'/')&&isOp(a[1],'sqrt')&&integer(a[2]**2))return simplify('/',a[1][1],a[2]**2);
    if(b===3&&isOp(a,'cbrt'))return a[1];
    if(isOp(a,'neg')&&integer(b))return b%2?neg(['^',a[1],b]):['^',a[1],b];
    if(isOp(a,'^')&&integer(a[2])&&integer(b)&&integer(a[2]*b))return ['^',a[1],a[2]*b];
    break;
   case 'exp':if(a===0)return 1;if(a===1)return 'e';if(isOp(a,'ln'))return a[1];break;
   case 'ln':if(a===1)return 0;if(a==='e')return 1;if(isOp(a,'exp'))return a[1];break;
   case 'sqrt':
    if(integer(Math.sqrt(a)))return Math.sqrt(a);
    if(isOp(a,'^')&&a[2]===2){
     if(!dependsOn(a[1],'x'))return graph(a[1])(0)<0?neg(a[1]):a[1];
     return ['abs',a[1]]
    }
    break;
   case 'cbrt':if(integer(Math.cbrt(a))&&Math.cbrt(a)**3===a)return Math.cbrt(a);break;
   case 'abs':if(finite(a))return abs(a);if(signedNeg(a))return ['abs',neg(a)];break;
   case 'sign':if(finite(a))return Math.sign(a);break;
   case 'acos':if(a===1)return 0;if(a===0)return ['/', 'pi',2];if(a===-1)return 'pi';break;
   case 'asin':if(a===1||a===-1)return ['/',a===1?'pi':neg('pi'),2];if(a===0)return 0;break;
   case 'atan':if(a===1||a===-1)return ['/',a===1?'pi':neg('pi'),4];if(a===0)return 0;break;
   case 'sinh':case 'tanh':if(a===0)return 0;break;
   case 'cosh':if(a===0)return 1;break;
   case 'sin':case 'cos':case 'tan':case 'cot':case 'sec':case 'csc':{
    const m=halfTurns(a);
    if(m!==undefined){
     const i=(m%4+4)%4,s=[0,1,0,-1][i],c=[1,0,-1,0][i];
     return {sin:s,cos:c,tan:s/c,cot:c/s,sec:1/c,csc:1/s}[op]
    }
    // Exact familiar angles: avoid turning sin(π/6) − 1/2 into a tiny
    // nonzero numerator and hence an apparent vertical asymptote.
    const j=halfTurns(a,12);
    if(j!==undefined){
     const i=(j%24+24)%24,l=op==='cos'?(i+6)%24:i;
     const k=Math.min(l%12,12-l%12);
     const n=k===2?1:k===3?['sqrt',2]:k===4?['sqrt',3]:null;
     if(n&&(op==='sin'||op==='cos'))return l>=12?neg(['/',n,2]):['/',n,2]
    }
   }
  }
  return b===undefined?[op,a]:[op,a,b]
 }
 // A symbolic multiple of π/2. A nearby floating point input is not snapped.
 function halfTurns(t,scale=2){
  if(t===0)return 0;
  function coefficient(a){
   if(a==='pi')return 1;
   if(!Array.isArray(a))return;
   const [op,x,y]=a,m=coefficient(x);
   if(op==='neg'&&m!==undefined)return neg(m);
   if(op==='*')return m!==undefined?arithmetic('*',m,y):arithmetic('*',x,coefficient(y));
   if(op==='/'&&m!==undefined)return arithmetic('/',m,y);
   if((op==='+'||op==='-')&&m!==undefined)return arithmetic(op,m,coefficient(y))
  }
  const n=arithmetic('*',coefficient(t),scale);
  if(integer(n))return n
 }
 function tidy(t){
  if(!Array.isArray(t))return t;
  const [op,a,b]=t;
  return simplify(op,tidy(a),b===undefined?undefined:tidy(b))
 }

 // Supply a few extra elementary rules locally. Each invocation differentiates
 // exactly one part. Never apply the quotient rule to the outer ratio.
 function derivative(t){
  const raw=derivativeTree(t,'x',([op,a,b],A,B)=>{
   if(op==='^'&&!B){
    const power=simplify('-',b,1);
    return ['*',['*',b,['^',a,power]],A]
   }
   if(op==='^'&&!A)return ['*',['*',['^',a,b],['ln',a]],B];
   if(op==='/'&&isOp(b,'abs')&&same(a,b[1]))return 0;
   if(op==='/'&&!B)return ['/',A,b];
   if(op==='/'&&!A&&isOp(b,'^')&&integer(b[2])&&b[1]==='x')return ['/',neg(['*',a,b[2]]),['^','x',b[2]+1]];
   if(op==='abs')return ['*',['/',a,['abs',a]],A];
   if(op==='sign')return 0; // Only after proving a constant sign on this side.
   if(op==='cbrt')return ['/',A,['*',3,['^',['cbrt',a],2]]];
   if(op==='asin'||op==='acos')return ['/',op==='acos'?neg(A):A,['sqrt',['-',1,['^',a,2]]]];
   if(op==='cot')return ['/',neg(A),['^',['sin',a],2]];
   if(op==='sec'||op==='csc')return ['*',['*',[op,a],[op==='sec'?'tan':'cot',a]],op==='sec'?A:neg(A)];
   if(op==='sinh'||op==='cosh')return ['*',[op==='sinh'?'cosh':'sinh',a],A];
   if(op==='tanh')return ['/',A,['^',['cosh',a],2]]
  });
  if(raw===null)return null;
  const d=tidy(raw);
  return small(d)&&!key(d).includes('null')?d:null
 }
 // Normalise commutative factors and a common nonzero constant only. Cancelling
 // a variable here would make x²/x² look like a loop before it reaches 2/2.
 function fingerprint(f,g){
  function canonical(t){
   if(!Array.isArray(t))return key(t);
   const [op,a,b]=t;
   if(op==='*'||op==='+'){
    const parts=[];
    const flat=x=>isOp(x,op)?(flat(x[1]),flat(x[2])):parts.push(canonical(x));
    flat(t);return op+'('+parts.sort().join(',')+')'
   }
   return op+'('+canonical(a)+(b===undefined?'':','+canonical(b))+')'
  }
  function factors(t){
   let n=1;const fixed=[],terms=[];
   function split(x){
    if(isOp(x,'neg')){n=-n;split(x[1])}
    else if(isOp(x,'*')){split(x[1]);split(x[2])}
    else if(integer(x)&&x&&integer(n*x))n*=x;
    else (dependsOn(x,'x')?terms:fixed).push(canonical(x))
   }
   split(tidy(t));return {n,fixed:fixed.sort(),terms:terms.sort()}
  }
  const a=factors(f),b=factors(g);
  for(const k of a.fixed.slice()){
   const i=b.fixed.indexOf(k);
   if(i>=0){b.fixed.splice(i,1);a.fixed.splice(a.fixed.indexOf(k),1)}
  }
  return key([frac(a.n,b.n),a.fixed,b.fixed,a.terms,b.terms])
 }
 // Evaluate constant terms and graph samples. Use stable differences at small
 // arguments. The rule checks never take samples near the target.
 function graph(t){
  function build(a){
   if(!Array.isArray(a))return a==='x'?x=>x:()=>constant[a]??a;
   const [op,u,v]=a,F=build(u),G=v===undefined?null:build(v);
   if(isOp(a,'sin','cos','tan','cot','sec','csc')&&!dependsOn(u,'x')){
    const angle=tidy(u);
    if(halfTurns(angle,12)!==undefined){
     const exact=simplify(op,angle);
     if(!isOp(exact,op))return build(exact)
    }
   }
   if(op==='-'&&(u===1||v===1)){
    const arg=u===1?v:u,sign=u===1?-1:1;
    if(isOp(arg,'cos','exp')){
     const h=build(arg[1]);
     return arg[0]==='exp'?x=>sign*Math.expm1(h(x)):x=>-sign*2*Math.sin(h(x)/2)**2
    }
    if(isOp(arg,'sqrt')&&isOp(arg[1],'+','-')&&arg[1][1]===1){
     const h=build(arg[1][2]),factor=arg[1][0]==='+'?1:-1;
     return x=>{const z=factor*h(x);return sign*z/(Math.sqrt(1+z)+1)}
    }
   }
   if(op==='ln'&&isOp(u,'+')&&u[1]===1){const h=build(u[2]);return x=>Math.log1p(h(x))}
   if(op==='-'&&isOp(u,'-')&&u[2]===1&&isOp(u[1],'exp')&&same(u[1][1],v)){
    return x=>{const z=G(x);return abs(z)<.001?z*z*(.5+z*(1/6+z*(1/24+z/120))):Math.expm1(z)-z}
   }
   if(op==='-'&&isOp(u,'ln')&&isOp(u[1],'+')&&u[1][1]===1&&same(u[1][2],v)){
    return x=>{const z=G(x);return abs(z)<.001?z*z*(-.5+z*(1/3+z*(-.25+z/5))):Math.log1p(z)-z}
   }
   if(op==='-'&&isOp(u,'tan','atan')&&same(u[1],v)){
    const tangent=u[0]==='tan';
    return x=>{
     const z=G(x);if(abs(z)>=.001)return F(x)-z;
     const z2=z*z;
     return z2*z*(tangent?1/3+z2*(2/15+z2*17/315):-1/3+z2*(1/5-z2/7))
    }
   }
   if(op==='-'&&(isOp(u,'sin')&&same(u[1],v)||isOp(v,'sin')&&same(v[1],u))){
    const reverse=isOp(u,'sin')&&same(u[1],v),h=reverse?G:F,s=reverse?-1:1;
    return x=>{const z=h(x);return s*(abs(z)<.001?z**3*(1/6-z*z*(1/120-z*z/5040)):z-Math.sin(z))}
   }
   if(op==='neg')return x=>-F(x);
   if(op==='^'&&isOp(v,'/')&&integer(v[1])&&integer(v[2])&&v[2]%2){
    const p=v[1]/v[2];return x=>{const z=F(x);return (z<0&&v[1]%2?-1:1)*abs(z)**p}
   }
   const fn=binary[op]||numericFns[op];
   if(op==='/')return x=>{const z=G(x);return z&&finite(z)?F(x)/z:NaN};
   if(G)return x=>{
    const y=F(x),z=G(x);return finite(y)&&finite(z)?fn(y,z):NaN
   };
   return x=>{const z=F(x);return finite(z)?fn(z):NaN}
  }
  return build(t)
 }
 // If a common exponential is too large (or too small) for a double, scale
 // each sum before dividing. Never substitute an analytic limit for a sample.
 function scaledQuotient(f,g){
  if(!/"(?:exp|cosh|sinh)"/.test(key([f,g])))return;
  function terms(t,sign=1){
   if(isOp(t,'neg'))return terms(t[1],-sign);
   if(isOp(t,'+','-'))return [...terms(t[1],sign),...terms(t[2],t[0]==='+'?sign:-sign)];
   if(isOp(t,'*')&&finite(t[1]))return terms(t[2],sign*t[1]);
   if(isOp(t,'*')&&finite(t[2]))return terms(t[1],sign*t[2]);
   if(isOp(t,'exp','cosh','sinh')){
    const h=graph(t[1]);
    return t[0]==='exp'?[[sign,h]]:[[sign/2,h],[t[0]==='sinh'?-sign/2:sign/2,x=>-h(x)]]
   }
   const value=graph(t);
   return [[sign,()=>0,value]]
  }
  const a=terms(f),b=terms(g);
  function scaled(list,x){
   const vals=list.map(([sign,p,v])=>[sign*(v?v(x):1),p(x)]);
   if(vals.some(([m,r])=>!finite(m)||!finite(r)))return [NaN,0];
   const shift=Math.max(...vals.filter(([m])=>m).map(([,r])=>r));
   if(!finite(shift))return [0,0];
   return [vals.reduce((sum,[m,r])=>m?sum+m*Math.exp(r-shift):sum,0),shift]
  }
  return x=>{
   const [u,p]=scaled(a,x),[v,q]=scaled(b,x);
   if(!v||!finite(u)||!finite(v))return NaN;
   return u===0?0:Math.sign(u)*Math.sign(v)*Math.exp((p-q)+Math.log(abs(u))-Math.log(abs(v)))
  }
 }
 function plain(t,level=0){
  if(!Array.isArray(t))return t==='pi'?'π':level>=4&&t<0?'('+t+')':String(t);
  const [op,a,b]=t,p=priority[op]||7;
  if(op==='exp')return 'e^('+plain(a)+')';
  if(op==='abs')return '|'+plain(a)+'|';
  if(op==='neg')return '−'+plain(a,4);
  if(p===7)return op+'('+t.slice(1).map(x=>plain(x)).join(', ')+')';
  const symbol={'*':'·','-':'−'}[op]||op;
  const value=plain(a,p+(op==='^'))+symbol+plain(b,p+1);
  return level>p?'('+value+')':value
 }

 return {parse,tex,plain,scaledQuotient,derivative,same,simplify,tidy,frac,rational,halfTurns,graph,fingerprint}
})();
