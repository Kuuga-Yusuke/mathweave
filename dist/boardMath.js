'use strict';
// A conic is stored in its principal axes, including rotations. u and v are
// local coordinates. The same form drives drawing, hit testing and algebra.
function gbConic(type,h,k,a,b,angle=0){
 const t=angle*PI/180,c=niceZero(Math.cos(t)),s=niceZero(Math.sin(t));
 const par=type==='parabola',circ=type==='circle',hyp=type==='hyperbola';
 if(par||circ)b=a;
 const A=par?0:1/(a*a),B=par?1:(hyp?-1:1)/(b*b),C=par?-4*a:0,D=par?0:-1;
 const toWorld=(u,v)=>({x:h+c*u-s*v,y:k+s*u+c*v});
 const local=({x,y})=>({x:(x-h)*c+(y-k)*s,y:(y-k)*c-(x-h)*s});
 const rotated=(u,v)=>({x:c*u-s*v,y:s*u+c*v});
 const field=(x,y)=>{
  const u=(x-h)*c+(y-k)*s,v=(y-k)*c-(x-h)*s;
  return A*u*u+B*v*v+C*u+D
 };
 const grad=p=>{const q=local(p);return rotated(2*A*q.x+C,2*B*q.y)};
 const f=par?a:hyp?Math.hypot(a,b):Math.sqrt(abs(a*a-b*b));
 const fs=par?[toWorld(a,0)]:circ||!f?[]:[-1,1].map(sign=>hyp||a>=b?toWorld(sign*f,0):toWorld(0,sign*f));
 const closed=!hyp&&!par;
 const x=sumTerm('x',-h),y=sumTerm('y',-k);
 const mult=(k,p)=>k?mulTerm(k,p):0;
 const u=sumTerm(mult(c,x),mult(s,y)),v=sumTerm(mult(-s,x),mult(c,y));
 const tree=par?['-',square(v),mulTerm(4*a,u)]:circ?['-',sumTerm(square(x),square(y)),a*a]:
  ['-',[hyp?'-':'+',fracTerm(square(u),a*a),fracTerm(square(v),b*b)],1];
 const X=toTex(u),Y=toTex(v),sq=n=>/^[xy]$/.test(n)?n+'^2':'('+n+')^2';
 const ratio=(u,r)=>r===1?sq(u):'\\frac{'+sq(u)+'}{'+texNum(r*r,6)+'}';
 const tex=par?sq(Y)+'='+texNum(4*a,6)+'('+X+')':circ?sq(toTex(x))+'+'+sq(toTex(y))+'='+texNum(a*a,6):
  ratio(X,a)+(hyp?'-':'+')+ratio(Y,b)+'=1';
 return {type,h,k,a,b,c,s,t,A,B,C,D,par,hyp,circ,closed,local,toWorld,rotated,field,grad,fs,tree,tex}
}
function gbFromConic(o){return gbConic(o.type,o.h,o.k,o.a,o.b,o.t*180/PI)}
const gbLineTex=l=>l.vertical?'x='+texNum(l.c,6):'y='+lineTex(l.k,l.c);
function gbLineFrame(line,origin={x:0,y:0}){
 const n=normalLine(line),p=lineFoot(origin,n),dx=n.ny,dy=-n.nx;
 return {p,dx,dy,at:t=>({x:p.x+t*dx,y:p.y+t*dy})}
}
function gbCut(o,line){
 const axis=gbLineFrame(line,{x:o.h,y:o.k});
 const {x,y}=o.local(axis.p),dx=o.c*axis.dx+o.s*axis.dy,dy=o.c*axis.dy-o.s*axis.dx;
 const u=o.A*dx*dx+o.B*dy*dy,v=(2*o.A*x+o.C)*dx+2*o.B*y*dy;
 let w=o.A*x*x+o.B*y*y+o.C*x+o.D;
 if(abs(w)<64*Number.EPSILON*(abs(o.A*x*x)+abs(o.B*y*y)+abs(o.C*x)+abs(o.D)))w=0;
 const roots=geoRoots(u,abs(v)<1e-14?0:v,w).filter(finite).sort((a,b)=>a-b);
 const hits=roots.map(t=>axis.at(t));
 const tangent=hits.length===1&&abs(u)>=1e-14;
 const kind=hits.length===2?'相交':tangent?'相切':hits.length?'一个交点（一次方程）':'相离';
 return {hits,tangent,kind,axis,u,v,w,disc:v*v-4*u*w}
}
// Tangents through an exterior point are found by intersecting the polar
// line of that point with the conic. This also covers vertical tangents.
function gbTangents(o,fixed){
 const {x,y}=o.local(fixed),m=o.A*x+o.C/2,n=o.B*y,len=Math.hypot(m,n);
 if(!(len>1e-13))return [];
 const normal=o.rotated(m/len,n/len),d=-(o.C*x/2+o.D)/len+normal.x*o.h+normal.y*o.k;
 const line=abs(normal.y)<1e-14?{vertical:true,c:d/normal.x}:{k:-normal.x/normal.y,c:d/normal.y};
 return gbCut(o,line).hits.map(p=>{
  const g=o.grad(p),dir=locUnit({x:-g.y,y:g.x});
  return dir&&{...p,ux:dir.x,uy:dir.y,dir,kind:'tangent',label:L('切点 T','Tangency T'),curve:true,snapped:true}
 }).filter(Boolean)
}
function gbCurveSamples(o){
 const [w,h]=[W/G.u,H/G.u],center=o.local(S.view);
 const half=(abs(o.s)*w+abs(o.c)*h)/2+1;
 let l=o.closed?0:center.y-half,r=o.closed?TAU:center.y+half;
 if(o.par){const q=Math.sqrt(Math.max(0,4*o.a*(center.x+.5*(abs(o.c)*w+abs(o.s)*h)+1)));l=Math.max(l,-q);r=Math.min(r,q)}
 const size=drag?.moved||anim?500:1000;
 if(!(l<r))return [];
 return (o.hyp?[-1,1]:[1]).map(sign=>{
  const at=o.par?t=>o.toWorld(t*t/(4*o.a),t):o.hyp?t=>o.toWorld(sign*o.a*Math.hypot(1,t/o.b),t):
   t=>o.toWorld(o.a*Math.cos(t),o.b*Math.sin(t));
  const pts=Array.from({length:size+1},(_,i)=>at(l+(r-l)*i/size));
  return {pts,at,step:(r-l)/size,l,r}
 })
}
function gbCurveFoot(node,q){
 if(node.line){
  const hit=lineFoot(q,normalLine(node.line));
  if(node.clip){
   if(!node.clip.length)return null;
   if(node.clip.length===1)return node.clip[0];
   return locSegFoot(q,...node.clip)
  }
  return hit
 }
 if(!node.conic)return gbFieldFoot(node,q);
 const o=node.conic;
 if(o.circ){
  const dx=q.x-o.h,dy=q.y-o.k,r=Math.hypot(dx,dy);
  return r?{x:o.h+o.a*dx/r,y:o.k+o.a*dy/r}:o.toWorld(o.a,0)
 }
 let best=Infinity,near;
 for(const {pts,at,l,step} of node.paths){
  let j=0,b=Infinity;
  for(let i=0;i<pts.length;i++){
   const d=(pts[i].x-q.x)**2+(pts[i].y-q.y)**2;
   if(d<b){j=i;b=d}
  }
  const t=l+j*step;
  const p=at(locMin(t-step,t+step,s=>locDist(at(s),q))),d=locDist(p,q);
  if(d<best){near=p;best=d}
 }
 return near
}
function gbFieldFoot(node,p){
 const f=node.field;let best=Infinity,q=null;
 for(const [a,b] of node.segs){
  const t=locSegFoot(p,{x:G.X(a[0]),y:G.Y(a[1])},{x:G.X(b[0]),y:G.Y(b[1])}),d=locDist(p,t);
  if(d<best){best=d;q=t}
 }
 if(!q)return null;
 for(let i=0;i<12;i++){
  const u=locGrad(q,f),sq=u.x*u.x+u.y*u.y,n=f(q.x,q.y);
  if(!finite(sq+n)||sq<1e-24)break;
  q.x-=n*u.x/sq;q.y-=n*u.y/sq;
  if(abs(n)<1e-11)break
 }
 const grad=locGrad(q,f);
 return locFinite(q)&&abs(f(q.x,q.y))<=1e-7*Math.max(1e-8,Math.hypot(grad.x,grad.y))?{x:q.x,y:q.y}:null
}

