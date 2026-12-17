'use strict';
// Classroom coordinates. A term is (a + b sqrt(r)) / d with bounded integer
// coefficients. No pattern matching against the digits of a measured point.
// When an operation leaves this small number field we simply keep the decimal.
const schoolNumbers=(()=>{
 const absInt=a=>a<0n?-a:a;
 const gcd=(a,b)=>{a=absInt(a);b=absInt(b);while(b)[a,b]=[b,a%b];return a||1n};
 const tooBig=n=>absInt(n)>10n**35n;
 function term(a,b=0n,r=0n,d=1n){
  if(d===0n||r<0n||[a,b,r,d].some(tooBig))return;
  if(!b||!r){b=0n;r=0n}
  if(r===1n){a+=b;b=0n;r=0n}
  if(d<0n){a=-a;b=-b;d=-d}
  if(!a&&!b)return {a:0n,b:0n,r:0n,d:1n};
  const f=gcd(gcd(a,b),d);
  return {a:a/f,b:b/f,r,d:d/f}
 }
 function number(n){
  if(!finite(n)||abs(n)>1e7)return;
  const s=String(n);
  if(!/^-?\d+(\.\d{1,7})?$/.test(s))return;
  const d=10n**BigInt(s.split('.')[1]?.length||0);
  return term(BigInt(s.replace('.','')),0n,0n,d)
 }
 const value=u=>u?(Number(u.a)+Number(u.b)*Math.sqrt(Number(u.r)))/Number(u.d):NaN;
 const zero=u=>u&&u.a===0n&&u.b===0n;
 const z=term(0n),one=term(1n),two=term(2n);
 const neg=u=>u&&term(-u.a,-u.b,u.r,u.d);
 function sum(u,v){
  if(!u||!v||u.r&&v.r&&u.r!==v.r)return;
  return term(u.a*v.d+v.a*u.d,u.b*v.d+v.b*u.d,u.r||v.r,u.d*v.d)
 }
 const sub=(u,v)=>sum(u,neg(v));
 function mul(u,v){
  if(!u||!v)return;
  if(u.r&&v.r&&u.r!==v.r){
    if(u.a||v.a)return;
    const g=gcd(u.r,v.r);
    return term(0n,u.b*v.b*g,u.r/g*(v.r/g),u.d*v.d)
  }
  return term(u.a*v.a+u.b*v.b*u.r,u.a*v.b+u.b*v.a,u.r||v.r,u.d*v.d)
 }
 const div=(u,v)=>v&&mul(u,term(v.a*v.d,-v.b*v.d,v.r,v.a*v.a-v.b*v.b*v.r));
 const sq=u=>mul(u,u);
 function root(u){
  if(!u||u.b||u.a<0n)return;
  if(u.a===0n)return z;
  let r=u.a*u.d,b=1n;
  if(r>100000000n)return;
  for(let i=2n;i*i<=r;i++){
   const j=i*i;while(r%j===0n){r/=j;b*=i}
  }
  return term(0n,b,r,u.d)
 }
 function text(u,tex=false){
  if(!u)return '';
  const radical=tex?'\\sqrt{'+u.r+'}':'√'+u.r;
  const b=u.b?(u.b<0n?'-':u.a?'+':'')+(absInt(u.b)===1n?'':String(absInt(u.b)))+radical:'';
  const top=(u.a||!b?String(u.a):'')+b;
  if(u.d===1n)return tex?top:top.replaceAll('-','−');
  if(tex)return '\\frac{'+top+'}{'+u.d+'}';
  return ((u.a&&b?'('+top+')':top)+'/'+u.d).replaceAll('-','−')
 }
 function angle(n,env){
  if(n==='pi')return one;
  if(n===0)return z;
  if(n==='t'||n==='q')return env.angle;
  if(!Array.isArray(n))return;
  const [op,a,b]=n;
  if(op==='neg')return neg(angle(a,env));
  if(op==='+'||op==='-')return (op==='+'?sum:sub)(angle(a,env),angle(b,env));
  if(op==='*')return mul(angle(a,env),evalTerm(b,env))||mul(evalTerm(a,env),angle(b,env));
  if(op==='/')return div(angle(a,env),evalTerm(b,env))
 }
 function trig(name,r){
  if(!r||r.b||(r.a*12n)%r.d)return;
  const k=(Number((r.a*12n/r.d)%24n)+24)%24;
  const sin=i=>{
   const j=i%12,m=j<=6?j:12-j;
   const a=m===0?z:m===2?term(1n,0n,0n,2n):m===3?term(0n,1n,2n,2n):m===4?term(0n,1n,3n,2n):m===6?one:null;
   return i%24<12?a:neg(a)
  };
  return name==='cos'?sin(k+6):name==='sin'?sin(k):div(sin(k),sin(k+6))
 }
 function evalTerm(n,env={}){
  if(typeof n==='number')return number(n);
  if(typeof n==='string')return Object.hasOwn(env,n)?env[n]:undefined;
  if(!Array.isArray(n))return;
  const [op,l,r]=n;
  if(['sin','cos','tan'].includes(op))return trig(op,angle(l,env));
  const a=evalTerm(l,env);
  if(!a)return;
  if(op==='sqrt')return root(a);
  if(op==='neg')return neg(a);
  if(op==='abs')return value(a)<0?neg(a):a;
  if((op==='^'||op==='pow')&&Number.isInteger(r)&&abs(r)<=8){
   let v=one;
   for(let i=0;i<abs(r)&&v;i++)v=mul(v,a);
   return r<0?div(one,v):v
  }
  const b=evalTerm(r,env);
  return ({'+':sum,'-':sub,'*':mul,'/':div})[op]?.(a,b)
 }
 // Rational polynomials are kept as numerator/denominator pairs so e.g.
 // x + 1/x = 3 can be solved without putting x=0 back into the domain.
 function trim(p){
  if(!p||p.some(n=>!n))return;
  while(p.length>1&&zero(p.at(-1)))p.pop();
  return p
 }
 function addPoly(a,b,op=sum){
  if(!a||!b)return;
  return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>op(a[i]||z,b[i]||z)))
 }
 function product(a,b){
  if(!a||!b||a.length+b.length>9)return;
  const out=Array(a.length+b.length-1).fill(z);
  for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]=sum(out[i+j],mul(a[i],b[j]));
  return trim(out)
 }
 function fraction(ast,x='x'){
  let units=120;
  function walk(n){
   if(--units<0)return;
   if(n===x)return [[z,one],[one]];
   if(!dependsOn(n,x)){
     const q=evalTerm(n);return q?[[q],[one]]:null
   }
   if(!Array.isArray(n))return;
   const [op,a,b]=n;
   const left=walk(a);if(!left)return;
   const [u,v]=left;
   if(op==='neg')return [u.map(neg),v];
   if(['^','pow'].includes(op)&&Number.isInteger(b)&&abs(b)<=6){
     let l=[one],r=[one];
     for(let i=0;i<abs(b);i++){l=product(l,u);r=product(r,v)}
     if(l&&r)return b<0?[r,l]:[l,r];return
   }
   const right=walk(b);if(!right)return;
   const [r,s]=right;
   let p,q;
   if(op==='+'||op==='-'){
     p=addPoly(product(u,s),product(v,r),op==='+'?sum:sub);q=product(v,s)
   }else if(op==='*'){p=product(u,r);q=product(v,s)}
   else if(op==='/'){p=product(u,s);q=product(v,r)}
   if(p&&q)return [p,q]
  }
  return walk(ast)
 }
 function solve(p){
  if(!p||p.length<2)return [];
  if(p.length>3){
   if(zero(p[0]))return [z,...solve(p.slice(1))];
   if(p.every((c,i)=>i%2===0||zero(c))){
    return solve(p.filter((_,i)=>i%2===0)).flatMap(x=>[root(x),neg(root(x))].filter(Boolean))
   }
   return []
  }
  const [c,b,a]=p;
  if(!a||zero(a))return [div(neg(c),b)].filter(Boolean);
  const radical=root(sub(sq(b),mul(term(4n),mul(a,c))));
  if(!radical)return [];
  return [div(sum(neg(b),radical),mul(two,a)),div(sub(neg(b),radical),mul(two,a))].filter(Boolean)
 }
 function deriv(p){return p.length===1?[z]:p.slice(1).map((n,i)=>mul(n,number(i+1)))}
 function stationary(n){
  const f=fraction(n);if(!f)return [];
  const [a,b]=f;
  return solve(addPoly(product(deriv(a),b),product(a,deriv(b)),sub))
 }
 const solutions=(tree,x)=>{
  const f=fraction(tree,x);if(!f)return [];
  const [num,den]=f;
  return solve(num).filter(v=>{
   const d=den.reduceRight((a,b)=>sum(mul(a,v),b),z);
   return d&&!zero(d)
  })
 };
 function matches(u,x){
  return u&&abs(value(u)-x)<=3e-9*Math.max(1,abs(x))
 }
 function simple(u){return u&&u.d<=120n&&absInt(u.a)<18000n&&absInt(u.b)<900n&&u.r<=12000n}
 function useful(u){return !!u.b||u.d!==1n&&100n%u.d!==0n}
 function knownAngle(t){
  if(!finite(t))return;
  for(const d of [1,2,3,4,6,12]){
   const k=Math.round(t*d/PI);
   if(Number.isSafeInteger(k)&&(t===k*PI/d||t===k/d*PI))return term(BigInt(k),0n,0n,BigInt(d))
  }
 }
 function trajectoryAt(t){
  const env={angle:knownAngle(t),t:number(t),q:number(t)};
  if(S.type==='param2')return [evalTerm(compiled.models[0].num,env),evalTerm(compiled.models[1].num,env)];
  if(S.type==='polar'){
    let r=evalTerm(compiled.model.num,env);if(S.onMirror)r=neg(r);
    const o=poleOrigin();
    return [sum(number(o.x),mul(r,trig('cos',env.angle))),sum(number(o.y),mul(r,trig('sin',env.angle)))]
  }
 }
 function locusTree(){
  if(S.mod==='geo'&&!S.threeCircles)return geoImplicit();
  if(S.type==='implicit')return sumTerm(compiled.model.num,-S.level);
  if(isLocus())return getLocusCartesian()?.tree
 }
 function coefficients(tree){
  if(!tree)return;
  const col=polynomial(tree,'x',2)?.map(n=>polynomial(n,'y',2)?.map(n=>evalTerm(n)));
  if(!col||col.some((p,i)=>!p||p.some((v,j)=>!v||(i+j>2&&!zero(v)))))return;
  const v=(i,j)=>col[i]?.[j]||z;
  return [v(2,0),v(1,1),v(0,2),v(1,0),v(0,1),v(0,0)]
 }
 function conicPairs(tree,add){
  const terms=coefficients(tree);
  if(!terms)return;
  const [A,B,C,D,E,F]=terms;
  if(!zero(B))return;
  if(zero(A)||zero(C))return;
  const h=div(neg(D),mul(two,A)),k=div(neg(E),mul(two,C));
  const scale=sub(sum(mul(A,sq(h)),mul(C,sq(k))),F),a=div(scale,A),b=div(scale,C);
  const diff=sub(a,b);
  const dir=value(a)>=0&&value(a)>value(b);
  const f=root(value(diff)<0?neg(diff):diff);
  add(h,k);
  for(const op of [sum,sub]){
   add(op(h,root(a)),k);add(h,op(k,root(b)));
   if(dir)add(op(h,f),k);else add(h,op(k,f))
  }
 }
 // Subtract proportional quadratic parts. This is the radical axis for
 // two circles, and also handles a line or a translated ellipse.
 function referencePairs(tree,copy,add){
  const p=coefficients(tree),q=coefficients(copy);
  if(!p||!q)return;
  const i=p.findIndex((n,j)=>j<3&&!zero(n));
  if(i<0)return;
  const diff=q.map((n,j)=>sub(mul(n,p[i]),mul(p[j],q[i])));
  if(!diff.slice(0,3).every(zero))return;
  const [, , ,u,v,w]=diff;
  const vertical=zero(v);
  const d=vertical?u:v;if(zero(d))return;
  const k=vertical?z:div(neg(u),v),c=div(neg(w),d);
  const [a,b,h,l,m,n]=vertical?[p[2],p[1],p[0],p[4],p[3],p[5]]:p;
  const f0=sum(n,sum(mul(h,sq(c)),mul(m,c)));
  const f1=sum(l,sum(mul(b,c),sum(mul(m,k),mul(mul(two,h),mul(k,c)))));
  const f2=sum(a,sum(mul(b,k),mul(h,sq(k))));
  if(!f0||!f1||!f2)return;
  for(const x of solve(trim([f0,f1,f2]))){
   const y=sum(mul(k,x),c);
   if(vertical)add(y,x);else add(x,y)
  }
 }
 function intersect(tree,line,add){
  if(line.vertical){
    const x=number(line.c);if(!x)return;
    for(const y of solutions(swapSymbols(tree,{x:line.c}),'y'))add(x,y)
  }else if(finite(line.k+line.c)){
    const y=line.k?sumTerm(mulTerm(line.k,'x'),line.c):line.c;
    for(const x of solutions(swapSymbols(tree,{y}),'x'))add(x,evalTerm(y,{x}))
  }
 }
 function candidates(){
  const pairs=[];
  function add(x,y){
    if(simple(x)&&simple(y)&&(useful(x)||useful(y)))pairs.push({x,y})
  }
  if(S.type==='plot'||S.mod==='calc'){
    const trees=S.mod==='calc'?[compiled.model?.num]:(compiled.curves||[]).filter(o=>!o.c.hidden).map(o=>o.model.num);
    const lines=S.type==='plot'?plotLines().concat(rulerLines()):[];
    for(const l of lines)if(!l.vertical&&finite(l.k+l.c))trees.push(sumTerm(mulTerm(l.k,'x'),l.c));
    for(const [i,n] of trees.entries()){
      if(n==null)continue;
      add(z,evalTerm(n,{x:z}));
      for(const x of [...solutions(n),...stationary(n)])add(x,evalTerm(n,{x}));
      for(const line of lines)if(line.vertical)add(number(line.c),evalTerm(n,{x:number(line.c)}));
      if(i<16)for(const m of trees.slice(0,i)){
       for(const x of solutions(['-',n,m]))add(x,evalTerm(n,{x}))
      }
    }
  }else if(gbEnabled()&&cache.gb){
    const nodes=cache.gb.nodes;
    for(const n of nodes){
      if(n.line||!n.tree)continue;
      if(n.conic)conicPairs(n.tree,add);
      intersect(n.tree,{k:0,c:0},add);intersect(n.tree,{vertical:true,c:0},add)
    }
    for(const {a,b,visible} of cache.gb.pairs){
      if(!visible.length)continue;
      if(b.line&&a.tree)intersect(a.tree,b.line,add);
      else if(a.conic&&b.conic)referencePairs(a.tree,b.tree,add)
    }
  }else{
    const tree=locusTree();
    if(tree){
      conicPairs(tree,add);
      if(isLocus()&&S.reference){
        const ref=referenceData()?.tree;
        referencePairs(tree,ref,add);
        if(ref)for(const line of rulerLines())intersect(ref,line,add)
      }
      intersect(tree,{k:0,c:0},add);intersect(tree,{vertical:true,c:0},add);
      const lines=S.mod==='geo'?(S.showLine===false?[]:[{k:S.m,c:S.c,vertical:S.vertical}]):(S.lines||[]).concat(isLocus()?rulerLines():[]);
      for(const line of lines)intersect(tree,line,add)
    }
  }
  return pairs
 }
 function pair(q){
  if(!q||prefs.exact===false||!finite(q.x+q.y)||drag?.moved||anim||rangeFinger!=null||drawingOverlay())return;
  if(!['plot','geo','calc'].includes(S.mod))return;
  try{
    if(isLocus()&&S.type!=='implicit'){
      const u=trajectoryAt(q.t??S.t);
      if(simple(u[0])&&simple(u[1])&&(useful(u[0])||useful(u[1]))&&matches(u[0],q.x)&&matches(u[1],q.y))return {x:u[0],y:u[1]}
    }
    const source=gbEnabled()&&cache.gb?cache.gb.sig:S.mod==='geo'?[S.type,S.a,S.b,S.h,S.k,S.m,S.c,S.vertical,S.showLine].join(':'):
      S.type==='plot'?cache.rootSig:[S.type,compiled.modelSig,S.level,S.poleX,S.poleY,S.lines?.map(l=>[l.k,l.c,l.vertical])].join(':');
    const id=S.mod==='plot'&&S.rulers?source+'|'+rulerAxes.map(a=>rulerActive(a)?S.rulers[a]:'').join(','):source;
    if(cache.exactId!==id||!cache.exactPairs){cache.exactId=id;cache.exactPairs=candidates()}
    return cache.exactPairs.find(p=>matches(p.x,q.x)&&matches(p.y,q.y))
  }catch{return undefined}
 }
 function measure(q,key,offset=0,digits=3){
  const p=pair(q),u=p&&sub(p[key],number(offset));
  if(simple(u))return ' = '+text(u);
  return decimalMeasure(q[key]-offset,digits)
 }
 // Solve the secant with exact coefficients. Two rounded coordinates
 // or a decimal approximation of the length are never used as inputs.
 const lengths=new WeakMap();
 function chord(p){
  if(!p?.length||!p.cut||!p.a.tree||!p.b.line||prefs.exact===false||
     drag?.moved||anim||rangeFinger!=null||drawingOverlay())return;
  if(lengths.has(p))return lengths.get(p);
  let result;
  try{
   const points=[];
   intersect(p.a.tree,p.b.line,(x,y)=>{if(x&&y)points.push({x,y})});
   if(points.length===2){
    const [a,b]=points;
    const check=(u,q)=>matches(u.x,q.x)&&matches(u.y,q.y);
    const [c,d]=p.hits;
    if(check(a,c)&&check(b,d)||check(a,d)&&check(b,c)){
     const len=root(sum(sq(sub(a.x,b.x)),sq(sub(a.y,b.y))));
     if(simple(len)&&useful(len)&&matches(len,p.length))result=text(len)
    }
   }
  }catch{ /* The decimal is still available outside this number field. */ }
  lengths.set(p,result);return result
 }
 return {pair,text,value,measure,chord}
})();
function decimalMeasure(value,digits){
 const rounded=pretty(value,digits);
 return (Math.abs(+rounded.replaceAll('−','-')-value)<=1e-13*Math.max(1,Math.abs(value))?' = ':' ≈ ')+rounded
}
function liveExactPanel(p){
 if(S.locPin||!p||!schoolNumbers.pair(p))return '';
 return '<div class="live-exact">'+pointReading(p,5)+'</div>'
}
function pointReading(q,d=5){
 const exact=schoolNumbers.pair(q),num=coordText(q.x,q.y,d);
 if(!exact)return esc(num);
 const a=schoolNumbers.text(exact.x,true),b=schoolNumbers.text(exact.y,true);
 return '<span class="exact-pair">'+K('\\left('+a+',\\,'+b+'\\right)')+'<small>≈ '+esc(num)+'</small></span>'
}
function pointCanvas(q,d=4){
 const exact=schoolNumbers.pair(q);
 return exact?'('+schoolNumbers.text(exact.x)+', '+schoolNumbers.text(exact.y)+')':coordText(q.x,q.y,d)
}
