'use strict';
// A centre or focus is a construction point. It never acquires a fictitious
// parameter and can never be used as a tangency point merely by proximity.
const locusNames={
 center:['中心','Centre'],circleCenter:['圆心','Circle centre'],focus:['焦点','Focus'],
 vertex:['顶点','Vertex'],tip:['圆周端点','Cardinal point'],polePoint:['极点','Pole'],
 start:['起点','Start'],finish:['终点','End'],seam:['起点与终点','Start and end'],
 cross:['交点','Intersection'],self:['自交点','Self-intersection'],tangent:['切点','Tangency'],
 axisX:['与 x 轴交点','x-intercept'],axisY:['与 y 轴交点','y-intercept'],
 singular:['奇点','Singular point'],corner:['尖点','Cusp'],edge:['定义域端点','Domain endpoint'],
 east:['右极点','Rightmost'],west:['左极点','Leftmost'],north:['极大值点','Local maximum'],south:['极小值点','Local minimum'],
 curve:['曲线上','On curve'],onLine:['直线上','On line'],straight:['直线','Line'],latus:['通径端点','Latus rectum endpoint'],
 origin:['原点','Origin'],contact:['相切','Tangency'],radial:['极径极值','Radial extremum']
};
const locusRank={self:12,corner:11,singular:11,tangent:10,cross:9,vertex:8,focus:8,center:8,circleCenter:8,tip:7,
 start:6,finish:6,seam:6,edge:6,latus:5,polePoint:5,north:4,south:4,east:4,west:4,radial:3,axisX:2,axisY:2,origin:1};
