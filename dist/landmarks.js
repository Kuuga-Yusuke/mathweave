'use strict';
// Values for graph selection are kept in mathematical coordinates. Only the pick
// tolerance is measured in CSS pixels, so zooming does not enlarge the magnet.
const sameX=(a,b)=>abs(a-b)<=32*Number.EPSILON*Math.max(1,abs(a),abs(b));
const sameHeight=(v,w)=>finite(v)&&finite(w)&&abs(v-w)<2e-7*(1+abs(v)+abs(w));
function realNode(t){
 const evalAt=compileTree(t,'x').evalAt,env={};
 return x=>{env.x=x;return evalAt(env)}
}
function equationHits(t,lo,hi){
 if(!dependsOn(t,'x'))return [];
 const p=polynomial(t,'x',2);
 if(p){
  const [c=0,b=0,a=0]=p.map(rawNum);
  if(finite(a+b+c)){
   if(!a)return b?[-c/b]:[];
   const d=b*b-4*a*c;
   if(d<0)return [];
   if(!d)return [-b/(2*a)];
   const q=-(b+(b<0?-1:1)*Math.sqrt(d))/2;
   return [q/a,c/q]
  }
 }
 return roots(realNode(t),lo,hi,360)
}
function structuralPoints(ast,lo,hi){
 const items=[];
 function add(x,kind){
  if(!finite(x)||x<lo&&!sameX(x,lo)||x>hi&&!sameX(x,hi)||items.length>=380)return;
  if(x===0)x=0;
  const known=items.find(p=>sameX(p.x,x));
  if(known)known.types.add(kind);else items.push({x,types:new Set([kind])})
 }
 let remaining=80;
 function locate(t,kind){
  if(--remaining<0)return;
  for(const x of equationHits(t,lo,hi))add(x,kind)
 }
 function visit(t){
  if(!Array.isArray(t)||remaining<0)return;
  const [op,a,b]=t;
  if(relationOps.has(op))locate(['-',a,b],'bound');
  else if(op==='if'&&(!Array.isArray(a)||!relationOps.has(a[0])&&a[0]!=='and'))locate(a,'bound');
  else if(['abs','cbrt'].includes(op))locate(a,'turn');
  else if(['sqrt','root','ln','log','lg','logbase'].includes(op))locate(a,'domain');
  else if(['min','max'].includes(op))locate(['-',a,b],'turn');
  else if(['asin','acos','rect'].includes(op)){
    const c=op==='rect'?.5:1;
    locate(['-',a,c],'domain');locate(['+',a,c],'domain')
  }else if(['sign','step'].includes(op))locate(a,'jump');
  else if(op==='/')locate(b,'denom');
  else if(['^','pow'].includes(op)&&(!Number.isInteger(b)||b<0))locate(a,'domain');
  else if(['tan','sec','cot','csc'].includes(op))locate([op==='tan'||op==='sec'?'cos':'sin',a],'denom');
  else if(['floor','ceil','round','mod'].includes(op)){
    const inner=op==='mod'?['/',a,b]:a;
    if(dependsOn(inner,'x')){
      const f=realNode(inner),offset=op==='round'?.5:0;
      let min=Infinity,max=-Infinity;
      for(let j=0;j<=128;j++){const y=f(lo+(hi-lo)*j/128)-offset;if(finite(y)){min=Math.min(min,y);max=Math.max(max,y)}}
      if(max-min<180&&abs(min)<1e12){
       const p=polynomial(inner,'x',1);
       if(p?.length===2){
        const c=rawNum(p[0]),k=rawNum(p[1]);
        for(let n=Math.ceil(min);n<=max;n++)if(k)add((n+offset-c)/k,'jump')
       }else for(let n=Math.ceil(min);n<=max&&remaining>0;n++)locate(['-',inner,n+offset],'jump')
      }
    }
  }
  for(let j=1;j<t.length;j++)visit(t[j])
 }
 visit(ast);
 return items.sort((p,q)=>p.x-q.x)
}
// Extrapolate finite one-sided values, including square-root endpoints. A pole
// and a side outside the domain must not masquerade as open finite endpoints.
function sideAt(f,x,h){
 const v1=f(x+h),v2=f(x+h/4),v3=f(x+h/16),v4=f(x+h/64);
 if(!finite(v4))return {present:false,value:NaN};
 if(!finite(v3+v2+v1))return {present:true,value:NaN};
 let q=v4-v3,r=v3-v2,ratio=q/r;
 if((!finite(ratio)||ratio<0||ratio>=.985)&&Math.max(abs(q),abs(r))<2e-8*(1+abs(v4))&&abs(v2-v1)<2e-8*(1+abs(v4)))return {present:true,value:v3};
 if(abs(q)<1e-10*(1+abs(v4)))return {present:true,value:v4+q/3};
 if(!finite(ratio)||ratio<0||ratio>=.985)return {present:true,value:NaN};
 const limit=v4+q*ratio/(1-ratio);
 return {present:true,value:finite(limit)?limit:NaN}
}
function edgeAt(fn,x,h,types){
 const left=sideAt(fn,x,-h),right=sideAt(fn,x,h),y=fn(x);
 const sides=[left,right].filter(s=>s.present);
 if(!sides.length&&!finite(y))return null;
 const diverges=sides.some(s=>!finite(s.value));
 const same=sides.length===2&&sameHeight(left.value,right.value);
 const jump=!diverges&&sides.length===2&&!same;
 const hole=!diverges&&sides.length&&sides.every(s=>!sameHeight(y,s.value))&&!jump;
 const end=sides.length<2;
 const split=diverges||jump||!!hole||end;
 const lv=fn(x-h),rv=fn(x+h),finish=finite(y);
 const corner=!split&&finish&&!finite(slope(fn,x));
 const kind=diverges?'pole':jump?'jump':end?'end':hole?'hole':corner?'corner':types.has('bound')?'join':'';
 if(!kind)return null;
 const neighbours=[lv,rv].filter(finite);
 let peak='';
 if(finish&&neighbours.length&&neighbours.every(t=>y>t))peak='high';
 if(finish&&neighbours.length&&neighbours.every(t=>y<t))peak='low';
 const open=[];
 for(const s of sides){
  if(finite(s.value)&&!sameHeight(y,s.value)&&!open.some(v=>sameHeight(v,s.value)))open.push(s.value)
 }
 return {x,y,kind,peak,left,right,split,open,corner}
}
function describeCurve(fn,ast){
 let saved=[],prevKey='',prevMarks=null;
 fn.sourceAst=ast;
 let d;
 fn.exactSlope=x=>{
  if(d===undefined){const expr=derivativeTree(ast);d=expr===null?null:realNode(expr)}
  return d?d(x):NaN
 };
 fn.edges=(a,b)=>{
  const lo=Math.min(a,b),hi=Math.max(a,b);
  if(!finite(lo+hi))return [];
  const prior=saved.find(row=>row.lo===lo&&row.hi===hi);
  if(prior)return prior.edges;
  const points=structuralPoints(ast,lo,hi);
  const edges=points.map(({x,types},j)=>{
   const h=Math.min(Math.max(1,abs(x))*1e-4,(x-(points[j-1]?.x??-Infinity))*.12,((points[j+1]?.x??Infinity)-x)*.12);
   return edgeAt(fn,x,h,types)
  }).filter(Boolean);
  saved.unshift({lo,hi,edges});if(saved.length>5)saved.pop();
  return edges
 };
 fn.landmarks=(a,b)=>{
  const k=a+' '+b;
  if(prevKey!==k){prevKey=k;prevMarks=interestingPoints(fn,a,b)}
  return prevMarks
 };
 return fn
}
function curveParts(fn,a,b,edges=fn.edges?.(a,b)||[],corners=false){
 const pts=edges.filter(p=>p.x>=a&&p.x<=b&&(p.split||corners&&p.corner));
 let start=a,previous=null,list=[];
 function add(end,next){
  const left=previous,right=next;
  if(end>start){
    const x0=start,x1=end;
    const branch=!left&&!right?fn:t=>{
      if(left&&t<=x0)return left.split?left.right.value:left.y;
      if(right&&t>=x1)return right.split?right.left.value:right.y;
      return fn(t)
    };
    list.push({a:x0,b:x1,fn:branch})
  }
  start=end;previous=next
 }
 for(const p of pts)add(p.x,p);
 add(b,null);return list
}
function integrateCurve(f,a,b,absolute=false){
 if(a===b)return 0;
 const sign=a<b?1:-1;
 let sum=0;
 const pieces=curveParts(f,Math.min(a,b),Math.max(a,b),undefined,true);
 for(const part of pieces){
   const g=part.fn;
   if(!finite(g(part.a))||!finite(g(part.b)))return NaN;
   const v=integrate(absolute?x=>abs(g(x)):g,part.a,part.b);
   if(!finite(v))return NaN;
   sum+=v
 }
 return absolute?sum:sign*sum
}
function interestingPoints(fn,left,right){
 const edges=fn.edges(left,right),out=[];
 function put(x,kind='',edge=null){
   if(!finite(x)||x<left||x>right)return;
   const marker=edges.find(e=>abs(e.x-x)<1e-8*Math.max(1,abs(x)));
   if(marker){x=marker.x;edge=marker}
   let y=fn(x);
   if(!finite(y)&&!edge)return;
   if(kind==='zero'&&(!finite(y)||abs(y)>1e-6))return;
   let p=out.find(t=>sameX(t.x,x)||abs(t.x-x)<1e-8);
   if(!p)out.push(p={x:x===0?0:x,y,edge,kinds:new Set()});
   if(kind)p.kinds.add(kind);
   if(edge?.peak)p.kinds.add(edge.peak);
   if(finite(y)&&abs(y)<=1e-11&&(kind==='high'||kind==='low'||edge))p.kinds.add('zero')
 }
 for(const e of edges)put(e.x,e.kind,e);
 // A finite value at x = 0 is a point of the curve even when it is
 // monotone and has no zeros. Never turn a pole or hole into a point.
 if(left<=0&&right>=0&&finite(fn(0)))put(0,'yaxis');
 for(const x of roots(fn,left,right,920))put(x,'zero');
 const delta=(right-left)/740;
 const expr=fn.sourceAst;
 const derivative=expr&&derivativeTree(expr);
 const exactD=derivative!=null?realNode(derivative):null;
 const candidates=exactD?roots(exactD,left,right,740):[];
 for(const x of candidates){
   const y=fn(x),u=fn(x-delta),v=fn(x+delta);
   if(!finite(u+v+y))continue;
   if(y>u&&y>v)put(x,'high');
   if(y<u&&y<v)put(x,'low')
 }
 // Numerical fallback for non-symbolic branches, plus secondary checks for
 // touch roots. Reject peaks which converge to a gap or to a vertical pole.
 let a=fn(left),b=fn(left+delta);
 for(let j=2;j<=740;j++){
   const r=left+j*delta,c=fn(r);
   if(finite(a+b+c)&&((a<b&&b>=c)||(a>b&&b<=c))){
     const kind=a<b?'high':'low';
     if(!out.some(o=>(o.kinds.has(kind)||o.edge?.split||o.kinds.has('corner'))&&abs(o.x-r+delta)<=delta*1.12)){
      let l0=r-2*delta,r0=r;
      for(let n=0;n<54;n++){
       const u=(2*l0+r0)/3,v=(2*r0+l0)/3;
       if((fn(u)<fn(v))===(kind==='high'))l0=u;else r0=v
      }
      const x=(l0+r0)/2,y=fn(x);
      if(finite(y)&&finite(slope(fn,x))&&(kind==='high'?y>a&&y>c:y<a&&y<c))put(x,kind)
     }
   }
   a=b;b=c
 }
 // The label explicitly refers to the current horizontal window, not all R.
 const limits=[fn(left),fn(right),...out.map(p=>p.y),...edges.flatMap(p=>p.open)].filter(finite);
 if(!edges.some(p=>p.kind==='pole')&&limits.length){
   const top=Math.max(...limits),bottom=Math.min(...limits);
   for(const p of out){
    if(p.kinds.has('high')&&sameHeight(p.y,top))p.kinds.add('highest');
    if(p.kinds.has('low')&&sameHeight(p.y,bottom))p.kinds.add('lowest')
   }
 }
 return out.sort((a,b)=>a.x-b.x)
}
function verifiedRoots(f,a,b,count,edges=[]){
 const xs=roots(f,a,b,count),accepted=[];
 for(const e of edges)if(finite(f(e.x))&&abs(f(e.x))<1e-11)xs.push(e.x);
 for(const x of xs){
  const hit=edges.find(p=>abs(p.x-x)<1e-8*Math.max(1,abs(x)));
  const t=hit?.x??x;
  if(finite(f(t))&&abs(f(t))<1e-6&&!accepted.some(v=>abs(v-t)<1e-8))accepted.push(t)
 }
 return accepted.sort((a,b)=>a-b)
}
function graphEnds(edges,color){
 for(const e of edges){
  const x=G.x(e.x);
  for(const y of e.open){
   if(finite(G.y(y)))circ(x,G.y(y),5.1,'white',color,2.15)
  }
  if(finite(e.y)&&e.kind!=='corner'){
    circ(x,G.y(e.y),5.1,color,'#fff',1.8)
  }
 }
}