// An ellipse, hyperbola or parabola has a rational parametrisation. Two
// bounded charts also cover the point at infinity of the parameter. After
// substitution the numerator has degree at most four. Derivative isolation
// finds multiple roots even when the sign of the polynomial does not change.
function gbPolynomialZeros(p){
 const k=Math.max(...p.map(abs));
 if(!finite(k)||!k)return [];
 const a=p.map(v=>v/k);
 while(a.length&&abs(a.at(-1))<1e-14)a.pop();
 if(a.length<2)return [];
 if(a.length===2){
  const x=-a[0]/a[1];return abs(x)<=1+1e-12?[clamp(x,-1,1)]:[]
 }
 const f=t=>a.reduceRight((v,n)=>v*t+n,0);
 const split=[-1,...gbPolynomialZeros(a.slice(1).map((c,i)=>c*(i+1))),1];
 const out=[];
 function push(t){if(!out.some(v=>abs(v-t)<1e-10))out.push(t)}
 for(let i=0;i<split.length;i++){
  const x=split[i],u=f(x);
  if(abs(u)<3e-12)push(x);
  if(i===0)continue;
  let l=split[i-1],r=x,v=f(l);
  if(v*u>=0||abs(v)<3e-12||abs(u)<3e-12)continue;
  for(let n=0;n<61;n++){const m=(l+r)/2;if(v*f(m)>0)l=m;else r=m}
  push((l+r)/2)
 }
 return out.sort((a,b)=>a-b)
}
function gbConicPair(a,b){
 if(a.par&&!b.par)return gbConicPair(b,a);
 const hits=[];
 // In b's frame, X,Y and the common denominator D are quadratics.
 const zero=b.local({x:a.h,y:a.k}),cs=a.c*b.c+a.s*b.s,sn=a.s*b.c-a.c*b.s;
 for(const half of [1,-1]){
  let u,v,d;
  if(a.par){
   u=half===1?[0,0,a.a]:[a.a,0,0];v=[0,2*a.a,0];d=half===1?[1,0,0]:[0,0,1]
  }else if(a.hyp){
   u=[half*a.a,0,half*a.a];v=[0,2*a.b,0];d=[1,0,-1]
  }else{
   u=[half*a.a,0,-half*a.a];v=[0,2*a.b,0];d=[1,0,1]
  }
  const x=d.map((c,i)=>zero.x*c+cs*u[i]-sn*v[i]),y=d.map((c,i)=>zero.y*c+sn*u[i]+cs*v[i]);
  const coef=[0,0,0,0,0];let norm=0;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const terms=[b.A*x[i]*x[j],b.B*y[i]*y[j],b.C*x[i]*d[j],b.D*d[i]*d[j]];
   for(const n of terms){coef[i+j]+=n;norm+=abs(n)}
  }
  if(Math.max(...coef.map(abs))<norm*5e-14)continue;
  for(const t of gbPolynomialZeros(coef)){
   const at=q=>q[0]+t*(q[1]+t*q[2]),D=at(d);
   if(abs(D)<1e-12)continue;
   const p=a.toWorld(at(u)/D,at(v)/D);
   if(!locFinite(p)||hits.some(q=>locDist(q,p)<1e-7))continue;
   const g=locUnit(a.grad(p)),h=locUnit(b.grad(p)),n=b.grad(p);
   if(!g||!h||abs(b.field(p.x,p.y))>1e-7*Math.max(1e-9,Math.hypot(n.x,n.y)))continue;
   hits.push({...p,tangent:abs(g.x*h.y-g.y*h.x)<1e-7})
  }
 }
 return hits
}
function gbFieldLine(shape,line){
 const axis=gbLineFrame(line,S.view),span=.52*Math.hypot(W,H)/G.u;
 const f=t=>{const p=axis.at(t);return shape.field(p.x,p.y)};
 return roots(f,-span,span,1080).flatMap(t=>{
   const p=axis.at(t),u=locGrad(p,shape.field),d=locUnit(u);
   if(!locFinite(p)||!finite(f(t))||abs(f(t))>1e-7*(locFinite(u)?Math.max(1e-9,Math.hypot(u.x,u.y)):1))return [];
   return [{...p,tangent:!!d&&abs(d.x*axis.dx+d.y*axis.dy)<2e-6}]
 })
}
function gbPair(a,b){
 let hits=[],cut=null;
 if(a.line&&b.line){
  const p=planeMeet(normalLine(a.line),normalLine(b.line));if(p)hits=[p]
 }else if(a.line||b.line){
  if(a.line)[a,b]=[b,a];
  if(a.conic){
   cut=gbCut(a.conic,b.line);
   hits=cut.hits.map(p=>({...p,tangent:cut.tangent}))
  }else hits=gbFieldLine(a,b.line)
 }else if(a.conic&&b.conic)hits=gbConicPair(a.conic,b.conic);
 else{
  if(a.conic)[a,b]=[b,a];
  referenceImplicit(b.field,(p,tangent)=>{
   if(locFinite(p)&&!hits.some(q=>locDist(q,p)<1e-6))hits.push({...p,tangent})
  },a.field,a.segs)
 }
 hits=hits.filter(locFinite);
 return {a,b,hits,cut}
}
function gbClipped(node,p){
 const ends=node.clip;
 if(!ends)return false;
 return !ends.length||(ends.length===1?locDist(ends[0],p):locDist(locSegFoot(p,...ends),p))>1e-6
}
function gbFieldSegments(node){
 const store=cache.gbFields??=new Map();
 const key=[node.id,node.sig,G.cx,G.cy,G.u,W,H,!!(drag?.moved||anim||rangeFinger!=null)].join(':');
 let result=store.get(node.id);
 if(result?.key!==key){
  const segs=implicitPaths(node.field,drag?.moved||anim||rangeFinger!=null?7:4);
  result={segs,key};store.set(node.id,result)
 }
 return result.segs
}