const locusLabel=kind=>L(...(locusNames[kind]||locusNames.curve));
const locDist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const locFinite=p=>!!p&&finite(p.x)&&finite(p.y);
const locUnit=p=>{const n=Math.hypot(p.x,p.y);return n>1e-12&&finite(n)?{x:p.x/n,y:p.y/n}:null};
function locAt(t,mirror=false){
 const p=compiled.at(t);
 if(!mirror)return {...p,t};
 const {x,y}=poleOrigin();
 return {x:2*x-p.x,y:2*y-p.y,r:-p.r,t,mirror:true}
}
function locDerivative(t,mirror=false){
 const p=locAt(t,mirror);
 const a=slope(u=>locAt(u,mirror).x,t),b=slope(u=>locAt(u,mirror).y,t);
 if(finite(a+b))return {x:a,y:b};
 // Only permit a one-sided derivative at a real boundary of the domain.
 const dt=Math.min((S.t1-S.t0)/5000,1e-5*Math.max(1,abs(t)));
 const l=locAt(t-dt,mirror),r=locAt(t+dt,mirror);
 if(!locFinite(p)||locFinite(l)===locFinite(r))return null;
 const v=locFinite(r)?r:l,k=locFinite(r)?dt:-dt;
 return {x:(v.x-p.x)/k,y:(v.y-p.y)/k}
}
function locGrad(p,fn=compiled.field){
 const {x,y}=p,d=1.5e-5*Math.max(1,abs(x),abs(y));
 return {x:(fn(x+d,y)-fn(x-d,y))/(2*d),y:(fn(x,y+d)-fn(x,y-d))/(2*d)}
}
function locTangent(p){
 if(!p||p.onCurve===false)return null;
 if(S.type==='implicit'){
  // A centred difference by itself would manufacture a horizontal
  // tangent at the tip of y = |x|. Check both one-sided limits.
  const m={x:slope(x=>compiled.field(x,p.y),p.x),y:slope(y=>compiled.field(p.x,y),p.y)};
  if(!locFinite(m)||Math.hypot(m.x,m.y)<1e-8)return null;
  return locUnit({x:m.y,y:-m.x})
 }
 const v=locDerivative(p.t??S.t,p.mirror);
 return v&&Math.hypot(v.x,v.y)>2e-8?locUnit(v):null
}
function locSegFoot(q,a,b){
 const x=b.x-a.x,y=b.y-a.y;
 const r=clamp(((q.x-a.x)*x+(q.y-a.y)*y)/(x*x+y*y||1),0,1);
 return {x:a.x+r*x,y:a.y+r*y,r}
}
function locMin(lo,hi,fn){
 const h=.6180339887498949;
 let a=hi-(hi-lo)*h,b=lo+(hi-lo)*h,u=fn(a),v=fn(b);
 for(let i=0;i<51;i++){
  if(!finite(v)||u<=v){hi=b;b=a;v=u;a=hi-(hi-lo)*h;u=fn(a)}
  else{lo=a;a=b;u=v;b=lo+(hi-lo)*h;v=fn(b)}
 }
 return (lo+hi)/2
}
function paramFoot(q,limit=Infinity,prefer=S.t,mirror=false){
 const list=cache.samples;if(!list?.length)return null;
 const ref=mirror?{x:2*poleOrigin().x-q.x,y:2*poleOrigin().y-q.y}:q;
 let best=Infinity,index=-1;
 for(let j=0;j<list.length;j++){
  const p=list[j],u=p.x-ref.x,v=p.y-ref.y,d=u*u+v*v;
  if(!finite(d))continue;
  if(d<best-1e-14||abs(d-best)<1e-14&&abs(p.t-prefer)<abs(list[index]?.t-prefer)){index=j;best=d}
 }
 if(index<0)return null;
 const a=list[Math.max(0,index-1)].t,b=list[Math.min(list.length-1,index+1)].t;
 const t=locMin(a,b,u=>locDist(compiled.at(u),ref));
 const exact=locDist(compiled.at(t),ref)<Math.sqrt(best)?t:list[index].t;
 const hit=locAt(exact,mirror);
 return locDist(hit,q)*G.u<=limit?hit:null
}
function implicitFoot(q,limit=Infinity){
 let best=limit*limit,point=null;
 for(const [a,b] of cache.segments||[]){
  const x=b[0]-a[0],y=b[1]-a[1],u=G.x(q.x)-a[0],v=G.y(q.y)-a[1];
  const k=clamp((u*x+v*y)/(x*x+y*y||1),0,1);
  const d=(u-k*x)**2+(v-k*y)**2;
  if(d<best){best=d;point={x:G.X(a[0]+k*x),y:G.Y(a[1]+k*y)}}
 }
 if(!point)return null;
 for(let i=0;i<10;i++){
  const v=compiled.field(point.x,point.y),u=locGrad(point),m=u.x*u.x+u.y*u.y;
  if(!finite(v+m)||m<1e-24)break;
  point.x-=v*u.x/m;point.y-=v*u.y/m;
  if(abs(v)/Math.sqrt(m)<1e-11)break
 }
 const f=compiled.field(point.x,point.y),m=locGrad(point);
 return locFinite(point)&&locDist(q,point)*G.u<=limit&&abs(f)<=1e-7*Math.max(1e-7,abs(m.x)+abs(m.y))?point:null
}
function locusFoot(q,limit=Infinity){
 if(S.type==='implicit')return implicitFoot(q,limit);
 const a=paramFoot(q,limit),b=S.mirror&&paramFoot(q,limit,S.t,true);
 return b&&(!a||locDist(b,q)<locDist(a,q))?b:a
}
function locusConic(){
 try{
  const tree=S.type==='implicit'?sumTerm(compiled.model.num,-S.level):getLocusCartesian()?.tree;
  if(tree){
   const c=conicData(tree);
   if(c&&Object.values(c).every(v=>typeof v!=='number'||finite(v)&&abs(v)<1e10))return c
  }
 }catch{}
}
function conicPoint(o,a,b){return {x:o.h+o.c*a-o.s*b,y:o.k+o.s*a+o.c*b}}
function locusCollection(){
 const pts=[],implicit=S.type==='implicit';
 function add(q,kind,onCurve=true,order=0){
  if(!locFinite(q)||pts.length>=450||abs(q.x)>1e10||abs(q.y)>1e10)return;
  const tol=1e-7+3e-10*Math.hypot(q.x,q.y);
  let p=pts.find(v=>locDist(v,q)<tol);
  // A numerical gradient can stop just short of a multiple root. Prefer
  // the verified intercept over a second marker a fraction of a pixel away.
  if(implicit&&!p&&(kind==='axisX'||kind==='axisY')){
   const match=pts.find(v=>v.kinds.has('singular')&&locDist(v,q)<Math.min(.0001,.065/G.u));
   if(match){
    const grad=locGrad(q);
    if(Math.hypot(grad.x,grad.y)<2e-7){p=match;p.x=q.x;p.y=q.y}
   }
  }
  const rank=locusRank[kind]||1;
  if(!p){
   p={x:abs(q.x)<1e-10?0:q.x,y:abs(q.y)<1e-10?0:q.y,kinds:new Set(),times:[],onCurve:false,rank:0,planar:true};
   pts.push(p)
  }
  if(onCurve){
   p.onCurve=true;
   if(!implicit&&finite(q.t)&&!p.times.some(v=>abs(v.t-q.t)<1e-8&&!!v.mirror===!!q.mirror))p.times.push({t:q.t,mirror:!!q.mirror})
  }
  p.kinds.add(kind);
  if(p.kinds.has('start')&&p.kinds.has('finish'))p.kinds.add('seam');
  if(rank>p.rank||rank===6&&p.rank===6&&p.kinds.has('seam')){
   p.kind=rank===6&&p.kinds.has('seam')?'seam':kind;
   p.label=locusLabel(p.kind)+(order?' '+order:'');p.rank=rank
  }
  return p
 }
 // Algebraic candidates must actually be traced in the current interval.
 function on(q,kind,order){
  if(implicit){
   const f=compiled.field(q.x,q.y),m=locGrad(q);
   if(finite(f)&&abs(f)<2e-7*Math.max(1e-7,abs(m.x)+abs(m.y)))return add(q,kind,true,order)
  }else{
   const v=locusFoot(q,1e-5*G.u);
   if(v&&locDist(q,v)<1e-6*Math.max(1,abs(q.x),abs(q.y)))return add({...v,x:q.x,y:q.y},kind,true,order)
  }
 }
 return {pts,add,on}
}
function conicLandmarks(o,list){
 if(!o||o.type==='line')return;
 const {a,b,type}=o,pt=(x,y)=>conicPoint(o,x,y);
 if(type==='parabola'){
  list.on(pt(0,0),'vertex');list.add(pt(a,0),'focus',false);
  for(const s of [1,-1])list.on(pt(a,2*s*a),'latus');
  return
 }
 list.add(pt(0,0),type==='circle'?'circleCenter':'center',false);
 const hyp=type==='hyperbola',kind=type==='circle'?'tip':'vertex',f=hyp?Math.hypot(a,b):Math.sqrt(abs(a*a-b*b));
 for(const s of [-1,1]){
  list.on(pt(s*a,0),kind);
  if(!hyp)list.on(pt(0,s*b),kind);
  if(f>1e-8)list.add(a>=b||hyp?pt(s*f,0):pt(0,s*f),'focus',false,s<0?'F₁':'F₂')
 }
}
function locLinePoints(line,kind,list){
 const m=normalLine(line);if(!m)return;
 const add=p=>{
   const d=locTangent(p),isTouch=d&&abs(m.nx*d.x+m.ny*d.y)<2e-6;
   if(kind==='corner'&&d)return;
   const item=list.add(p,kind,true);
   if(isTouch&&item){list.add(p,'tangent');item.touchLine=line}
 };
 locLineHits(m,add)
}
// The same line solver serves auxiliary lines and rulers. Only the latter
// restrict a trace to its visible portion and measure a frozen reference.
function locLineHits(m,add,source=S,graph=compiled,end=source.t1){
 if(source.type==='implicit'){
   const horizontal=abs(m.ny)>abs(m.nx);
   const pt=t=>horizontal?{x:t,y:(m.c-t*m.nx)/m.ny}:{x:(m.c-t*m.ny)/m.nx,y:t};
   const [lo,hi]=horizontal?[G.left,G.right]:[G.bottom,G.top];
   const fn=t=>{const q=pt(t);return graph.field(q.x,q.y)};
   if([.1342,.5328,.9143,.317,.67].every(v=>fn(lo+(hi-lo)*v)===0))return true;
   for(const t of roots(fn,lo,hi,Math.min(1400,Math.max(450,Math.round(W*.74)))))add(pt(t));
   return false
 }
 let overlap=false;
 const at=source===S?locAt:graph.at,start=source.t0;
 for(const mirror of source.mirror?[false,true]:[false]){
   const fn=t=>{const q=at(t,mirror);return q.x*m.nx+q.y*m.ny-m.c};
   if(end>start&&[.1342,.5328,.9143,.317,.67].every(v=>abs(fn(start+(end-start)*v))<1e-11)){
     overlap=true;continue
   }
   const ts=roots(fn,start,end,1000);
   // sin(π), for example, misses an exact equality at a closed endpoint.
   for(const t of [start,end])if(sameX(fn(t),0))ts.push(t);
   for(const t of ts)if(abs(fn(t))<1e-7)add(at(t,mirror))
 }
 return overlap
}

