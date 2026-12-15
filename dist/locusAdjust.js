'use strict';
function locusFrame(){
 const implicit=S.type==='implicit',m=compiled.model;
 if(implicit&&m.conic?.type==='line')return {line:true};
 const axes=implicit&&implicitAxes();
 if(axes)return {...axes,mode:'conic'};
 const bounds={l:Infinity,r:-Infinity,b:Infinity,t:-Infinity};
 function accept(x,y){
   if(!finite(x+y)||x<G.left-2*W/G.u||x>G.right+2*W/G.u||y<G.bottom-2*H/G.u||y>G.top+2*H/G.u)return;
   bounds.l=Math.min(x,bounds.l);bounds.r=Math.max(x,bounds.r);bounds.t=Math.max(y,bounds.t);bounds.b=Math.min(y,bounds.b)
 }
 let far=0,outer;
 const pole=poleOrigin();
 if(implicit){
  for(const seg of cache.segments)for(const p of seg)accept(G.X(p[0]),G.Y(p[1]))
 }else for(const q of cache.samples){
   accept(q.x,q.y);
   if(S.type==='polar'&&finite(q.r)&&abs(q.r)>far&&G.x(q.x)>14&&G.x(q.x)<W-14&&G.y(q.y)>92&&G.y(q.y)<H-20){
    far=abs(q.r);outer=q
   }
 }
 const {l,r,b,t}=bounds;
 if(!finite(l+r+b+t))return;
 const h=(l+r)/2,k=(t+b)/2,a=(r-l)/2,v=(t-b)/2;
 if(S.type==='polar'){
   const c=locusConic();
   // A circle through the pole has a centre distinct from the pole.
   const center=c?.type==='circle'?{x:c.h,y:c.k}:pole;
   const angle=outer?Math.atan2(outer.y-pole.y,outer.x-pole.x):m.val('dx');
   const radius=outer?far:Math.min(2.3,Math.max(a,v,.55));
   return {mode:'polar',h:pole.x,k:pole.y,center,radius,angle,scale:m.val('stretch'),turn:m.val('dx'),t:S.t,t0:S.t0,t1:S.t1}
 }
 if(implicit&&m.conic){
  const o=locusConic();if(!o||o.type==='line')return;
  const def=m.conic;
  return {mode:'level',h:o.h,k:o.k,a:o.a,b:o.b,c:o.c,s:o.s,type:o.type,
     cx:m.val('cx'),cy:m.val('cy'),factor:def.factor,def}
 }
 if(S.type==='param2'){
  const [mx,my]=compiled.models;
  const pair=pairedAxes();
  if(pair)return {mode:'pair',...pair,h:mx.val('bias')+mx.val('dy'),k:my.val('bias')+my.val('dy'),
    a:get(pair.a),b:get(pair.b),aLoc:pair.a,bLoc:pair.b,dx:mx.val('dy'),dy:my.val('dy')};
  if(mx.roles.drift&&my.roles.drift){
    const start=locAt(S.t0),end=locAt(S.t1);
    if(locDist(start,end)*G.u>20)return {mode:'endpoints',start,end,h:(start.x+end.x)/2,k:(start.y+end.y)/2,
     dx:mx.val('dy'),dy:my.val('dy'),driftX:mx.val('drift'),driftY:my.val('drift')}
  }
  return {mode:'param',h,k,a,b:v,dx:mx.val('dy'),dy:my.val('dy'),sx:mx.val('stretch'),sy:my.val('stretch')}
 }
 return {mode:'implicit',h,k,a,b:v,dx:m.val('dx'),dy:m.val('dy'),sx:m.val('stretchX'),sy:m.val('stretchY')}
}
function locGrip(p,col,name,key,side='ne'){
 if(!locFinite(p))return;
 grabDot(p.x,p.y,col,name,key,side)
}
// Place each scale grip on the visible end of its rail. When neither end
// fits, the shorter lever still gives the same proportional scale.
function locusLever(x,y,r,horizontal,key){
 const active=drag?.key===key&&drag.frame;
 if(active)return active[horizontal?'leverX':'leverY'];
 const safe=(px,py)=>px>17&&py>79&&px<W-18&&py<H-22&&
  !(px>W-61&&(py>H-224||py<130))&&!(px<173&&py>H-51);
 for(const factor of [1,-1,.8,-.8,.6,-.6,.4,-.4,.2,-.2,.1,-.1]){
  const v=r*factor;
  if(abs(v)*G.u<24)continue;
  if(safe(G.x(x+(horizontal?v:0)),G.y(y+(horizontal?0:v))))return factor
 }
 return 1
}
function locusHandleSet(){
 if(S.tool!=='adjust'||S.frozen)return;
 const f=locusFrame();cache.locFrame=f;
 if(!f)return;
 const {h,k,a,b,mode}=f;
 if(mode==='conic'){drawImplicitHandles();return}
 if(f.line){
  const o=locusConic();
  if(o?.type==='line'){
   const ends=lineControls({k:o.slope,c:o.intercept,vertical:o.vertical});
   cache.implicitEnds=ends;
   ends.forEach((q,i)=>locGrip(q,colors[i?1:2],i?L('调方向','Direction'):L('平移','Move'),'impLine'+i))
  }
  return
 }
 if(mode==='polar'){
  const {center,radius,angle}=f;
  const p={x:h+Math.cos(angle)*radius,y:k+Math.sin(angle)*radius};
  let r=clamp(radius*.55,53/G.u,Math.min(H,W)*.28/G.u);
  const dir=[1,-1].find(s=>G.y(k+s*r*Math.cos(angle))>76&&G.y(k+s*r*Math.cos(angle))<H-40)||1;
  const rot={x:h-dir*r*Math.sin(angle),y:k+dir*r*Math.cos(angle)};
  segment(h,k,p.x,p.y,colors[0],1.45,[5,5]);segment(h,k,rot.x,rot.y,colors[3],1.45,[5,5]);
  if(locDist(center,{x:h,y:k})*G.u>20)graphDot(h,k,colors[2],L('极点','Pole'),'sw');
  locGrip(center,colors[2],L('平移','Move'),'locMove','sw');
  locGrip(p,colors[0],L('缩放','Scale'),'polarScale');
  locGrip(rot,colors[3],L('旋转','Rotate'),'polarTurn','nw');
  return
 }
 if(mode==='endpoints'){
  locGrip(f.start,colors[0],L('起点','Start'),'paramStart','sw');
  locGrip(f.end,colors[1],L('终点','End'),'paramFinish');
 }else if(mode!=='level'){
  if(a*G.u>24){
   f.leverX=locusLever(h,k,a,true,'locWidth');
   const x=h+a*f.leverX;
   segment(h,k,x,k,colors[0],1.4,[4,4]);locGrip({x,y:k},colors[0],f.same?'R = '+pretty(a):L('横向','Width'),'locWidth')
  }
  if(b*G.u>24){
   f.leverY=locusLever(h,k,b,false,'locHeight');
   const y=k+b*f.leverY;
   segment(h,k,h,y,colors[3],1.4,[4,4]);locGrip({x:h,y},colors[3],f.same?'R = '+pretty(b):L('纵向','Height'),'locHeight','nw')
  }
 }else if(f.type!=='parabola'&&finite(a)){
  const pt=conicPoint(f,a,0);
  segment(h,k,pt.x,pt.y,colors[0],1.4,[5,4]);locGrip(pt,colors[0],L('伸缩','Scale'),'levelScale')
 }
 locGrip({x:h,y:k},colors[2],L('平移','Move'),'locMove','sw')
}
function lineControls(l){
 if(l.ends?.length===2&&l.ends.every(p=>G.x(p.x)>13&&G.x(p.x)<W-13&&G.y(p.y)>14&&G.y(p.y)<H-14)&&locDist(...l.ends)*G.u>33)return l.ends;
 const n=normalLine(l),q=lineFoot(S.view,n),r=Math.min(W*.31,H*.32)/G.u;
 return [-1,1].map(s=>({x:q.x+n.ny*r*s,y:q.y-n.nx*r*s}))
}
function visibleLocusTans(fixed){
 const list=[];
 const offer=p=>{
   const dir=locTangent(p);if(!dir||!locFinite(p))return;
   const err=abs((p.x-fixed.x)*dir.y-(p.y-fixed.y)*dir.x);
   if(err*G.u>.005||list.some(t=>locDist(t,p)*G.u<.25)||list.length>70)return;
   list.push({...p,dir})
 };
 const pinned=locusFoot(fixed,.01);if(pinned)offer(pinned);
 if(S.type==='implicit'){
   const fn=p=>{const n=locGrad(p);return (p.x-fixed.x)*n.x+(p.y-fixed.y)*n.y};
   for(const [u,v] of cache.segments){
    let a={x:G.X(u[0]),y:G.Y(u[1])},b={x:G.X(v[0]),y:G.Y(v[1])};
    if(fn(a)*fn(b)>0)continue;
    let p={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    for(let i=0;i<9;i++){
     const n=locGrad(p),m=locGrad(p,(x,y)=>fn({x,y})),d=n.x*m.y-n.y*m.x;
     if(!finite(d)||abs(d)<1e-18)break;
     const f=compiled.field(p.x,p.y),w=fn(p);
     p={x:p.x+(w*n.y-f*m.y)/d,y:p.y+(f*m.x-w*n.x)/d}
    }
    if(locFinite(p)&&locDist(p,a)*G.u<24&&abs(compiled.field(p.x,p.y))<1e-7)offer(p)
   }
 }else{
   for(const mirror of S.mirror?[true,false]:[false]){
    const f=t=>{const q=locAt(t,mirror),v=locDerivative(t,mirror);return v?(q.x-fixed.x)*v.y-(q.y-fixed.y)*v.x:NaN};
    for(const t of roots(f,S.t0,S.t1,640))offer(locAt(t,mirror))
   }
 }
 return list
}
function turnToTangent(d,p,raw){
 if(!snapEnabled()||p.alt||locDist(raw,d.fixed)*G.u<24)return;
 let best,score=(p.touch||mobile()?9:5.8)*(d.touchPoint?1.45:1);
 for(const target of d.targets||[]){
  const v=target.dir,base=d.fixed;
  const z=(raw.x-base.x)*v.x+(raw.y-base.y)*v.y;
  const foot={x:base.x+z*v.x,y:base.y+z*v.y},dist=locDist(foot,raw)*G.u;
  if(dist<score){best={target,foot};score=dist}
 }
 d.touchPoint=best?.target;
 if(best){
  const q=best.target;
  setSnap(placementPoint(q.x,q.y,'guideTangent'),d.key,p.px,p.py);
  return {...best.foot,planar:true}
 }
}
function locusDown(p){
 if(inInset(p)&&S.tool!=='adjust'&&S.tool!=='line')return {key:'inset'};
 const h=(S.tool==='adjust'&&handles.find(v=>!v.key.startsWith('guide:')&&Math.hypot(p.px-v.px,p.py-v.py)<(mobile()?21:14)))||handleAt(p.px,p.py);
 if(h?.key.startsWith('guide:')){
  const [,i,j]=h.key.split(':').map(Number),fixed=cache.locLines[i][1-j];
  return {key:h.key,index:i,side:j,base:h,fixed,targets:visibleLocusTans(fixed),guides:guideLines(i),
   stops:locusLandmarks().filter(q=>!q.kinds.has('cross')&&!q.kinds.has('tangent'))}
 }
 if(S.tool==='adjust'){
   if(S.frozen)return;
   const f=cache.locFrame;if(!f)return;
   const base=h||locusFoot(p,grabRadius(p)*1.7);
   if(!base)return;
   const key=h?.key||(f.line?'impLine0':'locMove');
   const snap={key,base,frame:f,guides:guideLines()};
   if(f.line){
    snap.fixed=cache.implicitEnds[0];
    snap.line={vertical:compiled.model.conic.vertical,slope:compiled.model.val('slope'),intercept:compiled.model.val('intercept')}
   }
   if(prefs.dragPreview!==false)snap.preview=S.type==='implicit'?cache.segments:cache.samples;
   return snap
 }
 if(S.tool==='line')return;
 if(h?.key==='trace'||S.tool==='pick'||S.tool==='tangent'){
   if(h||locusFoot(p,22)||locusSnap(p))return {key:'trace'}
 }
}
function locusAdjust(d,p){
 if(S.frozen)return;
 const f=d.frame,{mode,h,k}=f,m=compiled.model,[mx,my]=compiled.models;
 const key=d.key,isX=key==='locWidth',isY=key==='locHeight';
 const axis=isX?'x':isY?'y':key==='impA'||key==='levelScale'?[f.c,f.s]:key==='impB'?[-f.s,f.c]:
  key==='polarScale'?[Math.cos(f.angle),Math.sin(f.angle)]:null;
 let {dx,dy,hit}=snappedShift(d,p,d.base,{axis,lines:d.guides});
 const clean=n=>hit.planar?n:+n.toFixed(6);
 const move=key==='locMove'||key==='impCenter';
 delete S.locPin;delete S.pick;
 if(f.line){
   const o=f.line&&d.line;
   const x=o.vertical?'y':'x',y=o.vertical?'x':'y';
   if(key==='impLine0')m.assign('intercept',clean(o.intercept+(o.vertical?dx-o.slope*dy:dy-o.slope*dx)));
   else if(abs(hit[x]-d.fixed[x])>.015){
     const slope=(hit[y]-d.fixed[y])/(hit[x]-d.fixed[x]);
     m.assign('slope',slope);m.assign('intercept',d.fixed[y]-slope*d.fixed[x]-S.level/m.conic.factor)
   }
 }else if(mode==='conic'){
   if(move){m.assign('cx',clean(h+dx));m.assign('cy',clean(k+dy))}
   else if(key==='impA')changeControl(f.A.loc,Math.max(.05,clean(f.a+dx*f.c+dy*f.s)));
   else if(key==='impB')changeControl(f.B.loc,Math.max(.05,clean(f.b-dx*f.s+dy*f.c)))
 }else if(mode==='level'){
   if(move){m.assign('cx',clean(f.cx+dx));m.assign('cy',clean(f.cy+dy))}
   else if(key==='levelScale'){
    const field=m.roles.radius||m.roles.axisA;
    const target=Math.max(.05,f.a+dx*f.c+dy*f.s);
    if(field){
     const base=d.levelBase??=m.val(field.id);
     const n=Array.isArray(f.factor)?Math.sqrt(Math.max(.0025,target*target-S.level)):base*target/f.a;
     m.assign(field.id,clean(n))
    }
   }
 }else if(mode==='polar'){
   if(move){S.poleX=clean(h+dx);S.poleY=clean(k+dy)}
   if(key==='polarScale'){
     const r=f.radius+dx*Math.cos(f.angle)+dy*Math.sin(f.angle);
     m.assign('stretch',clamp(clean(f.scale*r/f.radius),.005,500))
   }
   if(key==='polarTurn'){
     const origin={x:h,y:k},angle=q=>Math.atan2(q.y-k,q.x-h);
     if(locDist(hit,origin)*G.u<12){clearSnap();return}
     let a=angle(hit)-angle(d.base);a=Math.atan2(Math.sin(a),Math.cos(a));
     const step=PI/12,nearest=Math.round((f.turn+a)/step)*step;
     clearSnap();
     if(snapEnabled()&&!p.alt&&abs(nearest-f.turn-a)<.042){
      a=nearest-f.turn;
      const r=locDist(d.base,origin),v=angle(d.base)+a;
      setSnap(placementPoint(h+r*Math.cos(v),k+r*Math.sin(v),'mark',pretty(nearest*180/PI,2)+'°'),d.key,p.px,p.py)
     }
     m.assign('dx',f.turn+a);S.t=f.t+a;S.t0=f.t0+a;S.t1=f.t1+a;
     const slider=document.querySelector('[data-range="t"]');if(slider){slider.min=S.t0;slider.max=S.t1}
   }
 }else if(mode==='endpoints'&&!move){
   const fixed=key==='paramStart'?f.end:f.start,sign=key==='paramStart'?-1:1;
   const u=sign/(S.t1-S.t0);
   mx.assign('drift',f.driftX+dx*u);my.assign('drift',f.driftY+dy*u);
   mx.assign('dy',f.dx-fixed.t*dx*u);my.assign('dy',f.dy-fixed.t*dy*u)
 }else if(move){
   if(mode==='implicit'){m.assign('dx',clean(f.dx+dx));m.assign('dy',clean(f.dy+dy))}
   else{mx.assign('dy',clean(f.dx+dx));my.assign('dy',clean(f.dy+dy))}
 }else if(mode==='pair'){
   if(isX)changeControl(f.aLoc,Math.max(.05,clean(f.a+dx/f.leverX)));
   if(isY)changeControl(f.bLoc,Math.max(.05,clean(f.b+dy/f.leverY)))
 }else if(isX||isY){
   const center=isX?h:k,prior=isX?f.dx:f.dy,old=isX?f.sx:f.sy;
   const scale=clamp(old*(1+(isX?dx/(f.a*f.leverX):dy/(f.b*f.leverY))),.005,500);
   const field=mode==='implicit'?m:isX?mx:my;
   field.assign(mode==='implicit'?(isX?'stretchX':'stretchY'):'stretch',clean(scale));
   field.assign(mode==='implicit'&&isX?'dx':'dy',clean(center+(prior-center)*scale/old))
 }
 d.moveX=dx;d.moveY=dy;updateEcc();updateRanges()
}
function showLocusPreview(){
 if(!drag?.preview||!drag.moved||prefs.dragPreview===false)return;
 const ink='#7688a584';
 if(S.type==='implicit'){
  g.beginPath();g.strokeStyle=ink;g.lineWidth=1.5;g.setLineDash([5,5]);
  for(const [a,b] of drag.preview){g.moveTo(...a);g.lineTo(...b)}
  g.stroke();g.setLineDash([])
 }else{
   let last=null;
   poly(drag.preview.map(p=>{
     const v=locFinite(p)&&(!S.trace||p.t<=(drag.frame.t??S.t))?[G.x(p.x),G.y(p.y)]:null;
     const broken=v&&last&&Math.hypot(v[0]-last[0],v[1]-last[1])>Math.max(W,H)*.6;
     last=v;return broken?null:v
   }),ink,1.7,null,[5,5])
 }
}
