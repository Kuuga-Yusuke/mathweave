'use strict';
// Propagate the coefficients of f(x0+h) modulo h^(n+1). This avoids building
// exponentially large derivative trees for repeated quotients and compositions.
function localSeries(ast,x0,n){
 const row=c=>{const r=Array(n+1).fill(0);r[0]=c;return r};
 const add=(a,b,sign=1)=>a.map((v,i)=>v+sign*b[i]),scale=(a,s)=>a.map(v=>v*s);
 const derivative=a=>a.map((v,i)=>i<n?(i+1)*a[i+1]:0);
 const primitive=(a,c)=>a.map((_,i)=>i?a[i-1]/i:c);
 function times(a,b){
  const r=row(0);
  for(let k=0;k<=n;k++)for(let j=0;j<=k;j++)r[k]+=a[k-j]*b[j];
  return r
 }
 function divide(a,b){
  if(!b[0])throw RangeError();
  const r=a.slice();
  for(let k=0;k<=n;k++){
   for(let j=1;j<=k;j++)r[k]-=b[j]*r[k-j];
   r[k]/=b[0]
  }
  return r
 }
 const log=a=>primitive(divide(derivative(a),a),Math.log(a[0]));
 function exp(a){
  const r=row(Math.exp(a[0]));
  for(let k=1;k<=n;k++){
   for(let j=1;j<=k;j++)r[k]+=j*a[j]*r[k-j];
   r[k]/=k
  }
  return r
 }
 function power(a,p,value){
  if(!finite(value))throw RangeError();
  if(!a[0]){
   if(!Number.isInteger(p)||p<0)throw RangeError();
   if(p>n)return row(0);
   let r=row(1);for(let i=0;i<p;i++)r=times(r,a);
   return r
  }
  // If r = a^p, the identity a r' = p a' r determines each next coefficient.
  const r=row(value);
  for(let k=1;k<=n;k++){
   for(let j=1;j<=k;j++)r[k]+=((p+1)*j-k)*a[j]*r[k-j];
   r[k]/=k*a[0]
  }
  return r
 }
 function trig(a,hyperbolic){
  const s=row((hyperbolic?Math.sinh:Math.sin)(a[0])),c=row((hyperbolic?Math.cosh:Math.cos)(a[0]));
  for(let k=1;k<=n;k++){
   for(let j=1;j<=k;j++){
    s[k]+=j*a[j]*c[k-j];
    c[k]+=(hyperbolic?1:-1)*j*a[j]*s[k-j]
   }
   s[k]/=k;c[k]/=k
  }
  return [s,c]
 }
 function expand(t){
  if(t==='x'){const a=row(x0);a[1]=1;return a}
  if(!Array.isArray(t))return row(typeof t==='number'?t:constant[t]);
  const [op,u,v]=t,a=expand(u),b=v===undefined?null:expand(v);
  switch(op){
   case '+':return add(a,b);
   case '-':return add(a,b,-1);
   case 'neg':return scale(a,-1);
   case '*':return times(a,b);
   case '/':return divide(a,b);
   case 'exp':return exp(a);
   case 'log':case 'ln':return log(a);
   case 'logbase':return divide(log(a),log(b));
   case 'lg':return scale(log(a),1/Math.LN10);
   case 'abs':if(a[0])return scale(a,Math.sign(a[0]));throw RangeError();
   case 'sqrt':return power(a,.5,Math.sqrt(a[0]));
   case 'cbrt':return power(a,1/3,Math.cbrt(a[0]));
   case 'pow':case '^':case 'root':{
    if(!dependsOn(v,'x'))return power(a,op==='root'?1/b[0]:b[0],realNode(t)(x0));
    return exp(op==='root'?divide(log(a),b):times(log(a),b))
   }
   case 'sin':case 'cos':case 'tan':case 'sec':case 'csc':case 'cot':
   case 'sinh':case 'cosh':case 'tanh':{
    const [s,c]=trig(a,op.endsWith('h'));
    if(op.startsWith('sin'))return s;
    if(op.startsWith('cos'))return c;
    if(op==='sec')return divide(row(1),c);
    if(op==='csc')return divide(row(1),s);
    return op==='cot'?divide(c,s):divide(s,c)
   }
   case 'atan':return primitive(divide(derivative(a),add(row(1),times(a,a))),Math.atan(a[0]));
   case 'asin':case 'acos':{
    const d=add(row(1),times(a,a),-1);
    return primitive(divide(scale(derivative(a),op==='asin'?1:-1),power(d,.5,Math.sqrt(d[0]))),Math[op](a[0]))
   }
   default:if(!dependsOn(t,'x'))return row(realNode(t)(x0));
  }
  throw RangeError()
 }
 try{
  const r=expand(ast);
  if(r.length===n+1&&r.every(finite))return r
 }catch{/* Outside a real analytic branch or unsupported operator. */}
 return []
}