function locSelfCrossings(list){
 // A spatial hash keeps the ordinary case linear in the number of samples.
 // Detect transverse crossings, then solve P(t)=P(u) on both branches.
 const map=new Map(),samples=cache.samples,step=(S.t1-S.t0)/(samples.length-1);
 let trials=0;
 for(let i=2;i<samples.length;i+=2){
  const a=samples[i-2],b=samples[i];if(!locFinite(a)||!locFinite(b))continue;
  const x0=Math.floor(G.x(a.x)/22),y0=Math.floor(G.y(a.y)/22);
  const x1=Math.floor(G.x(b.x)/22),y1=Math.floor(G.y(b.y)/22);
  if(abs(x1-x0)+abs(y1-y0)>15||Math.min(x0,x1)>W/22+2||Math.max(x0,x1)<-2||Math.min(y0,y1)>H/22+2||Math.max(y0,y1)<-2)continue;
  for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)for(let y=Math.min(y0,y1);y<=Math.max(y0,y1);y++){
    const key=x+','+y;
    let row=map.get(key);if(!row){row=[];map.set(key,row)}
    for(const j of row){
     if(++trials>75000)return;
     if(i-j<=2)continue;
     const c=samples[j-2],d=samples[j];
     const u=b.x-a.x,v=b.y-a.y,z=d.x-c.x,w=d.y-c.y,det=u*w-v*z;
     if(abs(det)<1e-6*Math.hypot(u,v)*Math.hypot(w,z)||det===0)continue;
     const p=((c.x-a.x)*w-(c.y-a.y)*z)/det,q=((c.x-a.x)*v-(c.y-a.y)*u)/det;
     if(Math.min(p,q)<-1e-6||Math.max(p,q)>1+1e-6)continue;
     let t=a.t+p*step*2,s=c.t+q*step*2,valid=true;
     for(let k=0;k<6;k++){
       const l=locAt(t),r=locAt(s),e=locDerivative(t),f=locDerivative(s);
       if(!e||!f){valid=false;break}
       const den=e.x*f.y-e.y*f.x;
       if(!finite(den)||abs(den)<1e-5*Math.hypot(e.x,e.y)*Math.hypot(f.x,f.y)||den===0){valid=false;break}
       const dx=r.x-l.x,dy=r.y-l.y;
       if(Math.hypot(dx,dy)<3e-11)break;
       t+=(dx*f.y-dy*f.x)/den;
       s+=(dx*e.y-dy*e.x)/den
     }
     if(!valid||t>S.t1+1e-9||s<S.t0-1e-9||t-s<step||t-s>S.t1-S.t0-1e-9)continue;
     const l=locAt(clamp(t,S.t0,S.t1)),r=locAt(clamp(s,S.t0,S.t1));
     if(locDist(l,r)<1e-7){list.add(l,'self');list.add(r,'self')}
    }
    row.push(i)
  }
 }
}
function locParamLandmarks(list){
 const data=cache.samples;
 for(const mirror of S.mirror?[false,true]:[false]){
   const at=t=>locAt(t,mirror);
   const endpoint=(t,kind)=>{
     const p=at(t);if(!locFinite(p))return;
     list.add(p,kind);
     const d=locDerivative(t,mirror);
     if(d&&Math.hypot(d.x,d.y)<1e-7)list.add(p,'corner')
   };
   endpoint(S.t0,'start');endpoint(S.t1,'finish');
   // r = 0 passes through the pole even when it no longer lies on either
   // Cartesian axis. Keep the actual parameter for branch selection.
   if(S.type==='polar'){
    for(const t of roots(u=>compiled.at(u).r,S.t0,S.t1,1000)){
     const p=at(t);
     if(locFinite(p)&&abs(p.r)<1e-9)list.add({...p,...poleOrigin()},'polePoint')
    }
   }
   let count=0;
   const keys=S.type==='polar'?['x','y','r']:['x','y'];
   for(let i=1;i<data.length&&count<175;i++){
     const a=data[i-1],p=data[i],b=data[i+1];
     if(locFinite(a)!==locFinite(p)){
      let l=a.t,r=p.t,left=locFinite(a);
      for(let j=0;j<54;j++){
       const mid=(l+r)/2;
       if(locFinite(compiled.at(mid))===left)l=mid;else r=mid
      }
      const edge=at(left?l:r),near=at((left?l:r)+(left?-1:1)*(p.t-a.t)*1e-7);
      if(locFinite(near)&&locDist(edge,near)*G.u<2)list.add(edge,'edge');
      continue
     }
     if(!locFinite(b)||!locFinite(p)||!locFinite(a))continue;
     for(const k of keys){
      const high=p[k]>a[k]&&p[k]>=b[k],low=p[k]<a[k]&&p[k]<=b[k];
      if(!high&&!low||Math.max(abs(a[k]-p[k]),abs(b[k]-p[k]))<1e-12*Math.max(1,abs(p[k])))continue;
      count++;
      let t=locMin(a.t,b.t,v=>(high?-1:1)*compiled.at(v)[k]);
      if(k!=='r'){
       let lo=a.t,hi=b.t;
       const diff=s=>slope(w=>compiled.at(w)[k],s);
       let l=diff(lo),r=diff(hi);
       if(l*r<0){
        for(let j=0;j<33;j++){
         let mid=(lo+hi)/2,v=diff(mid);
         if(!finite(v))break;
         if(l*v<=0)hi=mid;else{l=v;lo=mid}
        }
        if(hi-lo<1e-7)t=(lo+hi)/2
       }
      }
      const pos=at(t);if(!locFinite(pos)||locDist(pos,at(p.t))>2*locDist(a,b)+.05)continue;
      const top=mirror?!high:high;
      list.add(pos,k==='x'?top?'east':'west':k==='y'?top?'north':'south':'radial');
      const v=locDerivative(t,mirror);
      if(!v||Math.hypot(v.x,v.y)<1e-6)list.add(pos,'corner')
     }
   }
 }
 locSelfCrossings(list)
}
function locImplicitLandmarks(list,conicShape,f=compiled.field,steps=cache.segments||[]){
 // Extrema solve F=F_x=0 or F=F_y=0. A singular point also needs
 // both partials to vanish on the requested level, not just nearby.
 const grad=p=>locGrad(p,f);
 const solve=(start,key)=>{
   const q={...start},h=2e-5*Math.max(1,abs(q.x),abs(q.y));
   for(let i=0;i<22;i++){
    const v=grad(q),second=(x,y)=>grad({x,y})[key==='singular'?'y':key];
    const a=key==='singular'?locGrad(q,(x,y)=>grad({x,y}).x):v;
    const b=locGrad(q,second);
    const u=key==='singular'?v.x:f(q.x,q.y),w=key==='singular'?v.y:v[key],den=a.x*b.y-a.y*b.x;
    if(!finite(den+u+w)||den===0)break;
    const dx=(a.y*w-b.y*u)/den,dy=(b.x*u-a.x*w)/den;
    q.x+=dx;q.y+=dy;
    if(!locFinite(q)||locDist(q,start)*G.u>19)return null;
    if(Math.hypot(dx,dy)<h*1e-5)break
   }
   const v=grad(q),n=Math.hypot(v.x,v.y);
   if(!finite(n)||abs(f(q.x,q.y))>Math.max(1e-11,1e-7*n))return null;
   if(key==='singular')return n<2e-7?q:null;
   if(n<1e-8||abs(v[key])>1e-6*n)return null;
   return q
 };
 let budget=200;
 const prev=[];
 for(const [p,q] of steps){
  const a={x:G.X(p[0]),y:G.Y(p[1])},b={x:G.X(q[0]),y:G.Y(q[1])};
  const d=grad(a),e=grad(b);
  const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
  if(!locFinite(d)||!locFinite(e))continue;
  for(const k of ['x','y']){
   if(d[k]*e[k]>0||d[k]===e[k]||--budget<0)continue;
   const v=solve(mid,k);if(!v)continue;
   const g0=grad(v),l=2e-4*Math.max(1,abs(v[k])),r=f(v.x+(k==='x'?l:0),v.y+(k==='y'?l:0));
   list.add(v,k==='x'?r*g0.y>0?'north':'south':r*g0.x>0?'east':'west')
  }
  if(!conicShape&&budget>0&&Math.hypot(d.x-e.x,d.y-e.y)>.24*Math.max(Math.hypot(d.x,d.y),Math.hypot(e.x,e.y))){
   if(prev.some(u=>locDist(u,mid)*G.u<5))continue;
   prev.push(mid);budget--;
   const v=solve(mid,'singular');
   if(v&&!list.pts.some(u=>u.kinds.has('singular')&&locDist(u,v)*G.u<1))list.add(v,'singular')
  }
  if(budget<=0)break
 }
}
// A square root may stop between two mesh columns. Resolve one-variable
// restrictions on the radicand using the formula instead of the last pixel.
function implicitBoundaries(list,tree=compiled.model.num,visitLine=locLinePoints){
 const active=new Set();
 let remaining=24;
 function visit(n){
  if(!Array.isArray(n)||remaining<=0)return;
  const [op,arg,v]=n;
  if(op==='sqrt'||op==='abs'||op==='^'&&v===.5){
   const horizontal=dependsOn(arg,'y');
   if(horizontal!==dependsOn(arg,'x')){
    const k=horizontal?'y':'x',f=compileTree(arg,k).evalAt;
    const low=horizontal?G.bottom:G.left,high=horizontal?G.top:G.right;
    const fn=t=>f({[k]:t});
    for(const t of roots(fn,low,high,420)){
     const id=k+t.toPrecision(12);if(active.has(id))continue;
     const d=.00002*Math.max(1,abs(t));
     if(fn(t-d)*fn(t+d)>=0)continue;
     active.add(id);
     // The last bisection midpoint may be one ulp outside a square root's domain.
     let edge=t;
     if(op!=='abs'&&fn(edge)<0){
      let bad=t,good=fn(t+d)>0?t+d:t-d;
      for(let i=0;i<56;i++){
       const mid=(good+bad)/2;if(mid===good||mid===bad)break;
       if(fn(mid)>=0)good=mid;else bad=mid
      }
      edge=good
     }
     visitLine({vertical:!horizontal,k:0,c:edge},op==='abs'?'corner':'edge',list);
     if(--remaining<=0)break
    }
   }
  }
  for(let i=1;i<n.length;i++)visit(n[i])
 }
 visit(tree)
}
function locusLandmarks(){
 const id=[cache.id,english,S.mirror,S.includePole,S.lines?.map(l=>[l.vertical,l.k,l.c]),W,H,S.view.x,S.view.y,S.view.z].join('|');
 if(cache.locKey===id)return cache.locusStops;
 const list=locusCollection(),o=locusConic();
 cache.locShape=o;
 if(S.type==='polar')list.add(poleOrigin(),'polePoint',false);
 conicLandmarks(o,list);
 if(S.type==='implicit'){locImplicitLandmarks(list,o);implicitBoundaries(list)}
 else locParamLandmarks(list);
 locLinePoints({k:0,c:0},'axisX',list);locLinePoints({vertical:true,k:0,c:0},'axisY',list);
 for(const l of S.lines||[])locLinePoints(l,'cross',list);
 if(S.reference)referenceHits(list);
 for(const p of list.pts){
  if(p.kinds.has('singular')){
   // The tangent cone at a transverse double point has two real directions.
   const f=compiled.field,{x,y}=p,z=f(x,y);
   const second=h=>[(f(x+h,y)+f(x-h,y)-2*z)/(h*h),(f(x,y+h)+f(x,y-h)-2*z)/(h*h),
     (f(x+h,y+h)+f(x-h,y-h)-f(x+h,y-h)-f(x-h,y+h))/(4*h*h)];
   const a=second(.0006),b=second(.0003),[u,v,w]=b.map((n,i)=>(4*n-a[i])/3);
   if(w*w-u*v>1e-6*(w*w+u*u+v*v)&&abs(w)+abs(u)+abs(v)>1e-9)list.add(p,'self')
  }
  p.times.sort((a,b)=>a.t-b.t);
  if(p.kinds.has('seam')&&p.kind==='start'){p.kind='seam';p.label=locusLabel('seam')}
 }
 cache.locKey=id;
 return cache.locusStops=list.pts
}
function locusTimedPoint(point,prefer=S.t){
 if(!point?.times?.length)return point;
 const r=point.times.reduce((a,b)=>abs(b.t-prefer)<abs(a.t-prefer)?b:a);
 return {...point,...r}
}
function locusSnap(p,{hold=false,onlyCurve=false,visible=false}={}){
 if(!snapEnabled()||p.alt||!G)return null;
 const last=hold?extra.snap?.point:null;
 let best=null,cost=Infinity;
 for(const point of locusLandmarks()){
  if(onlyCurve&&!point.onCurve)continue;
  if(visible&&S.trace&&point.times.length&&!point.times.some(q=>q.t<=S.t+1e-9))continue;
  const d=locDist(p,point)*G.u,held=last&&locDist(point,last)*G.u<.01;
  if(d>grabRadius(p)*(held?1.55:1))continue;
  const score=(held?.65:1)*d-.09*point.rank;
  if(score<cost){best=point;cost=score}
 }
 return locusTimedPoint(best)
}
function locusTimeStop(t,width,p,key){
 if(!snapEnabled()||p?.alt||!G||S.type==='implicit')return t;
 const radius=Math.min(.026,grabRadius(p)/Math.max(1,width))*(S.t1-S.t0);
 let best=null,d=Infinity;
 for(const q of locusLandmarks())for(const at of q.times){
   const dist=abs(t-at.t),hold=extra.snap?.key===key&&extra.snap.point.t===at.t;
   if(dist<radius*(hold?1.45:1)&&dist<d){best={...q,...at};d=dist}
 }
 setSnap(best,key,p?.px,p?.py);return best?.t??t
}
