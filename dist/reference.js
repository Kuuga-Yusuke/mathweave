'use strict';
// A snapshot holds the formula and its numeric controls, never a bitmap or
// executable content. Rebuild it with the same expression parser as the graph.
function captureReference(s=S){
 const keys=s.type==='implicit'?['raw','tune','level']:['t0','t1',...(s.type==='polar'?
   ['raw','tune','poleX','poleY','mirror']:['X','Y','tuneX','tuneY'])];
 return structuredClone(Object.fromEntries(['type','p',...keys].filter(k=>s[k]!==undefined).map(k=>[k,s[k]])))
}
function referenceModel(snapshot){
 const state=structuredClone(snapshot),opt={state,locusScale:true};
 if(state.type==='implicit'){
  const m=smartExpression(state.raw,'xy','tune',{...opt,special:implicitSpecial,moves:[['dx'],['dy']]});
  return {field:(x,y)=>m.fn({x,y})-state.level,tree:sumTerm(m.num,-state.level)}
 }
 if(state.type==='polar'){
  const m=smartExpression(state.raw,'q','tune',{...opt,special:polarSpecial,moves:[['dx'],['dy']]});
  const eq=polarCartesian(m.num)?.tree;
  const tree=eq&&swapSymbols(eq,{x:sumTerm('x',-state.poleX),y:sumTerm('y',-state.poleY)});
  return {tree,at:(t,mirror=false)=>{
   const r=m.fn({q:t})*(mirror?-1:1);
   return {x:state.poleX+r*Math.cos(t),y:state.poleY+r*Math.sin(t),t}
  }}
 }
 const [a,b]=['X','Y'].map(k=>smartExpression(state[k],'t','tune'+k,{...opt,key:k,moves:[['dx'],['dy']]}));
 return {tree:paramCartesian(a.num,b.num)?.tree,at:t=>({x:a.fn({t}),y:b.fn({t}),t})}
}
function checkReference(r,type){
 if(r.type!==type||!['param2','polar','implicit'].includes(type))throw Error();
 for(const k of type==='param2'?['X','Y']:['raw'])if(typeof r[k]!=='string')throw Error();
 if(type==='implicit'?!finite(r.level):!finite(r.t0)||!finite(r.t1)||r.t0>=r.t1)throw Error();
 if(type==='polar'&&(!finite(r.poleX)||!finite(r.poleY)||r.mirror!=null&&typeof r.mirror!=='boolean'))throw Error();
 for(const key of ['p','tune','tuneX','tuneY']){
  const a=r[key];
  if(a!==undefined&&(!a||typeof a!=='object'||Array.isArray(a)||Object.values(a).some(n=>!finite(n))))throw Error()
 }
 referenceModel(r)
}
function referenceButton(){
 const text=S.reference?L('移除参照','Remove copy'):L('保留参照','Keep copy');
 return button('reference',S.reference?'x':'copy',text,'tiny-action'+(S.reference?' ref-on':''),
 L('保留当前曲线，调整后查看交点和切点','Keep the current curve, then adjust it to find intersections and tangencies'))
}
actions.reference=()=>{
 if(!isLocus())return;
 stopMotion();saveUndo();delete S.locPin;
 if(S.reference)delete S.reference;
 else S.reference=captureReference();
 render();
 if(S.reference)notice(L('橙色曲线已固定。修改公式或调曲线，观察交点变化。','The orange curve stays fixed. Edit the formula or drag to compare.'),3500)
};
function referenceData(){
 const s=S.reference;if(!s)return;
 const ref=cache.ref??=referenceModel(s);
 const key=[W,H,G.u,G.cx,G.cy].join('|');
 if(ref.key!==key){
  ref.key=key;
  if(ref.field)ref.segments=implicitPaths(ref.field,4.5);
  else{
   ref.paths=(s.mirror?[false,true]:[false]).map(mirror=>{
    const at=t=>ref.at(t,mirror);
    return {at,points:Array.from({length:1801},(_,i)=>at(s.t0+(s.t1-s.t0)*i/1800))}
   });
   ref.grid=null
  }
 }
 return ref
}
function paintReference(){
 const ref=referenceData();if(!ref)return;
 const ink='#dc7228';
 g.beginPath();g.strokeStyle=ink;g.lineWidth=2.25;
 if(ref.field){
  for(const [a,b] of ref.segments){g.moveTo(...a);g.lineTo(...b)}
 }else for(const path of ref.paths){
   let prev;
   for(const p of path.points){
    if(!locFinite(p)){prev=null;continue}
    const pt=[G.x(p.x),G.y(p.y)];
    if(!prev||locDist(p,prev)*G.u>.6*Math.max(W,H))g.moveTo(...pt);
    else g.lineTo(...pt);
    prev=p
   }
 }
 g.stroke()
}
function referenceHits(list){
 const ref=referenceData();if(!ref)return;
 if(JSON.stringify(captureReference())===JSON.stringify(S.reference))return;
 // Keep the two categories separate even if another feature at the same
 // coordinates has higher priority, e.g. a double point or a vertex.
 const submit=(q,tangent)=>{
  if(!locFinite(q)||G.x(q.x)<-1||G.x(q.x)>W+1||G.y(q.y)<-1||G.y(q.y)>H+1)return;
  const p=list.add(q,'cross');if(!p)return;
  p.reference=true;
  if(tangent)list.add(q,'tangent')
 };
 if(ref.field)referenceImplicit(ref.field,submit);
 else referenceParametric(ref,submit)
}
function referenceImplicit(other,submit,f=compiled.field,segments=cache.segments){
 const norm=(a,b)=>Math.hypot(a,b);
 const dist=(q,fn)=>{
  const d=locGrad(q,fn),s=norm(d.x,d.y);
  return s>1e-12?abs(fn(q.x,q.y))/s:Infinity
 };
 const parallel=(x,y)=>{
  const a=locUnit(locGrad({x,y},f)),b=locUnit(locGrad({x,y},other));
  return !a||!b?NaN:a.x*b.y-a.y*b.x
 };
 function solve(start,touch){
  const h=touch?parallel:other,p={...start};
  for(let i=0;i<23;i++){
   const a=locGrad(p,f),b=locGrad(p,h),det=a.x*b.y-a.y*b.x;
   if(!finite(det)||abs(det)<1e-12*norm(a.x,a.y)*norm(b.x,b.y)||!det)return;
   const u=f(p.x,p.y),v=h(p.x,p.y);
   const x=(a.y*v-b.y*u)/det,y=(b.x*u-a.x*v)/det;
   p.x+=x;p.y+=y;
   if(!locFinite(p)||locDist(p,start)*G.u>14)return;
   if(norm(x,y)<1e-11)break
  }
  if(dist(p,f)>2e-9||dist(p,other)>2e-9)return;
  const t=abs(parallel(p.x,p.y));
  if(!finite(t))return;
  if(!touch&&t<2e-6)return solve(p,true);
  if(touch&&t>1e-6)return;
  submit(p,touch)
 }
 let budget=420;
 for(const [u,v] of segments||[]){
  const a={x:G.X(u[0]),y:G.Y(u[1])},b={x:G.X(v[0]),y:G.Y(v[1])};
  const fa=other(a.x,a.y),fb=other(b.x,b.y);
  if(!finite(fa+fb))continue;
  const p={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
  const crossing=fa*fb<=0;
  if(!crossing&&Math.min(dist(a,other),dist(b,other))*G.u>.6)continue;
  if(--budget<0)break;
  if(crossing)solve(p,false);
  if(abs(parallel(p.x,p.y))<.35)solve(p,true)
 }
}
// Index short segments in screen space. Nearby chords seed the numerical
// solver, which uses the original equations and rejects coincident arcs.
function referenceParametric(ref,submit){
 const cell=14,pad=.48,src=S.reference;
 let budget=4500,comparisons=0;
 function cells(a,b,action){
  if(!locFinite(a)||!locFinite(b))return;
  const x=G.x(a.x),y=G.y(a.y),z=G.x(b.x),w=G.y(b.y);
  const maxX=Math.max(x,z),minX=Math.min(x,z),maxY=Math.max(y,w),minY=Math.min(y,w);
  if(maxX<0||maxY<0||minX>W||minY>H||maxX-minX+maxY-minY>160)return;
  for(let i=Math.floor((minX-pad)/cell);i<=Math.floor((maxX+pad)/cell);i++){
   for(let j=Math.floor((minY-pad)/cell);j<=Math.floor((maxY+pad)/cell);j++)action(i+','+j)
  }
 }
 if(!ref.grid){
  ref.grid=new Map();
  for(const {at,points} of ref.paths)for(let j=1;j<points.length;j++){
   const a=points[j-1],b=points[j],item={a,b,at};
   cells(a,b,key=>{
    const arr=ref.grid.get(key)||[];arr.push(item);ref.grid.set(key,arr)
   })
  }
 }
 const derivative=(fn,t)=>({x:slope(u=>fn(u).x,t),y:slope(u=>fn(u).y,t)});
 const cross=(a,b)=>a.x*b.y-a.y*b.x;
 function refine(at,t,other,s,mirror){
  const seed=at(t);
  for(let k=0;k<26;k++){
   const a=at(t),b=other(s),u=derivative(at,t),v=derivative(other,s);
   const d=cross(u,v),unit1=locUnit(u),unit2=locUnit(v);
   if(!unit1||!unit2||!finite(d))return;
   const delta={x:b.x-a.x,y:b.y-a.y},r=locDist(a,b);
   const angle=abs(cross(unit1,unit2));
   if(r<1e-12&&(angle>2e-5||angle<5e-8||k===25)){
    if(t<S.t0-1e-10||t>S.t1+1e-10||s<src.t0-1e-10||s>src.t1+1e-10)return;
    if(angle<2e-5){
     // Position alone is poorly conditioned at a double root. Also solve
     // for parallel unit tangents, and verify both original equations.
     const contact=(x,y)=>{
      const l=at(x),r=other(y),v1=locUnit(derivative(at,x)),v2=locUnit(derivative(other,y));
      if(!v1||!v2)return {x:NaN,y:NaN};
      return {x:(l.x-r.x)*v1.x+(l.y-r.y)*v1.y,y:cross(v1,v2)}
     };
     for(let step=0;step<4;step++){
      const q=contact(t,s),h=1e-5,b=contact(t+h,s),c=contact(t,s+h);
      const m={x:(b.x-q.x)/h,y:(b.y-q.y)/h},n={x:(c.x-q.x)/h,y:(c.y-q.y)/h},det=cross(m,n);
      if(!finite(det)||abs(det)<1e-10)break;
      t-=cross(q,n)/det;s-=cross(m,q)/det
     }
     if(!finite(t+s)||locDist(seed,at(t))*G.u>10||!(locDist(at(t),other(s))<1e-9)||
        t<S.t0-1e-9||t>S.t1+1e-9||s<src.t0-1e-9||s>src.t1+1e-9)return;
     // At a contact, test a neighbouring position to exclude the same
     // geometric curve traced at different speeds or in reverse order.
     const delta=(S.t1-S.t0)*.0007;
     const near=at(t+delta),v2=v.x*v.x+v.y*v.y;
     let w=s+delta*(u.x*v.x+u.y*v.y)/v2;
     for(let i=0;i<4;i++){
      const x=other(w),y=derivative(other,w);
      w+=((near.x-x.x)*y.x+(near.y-x.y)*y.y)/(y.x*y.x+y.y*y.y)
     }
     if(locDist(near,other(w))<1e-10)return
    }
    submit(locAt(clamp(t,S.t0,S.t1),mirror),angle<2e-5);return
   }
   if(!d||angle<1e-12)return;
   t+=cross(delta,v)/d;s+=cross(delta,u)/d;
   if(!finite(t+s)||locDist(seed,at(t))*G.u>10)return
  }
 }
 for(const mirror of S.mirror?[false,true]:[false]){
  const at=t=>locAt(t,mirror),points=cache.samples;
  for(let i=1;i<points.length;i++){
   const a=mirror?at(points[i-1].t):points[i-1],b=mirror?at(points[i].t):points[i];
   const u={x:b.x-a.x,y:b.y-a.y},seen=new Set();
   cells(a,b,key=>{
    for(const item of ref.grid.get(key)||[]){
     if(++comparisons>90000||budget<=0)return;
     if(seen.has(item))continue;seen.add(item);
     const {a:c,b:d,at:other}=item,v={x:d.x-c.x,y:d.y-c.y},det=cross(u,v),gap={x:c.x-a.x,y:c.y-a.y};
     let alpha=cross(gap,v)/det,beta=cross(gap,u)/det;
     if(!det||Math.min(alpha,beta)<0||Math.max(alpha,beta)>1){
      const p=locSegFoot(a,c,d),q=locSegFoot(c,a,b);
      if(Math.min(locDist(p,a),locDist(q,c))*G.u>pad)continue;
      if(locDist(p,a)<locDist(q,c)){alpha=0;beta=p.r}else{alpha=q.r;beta=0}
     }
     budget--;refine(at,a.t+alpha*(b.t-a.t),other,c.t+beta*(d.t-c.t),mirror)
    }
   });
   if(comparisons>90000||budget<=0)return
  }
 }
}
